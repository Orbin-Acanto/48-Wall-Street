import { NextRequest, NextResponse } from 'next/server';
import { checkBotId } from 'botid/server';
import { deliverToN8n } from '@/lib/n8n-queue';
import { n8nLeadsEnabled, sendToCrm } from '@/lib/fidi-crm';
import { rfpHeadline, rfpSummary } from '@/lib/rfp-summary';

/**
 * Event RFP wizard submissions.
 *
 * Proxies to n8n server-side so the webhook URL and credentials stay out of the
 * browser bundle, matching how the contact and rental forms already work.
 */

export async function POST(request: NextRequest) {
  const verification = await checkBotId();
  if (verification.isBot) {
    return NextResponse.json(
      { success: false, message: 'Access denied' },
      { status: 403 }
    );
  }

  try {
    const body = await request.json();

    const contact = body?.eventInfo ?? {};
    if (!contact.contactName || !contact.email || !contact.phone) {
      return NextResponse.json(
        {
          success: false,
          message: 'Contact name, email and phone are required.',
        },
        { status: 400 }
      );
    }

    const { _test, subscribe, ...answers } = body;
    const isTest = _test === '1';
    const submission = { ...answers, submittedAt: new Date().toISOString() };
    // Plain fields the CRM maps on its own, a readable summary, and every answer under rfp.
    const crm = sendToCrm(
      'FIDI_CRM_RFP_KEY',
      {
        ...rfpHeadline(answers),
        message: rfpSummary(answers),
        rfp: answers,
        submittedAt: submission.submittedAt,
        subscribe: subscribe === true,
        ...(isTest ? { _test: '1' } : {}),
      },
      request
    );
    // n8n also runs as the fallback when it is switched off and the CRM failed. Tests skip it.
    if (!isTest && (n8nLeadsEnabled() || !(await crm))) {
      await deliverToN8n({
        target: 'N8N_RFP_WEBHOOK_URL',
        kind: 'json',
        body: submission,
      });
    }
    await crm;

    return NextResponse.json(
      { success: true, message: 'RFP submitted successfully!' },
      { status: 200 }
    );
  } catch (error) {
    console.error('RFP API error:', error);

    return NextResponse.json(
      {
        success: false,
        message: 'Failed to submit RFP. Please try again.',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
