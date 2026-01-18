/**
 * API Configuration
 * Environment variables for API keys and endpoints
 */

export const API_CONFIG = {
  // Google API Key
  GOOGLE_API_KEY: import.meta.env.VITE_GOOGLE_API_KEY || '',
  
  // API Endpoints
  API_URL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  
  // WhatsApp Configuration
  WHATSAPP_PHONE: import.meta.env.VITE_WHATSAPP_PHONE || '2348001234567',
  WHATSAPP_MESSAGE_PREFIX: import.meta.env.VITE_WHATSAPP_MESSAGE_PREFIX || 'Hello Medo Stores!',
  
  // App Configuration
  APP_NAME: import.meta.env.VITE_APP_NAME || 'Medo Stores',
  APP_VERSION: import.meta.env.VITE_APP_VERSION || '1.0.0',
};

/**
 * Verify that required API keys are configured
 */
export const verifyAPIConfig = (): boolean => {
  if (!API_CONFIG.GOOGLE_API_KEY) {
    console.warn('⚠️ Google API Key is not configured. Please set VITE_GOOGLE_API_KEY in .env.local');
  }
  
  if (!API_CONFIG.API_URL) {
    console.warn('⚠️ API URL is not configured. Please set VITE_API_URL in .env.local');
  }
  
  return !!(API_CONFIG.GOOGLE_API_KEY && API_CONFIG.API_URL);
};

/**
 * Get Google API Key
 */
export const getGoogleAPIKey = (): string => {
  if (!API_CONFIG.GOOGLE_API_KEY) {
    throw new Error('Google API Key is not configured');
  }
  return API_CONFIG.GOOGLE_API_KEY;
};

/**
 * Get API URL
 */
export const getAPIURL = (): string => {
  return API_CONFIG.API_URL;
};
