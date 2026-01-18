# API Configuration Guide

## 🔑 API Key Setup

Your Google API key has been added to the project. Here's how to use it:

### Files Created

1. **`.env.local`** - Local environment file with your API key (DO NOT COMMIT)
2. **`src/config/api.ts`** - API configuration module
3. **`src/services/googleServices.ts`** - Google API services

### Environment Variables

Your API key is stored in `.env.local`:

```env
VITE_GOOGLE_API_KEY=AIzaSyB6SfAs8c8vQvE4vOgtkEZ1EQiNcjqQtFo
```

### Using the API Key

#### Import the Configuration

```typescript
import { API_CONFIG, getGoogleAPIKey } from '@/config/api';

// Get the API key
const apiKey = getGoogleAPIKey();

// Or access directly
console.log(API_CONFIG.GOOGLE_API_KEY);
```

#### Use Google Services

```typescript
import { initializeGoogleMaps, getPlacesSuggestions } from '@/services/googleServices';

// Initialize Google Maps
initializeGoogleMaps();

// Get place suggestions
const suggestions = await getPlacesSuggestions('New York');
```

### Security Best Practices

⚠️ **IMPORTANT:**

1. **Never commit `.env.local` to git** - It contains your private API key
2. **Use `.env.example` for templates** - Only commit the example file
3. **Restrict your API key** - In Google Cloud Console:
   - Go to APIs & Services → Credentials
   - Click on your API key
   - Add restrictions (HTTP referrers, APIs)
   - Set usage limits

### Available API Key Functions

#### `getGoogleAPIKey()`
Returns your Google API key. Throws error if not configured.

```typescript
const key = getGoogleAPIKey();
```

#### `getAPIURL()`
Returns the API base URL.

```typescript
const url = getAPIURL();
```

#### `verifyAPIConfig()`
Checks if all required configurations are present.

```typescript
const isValid = verifyAPIConfig();
```

#### `verifyGoogleAPIKey()`
Async function to verify the API key is valid.

```typescript
const isValid = await verifyGoogleAPIKey();
```

### Using in Components

#### Example: Add to MedoMarketplace Component

```tsx
import React, { useEffect } from 'react';
import { initializeGoogleMaps } from './services/googleServices';

const MedoMarketplace = () => {
  useEffect(() => {
    // Initialize Google Maps on component mount
    initializeGoogleMaps();
  }, []);

  return (
    // Your component JSX
  );
};

export default MedoMarketplace;
```

### API Key Capabilities

Your Google API key can be used for:

✅ **Google Maps**
- Static maps
- Map visualization
- Geocoding

✅ **Google Places**
- Autocomplete suggestions
- Place details
- Place search

✅ **Google Geocoding**
- Address to coordinates
- Coordinates to address

### Troubleshooting

#### API Key Not Found
```
Error: Google API Key is not configured
```
**Solution:** Make sure `.env.local` exists and contains your API key

#### Invalid API Key
```
Error: The provided API key is invalid
```
**Solution:** Check that the API key is correct and enabled in Google Cloud Console

#### API Quota Exceeded
```
Error: You have exceeded your quota
```
**Solution:** Check your usage limits in Google Cloud Console

### Environment Files Reference

**`.env.example`** (Committed to git)
```env
VITE_GOOGLE_API_KEY=your_google_api_key_here
```

**`.env.local`** (NOT committed - local only)
```env
VITE_GOOGLE_API_KEY=AIzaSyB6SfAs8c8vQvE4vOgtkEZ1EQiNcjqQtFo
```

**`.gitignore`** (Already configured)
```
.env.local
.env
```

### Related Files

- **Configuration:** `src/config/api.ts`
- **Services:** `src/services/googleServices.ts`
- **Constants:** `src/constants/index.ts`
- **Types:** `src/types/index.ts`

### Next Steps

1. Verify your API key is working:
   ```bash
   npm run dev
   ```

2. Check browser console for verification messages

3. Start using Google APIs in your components

4. Implement features that use the API key

### For More Information

- [Google Cloud Console](https://console.cloud.google.com)
- [Google Maps API Docs](https://developers.google.com/maps)
- [Google Places API Docs](https://developers.google.com/maps/documentation/places)
- [Vite Environment Variables](https://vitejs.dev/guide/env-and-mode.html)

---

**API Key Status:** ✅ Configured  
**Date:** January 18, 2026  
**Version:** 1.0.0
