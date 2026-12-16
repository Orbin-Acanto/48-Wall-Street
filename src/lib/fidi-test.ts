// A page opened with ?fidi_test=1 sends test submissions: FiDi CRM stores them as tests and n8n is skipped.
export const isFidiTest = () =>
  typeof window !== 'undefined' &&
  new URLSearchParams(window.location.search).get('fidi_test') === '1';
