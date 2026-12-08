/**
 * Central Portfolio Configuration
 * -------------------------------
 * Edit this single file to replace placeholder images, video links,
 * email, WhatsApp number, and social media URLs.
 */
export const portfolioConfig = {
  owner: {
    nameEn: 'Abu Said',
    nameBn: 'আবু সাঈদ',
    locationEn: 'Dhaka, Bangladesh',
    locationBn: 'ঢাকা, বাংলাদেশ',
  },

  /**
   * Media Paths (stored in /public/images/)
   * Replace the SVG files with your own JPG, PNG, or WebP files
   * and update the filename below if the extension changes.
   */
  media: {
    personalLogo:
      'https://res.cloudinary.com/qxtowaym/image/upload/v1791381289/ChatGPT_Image_Sep_30_2026_07_09_08_AM.png',
    profilePhoto:
      'https://res.cloudinary.com/qxtowaym/image/upload/v1791381289/ChatGPT_Image_Sep_30_2026_07_09_08_AM.png',
    project01Image: '/images/project-01-ilmbridge.svg',
    project02Image: '/images/project-02-video-01.svg',
    project03Image: '/images/project-03-video-02.svg',
  },

  /**
   * Project Links
   * Paste your original Google Drive share URLs for the AI video samples below.
   */
  projects: {
    ilmBridgeWebsiteUrl: 'https://ilmbridge.netlify.app',
    videoSample01Url: 'https://drive.google.com/file/d/1Utzf3WktWb_JM8_vuj5MPX7K4w8Wv_D3/view?usp=sharing', // Example: 'https://drive.google.com/file/d/YOUR_FILE_ID/view'
    videoSample02Url: 'https://drive.google.com/file/d/1ARf05T1iuVwnMwIuACt7SlwXoAqrI_eL/view?usp=sharing', // Example: 'https://drive.google.com/file/d/YOUR_FILE_ID/view'
  },

  /**
   * Contact Details (Editable Placeholders)
   * Leave empty until you are ready to publish your real contact information.
   */
  contact: {
    email: 'abu374716@gmail.com', // Example: 'hello@yourdomain.com'
    whatsappNumber: '+8801837823241', // Example: '+8801XXXXXXXXX'
    formspreeEndpoint: '', // Optional: 'https://formspree.io/f/YOUR_FORM_ID' (Netlify Forms is already active by default)
    socialLinks: {
      facebook: '', // Example: 'https://facebook.com/yourprofile'
      linkedin: '', // Example: 'https://linkedin.com/in/yourprofile'
      youtube: '', // Example: 'https://youtube.com/@yourchannel'
      github: '', // Example: 'https://github.com/yourusername'
    },
  },
} as const;
