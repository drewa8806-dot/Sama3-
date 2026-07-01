import { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Wind, Droplets, Sunrise, Sunset, Umbrella, Sun, Navigation, CloudRain, Cloud, CloudSnow, Zap, CloudDrizzle, MapPinned, Building2, Home } from 'lucide-react';

interface HourlyData {
  time: string[];
  temperature_2m: number[];
  relative_humidity_2m: number[];
  precipitation_probability: number[];
  precipitation: number[];
  weather_code: number[];
  wind_speed_10m: number[];
  wind_direction_10m: number[];
}

interface DailyData {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  sunrise: string[];
  sunset: string[];
  precipitation_sum: number[];
  precipitation_probability_max: number[];
  wind_speed_10m_max: number[];
  wind_direction_10m_dominant: number[];
}

interface CurrentWeather {
  temperature: number;
  windspeed: number;
  winddirection: number;
  weathercode: number;
  time: string;
}

interface WeatherData {
  latitude: number;
  longitude: number;
  timezone: string;
  current_weather: CurrentWeather;
  hourly: HourlyData;
  daily: DailyData;
  locationName?: string;
  country?: string;
}

interface PrayerTimes {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
}

interface PrayerData {
  timings: PrayerTimes;
  date: {
    readable: string;
    hijri: {
      date: string;
      month: {
        ar: string;
        en: string;
      };
      year: string;
      weekday: {
        ar: string;
      };
    };
  };
}

interface LocationSuggestion {
  place_id: number;
  display_name: string;
  name: string;
  lat: string;
  lon: string;
  type: string;
  class: string;
  addresstype: string;
  address?: {
    village?: string;
    town?: string;
    city?: string;
    county?: string;
    state?: string;
    country?: string;
  };
}

const POPULAR_CITIES = [
  { name: 'Cairo', nameAr: 'القاهرة', lat: 30.0444, lon: 31.2357 },
  { name: 'Alexandria', nameAr: 'الإسكندرية', lat: 31.2001, lon: 29.9187 },
  { name: 'Giza', nameAr: 'الجيزة', lat: 30.0131, lon: 31.2089 },
  { name: 'Aswan', nameAr: 'أسوان', lat: 24.0889, lon: 32.8998 },
  { name: 'Luxor', nameAr: 'الأقصر', lat: 25.6872, lon: 32.6396 },
  { name: 'Asyut', nameAr: 'أسيوط', lat: 27.1783, lon: 31.1859 },
  { name: 'Port Said', nameAr: 'بورسعيد', lat: 31.2653, lon: 32.3019 },
  { name: 'Suez', nameAr: 'السويس', lat: 29.9668, lon: 32.5498 },
  { name: 'Mansoura', nameAr: 'المنصورة', lat: 31.0409, lon: 31.3785 },
  { name: 'Tanta', nameAr: 'طنطا', lat: 30.7865, lon: 31.0004 },
  { name: 'Ismailia', nameAr: 'الإسماعيلية', lat: 30.5903, lon: 32.2722 },
  { name: 'Faiyum', nameAr: 'الفيوم', lat: 29.3084, lon: 30.8428 },
];

// Weather code descriptions
const getWeatherDescription = (code: number, isRTL: boolean): string => {
  const descriptions: { [key: number]: { ar: string; en: string } } = {
    0: { ar: 'سماء صافية', en: 'Clear sky' },
    1: { ar: 'صافي في الغالب', en: 'Mainly clear' },
    2: { ar: 'غائم جزئياً', en: 'Partly cloudy' },
    3: { ar: 'غائم', en: 'Overcast' },
    45: { ar: 'ضباب', en: 'Fog' },
    48: { ar: 'ضباب متجمد', en: 'Depositing rime fog' },
    51: { ar: 'رذاذ خفيف', en: 'Light drizzle' },
    53: { ar: 'رذاذ متوسط', en: 'Moderate drizzle' },
    55: { ar: 'رذاذ كثيف', en: 'Dense drizzle' },
    61: { ar: 'مطر خفيف', en: 'Slight rain' },
    63: { ar: 'مطر متوسط', en: 'Moderate rain' },
    65: { ar: 'مطر غزير', en: 'Heavy rain' },
    71: { ar: 'ثلج خفيف', en: 'Slight snow' },
    73: { ar: 'ثلج متوسط', en: 'Moderate snow' },
    75: { ar: 'ثلج كثيف', en: 'Heavy snow' },
    77: { ar: 'حبيبات ثلجية', en: 'Snow grains' },
    80: { ar: 'زخات مطر خفيفة', en: 'Slight rain showers' },
    81: { ar: 'زخات مطر متوسطة', en: 'Moderate rain showers' },
    82: { ar: 'زخات مطر عنيفة', en: 'Violent rain showers' },
    85: { ar: 'زخات ثلجية خفيفة', en: 'Slight snow showers' },
    86: { ar: 'زخات ثلجية كثيفة', en: 'Heavy snow showers' },
    95: { ar: 'عاصفة رعدية', en: 'Thunderstorm' },
    96: { ar: 'عاصفة رعدية مع برد خفيف', en: 'Thunderstorm with slight hail' },
    99: { ar: 'عاصفة رعدية مع برد كثيف', en: 'Thunderstorm with heavy hail' },
  };
  return descriptions[code]?.[isRTL ? 'ar' : 'en'] || (isRTL ? 'غير معروف' : 'Unknown');
};

const getWeatherIcon = (code: number) => {
  if (code === 0 || code === 1) return <Sun className="w-12 h-12 text-yellow-400" />;
  if (code === 2 || code === 3) return <Cloud className="w-12 h-12 text-gray-400" />;
  if (code >= 51 && code <= 67) return <CloudDrizzle className="w-12 h-12 text-blue-400" />;
  if (code >= 61 && code <= 82) return <CloudRain className="w-12 h-12 text-blue-500" />;
  if (code >= 71 && code <= 86) return <CloudSnow className="w-12 h-12 text-blue-200" />;
  if (code >= 95) return <Zap className="w-12 h-12 text-yellow-500" />;
  return <Cloud className="w-12 h-12 text-gray-400" />;
};

