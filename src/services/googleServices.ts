/**
 * Google Services Module
 * Handles Google API interactions (Maps, Places, etc.)
 */

import { API_CONFIG, getGoogleAPIKey } from '../config/api';

/**
 * Initialize Google Maps API
 * @returns {boolean} True if API key is available
 */
export const initializeGoogleMaps = (): boolean => {
  try {
    const apiKey = getGoogleAPIKey();
    
    // Create script tag for Google Maps API
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
    script.async = true;
    script.defer = true;
    
    document.head.appendChild(script);
    
    console.log('✅ Google Maps API initialized');
    return true;
  } catch (error) {
    console.error('❌ Failed to initialize Google Maps API:', error);
    return false;
  }
};

/**
 * Get Google Places suggestions
 * @param {string} input - User input for places
 * @returns {Promise<any[]>} Array of place suggestions
 */
export const getPlacesSuggestions = async (input: string): Promise<any[]> => {
  try {
    const apiKey = getGoogleAPIKey();
    
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${input}&key=${apiKey}`
    );
    
    const data = await response.json();
    return data.predictions || [];
  } catch (error) {
    console.error('Error fetching places suggestions:', error);
    return [];
  }
};

/**
 * Verify Google API Key
 * @returns {Promise<boolean>} True if API key is valid
 */
export const verifyGoogleAPIKey = async (): Promise<boolean> => {
  try {
    const apiKey = getGoogleAPIKey();
    
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/js/GetStaticMap?key=${apiKey}`
    );
    
    return response.ok;
  } catch (error) {
    console.error('Google API Key verification failed:', error);
    return false;
  }
};
