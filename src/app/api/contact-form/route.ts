import { NextRequest, NextResponse } from 'next/server';
import { checkBotId } from 'botid/server';
import { ratelimit } from '@/lib/rate-limit';
import { deliverToN8n, toQueuedFiles } from '@/lib/n8n-queue';
import { n8nLeadsEnabled, sendToCrm } from '@/lib/fidi-crm';

const HONEYPOT_FIELD = 'website';

const MIN_FORM_TIME = 5000;

async function verifyRecaptcha(token: string): Promise<boolean> {
  const secretKey = process.env.RECAPTCHA_SECRET_KEY;

  if (!secretKey) {
    console.error('RECAPTCHA_SECRET_KEY is not configured');
    return false;
  }

  try {
    const response = await fetch(
      'https://www.google.com/recaptcha/api/siteverify',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `secret=${secretKey}&response=${token}`,
      }
    );

    const data = await response.json();
    return data.success === true;
  } catch (error) {
    console.error('reCAPTCHA verification error:', error);
    return false;
  }
}

export async function POST(request: NextRequest) {
  const verification = await checkBotId();
  if (verification.isBot) {
    return NextResponse.json(
      { success: false, message: 'Access denied' },
      { status: 403 }
    );
  }

  try {
    const realIp = request.headers.get('x-real-ip');
    const cfIp = request.headers.get('cf-connecting-ip');
    const forwardedFor = request.headers.get('x-forwarded-for');

    const forwardedIp = forwardedFor
      ? forwardedFor.split(',')[0]?.trim()
      : undefined;

    const ip = realIp ?? cfIp ?? forwardedIp ?? 'unknown';

    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      return NextResponse.json(
        { success: false, message: 'Invalid form submission.' },
        { status: 400 }
      );
    }

    const startedAtRaw = formData.get('formStartedAt') as string | null;
    const startedAt = startedAtRaw ? Number(startedAtRaw) : 0;

    if (!startedAt || Date.now() - startedAt < MIN_FORM_TIME) {
      return NextResponse.json(
        {
          success: false,
          message: 'Form submitted too quickly. Please try again.',
        },
        { status: 400 }
      );
    }

    const honeypot = formData.get(HONEYPOT_FIELD) as string | null;
    if (honeypot && honeypot.trim() !== '') {
      return NextResponse.json(
        {
          success: true,
          message: 'Form submitted successfully!',
        },
        { status: 200 }
      );
    }

    const recaptchaToken = formData.get('recaptchaToken') as string;

    if (!recaptchaToken) {
      return NextResponse.json(
        {
          success: false,
          message: 'reCAPTCHA verification is required',
        },
        { status: 400 }
      );
    }

    const isValidRecaptcha = await verifyRecaptcha(recaptchaToken);

    if (!isValidRecaptcha) {
      return NextResponse.json(
        {
          success: false,
          message: 'reCAPTCHA verification failed. Please try again.',
        },
        { status: 400 }
      );
    }

    const fullName = formData.get('fullName') as string;
    const email = formData.get('email') as string;

    if (!fullName || !email) {
      return NextResponse.json(
        {
          success: false,
          message: 'Name and Email are required fields',
        },
        { status: 400 }
      );
    }

    // Throttle only once the submission is known to be genuine. Counting
    // rejected attempts would mean a mistyped email or a failed captcha spends
    // part of the visitor's allowance.
    const { success: allowed } = await ratelimit.limit(`contact:${ip}`);

    if (!allowed) {
      return NextResponse.json(
        {
          success: false,
          message:
            'Too many submissions from your network. Please try again in an hour, or email info@48WallNYC.com.',
        },
        { status: 429 }
      );
    }

    const submissionData = {
      fullName,
      company: formData.get('company') as string,
      phone: formData.get('phone') as string,
      email,
      eventStartDate: formData.get('eventStartDate') as string,
      eventStartHour: formData.get('eventStartHour') as string,
      eventStartMinute: formData.get('eventStartMinute') as string,
      eventStartPeriod: formData.get('eventStartPeriod') as string,
      eventType: formData.get('eventType') as string,
      numberOfGuests: formData.get('numberOfGuests') as string,
      howDidYouHear: formData.get('howDidYouHear') as string,
      message: formData.get('message') as string,
      eventStartTime: `${formData.get('eventStartHour')}:${formData.get('eventStartMinute')} ${formData.get('eventStartPeriod')}`,
      submittedAt: new Date().toISOString(),
      page: (formData.get('page') as string) || '/',
      additionalDates: (formData.get('additionalDates') as string) || '/',
    };

    const fields = Object.fromEntries(
      Object.entries(submissionData).map(([key, value]) => [key, value || ''])
    );
    const files = await toQueuedFiles(formData.getAll('attachments') as File[]);

    const isTest = formData.get('_test') === '1';
    const crm = sendToCrm(
      'FIDI_CRM_CONTACT_KEY',
      {
        ...fields,
        attachments: files.map((f) => f.name).join(', '),
        subscribe: formData.get('subscribe') === 'true',
        ...(isTest ? { _test: '1' } : {}),
      },
      request
    );
    // n8n also runs as the fallback when it is switched off and the CRM failed. Tests skip it.
    const n8nData =
      !isTest && (n8nLeadsEnabled() || !(await crm))
        ? await deliverToN8n({
            target: 'N8N_LEAD_WEBHOOK_URL',
            kind: 'form',
            fields,
            files,
          })
        : {};
    await crm;

    return NextResponse.json(
      {
        success: true,
        message: 'Form submitted successfully!',
        data: n8nData,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form API error:', error);

    return NextResponse.json(
      {
        success: false,
        message: 'Failed to submit form. Please try again.',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
