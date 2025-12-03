// Use native fetch in browser, node-fetch in Node.js environment
const fetchImpl = typeof window !== 'undefined' ? window.fetch : require('node-fetch');

// Safely get environment variables
function getEnvVar(key, fallback = '') {
  try {
    // For Vite
    if (typeof import.meta !== 'undefined' && import.meta.env) {
      return import.meta.env[key] || fallback;
    }
    // For Node.js/Next.js
    if (typeof process !== 'undefined' && process.env) {
      return process.env[key] || fallback;
    }
    return fallback;
  } catch (e) {
    return fallback;
  }
}

// Google Analytics 4 Configuration
const MEASUREMENT_ID = getEnvVar('VITE_GA_MEASUREMENT_ID') || getEnvVar('REACT_APP_GA_MEASUREMENT_ID') || '';
const API_SECRET = getEnvVar('VITE_GA_API_SECRET') || getEnvVar('REACT_APP_GA_API_SECRET') || '';
const GA_ENDPOINT = MEASUREMENT_ID && API_SECRET ? `https://www.google-analytics.com/mp/collect?measurement_id=${MEASUREMENT_ID}&api_secret=${API_SECRET}` : '';

/**
 * Generate a unique client ID for tracking
 * @returns {string} Unique client ID
 */
function generateClientId() {
  return `${Date.now()}.${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Get or create client ID from localStorage
 * @returns {string} Client ID
 */
function getClientId() {
  if (typeof window !== 'undefined') {
    let clientId = localStorage.getItem('ga_client_id');
    if (!clientId) {
      clientId = generateClientId();
      localStorage.setItem('ga_client_id', clientId);
    }
    return clientId;
  }
  return generateClientId();
}

/**
 * Send analytics event to Google Analytics 4
 * @param {string} eventName - Name of the event (e.g., 'page_view', 'login')
 * @param {Object} params - Event parameters
 * @param {string} clientId - Optional client ID
 */
export async function sendAnalyticsEvent(eventName, params = {}, clientId = null) {
  try {
    // Skip analytics if no measurement ID or API secret is configured
    if (!MEASUREMENT_ID || !API_SECRET || !GA_ENDPOINT) {
      console.log(`📊 Analytics: ${eventName} (skipped - not configured)`);
      return;
    }

    const finalClientId = clientId || getClientId();
    
    const eventData = {
      client_id: finalClientId,
      events: [
        {
          name: eventName,
          params: {
            ...params,
            timestamp_micros: Date.now() * 1000
          }
        }
      ]
    };

    const response = await fetchImpl(GA_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(eventData)
    });

    if (response.ok) {
      console.log(`✅ Analytics event '${eventName}' sent successfully`);
    } else {
      console.warn(`⚠️ Analytics event failed: ${response.status}`);
    }
  } catch (error) {
    // Silently handle analytics errors to not break the app
    console.log(`📊 Analytics: ${eventName} (network error - skipped)`);
    // Return successfully to prevent breaking the app flow
    return Promise.resolve();
  }
}

/**
 * Track page view
 * @param {string} pageTitle - Title of the page
 * @param {string} pagePath - Path of the page
 * @param {string} pageLocation - Full URL of the page
 */
export function trackPageView(pageTitle, pagePath, pageLocation = window?.location?.href) {
  sendAnalyticsEvent('page_view', {
    page_title: pageTitle,
    page_path: pagePath,
    page_location: pageLocation
  });
}

/**
 * Track user login
 * @param {string} method - Login method (e.g., 'email', 'google')
 * @param {string} userRole - User role (e.g., 'student', 'staff', 'admin')
 */
export function trackLogin(method = 'email', userRole = 'unknown') {
  sendAnalyticsEvent('login', {
    method: method,
    user_role: userRole
  });
}

/**
 * Track user logout
 */
export function trackLogout() {
  sendAnalyticsEvent('logout');
}

/**
 * Track user registration
 * @param {string} method - Registration method
 * @param {string} userRole - User role
 */
export function trackSignUp(method = 'email', userRole = 'student') {
  sendAnalyticsEvent('sign_up', {
    method: method,
    user_role: userRole
  });
}

/**
 * Track custom events
 * @param {string} eventName - Custom event name
 * @param {Object} customParams - Custom parameters
 */
export function trackCustomEvent(eventName, customParams = {}) {
  sendAnalyticsEvent(eventName, customParams);
}

/**
 * Track attendance scan
 * @param {string} scanType - Type of scan (e.g., 'check_in', 'check_out')
 * @param {boolean} success - Whether scan was successful
 */
export function trackAttendanceScan(scanType, success = true) {
  sendAnalyticsEvent('attendance_scan', {
    scan_type: scanType,
    success: success
  });
}

/**
 * Track message sent
 * @param {string} messageType - Type of message (e.g., 'text', 'image')
 */
export function trackMessageSent(messageType = 'text') {
  sendAnalyticsEvent('message_sent', {
    message_type: messageType
  });
}

export default {
  sendAnalyticsEvent,
  trackPageView,
  trackLogin,
  trackLogout,
  trackSignUp,
  trackCustomEvent,
  trackAttendanceScan,
  trackMessageSent
};