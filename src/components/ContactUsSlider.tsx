'use client';

import { FormDataType } from '@/types';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import { track } from '@vercel/analytics';
import { isFidiTest } from '@/lib/fidi-test';
import SubscribeCheckbox from './SubscribeCheckbox';

const ContactUsSlider: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const MAX_FILE_SIZE = 20 * 1024 * 1024;
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  const formStartTimeRef = useRef<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState<FormDataType>({
    fullName: '',
    company: '',
    phone: '',
    email: '',
    eventStartDate: '',
    eventStartHour: '01',
    eventStartMinute: '00',
    eventStartPeriod: 'AM',
    eventType: '',
    numberOfGuests: '',
    howDidYouHear: '',
    message: '',
    robotCheck: false,
    attachments: [],
    page: pathname || '/',
    website: '',
    subscribe: true,
    additionalDates: '',
  });

  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const incomingFiles = Array.from(files);
    const validFiles: File[] = [];
    let hasTooLargeFile = false;

    incomingFiles.forEach((file) => {
      if (file.size <= MAX_FILE_SIZE) {
        validFiles.push(file);
      } else {
        hasTooLargeFile = true;
      }
    });

    if (hasTooLargeFile) {
      setSubmitStatus({
        type: 'error',
        message: 'Each attachment must be 20MB or smaller.',
      });

      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }

      setFormData((prev) => ({ ...prev, attachments: [] }));
    }

    if (validFiles.length > 0) {
      setFormData((prev) => ({
        ...prev,
        attachments: [...(prev.attachments || []), ...validFiles],
      }));
    }
  };

  const removeFile = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      attachments: prev.attachments?.filter((_, i) => i !== index) || [],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus(null);
    setIsSubmitting(true);

    if (!formData.fullName || !formData.email) {
      setSubmitStatus({
        type: 'error',
        message: 'Please fill in all required fields (Name and Email)',
      });
      setIsSubmitting(false);
      return;
    }

    if (!recaptchaToken) {
      setSubmitStatus({
        type: 'error',
        message: 'Please complete the reCAPTCHA verification',
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const formDataToSend = new FormData();

      Object.keys(formData).forEach((key) => {
        if (key !== 'attachments') {
          formDataToSend.append(
            key,
            formData[key as keyof FormDataType] as string
          );
        }
      });
      formDataToSend.set('page', pathname || '/');
      formDataToSend.set('recaptchaToken', recaptchaToken);
      if (isFidiTest()) formDataToSend.set('_test', '1');

      if (formStartTimeRef.current) {
        formDataToSend.set('formStartedAt', String(formStartTimeRef.current));
      }

      if (formData.attachments && formData.attachments.length > 0) {
        formData.attachments.forEach((file) => {
          formDataToSend.append('attachments', file);
        });
      }

      const response = await fetch('/api/contact-form', {
        method: 'POST',
        body: formDataToSend,
      });

      const result = await response.json();

      if (result.success && result.data) {
        track('lead_submitted', { form: 'contact_slider', page: pathname });
        setSubmitStatus({
          type: 'success',
          message:
            result.message ||
            'Thank you for your inquiry! We will get back to you shortly.',
        });

        recaptchaRef.current?.reset();
        setRecaptchaToken(null);

        setFormData({
          fullName: '',
          company: '',
          phone: '',
          email: '',
          eventStartDate: '',
          eventStartHour: '01',
          eventStartMinute: '00',
          eventStartPeriod: 'AM',
          eventType: '',
          numberOfGuests: '',
          howDidYouHear: '',
          message: '',
          robotCheck: false,
          attachments: [],
          page: pathname || '/',
          website: '',
          subscribe: true,
          additionalDates: '',
        });

        router.push('/thank-you');
      } else {
        setSubmitStatus({
          type: 'error',
          message:
            result.message ||
            'Failed to submit form. Please try again or contact us directly.',
        });

        recaptchaRef.current?.reset();
        setRecaptchaToken(null);
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus({
        type: 'error',
        message:
          'Failed to submit form. Please try again or contact us directly.',
      });
      recaptchaRef.current?.reset();
      setRecaptchaToken(null);
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleForm = () => {
    const nextOpen = !isOpen;
    setIsOpen(nextOpen);
    if (nextOpen) {
      formStartTimeRef.current = Date.now();
    }
  };

  const handleRecaptchaChange = (token: string | null) => {
    setRecaptchaToken(token);
  };

  useEffect(() => {
    if (!formStartTimeRef.current) {
      formStartTimeRef.current = Date.now();
    }
  }, []);

  if (pathname === '/about/customize-plan' || pathname === '/thank-you')
    return null;
  // Keep shared brochure links (/b/[slug]) minimal: brochure + navbar + footer.
  if (pathname?.startsWith('/b/')) return null;
  // Staff tools and client signing stay distraction-free.
  if (pathname?.startsWith('/admin') || pathname?.startsWith('/sign'))
    return null;

  return (
    <>
      <button
        onClick={toggleForm}
        className="bg-primary font-secondary hover:bg-primary/80 fixed top-1/2 left-0 z-50 -translate-y-1/2 cursor-pointer px-4 py-2.5 text-sm font-semibold tracking-widest text-white uppercase shadow-lg transition-all"
        style={{ writingMode: 'vertical-lr', textOrientation: 'mixed' }}
      >
        Enquire
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm transition-opacity duration-300"
          onClick={toggleForm}
        />
      )}

      <div
        className={`bg-whitesmoke fixed top-0 left-0 z-50 h-full w-full transform overflow-y-auto shadow-2xl transition-transform duration-500 ease-in-out md:w-[85vw] lg:w-[75vw] xl:w-[65vw] ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <button
          onClick={toggleForm}
          className="text-primary hover:text-primary absolute top-6 right-6 z-10 transition-colors"
          aria-label="Close"
        >
          <svg
            className="h-8 w-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <div className="min-h-full px-6 py-16 md:px-12 lg:px-16">
          <h2 className="text-primary font-primary mb-4 text-center text-4xl tracking-wide uppercase md:text-5xl lg:text-6xl">
            Enquire
          </h2>
          <p className="font-secondary mb-12 text-center text-sm text-gray-600 md:text-base lg:mb-16">
            Please fill out the contact form, email info@48WallNYC.com or call
            877-885-0705 to schedule a visit.
          </p>

          {submitStatus && (
            <div
              className={`mx-auto mb-6 max-w-7xl rounded-lg p-4 ${
                submitStatus.type === 'success'
                  ? 'border border-green-200 bg-green-50 text-green-800'
                  : 'border border-red-200 bg-red-50 text-red-800'
              }`}
              role="alert"
            >
              {submitStatus.message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mx-auto max-w-6xl">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-16">
              <input
                type="text"
                name="website"
                value={formData.website || ''}
                onChange={handleInputChange}
                autoComplete="off"
                tabIndex={-1}
                style={{ display: 'none' }}
              />
              <div className="text-dark-black">
                <div className="space-y-6">
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Your Full Name*"
                    className="focus:border-primary font-secondary text-dark-black w-full border-b border-gray-400 bg-transparent px-0 py-3 placeholder-gray-500 transition-colors focus:outline-none"
                  />

                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Company"
                    className="focus:border-primary font-secondary text-dark-black w-full border-b border-gray-400 bg-transparent px-0 py-3 placeholder-gray-500 transition-colors focus:outline-none"
                  />

                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Phone*"
                    className="focus:border-primary font-secondary text-dark-black w-full border-b border-gray-400 bg-transparent px-0 py-3 placeholder-gray-500 transition-colors focus:outline-none"
                  />

                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Email*"
                    className="focus:border-primary font-secondary text-dark-black w-full border-b border-gray-400 bg-transparent px-0 py-3 placeholder-gray-500 transition-colors focus:outline-none"
                  />

                  <input
                    type="text"
                    name="eventStartDate"
                    value={formData.eventStartDate}
                    onChange={handleInputChange}
                    placeholder="Event Start Date (MM/DD/YYYY)"
                    className="focus:border-primary font-secondary text-dark-black w-full border-b border-gray-400 bg-transparent px-0 py-3 placeholder-gray-500 transition-colors focus:outline-none"
                  />

                  <div className="flex gap-2">
                    <select
                      name="eventStartHour"
                      value={formData.eventStartHour}
                      onChange={handleInputChange}
                      className="focus:border-primary font-secondary text-dark-black flex-1 border-b border-gray-400 bg-transparent px-0 py-3 focus:outline-none"
                    >
                      {Array.from({ length: 12 }, (_, i) => i + 1).map(
                        (hour) => (
                          <option
                            key={hour}
                            value={hour.toString().padStart(2, '0')}
                            className="bg-white"
                          >
                            {hour.toString().padStart(2, '0')}
                          </option>
                        )
                      )}
                    </select>
                    <select
                      name="eventStartMinute"
                      value={formData.eventStartMinute}
                      onChange={handleInputChange}
                      className="focus:border-primary font-secondary text-dark-black flex-1 border-b border-gray-400 bg-transparent px-0 py-3 focus:outline-none"
                    >
                      {['00', '15', '30', '45'].map((minute) => (
                        <option
                          key={minute}
                          value={minute}
                          className="bg-white"
                        >
                          {minute}
                        </option>
                      ))}
                    </select>
                    <select
                      name="eventStartPeriod"
                      value={formData.eventStartPeriod}
                      onChange={handleInputChange}
                      className="focus:border-primary font-secondary text-dark-black flex-1 border-b border-gray-400 bg-transparent px-0 py-3 focus:outline-none"
                    >
                      <option value="AM" className="bg-white">
                        AM
                      </option>
                      <option value="PM" className="bg-white">
                        PM
                      </option>
                    </select>
                  </div>
                  <SubscribeCheckbox
                    checked={formData.subscribe ?? true}
                    onChange={(subscribe) =>
                      setFormData((prev) => ({ ...prev, subscribe }))
                    }
                    className="justify-center pt-2"
                  />
                  <div className="flex justify-center py-4">
                    <ReCAPTCHA
                      ref={recaptchaRef}
                      sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!}
                      onChange={handleRecaptchaChange}
                    />
                  </div>
                </div>
              </div>

              <div className="text-dark-black">
                <div className="space-y-6">
                  <input
                    type="text"
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleInputChange}
                    placeholder="Event Type"
                    className="focus:border-primary font-secondary text-dark-black w-full border-b border-gray-400 bg-transparent px-0 py-3 placeholder-gray-500 transition-colors focus:outline-none"
                  />

                  <input
                    type="text"
                    name="numberOfGuests"
                    value={formData.numberOfGuests}
                    onChange={handleInputChange}
                    placeholder="Number of Guests"
                    className="focus:border-primary font-secondary text-dark-black w-full border-b border-gray-400 bg-transparent px-0 py-3 placeholder-gray-500 transition-colors focus:outline-none"
                  />

                  <input
                    type="text"
                    name="howDidYouHear"
                    value={formData.howDidYouHear}
                    onChange={handleInputChange}
                    placeholder="How did you hear about us?"
                    className="focus:border-primary font-secondary text-dark-black w-full border-b border-gray-400 bg-transparent px-0 py-3 placeholder-gray-500 transition-colors focus:outline-none"
                  />

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Message"
                    rows={2}
                    className="focus:border-primary font-secondary text-dark-black w-full resize-none border-b border-gray-400 bg-transparent px-0 py-3 placeholder-gray-500 transition-colors focus:outline-none"
                  />

                  <textarea
                    name="additionalDates"
                    value={formData.additionalDates}
                    onChange={handleInputChange}
                    placeholder="Additional Dates (MM/DD/YYYY) separate multiple dates with commas"
                    rows={2}
                    className="focus:border-primary font-secondary text-dark-black w-full resize-none border-b border-gray-400 bg-transparent px-0 py-3 placeholder-gray-500 transition-colors focus:outline-none"
                  />

                  <div>
                    <input
                      type="file"
                      ref={fileInputRef}
                      multiple
                      onChange={handleFileChange}
                      className="font-secondary text-dark-black file:bg-primary file:text-dark-black hover:file:bg-primary/80 w-full text-sm file:mr-4 file:rounded file:border-0 file:px-4 file:py-2 file:text-sm file:font-semibold"
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    />

                    {formData.attachments &&
                      formData.attachments.length > 0 && (
                        <div className="mt-4 space-y-2">
                          {formData.attachments.map((file, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between rounded bg-gray-100 px-3 py-2"
                            >
                              <span className="font-secondary text-sm text-gray-700">
                                {file.name} ({(file.size / 1024).toFixed(1)} KB)
                              </span>
                              <button
                                type="button"
                                onClick={() => removeFile(index)}
                                className="text-red-600 hover:text-red-800"
                                aria-label="Remove file"
                              >
                                <svg
                                  className="h-5 w-5"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                  />
                                </svg>
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                  </div>

                  <div className="flex justify-end pt-4">
                    <button
                      type="submit"
                      disabled={!recaptchaToken || isSubmitting}
                      className="bg-primary font-secondary text-dark-black hover:bg-primary cursor-pointer px-12 py-3 font-semibold tracking-wider transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isSubmitting ? 'SUBMITTING...' : 'SUBMIT'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default ContactUsSlider;
