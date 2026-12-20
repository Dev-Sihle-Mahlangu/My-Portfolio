// Contact details and links. Edit here only.
export const site = {
  name: 'Sihle Mahlangu',
  email: 'devotionmahlangu@gmail.com',
  github: 'https://github.com/Dev-Sihle-Mahlangu',
  linkedin: 'https://www.linkedin.com/in/sihle-mahlangu-8224832a1/',
  cv: '/Sihle_Mahlangu_CV.pdf',
  // Optional: set VITE_FORM_ENDPOINT (e.g. a Formspree URL) in .env to send the form without a mail app.
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || '',
}
export const nav = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'expertise', label: 'Technical expertise' },
  { id: 'journey', label: 'My journey' },
  { id: 'contact', label: 'Contact' },
]
