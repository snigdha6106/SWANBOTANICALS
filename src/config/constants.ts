// Site configuration constants
export const SITE_CONFIG = {
  // Update this URL to your production domain when deploying
  BASE_URL: process.env.NODE_ENV === 'production' 
    ? 'https://swanbotanicals.com' // Replace with actual production URL
    : 'http://localhost:8082',
  
  SITE_NAME: 'Swan Botanicals',
  SITE_DESCRIPTION: 'Nature\'s Gentle Touch - Botanical elegance and gentle care.',
} as const;

export const getCanonicalUrl = (path: string = '') => {
  return `${SITE_CONFIG.BASE_URL}${path}`;
};
