export const profile = {
  name: 'Ahmed Wageeh',
  professionalTitle: 'Software Engineer',
  /** File in public/; use with import.meta.env.BASE_URL in the UI */
  photo: 'images/ahmed-wageeh.jpg',
  email: 'ahmedberbesh59@gmail.com',
  /**
   * Optional: free inbox at https://web3forms.com — when set, the contact form sends email
   * without opening the visitor's mail app. Use this OR `email` (mailto fallback).
   */
  web3formsAccessKey: '' as string,
  /** International format, digits only. Leave empty to hide the WhatsApp button. */
  whatsapp: '201125164538' as string,
  github: 'https://github.com/ahmedwageehberbesh',
  linkedin: 'https://www.linkedin.com/in/ahmed-wageeh-berbesh',
  location: 'Al Qalyubiyah, Egypt',
  cvFileName: 'Ahmed-Wageeh-CV.pdf',
  /** Public path segment; use with import.meta.env.BASE_URL in the UI */
  cvPath: 'cv/Ahmed-Wageeh-CV.pdf',
} as const;