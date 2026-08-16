import { Capacitor } from '@capacitor/core';
import { Geolocation, Position } from '@capacitor/geolocation';
import { Device } from '@capacitor/device';
import { LocationCoordinates } from '../types';

// Check if running on native platform (Capacitor)
export const isNativePlatform = (): boolean => {
  return Capacitor.isNativePlatform();
};

// Request location permissions
export async function requestLocationPermissions(): Promise<boolean> {
  try {
    if (!isNativePlatform()) {
      // Web platform - check if geolocation is available
      if (!navigator.geolocation) {
        console.warn('Geolocation not supported on this browser');
        return false;
      }
      return true;
    }

    const permission = await Geolocation.requestPermissions();
    return permission.location === 'granted' || permission.location === 'prompt';
  } catch (error) {
    console.error('Error requesting location permissions:', error);
    return false;
  }
}

// Check if location permissions are granted
export async function checkLocationPermissions(): Promise<boolean> {
  try {
    if (!isNativePlatform()) {
      return !!navigator.geolocation;
    }

    const permission = await Geolocation.checkPermissions();
    return permission.location === 'granted';
  } catch (error) {
    console.error('Error checking location permissions:', error);
    return false;
  }
}

// Get current position
export async function getCurrentPosition(): Promise<LocationCoordinates | null> {
  try {
    if (!isNativePlatform()) {
      // Web fallback
      return await new Promise((resolve) => {
        if (!navigator.geolocation) {
          resolve(null);
          return;
        }
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            resolve({
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
              address: `${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`,
              accuracy: pos.coords.accuracy,
              timestamp: new Date().toISOString(),
            });
          },
          (err) => {
            console.error('Web geolocation error:', err);
            resolve(null);
          },
          { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
        );
      });
    }

    const position: Position = await Geolocation.getCurrentPosition({
      enableHighAccuracy: true,
      timeout: 10000,
    });

    const coords: LocationCoordinates = {
      lat: position.coords.latitude,
      lng: position.coords.longitude,
      address: `${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`,
      accuracy: position.coords.accuracy,
      timestamp: new Date().toISOString(),
    };

    // Try to reverse geocode for a better address
    const address = await reverseGeocode(coords.lat, coords.lng);
    if (address) {
      coords.address = address;
    }

    return coords;
  } catch (error) {
    console.error('Error getting current position:', error);
    return null;
  }
}

// Watch position in real-time
export function watchPosition(
  callback: (location: LocationCoordinates) => void,
  errorCallback?: (error: any) => void
): { clear: () => void } {
  let watchId: string | null = null;
  let webWatchId: number | null = null;

  if (!isNativePlatform()) {
    if (navigator.geolocation) {
      webWatchId = navigator.geolocation.watchPosition(
        (pos) => {
          callback({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
            address: `${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`,
            accuracy: pos.coords.accuracy,
            timestamp: new Date().toISOString(),
          });
        },
        (err) => {
          if (errorCallback) errorCallback(err);
        },
        { enableHighAccuracy: true, maximumAge: 5000, timeout: 15000 }
      );
    }
    return {
      clear: () => {
        if (webWatchId !== null) {
          navigator.geolocation.clearWatch(webWatchId);
        }
      },
    };
  }

  // Native platform
  const startWatch = async () => {
    try {
      watchId = await Geolocation.watchPosition(
        { enableHighAccuracy: true, timeout: 15000 },
        (position, err) => {
          if (err) {
            if (errorCallback) errorCallback(err);
            return;
          }
          if (position) {
            callback({
              lat: position.coords.latitude,
              lng: position.coords.longitude,
              address: `${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`,
              accuracy: position.coords.accuracy,
              timestamp: new Date().toISOString(),
            });
          }
        }
      );
    } catch (error) {
      if (errorCallback) errorCallback(error);
    }
  };

  startWatch();

  return {
    clear: () => {
      if (watchId) {
        Geolocation.clearWatch({ id: watchId });
      }
    },
  };
}

// Reverse geocode coordinates to address using OpenStreetMap Nominatim
export async function reverseGeocode(lat: number, lng: number): Promise<string | null> {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`
    );
    if (!response.ok) return null;
    const data = await response.json();
    if (data && data.display_name) {
      return data.display_name;
    }
    return null;
  } catch (error) {
    console.error('Reverse geocoding error:', error);
    return null;
  }
}

// Get device info
export async function getDeviceInfo() {
  try {
    if (!isNativePlatform()) {
      return {
        platform: 'web',
        model: navigator.userAgent,
        osVersion: navigator.userAgent,
      };
    }
    const info = await Device.getInfo();
    return info;
  } catch (error) {
    console.error('Error getting device info:', error);
    return null;
  }
}

// Get country code from coordinates (approximate using reverse geocode)
export async function getCountryFromLocation(lat: number, lng: number): Promise<string> {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=3&addressdetails=1`
    );
    if (!response.ok) return 'IN';
    const data = await response.json();
    if (data && data.address && data.address.country_code) {
      return data.address.country_code.toUpperCase();
    }
    return 'IN';
  } catch (error) {
    console.error('Error getting country:', error);
    return 'IN';
  }
}

// Make a phone call
export function makePhoneCall(phoneNumber: string): void {
  const cleanNumber = phoneNumber.replace(/[^+\d]/g, '');
  const telUrl = `tel:${cleanNumber}`;
  window.location.href = telUrl;
}

// Send SMS
export function sendSMS(phoneNumber: string, message: string): void {
  const cleanNumber = phoneNumber.replace(/[^+\d]/g, '');
  const smsUrl = `sms:${cleanNumber}?body=${encodeURIComponent(message)}`;
  window.location.href = smsUrl;
}

// Open Google Maps with coordinates
export function openInGoogleMaps(lat: number, lng: number): void {
  const url = `https://www.google.com/maps?q=${lat},${lng}`;
  window.open(url, '_blank');
}

// Open Apple Maps with coordinates
export function openInAppleMaps(lat: number, lng: number): void {
  const url = `http://maps.apple.com/?q=${lat},${lng}`;
  window.open(url, '_blank');
}

// Open maps based on platform
export function openInMaps(lat: number, lng: number): void {
  if (isNativePlatform()) {
    const platform = Capacitor.getPlatform();
    if (platform === 'ios') {
      openInAppleMaps(lat, lng);
    } else {
      openInGoogleMaps(lat, lng);
    }
  } else {
    openInGoogleMaps(lat, lng);
  }
}