const getLocationIcon = (type: string, addresstype: string) => {
  if (type === 'village' || addresstype === 'village' || type === 'hamlet' || addresstype === 'hamlet') {
    return <Home className="w-4 h-4 text-green-600" />;
  } else if (type === 'city' || addresstype === 'city' || type === 'town' || addresstype === 'town') {
    return <Building2 className="w-4 h-4 text-blue-600" />;
  } else if (type === 'suburb' || addresstype === 'suburb' || type === 'neighbourhood' || addresstype === 'neighbourhood') {
    return <MapPinned className="w-4 h-4 text-orange-600" />;
  }
  return <MapPinned className="w-4 h-4 text-purple-600" />;
};

// تحويل الوقت من 24 ساعة إلى 12 ساعة
const convertTo12Hour = (time24: string, isRTL: boolean): string => {
  const [hours, minutes] = time24.split(':').map(Number);
  
  if (hours === 0) {
    return `12:${minutes.toString().padStart(2, '0')} ${isRTL ? 'ص' : 'AM'}`;
  } else if (hours < 12) {
    return `${hours}:${minutes.toString().padStart(2, '0')} ${isRTL ? 'ص' : 'AM'}`;
  } else if (hours === 12) {
    return `12:${minutes.toString().padStart(2, '0')} ${isRTL ? 'م' : 'PM'}`;
  } else {
    return `${hours - 12}:${minutes.toString().padStart(2, '0')} ${isRTL ? 'م' : 'PM'}`;
  }
};

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isRTL, setIsRTL] = useState(true);
  const [selectedDay, setSelectedDay] = useState(0);
  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);
  const [prayerTimes, setPrayerTimes] = useState<PrayerData | null>(null);
  const [nextPrayer, setNextPrayer] = useState<{ name: string; time: string; timeLeft: string } | null>(null);
  const [gettingLocation, setGettingLocation] = useState(false);

  useEffect(() => {
    fetchWeatherByCoords(30.0444, 31.2357, 'القاهرة', 'Egypt');
  }, []);

  const getCurrentLocation = () => {
    setGettingLocation(true);
    setError('');

    if (!navigator.geolocation) {
      setError(isRTL ? 'المتصفح لا يدعم تحديد الموقع' : 'Browser does not support geolocation');
      setGettingLocation(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        
        try {
          // Reverse geocoding to get location name
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&addressdetails=1&accept-language=${isRTL ? 'ar,en' : 'en,ar'}`
          );
          
          if (response.ok) {
            const data = await response.json();
            const addr = data.address;
            const locationName = addr?.hamlet || 
                                addr?.village || 
                                addr?.suburb ||
                                addr?.town || 
                                addr?.city || 
                                addr?.county ||
                                data.name ||
                                (isRTL ? 'موقعي الحالي' : 'My Location');
            const country = addr?.country || '';
            
            // Update search query to show location
            setSearchQuery(locationName);
            
            // Fetch weather for current location
            fetchWeatherByCoords(latitude, longitude, locationName, country);
          }
        } catch (err) {
          console.error('Error getting location name:', err);
          // Still fetch weather even if reverse geocoding fails
          fetchWeatherByCoords(latitude, longitude, isRTL ? 'موقعي الحالي' : 'My Location', '');
        } finally {
          setGettingLocation(false);
        }
      },
      (error) => {
        let errorMessage = '';
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = isRTL 
              ? 'تم رفض الإذن للوصول إلى الموقع. يرجى السماح بالوصول من إعدادات المتصفح.'
              : 'Location access denied. Please allow location access in browser settings.';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = isRTL 
              ? 'معلومات الموقع غير متوفرة'
              : 'Location information unavailable';
            break;
          case error.TIMEOUT:
            errorMessage = isRTL 
              ? 'انتهت مهلة طلب الموقع'
              : 'Location request timeout';
            break;
          default:
            errorMessage = isRTL 
              ? 'حدث خطأ في تحديد الموقع'
              : 'Error getting location';
        }
        setError(errorMessage);
        setGettingLocation(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  };

  // Update next prayer every minute
  useEffect(() => {
    if (prayerTimes) {
      updateNextPrayer();
      const interval = setInterval(updateNextPrayer, 60000); // Update every minute
      return () => clearInterval(interval);
    }
  }, [prayerTimes]);

  const updateNextPrayer = () => {
    if (!prayerTimes) return;

    const now = new Date();
    const prayers = [
      { name: isRTL ? 'الفجر' : 'Fajr', nameEn: 'Fajr', time: prayerTimes.timings.Fajr },
      { name: isRTL ? 'الظهر' : 'Dhuhr', nameEn: 'Dhuhr', time: prayerTimes.timings.Dhuhr },
      { name: isRTL ? 'العصر' : 'Asr', nameEn: 'Asr', time: prayerTimes.timings.Asr },
      { name: isRTL ? 'المغرب' : 'Maghrib', nameEn: 'Maghrib', time: prayerTimes.timings.Maghrib },
      { name: isRTL ? 'العشاء' : 'Isha', nameEn: 'Isha', time: prayerTimes.timings.Isha },
    ];

    for (const prayer of prayers) {
      const [hours, minutes] = prayer.time.split(':').map(Number);
      const prayerTime = new Date();
      prayerTime.setHours(hours, minutes, 0, 0);

      if (prayerTime > now) {
        const diff = prayerTime.getTime() - now.getTime();
        const hoursLeft = Math.floor(diff / (1000 * 60 * 60));
        const minutesLeft = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        
        setNextPrayer({
          name: prayer.name,
          time: prayer.time,
          timeLeft: isRTL 
            ? `${hoursLeft > 0 ? hoursLeft + ' ساعة و ' : ''}${minutesLeft} دقيقة`
            : `${hoursLeft > 0 ? hoursLeft + 'h ' : ''}${minutesLeft}m`
        });
        return;
      }
    }

    // If all prayers passed, next is Fajr tomorrow
    const [hours, minutes] = prayers[0].time.split(':').map(Number);
    const fajrTomorrow = new Date();
    fajrTomorrow.setDate(fajrTomorrow.getDate() + 1);
    fajrTomorrow.setHours(hours, minutes, 0, 0);
    
    const diff = fajrTomorrow.getTime() - now.getTime();
    const hoursLeft = Math.floor(diff / (1000 * 60 * 60));
    const minutesLeft = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    setNextPrayer({
      name: prayers[0].name,
      time: prayers[0].time,
      timeLeft: isRTL 
        ? `${hoursLeft} ساعة و ${minutesLeft} دقيقة`
        : `${hoursLeft}h ${minutesLeft}m`
    });
  };

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, []);

  const fetchSuggestions = async (query: string) => {
    if (query.length < 2) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    setSearchLoading(true);
    
    try {
      // البحث في مصر أولاً
      const egyptResponse = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)},Egypt&format=json&limit=20&addressdetails=1&accept-language=${isRTL ? 'ar,en,local' : 'en,ar,local'}&extratags=1&namedetails=1&countrycodes=eg`
      );
      
      // ثم البحث العالمي
      const globalResponse = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=10&addressdetails=1&accept-language=${isRTL ? 'ar,en,local' : 'en,ar,local'}&extratags=1&namedetails=1`
      );
      
      if (egyptResponse.ok) {
        const egyptData = await egyptResponse.json();
        const globalData = globalResponse.ok ? await globalResponse.json() : [];
        
        // دمج النتائج: مصر أولاً ثم العالم
        const combinedResults = [...egyptData];
        
        // إضافة النتائج العالمية التي ليست في مصر
        globalData.forEach((item: any) => {
          const exists = egyptData.some((eg: any) => eg.place_id === item.place_id);
          if (!exists && combinedResults.length < 30) {
            combinedResults.push(item);
          }
        });
        
        setSuggestions(combinedResults);
        setShowSuggestions(combinedResults.length > 0);
      }
    } catch (err) {
      console.error('Error fetching suggestions:', err);
    } finally {
      setSearchLoading(false);
    }
  };

  const handleSearchInputChange = (value: string) => {
    setSearchQuery(value);
    
    // Debounce the API call
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }
    
    debounceTimer.current = setTimeout(() => {
      fetchSuggestions(value);
    }, 300);
  };

  const formatLocationAddress = (suggestion: LocationSuggestion): string => {
    const parts: string[] = [];
    
    if (suggestion.address) {
      const addr = suggestion.address as any; // Extended to include all types
      
      // Add the main location name - supporting all types including hamlets and suburbs
      if (addr.hamlet) parts.push(addr.hamlet);
      else if (addr.village) parts.push(addr.village);
      else if (addr.suburb) parts.push(addr.suburb);
      else if (addr.neighbourhood) parts.push(addr.neighbourhood);
      else if (addr.town) parts.push(addr.town);
      else if (addr.city) parts.push(addr.city);
      else if (addr.municipality) parts.push(addr.municipality);
      else parts.push(suggestion.name);
      
      // Add district/county
      if (addr.county && addr.county !== parts[0]) parts.push(addr.county);
      
      // Add state/governorate/region
      if (addr.state && addr.state !== parts[0] && addr.state !== addr.county) parts.push(addr.state);
      else if (addr.region && addr.region !== parts[0]) parts.push(addr.region);
      
      // Add country
      if (addr.country) parts.push(addr.country);
    } else {
      // Fallback to display_name if no address details
      return suggestion.display_name;
    }
    
    return parts.join(isRTL ? ' ← ' : ' → ');
  };

  const handleSuggestionClick = (suggestion: LocationSuggestion) => {
    const addr = suggestion.address as any;
    const locationName = addr?.hamlet ||
                        addr?.village || 
                        addr?.suburb ||
                        addr?.neighbourhood ||
                        addr?.town || 
                        addr?.city || 
                        addr?.municipality ||
                        suggestion.name;
    const country = addr?.country || '';
    
    setSearchQuery(formatLocationAddress(suggestion));
    setShowSuggestions(false);
    fetchWeatherByCoords(
      parseFloat(suggestion.lat), 
      parseFloat(suggestion.lon), 
      locationName,
      country
    );
  };

  const searchLocation = async (query: string) => {
    try {
      // Enhanced search with multiple result types and local name support
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=5&addressdetails=1&accept-language=${isRTL ? 'ar,en,local' : 'en,ar,local'}&extratags=1&namedetails=1`
      );
      
      if (!response.ok) {
        throw new Error('فشل البحث عن الموقع - Location search failed');
      }
      
      const data = await response.json();
      
      if (data.length === 0) {
        throw new Error('الموقع غير موجود - Location not found. جرب اسماً آخر أو تأكد من الإملاء');
      }
      
      const location = data[0];
      return {
        lat: parseFloat(location.lat),
        lon: parseFloat(location.lon),
        name: location.address?.hamlet || location.address?.village || location.address?.town || location.address?.city || location.address?.suburb || location.address?.neighbourhood || location.display_name.split(',')[0],
        country: location.address?.country || location.display_name.split(',').pop()?.trim() || ''
      };
    } catch (err) {
      throw err;
    }
  };

  const fetchPrayerTimes = async (lat: number, lon: number) => {
    try {
      // Aladhan API - Free and supports worldwide locations
      const today = new Date();
      const timestamp = Math.floor(today.getTime() / 1000);
      
      const response = await fetch(
        `https://api.aladhan.com/v1/timings/${timestamp}?latitude=${lat}&longitude=${lon}&method=5`
      );
      
      if (response.ok) {
        const data = await response.json();
        if (data.data) {
          setPrayerTimes(data.data);
        }
      }
    } catch (err) {
      console.error('Error fetching prayer times:', err);
      // Don't show error for prayer times, just skip it
    }
  };

  const fetchWeatherByCoords = async (lat: number, lon: number, name?: string, country?: string) => {
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,precipitation,weather_code,wind_speed_10m,wind_direction_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant&timezone=auto&forecast_days=5`
      );
      
      if (!response.ok) {
        throw new Error('فشل جلب بيانات الطقس - Failed to fetch weather data');
      }
      
      const data = await response.json();
      data.locationName = name || `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`;
      data.country = country || '';
      
      setWeatherData(data);
      setSelectedDay(0);
      
      // Fetch prayer times for the location
      fetchPrayerTimes(lat, lon);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'حدث خطأ في جلب البيانات - Error fetching data');
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchWeather = async (query: string) => {
    setLoading(true);
    setError('');
    
    try {
      const location = await searchLocation(query);
      await fetchWeatherByCoords(location.lat, location.lon, location.name, location.country);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'حدث خطأ في البحث - Search error');
      setWeatherData(null);
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowSuggestions(false);
      fetchWeather(searchQuery);
    }
  };

  const getDayName = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(isRTL ? 'ar-EG' : 'en-US', { weekday: 'long' });
  };

  const getShortDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(isRTL ? 'ar-EG' : 'en-US', { month: 'short', day: 'numeric' });
  };

  const getHourlyDataForDay = (dayIndex: number) => {
    if (!weatherData) return [];
    
    const startHour = dayIndex * 24;
    const endHour = startHour + 24;
    
    const hourlyData = [];
    for (let i = startHour; i < endHour && i < weatherData.hourly.time.length; i++) {
      hourlyData.push({
        time: weatherData.hourly.time[i],
        temp: weatherData.hourly.temperature_2m[i],
        humidity: weatherData.hourly.relative_humidity_2m[i],
        precipitation_prob: weatherData.hourly.precipitation_probability[i],
        precipitation: weatherData.hourly.precipitation[i],
        weather_code: weatherData.hourly.weather_code[i],
        wind_speed: weatherData.hourly.wind_speed_10m[i],
        wind_direction: weatherData.hourly.wind_direction_10m[i],
      });
    }
    
    return hourlyData;
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="text-center mb-6 relative">
          {/* Developer Credit */}
          <div className={`absolute top-0 ${isRTL ? 'left-0' : 'right-0'} bg-white/20 backdrop-blur-md px-4 py-2 rounded-lg shadow-lg hidden md:block`}>
            <p className="text-white text-sm font-semibold">
              {isRTL ? '💻 تم الإنشاء بواسطة' : '💻 Created by'}
            </p>
            <p className="text-white text-lg font-bold">Youssef Mahmoud</p>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-3 drop-shadow-2xl">
            {isRTL ? '☁️ سماء' : '☁️ Sama'}
          </h1>
          <p className="text-2xl md:text-3xl text-white/95 font-semibold mb-2">
            {isRTL ? 'تطبيق الطقس العالمي الشامل' : 'Complete Global Weather App'}
          </p>
          <p className="text-white/90 text-lg">
            {isRTL ? 'توقعات 5 أيام لجميع المدن والقرى في العالم 🌐' : '5-Day Forecast for All Cities & Towns Worldwide 🌐'}
          </p>
          
          {/* Mobile Developer Credit */}
          <div className="md:hidden mt-3 bg-white/20 backdrop-blur-md px-4 py-2 rounded-lg shadow-lg inline-block">
            <p className="text-white text-xs">
              {isRTL ? '💻 تم الإنشاء بواسطة' : '💻 Created by'} <span className="font-bold">Youssef Mahmoud</span>
            </p>
          </div>

          <button
            onClick={() => setIsRTL(!isRTL)}
            className="mt-4 px-6 py-2 bg-white/20 hover:bg-white/30 text-white rounded-full transition-colors backdrop-blur-sm font-semibold shadow-lg"
          >
            {isRTL ? 'English' : 'العربية'}
          </button>
        </div>

        {/* Search Bar with Autocomplete */}
        <form onSubmit={handleSearch} className="max-w-3xl mx-auto mb-6">
          <div className="relative" ref={searchRef}>
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchInputChange(e.target.value)}
                  onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
                  placeholder={isRTL ? 'ابحث بأي لغة: القاهرة، ببا، Cairo، المنيا، أسيوط، أي قرية أو مدينة في العالم...' : 'Search in any language: Cairo, Beba, القاهرة, Minya, Asyut, any village or city worldwide...'}
                  className={`w-full px-6 py-4 ${isRTL ? 'pr-14' : 'pl-14'} rounded-2xl text-lg shadow-2xl focus:outline-none focus:ring-4 focus:ring-white/50`}
                />
                <button
                  type="submit"
                  className={`absolute ${isRTL ? 'right-2' : 'left-2'} top-1/2 -translate-y-1/2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white p-3 rounded-xl transition-all shadow-lg`}
                >
                  <Search className="w-5 h-5" />
                </button>
                {searchLoading && (
                  <div className={`absolute ${isRTL ? 'left-4' : 'right-4'} top-1/2 -translate-y-1/2`}>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-blue-600 border-t-transparent"></div>
                  </div>
                )}
              </div>

            {/* Autocomplete Suggestions */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute z-50 w-full mt-2 bg-white rounded-2xl shadow-2xl max-h-96 overflow-y-auto border-2 border-blue-200">
                <div className="p-2">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-2 rounded-lg mb-2">
                    <p className="text-sm font-bold">
                      {isRTL ? `🔍 ${suggestions.length} نتيجة متاحة - اختر من القائمة` : `🔍 ${suggestions.length} results available - Choose from list`}
                    </p>
                  </div>
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion.place_id}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="w-full text-right hover:bg-blue-50 p-3 rounded-xl transition-colors flex items-start gap-3 group"
                    >
                      <div className="mt-1">
                        {getLocationIcon(suggestion.type, suggestion.addresstype)}
                      </div>
                      <div className="flex-1 text-left">
                        <p className="font-semibold text-gray-800 group-hover:text-blue-600 text-sm">
                          {(() => {
                            const addr = suggestion.address as any;
                            return addr?.hamlet || addr?.village || addr?.suburb || addr?.neighbourhood || addr?.town || addr?.city || suggestion.name;
                          })()}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {formatLocationAddress(suggestion)}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          📍 {parseFloat(suggestion.lat).toFixed(4)}°, {parseFloat(suggestion.lon).toFixed(4)}°
                        </p>
                      </div>
                      <div className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full mt-1 flex-shrink-0">
                        {suggestion.type === 'hamlet' || suggestion.addresstype === 'hamlet' ? (isRTL ? 'عزبة' : 'Hamlet') :
                         suggestion.type === 'village' || suggestion.addresstype === 'village' ? (isRTL ? 'قرية' : 'Village') :
                         suggestion.type === 'suburb' || suggestion.addresstype === 'suburb' ? (isRTL ? 'ضاحية' : 'Suburb') :
                         suggestion.type === 'neighbourhood' || suggestion.addresstype === 'neighbourhood' ? (isRTL ? 'حي' : 'Area') :
                         suggestion.type === 'town' || suggestion.addresstype === 'town' ? (isRTL ? 'بلدة' : 'Town') :
                         suggestion.type === 'city' || suggestion.addresstype === 'city' ? (isRTL ? 'مدينة' : 'City') :
                         (isRTL ? 'موقع' : 'Place')}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <p className="text-white/80 text-sm text-center mt-2">
            {isRTL ? '✨ ابدأ الكتابة للبحث عن أي مدينة أو قرية في مصر أو العالم' : '✨ Start typing to search any city or village in Egypt or worldwide'}
          </p>
        </form>

        {/* Current Location - Big Button First */}
        <div className="max-w-4xl mx-auto mb-8">
          <button
            onClick={getCurrentLocation}
            disabled={gettingLocation}
            className="w-full bg-gradient-to-r from-green-500 via-teal-500 to-blue-600 hover:from-green-600 hover:via-teal-600 hover:to-blue-700 disabled:from-gray-500 disabled:to-gray-600 text-white py-6 px-8 rounded-3xl shadow-2xl transition-all transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed"
          >
            {gettingLocation ? (
              <div className="flex items-center justify-center gap-4">
                <div className="animate-spin rounded-full h-8 w-8 border-4 border-white border-t-transparent"></div>
                <span className="text-2xl font-bold">
                  {isRTL ? 'جاري تحديد موقعك...' : 'Locating your position...'}
                </span>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-4">
                <MapPin className="w-10 h-10" />
                <div className="text-center">
                  <p className="text-3xl font-bold mb-1">
                    {isRTL ? '📍 موقعي الحالي' : '📍 My Current Location'}
                  </p>
                  <p className="text-sm opacity-90">
                    {isRTL ? 'اضغط للحصول على الطقس ومواقيت الصلاة في موقعك الآن' : 'Click to get weather & prayer times at your location'}
                  </p>
                </div>
              </div>
            )}
          </button>
        </div>

        {/* Popular Cities - Simple */}
        <div className="max-w-6xl mx-auto mb-6">
          <h2 className="text-xl font-bold text-white mb-3 text-center">
            {isRTL ? '🇪🇬 مدن مصرية شهيرة' : '🇪🇬 Popular Egyptian Cities'}
          </h2>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {POPULAR_CITIES.map((city) => (
              <button
                key={city.name}
                onClick={() => fetchWeatherByCoords(city.lat, city.lon, city.name, 'Egypt')}
                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-3 py-2 rounded-lg transition-all transform hover:scale-105 text-sm font-medium shadow-lg"
              >
                {isRTL ? city.nameAr : city.name}
              </button>
            ))}
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center text-white text-xl">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-white border-t-transparent"></div>
            <p className="mt-4 font-semibold">{isRTL ? 'جاري البحث والتحميل...' : 'Searching and loading...'}</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="max-w-2xl mx-auto bg-gradient-to-r from-red-500 to-pink-600 text-white px-6 py-5 rounded-2xl shadow-2xl backdrop-blur-sm">
            <p className="font-bold text-xl mb-2">❌ {error}</p>
            <div className="bg-white/20 p-3 rounded-lg mt-3">
              <p className="text-sm font-semibold mb-2">
                {isRTL ? '💡 نصائح للبحث:' : '💡 Search Tips:'}
              </p>
              <ul className="text-sm text-left space-y-1">
                <li>{isRTL ? '✓ جرّب كتابة الاسم بطريقة أخرى' : '✓ Try writing the name differently'}</li>
                <li>{isRTL ? '✓ استخدم الاسم بالعربية أو الإنجليزية' : '✓ Use the name in Arabic or English'}</li>
                <li>{isRTL ? '✓ تأكد من الإملاء الصحيح' : '✓ Check the spelling'}</li>
                <li>{isRTL ? '✓ جرّب اسم المحافظة أو المركز' : '✓ Try the governorate or district name'}</li>
                <li>{isRTL ? '✓ استخدم الاقتراحات التلقائية أثناء الكتابة' : '✓ Use autocomplete suggestions while typing'}</li>
              </ul>
            </div>
          </div>
        )}

        {/* Weather Display */}
        {weatherData && !loading && (
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Current Weather Card */}
            <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-6 h-6" />
                      <h2 className="text-3xl md:text-4xl font-bold">{weatherData.locationName}</h2>
                    </div>
                    <p className="text-lg opacity-90">{weatherData.country}</p>
                    <p className="text-sm opacity-75 mt-1">
                      📍 {weatherData.latitude.toFixed(4)}°, {weatherData.longitude.toFixed(4)}°
                    </p>
                    <p className="text-sm opacity-75">
                      🕐 {new Date(weatherData.current_weather.time).toLocaleString(isRTL ? 'ar-EG' : 'en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                    <p className="text-sm opacity-75 mt-1">
                      ⏰ {isRTL ? 'المنطقة الزمنية:' : 'Timezone:'} {weatherData.timezone}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      {getWeatherIcon(weatherData.current_weather.weathercode)}
                      <p className="text-lg mt-2">{getWeatherDescription(weatherData.current_weather.weathercode, isRTL)}</p>
                    </div>
                    <div className="text-center">
                      <div className="text-7xl md:text-8xl font-bold">
                        {Math.round(weatherData.current_weather.temperature)}°
                      </div>
                      <p className="text-lg opacity-75 mt-2">
                        {isRTL ? 'الحرارة الحالية' : 'Current Temp'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Current Details Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl shadow-md">
                  <div className="flex items-center gap-2 text-blue-600 mb-2">
                    <Wind className="w-5 h-5" />
                    <span className="font-semibold text-sm">{isRTL ? 'سرعة الرياح' : 'Wind Speed'}</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-800">{Math.round(weatherData.current_weather.windspeed)}</p>
                  <p className="text-xs text-gray-600">km/h</p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl shadow-md">
                  <div className="flex items-center gap-2 text-purple-600 mb-2">
                    <Navigation className="w-5 h-5" />
                    <span className="font-semibold text-sm">{isRTL ? 'اتجاه الرياح' : 'Wind Direction'}</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-800">{Math.round(weatherData.current_weather.winddirection)}°</p>
                  <p className="text-xs text-gray-600">{isRTL ? 'درجة' : 'degrees'}</p>
                </div>

                <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 p-4 rounded-xl shadow-md">
                  <div className="flex items-center gap-2 text-cyan-600 mb-2">
                    <Sun className="w-5 h-5" />
                    <span className="font-semibold text-sm">{isRTL ? 'رمز الطقس' : 'Weather Code'}</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-800">{weatherData.current_weather.weathercode}</p>
                  <p className="text-xs text-gray-600">WMO</p>
                </div>
              </div>
            </div>

            {/* Prayer Times Card */}
            {prayerTimes && (
              <div className="bg-gradient-to-br from-green-500 via-teal-500 to-blue-600 rounded-3xl shadow-2xl overflow-hidden text-white">
                <div className="bg-white/10 backdrop-blur-md p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-3xl font-bold mb-1">
                        {isRTL ? '🕌 مواقيت الصلاة' : '🕌 Prayer Times'}
                      </h3>
                      <p className="text-sm opacity-90">
                        {isRTL 
                          ? `${prayerTimes.date.hijri.weekday.ar} ${prayerTimes.date.hijri.date} ${prayerTimes.date.hijri.month.ar} ${prayerTimes.date.hijri.year} هـ` 
                          : prayerTimes.date.readable}
                      </p>
                    </div>
                    {nextPrayer && (
                      <div className="text-right bg-white/20 backdrop-blur-sm px-4 py-3 rounded-xl">
                        <p className="text-sm opacity-90">
                          {isRTL ? 'الصلاة القادمة' : 'Next Prayer'}
                        </p>
                        <p className="text-2xl font-bold">{nextPrayer.name}</p>
                        <p className="text-xl font-bold">{convertTo12Hour(nextPrayer.time, isRTL)}</p>
                        <p className="text-xs opacity-75">
                          {isRTL ? 'بعد' : 'in'} {nextPrayer.timeLeft}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    {/* Fajr */}
                    <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl text-center hover:bg-white/30 transition-all">
                      <p className="text-sm opacity-90 mb-1">{isRTL ? 'الفجر' : 'Fajr'}</p>
                      <p className="text-2xl font-bold">{convertTo12Hour(prayerTimes.timings.Fajr, isRTL)}</p>
                      <p className="text-xs opacity-75 mt-1">🌅</p>
                    </div>

                    {/* Dhuhr */}
                    <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl text-center hover:bg-white/30 transition-all">
                      <p className="text-sm opacity-90 mb-1">{isRTL ? 'الظهر' : 'Dhuhr'}</p>
                      <p className="text-2xl font-bold">{convertTo12Hour(prayerTimes.timings.Dhuhr, isRTL)}</p>
                      <p className="text-xs opacity-75 mt-1">☀️</p>
                    </div>

                    {/* Asr */}
                    <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl text-center hover:bg-white/30 transition-all">
                      <p className="text-sm opacity-90 mb-1">{isRTL ? 'العصر' : 'Asr'}</p>
                      <p className="text-2xl font-bold">{convertTo12Hour(prayerTimes.timings.Asr, isRTL)}</p>
                      <p className="text-xs opacity-75 mt-1">🌤️</p>
                    </div>

                    {/* Maghrib */}
                    <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl text-center hover:bg-white/30 transition-all">
                      <p className="text-sm opacity-90 mb-1">{isRTL ? 'المغرب' : 'Maghrib'}</p>
                      <p className="text-2xl font-bold">{convertTo12Hour(prayerTimes.timings.Maghrib, isRTL)}</p>
                      <p className="text-xs opacity-75 mt-1">🌇</p>
                    </div>

                    {/* Isha */}
                    <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl text-center hover:bg-white/30 transition-all">
                      <p className="text-sm opacity-90 mb-1">{isRTL ? 'العشاء' : 'Isha'}</p>
                      <p className="text-2xl font-bold">{convertTo12Hour(prayerTimes.timings.Isha, isRTL)}</p>
                      <p className="text-xs opacity-75 mt-1">🌙</p>
                    </div>
                  </div>

                  {/* Sunrise (for reference) */}
                  <div className="mt-4 bg-yellow-500/30 backdrop-blur-sm p-3 rounded-xl text-center">
                    <p className="text-sm">
                      {isRTL ? '🌄 الشروق:' : '🌄 Sunrise:'} 
                      <span className="font-bold ml-2 mr-2">{convertTo12Hour(prayerTimes.timings.Sunrise, isRTL)}</span>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* 5-Day Forecast */}
            <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-4">
                <h3 className="text-2xl font-bold text-center">
                  {isRTL ? '📅 توقعات الخمسة أيام القادمة' : '📅 5-Day Forecast'}
                </h3>
              </div>

              {/* Day Tabs */}
              <div className="flex overflow-x-auto gap-2 p-4 bg-gray-50">
                {weatherData.daily.time.map((date, index) => (
                  <button
                    key={date}
                    onClick={() => setSelectedDay(index)}
                    className={`flex-shrink-0 px-6 py-4 rounded-xl transition-all font-semibold ${
                      selectedDay === index
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105'
                        : 'bg-white hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    <div className="text-center">
                      <p className="text-sm mb-1">{getDayName(date)}</p>
                      <p className="text-xs opacity-75">{getShortDate(date)}</p>
                      <div className="my-2">
                        {getWeatherIcon(weatherData.daily.weather_code[index])}
                      </div>
                      <p className="text-lg font-bold text-red-500">{Math.round(weatherData.daily.temperature_2m_max[index])}°</p>
                      <p className="text-sm opacity-75 text-blue-500">{Math.round(weatherData.daily.temperature_2m_min[index])}°</p>
                    </div>
                  </button>
                ))}
              </div>

              {/* Selected Day Details */}
              <div className="p-6 space-y-6">
                {/* Day Summary */}
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Left: Main Info */}
                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-2xl">
                    <h4 className="text-xl font-bold text-gray-800 mb-4">
                      {isRTL ? '📊 معلومات اليوم' : '📊 Day Information'}
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">{isRTL ? 'الحالة:' : 'Condition:'}</span>
                        <span className="font-semibold text-gray-800">{getWeatherDescription(weatherData.daily.weather_code[selectedDay], isRTL)}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">{isRTL ? 'أعلى درجة حرارة:' : 'Max Temp:'}</span>
                        <span className="font-semibold text-red-600 text-xl">{Math.round(weatherData.daily.temperature_2m_max[selectedDay])}°C</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">{isRTL ? 'أدنى درجة حرارة:' : 'Min Temp:'}</span>
                        <span className="font-semibold text-blue-600 text-xl">{Math.round(weatherData.daily.temperature_2m_min[selectedDay])}°C</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 flex items-center gap-1">
                          <Umbrella className="w-4 h-4" />
                          {isRTL ? 'احتمال المطر:' : 'Chance of Rain:'}
                        </span>
                        <span className="font-semibold text-blue-600">{weatherData.daily.precipitation_probability_max[selectedDay]}%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">{isRTL ? 'كمية الأمطار:' : 'Precipitation:'}</span>
                        <span className="font-semibold text-gray-800">{weatherData.daily.precipitation_sum[selectedDay].toFixed(1)} mm</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 flex items-center gap-1">
                          <Wind className="w-4 h-4" />
                          {isRTL ? 'أقصى سرعة رياح:' : 'Max Wind Speed:'}
                        </span>
                        <span className="font-semibold text-gray-800">{Math.round(weatherData.daily.wind_speed_10m_max[selectedDay])} km/h</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 flex items-center gap-1">
                          <Navigation className="w-4 h-4" />
                          {isRTL ? 'اتجاه الرياح:' : 'Wind Direction:'}
                        </span>
                        <span className="font-semibold text-gray-800">{Math.round(weatherData.daily.wind_direction_10m_dominant[selectedDay])}°</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Astronomy */}
                  <div className="bg-gradient-to-br from-orange-50 to-pink-50 p-6 rounded-2xl">
                    <h4 className="text-xl font-bold text-gray-800 mb-4">
                      {isRTL ? '🌅 معلومات فلكية' : '🌅 Astronomy'}
                    </h4>
                    <div className="space-y-4">
                      <div className="bg-white p-4 rounded-xl shadow-sm">
                        <div className="flex items-center gap-3 mb-2">
                          <Sunrise className="w-8 h-8 text-orange-500" />
                          <div>
                            <p className="text-sm text-gray-600">{isRTL ? 'شروق الشمس' : 'Sunrise'}</p>
                            <p className="text-xl font-bold text-gray-800">
                              {new Date(weatherData.daily.sunrise[selectedDay]).toLocaleTimeString(isRTL ? 'ar-EG' : 'en-US', { hour: '2-digit', minute: '2-digit' })}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-white p-4 rounded-xl shadow-sm">
                        <div className="flex items-center gap-3 mb-2">
                          <Sunset className="w-8 h-8 text-orange-600" />
                          <div>
                            <p className="text-sm text-gray-600">{isRTL ? 'غروب الشمس' : 'Sunset'}</p>
                            <p className="text-xl font-bold text-gray-800">
                              {new Date(weatherData.daily.sunset[selectedDay]).toLocaleTimeString(isRTL ? 'ar-EG' : 'en-US', { hour: '2-digit', minute: '2-digit' })}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 rounded-xl shadow-sm">
                        <p className="text-sm mb-1">{isRTL ? '☀️ طول النهار' : '☀️ Daylight Duration'}</p>
                        <p className="text-2xl font-bold">
                          {(() => {
                            const sunrise = new Date(weatherData.daily.sunrise[selectedDay]);
                            const sunset = new Date(weatherData.daily.sunset[selectedDay]);
                            const diff = (sunset.getTime() - sunrise.getTime()) / 1000 / 60 / 60;
                            const hours = Math.floor(diff);
                            const minutes = Math.round((diff - hours) * 60);
                            return `${hours}${isRTL ? ' ساعة و ' : 'h '}${minutes}${isRTL ? ' دقيقة' : 'm'}`;
                          })()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hourly Forecast */}
                <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-6 rounded-2xl">
                  <h4 className="text-xl font-bold text-gray-800 mb-4">
                    {isRTL ? '⏰ توقعات كل ساعة (24 ساعة)' : '⏰ Hourly Forecast (24 Hours)'}
                  </h4>
                  <div className="overflow-x-auto">
                    <div className="flex gap-3 pb-4">
                      {getHourlyDataForDay(selectedDay).map((hour, index) => {
                        const hourTime = new Date(hour.time);
                        const hourNum = hourTime.getHours();
                        const isMorning = hourNum >= 5 && hourNum < 12;
                        const isAfternoon = hourNum >= 12 && hourNum < 18;
                        const isEvening = hourNum >= 18 && hourNum < 22;
                        
                        let bgColor = 'from-blue-100 to-blue-200';
                        let label = '';
                        
                        if (isMorning) {
                          bgColor = 'from-yellow-100 to-orange-200';
                          label = isRTL ? '☀️ صباح' : '☀️ Morning';
                        } else if (isAfternoon) {
                          bgColor = 'from-orange-100 to-red-200';
                          label = isRTL ? '🌞 ظهر' : '🌞 Afternoon';
                        } else if (isEvening) {
                          bgColor = 'from-purple-100 to-pink-200';
                          label = isRTL ? '🌆 مساء' : '🌆 Evening';
                        } else {
                          bgColor = 'from-indigo-100 to-purple-200';
                          label = isRTL ? '🌙 ليل' : '🌙 Night';
                        }
                        
                        return (
                          <div
                            key={index}
                            className={`flex-shrink-0 w-32 bg-gradient-to-br ${bgColor} p-4 rounded-xl shadow-md text-center`}
                          >
                            <p className="text-xs font-semibold text-gray-700 mb-1">{label}</p>
                            <p className="text-sm font-bold text-gray-800 mb-2">
                              {hourTime.toLocaleTimeString(isRTL ? 'ar-EG' : 'en-US', { hour: '2-digit', minute: '2-digit' })}
                            </p>
                            <div className="flex justify-center mb-2">
                              {getWeatherIcon(hour.weather_code)}
                            </div>
                            <p className="text-2xl font-bold text-gray-900 my-2">{Math.round(hour.temp)}°</p>
                            <p className="text-xs text-gray-700 mb-2">{getWeatherDescription(hour.weather_code, isRTL)}</p>
                            <div className="space-y-1 text-xs text-gray-600">
                              <div className="flex items-center justify-center gap-1">
                                <Wind className="w-3 h-3" />
                                <span>{Math.round(hour.wind_speed)} km/h</span>
                              </div>
                              <div className="flex items-center justify-center gap-1">
                                <Droplets className="w-3 h-3" />
                                <span>{hour.humidity}%</span>
                              </div>
                              <div className="flex items-center justify-center gap-1">
                                <Umbrella className="w-3 h-3" />
                                <span>{hour.precipitation_prob}%</span>
                              </div>
                              {hour.precipitation > 0 && (
                                <div className="flex items-center justify-center gap-1">
                                  <CloudRain className="w-3 h-3" />
                                  <span>{hour.precipitation.toFixed(1)} mm</span>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Info Box */}
            <div className="bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 text-white p-6 rounded-2xl shadow-2xl">
              <h3 className="text-3xl font-bold mb-4 text-center">
                {isRTL ? '🌟 سماء - تطبيق شامل للطقس ومواقيت الصلاة!' : '🌟 Sama - Complete Weather & Prayer Times App!'}
              </h3>
              <div className="grid md:grid-cols-4 gap-4 text-sm mb-4">
                <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl">
                  <p className="font-bold mb-2 text-lg">{isRTL ? '☁️ طقس دقيق' : '☁️ Accurate Weather'}</p>
                  <p>{isRTL ? 'توقعات 5 أيام مع تفاصيل كل ساعة' : '5-day forecasts with hourly details'}</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl">
                  <p className="font-bold mb-2 text-lg">{isRTL ? '🕌 مواقيت الصلاة' : '🕌 Prayer Times'}</p>
                  <p>{isRTL ? 'مواقيت دقيقة لجميع أنحاء العالم' : 'Accurate timings for worldwide locations'}</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl">
                  <p className="font-bold mb-2 text-lg">{isRTL ? '🔍 بحث ذكي' : '🔍 Smart Search'}</p>
                  <p>{isRTL ? 'كل قرية ومدينة على الخريطة!' : 'Every village and city on map!'}</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl">
                  <p className="font-bold mb-2 text-lg">{isRTL ? '🌍 تغطية عالمية' : '🌍 Global Coverage'}</p>
                  <p>{isRTL ? 'ملايين المدن في كل الدول!' : 'Millions of cities worldwide!'}</p>
                </div>
              </div>
              <div className="bg-white/30 backdrop-blur-md p-4 rounded-xl">
                <p className="font-bold mb-2 text-center text-xl">
                  {isRTL ? '✨ الطقس + مواقيت الصلاة لكل مكان!' : '✨ Weather + Prayer Times for Every Place!'}
                </p>
                <p className="text-center text-sm opacity-90 mb-2">
                  {isRTL 
                    ? 'قاعدة بيانات OpenStreetMap تحتوي على ملايين المواقع من كل أنحاء العالم - جميعها مدعومة في تطبيق سماء!' 
                    : 'OpenStreetMap database contains millions of locations worldwide - all supported in Sama app!'}
                </p>
                <p className="text-center text-sm font-semibold bg-white/20 p-2 rounded-lg">
                  {isRTL 
                    ? '🕌 مواقيت الصلاة متوفرة لجميع دول العالم بدقة عالية من Aladhan API' 
                    : '🕌 Prayer times available for all countries with high accuracy from Aladhan API'}
                </p>
              </div>
              <div className="mt-4 text-center">
                <p className="font-bold mb-3 text-xl">
                  {isRTL ? '🔥 جرب البحث عن أي مكان:' : '🔥 Try searching for any place:'}
                </p>
                <div className="grid md:grid-cols-2 gap-3 mb-3">
                  <div className="bg-white/20 p-3 rounded-lg">
                    <p className="font-bold text-sm mb-1">{isRTL ? '🇪🇬 مصر:' : '🇪🇬 Egypt:'}</p>
                    <p className="text-xs">
                      {isRTL 
                        ? 'ببا، سمسطا، الواسطى، إهناسيا، ميت غمر، دكرنس، منفلوط، أبنوب، ديروط، البدرشين، الفشن، العياط' 
                        : 'Beba, Samasta, Al Wasta, Ihnasya, Mit Ghamr, Dekernes, Manfalut, Abnoub, Dairut, Al Badrashein, Fashn, Ayat'}
                    </p>
                  </div>
                  <div className="bg-white/20 p-3 rounded-lg">
                    <p className="font-bold text-sm mb-1">{isRTL ? '🕌 مدن إسلامية:' : '🕌 Islamic Cities:'}</p>
                    <p className="text-xs">
                      {isRTL 
                        ? 'مكة، المدينة، القدس، دمشق، بغداد، إسطنبول، القاهرة، الرياض، الدوحة، مسقط' 
                        : 'Mecca, Medina, Jerusalem, Damascus, Baghdad, Istanbul, Cairo, Riyadh, Doha, Muscat'}
                    </p>
                  </div>
                </div>
                <p className="text-sm opacity-90 font-bold bg-white/20 p-2 rounded-lg">
                  {isRTL 
                    ? '🌍 + مواقيت الصلاة الدقيقة لكل مكان في العالم!' 
                    : '🌍 + Accurate prayer times for every place worldwide!'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-8 text-white/90 space-y-3">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 max-w-2xl mx-auto">
            <p className="text-lg font-bold mb-2">
              {isRTL ? '☁️ سماء - Sama' : '☁️ Sama - سماء'}
            </p>
            <p className="text-sm">
              {isRTL 
                ? '🌍 البيانات من OpenStreetMap & Open-Meteo | يدعم جميع المدن والقرى مع اقتراحات ذكية!' 
                : '🌍 Data from OpenStreetMap & Open-Meteo | Supports all cities and villages with smart suggestions!'}
            </p>
          </div>
          <div className="bg-gradient-to-r from-purple-500/30 to-pink-500/30 backdrop-blur-md rounded-xl p-3 max-w-md mx-auto">
            <p className="text-sm font-semibold">
              {isRTL ? '💻 تم التطوير والإنشاء بواسطة' : '💻 Developed and Created by'}
            </p>
            <p className="text-xl font-bold mt-1">Youssef Mahmoud</p>
            <p className="text-xs mt-1 opacity-80">
              {isRTL ? '© 2024 جميع الحقوق محفوظة' : '© 2024 All Rights Reserved'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
