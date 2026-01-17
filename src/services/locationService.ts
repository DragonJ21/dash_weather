import { Location } from '@/types/weather.types';

// Default location (Sydney, Australia) if geolocation fails
const DEFAULT_LOCATION: Location = {
    latitude: -33.8688,
    longitude: 151.2093,
    city: 'Sydney',
    country: 'Australia',
};

export class LocationService {
    /**
     * Get user's current location using browser Geolocation API
     */
    static async getCurrentLocation(): Promise<Location> {
        return new Promise((resolve) => {
            if (!navigator.geolocation) {
                console.warn('Geolocation not supported, using default location');
                resolve(DEFAULT_LOCATION);
                return;
            }

            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const location: Location = {
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude,
                        city: 'Your Location',
                        country: '',
                    };

                    resolve(location);
                },
                (error) => {
                    console.warn('Geolocation error:', error.message);
                    console.warn('Using default location');
                    resolve(DEFAULT_LOCATION);
                },
                {
                    enableHighAccuracy: false,
                    timeout: 5000,
                    maximumAge: 300000, // 5 minutes
                }
            );
        });
    }
}
