export interface City {
  name: string;
  state: string;
  country: string;
  lat: number;
  lon: number;
  timezone: string;
}

export const POPULAR_CITIES: City[] = [
  // Top Gujarat & Western India
  { name: 'Surat', state: 'Gujarat', country: 'India', lat: 21.2095, lon: 72.8317, timezone: 'Asia/Kolkata' },
  { name: 'Ahmedabad', state: 'Gujarat', country: 'India', lat: 23.0225, lon: 72.5714, timezone: 'Asia/Kolkata' },
  { name: 'Vadodara', state: 'Gujarat', country: 'India', lat: 22.3072, lon: 73.1812, timezone: 'Asia/Kolkata' },
  { name: 'Rajkot', state: 'Gujarat', country: 'India', lat: 22.3039, lon: 70.8022, timezone: 'Asia/Kolkata' },
  { name: 'Bhavnagar', state: 'Gujarat', country: 'India', lat: 21.7645, lon: 72.1519, timezone: 'Asia/Kolkata' },
  { name: 'Jamnagar', state: 'Gujarat', country: 'India', lat: 22.4707, lon: 70.0577, timezone: 'Asia/Kolkata' },
  { name: 'Gandhinagar', state: 'Gujarat', country: 'India', lat: 23.2156, lon: 72.6369, timezone: 'Asia/Kolkata' },
  { name: 'Junagadh', state: 'Gujarat', country: 'India', lat: 21.5222, lon: 70.4579, timezone: 'Asia/Kolkata' },
  { name: 'Navsari', state: 'Gujarat', country: 'India', lat: 20.9467, lon: 72.9520, timezone: 'Asia/Kolkata' },
  { name: 'Valsad', state: 'Gujarat', country: 'India', lat: 20.5992, lon: 72.9342, timezone: 'Asia/Kolkata' },
  { name: 'Bharuch', state: 'Gujarat', country: 'India', lat: 21.7051, lon: 72.9959, timezone: 'Asia/Kolkata' },
  { name: 'Anand', state: 'Gujarat', country: 'India', lat: 22.5645, lon: 72.9289, timezone: 'Asia/Kolkata' },

  // Metros & Major Indian Cities
  { name: 'Mumbai', state: 'Maharashtra', country: 'India', lat: 19.0760, lon: 72.8777, timezone: 'Asia/Kolkata' },
  { name: 'Pune', state: 'Maharashtra', country: 'India', lat: 18.5204, lon: 73.8567, timezone: 'Asia/Kolkata' },
  { name: 'Nagpur', state: 'Maharashtra', country: 'India', lat: 21.1458, lon: 79.0882, timezone: 'Asia/Kolkata' },
  { name: 'Nashik', state: 'Maharashtra', country: 'India', lat: 19.9975, lon: 73.7898, timezone: 'Asia/Kolkata' },
  { name: 'Thane', state: 'Maharashtra', country: 'India', lat: 19.2183, lon: 72.9781, timezone: 'Asia/Kolkata' },
  { name: 'Navi Mumbai', state: 'Maharashtra', country: 'India', lat: 19.0330, lon: 73.0297, timezone: 'Asia/Kolkata' },
  { name: 'Aurangabad', state: 'Maharashtra', country: 'India', lat: 19.8762, lon: 75.3433, timezone: 'Asia/Kolkata' },
  { name: 'Kolhapur', state: 'Maharashtra', country: 'India', lat: 16.7050, lon: 74.2433, timezone: 'Asia/Kolkata' },

  { name: 'Delhi', state: 'Delhi', country: 'India', lat: 28.6139, lon: 77.2090, timezone: 'Asia/Kolkata' },
  { name: 'New Delhi', state: 'Delhi', country: 'India', lat: 28.6139, lon: 77.2090, timezone: 'Asia/Kolkata' },
  { name: 'Noida', state: 'Uttar Pradesh', country: 'India', lat: 28.5355, lon: 77.3910, timezone: 'Asia/Kolkata' },
  { name: 'Gurugram', state: 'Haryana', country: 'India', lat: 28.4595, lon: 77.0266, timezone: 'Asia/Kolkata' },
  { name: 'Faridabad', state: 'Haryana', country: 'India', lat: 28.4089, lon: 77.3178, timezone: 'Asia/Kolkata' },
  { name: 'Ghaziabad', state: 'Uttar Pradesh', country: 'India', lat: 28.6692, lon: 77.4538, timezone: 'Asia/Kolkata' },

  { name: 'Bengaluru', state: 'Karnataka', country: 'India', lat: 12.9716, lon: 77.5946, timezone: 'Asia/Kolkata' },
  { name: 'Mysuru', state: 'Karnataka', country: 'India', lat: 12.2958, lon: 76.6394, timezone: 'Asia/Kolkata' },
  { name: 'Hubli', state: 'Karnataka', country: 'India', lat: 15.3647, lon: 75.1240, timezone: 'Asia/Kolkata' },
  { name: 'Mangaluru', state: 'Karnataka', country: 'India', lat: 12.9141, lon: 74.8560, timezone: 'Asia/Kolkata' },

  { name: 'Hyderabad', state: 'Telangana', country: 'India', lat: 17.3850, lon: 78.4867, timezone: 'Asia/Kolkata' },
  { name: 'Warangal', state: 'Telangana', country: 'India', lat: 17.9689, lon: 79.5941, timezone: 'Asia/Kolkata' },

  { name: 'Chennai', state: 'Tamil Nadu', country: 'India', lat: 13.0827, lon: 80.2707, timezone: 'Asia/Kolkata' },
  { name: 'Coimbatore', state: 'Tamil Nadu', country: 'India', lat: 11.0168, lon: 76.9558, timezone: 'Asia/Kolkata' },
  { name: 'Madurai', state: 'Tamil Nadu', country: 'India', lat: 9.9252, lon: 78.1198, timezone: 'Asia/Kolkata' },
  { name: 'Salem', state: 'Tamil Nadu', country: 'India', lat: 11.6643, lon: 78.1460, timezone: 'Asia/Kolkata' },
  { name: 'Tiruchirappalli', state: 'Tamil Nadu', country: 'India', lat: 10.7905, lon: 78.7047, timezone: 'Asia/Kolkata' },

  { name: 'Kolkata', state: 'West Bengal', country: 'India', lat: 22.5726, lon: 88.3639, timezone: 'Asia/Kolkata' },
  { name: 'Howrah', state: 'West Bengal', country: 'India', lat: 22.5958, lon: 88.2636, timezone: 'Asia/Kolkata' },
  { name: 'Siliguri', state: 'West Bengal', country: 'India', lat: 26.7271, lon: 88.3953, timezone: 'Asia/Kolkata' },
  { name: 'Durgapur', state: 'West Bengal', country: 'India', lat: 23.5204, lon: 87.3119, timezone: 'Asia/Kolkata' },

  { name: 'Jaipur', state: 'Rajasthan', country: 'India', lat: 26.9124, lon: 75.7873, timezone: 'Asia/Kolkata' },
  { name: 'Jodhpur', state: 'Rajasthan', country: 'India', lat: 26.2389, lon: 73.0243, timezone: 'Asia/Kolkata' },
  { name: 'Udaipur', state: 'Rajasthan', country: 'India', lat: 24.5854, lon: 73.7125, timezone: 'Asia/Kolkata' },
  { name: 'Kota', state: 'Rajasthan', country: 'India', lat: 25.2138, lon: 75.8648, timezone: 'Asia/Kolkata' },
  { name: 'Bikaner', state: 'Rajasthan', country: 'India', lat: 28.0229, lon: 73.3119, timezone: 'Asia/Kolkata' },
  { name: 'Ajmer', state: 'Rajasthan', country: 'India', lat: 26.4499, lon: 74.6399, timezone: 'Asia/Kolkata' },

  { name: 'Lucknow', state: 'Uttar Pradesh', country: 'India', lat: 26.8467, lon: 80.9462, timezone: 'Asia/Kolkata' },
  { name: 'Kanpur', state: 'Uttar Pradesh', country: 'India', lat: 26.4499, lon: 80.3319, timezone: 'Asia/Kolkata' },
  { name: 'Varanasi', state: 'Uttar Pradesh', country: 'India', lat: 25.3176, lon: 82.9739, timezone: 'Asia/Kolkata' },
  { name: 'Agra', state: 'Uttar Pradesh', country: 'India', lat: 27.1767, lon: 78.0081, timezone: 'Asia/Kolkata' },
  { name: 'Prayagraj', state: 'Uttar Pradesh', country: 'India', lat: 25.4358, lon: 81.8463, timezone: 'Asia/Kolkata' },
  { name: 'Meerut', state: 'Uttar Pradesh', country: 'India', lat: 28.9845, lon: 77.7064, timezone: 'Asia/Kolkata' },
  { name: 'Gorakhpur', state: 'Uttar Pradesh', country: 'India', lat: 26.7606, lon: 83.3732, timezone: 'Asia/Kolkata' },
  { name: 'Bareilly', state: 'Uttar Pradesh', country: 'India', lat: 28.3670, lon: 79.4304, timezone: 'Asia/Kolkata' },
  { name: 'Mathura', state: 'Uttar Pradesh', country: 'India', lat: 27.4924, lon: 77.6737, timezone: 'Asia/Kolkata' },
  { name: 'Ayodhya', state: 'Uttar Pradesh', country: 'India', lat: 26.7922, lon: 82.1998, timezone: 'Asia/Kolkata' },

  { name: 'Bhopal', state: 'Madhya Pradesh', country: 'India', lat: 23.2599, lon: 77.4126, timezone: 'Asia/Kolkata' },
  { name: 'Indore', state: 'Madhya Pradesh', country: 'India', lat: 22.7196, lon: 75.8577, timezone: 'Asia/Kolkata' },
  { name: 'Gwalior', state: 'Madhya Pradesh', country: 'India', lat: 26.2183, lon: 78.1828, timezone: 'Asia/Kolkata' },
  { name: 'Jabalpur', state: 'Madhya Pradesh', country: 'India', lat: 23.1815, lon: 79.9864, timezone: 'Asia/Kolkata' },
  { name: 'Ujjain', state: 'Madhya Pradesh', country: 'India', lat: 23.1765, lon: 75.7885, timezone: 'Asia/Kolkata' },

  { name: 'Patna', state: 'Bihar', country: 'India', lat: 25.5941, lon: 85.1376, timezone: 'Asia/Kolkata' },
  { name: 'Gaya', state: 'Bihar', country: 'India', lat: 24.7914, lon: 85.0002, timezone: 'Asia/Kolkata' },

  { name: 'Chandigarh', state: 'Punjab/Haryana', country: 'India', lat: 30.7333, lon: 76.7794, timezone: 'Asia/Kolkata' },
  { name: 'Ludhiana', state: 'Punjab', country: 'India', lat: 30.9010, lon: 75.8573, timezone: 'Asia/Kolkata' },
  { name: 'Amritsar', state: 'Punjab', country: 'India', lat: 31.6340, lon: 74.8723, timezone: 'Asia/Kolkata' },
  { name: 'Jalandhar', state: 'Punjab', country: 'India', lat: 31.3260, lon: 75.5762, timezone: 'Asia/Kolkata' },

  { name: 'Kochi', state: 'Kerala', country: 'India', lat: 9.9312, lon: 76.2673, timezone: 'Asia/Kolkata' },
  { name: 'Thiruvananthapuram', state: 'Kerala', country: 'India', lat: 8.5241, lon: 76.9366, timezone: 'Asia/Kolkata' },
  { name: 'Kozhikode', state: 'Kerala', country: 'India', lat: 11.2588, lon: 75.7804, timezone: 'Asia/Kolkata' },

  { name: 'Visakhapatnam', state: 'Andhra Pradesh', country: 'India', lat: 17.6868, lon: 83.2185, timezone: 'Asia/Kolkata' },
  { name: 'Vijayawada', state: 'Andhra Pradesh', country: 'India', lat: 16.5062, lon: 80.6480, timezone: 'Asia/Kolkata' },
  { name: 'Tirupati', state: 'Andhra Pradesh', country: 'India', lat: 13.6288, lon: 79.4192, timezone: 'Asia/Kolkata' },

  { name: 'Bhubaneswar', state: 'Odisha', country: 'India', lat: 20.2961, lon: 85.8245, timezone: 'Asia/Kolkata' },
  { name: 'Cuttack', state: 'Odisha', country: 'India', lat: 20.4625, lon: 85.8830, timezone: 'Asia/Kolkata' },
  { name: 'Puri', state: 'Odisha', country: 'India', lat: 19.8135, lon: 85.8312, timezone: 'Asia/Kolkata' },

  { name: 'Ranchi', state: 'Jharkhand', country: 'India', lat: 23.3441, lon: 85.3096, timezone: 'Asia/Kolkata' },
  { name: 'Jamshedpur', state: 'Jharkhand', country: 'India', lat: 22.8046, lon: 86.2029, timezone: 'Asia/Kolkata' },

  { name: 'Raipur', state: 'Chhattisgarh', country: 'India', lat: 21.2514, lon: 81.6296, timezone: 'Asia/Kolkata' },
  { name: 'Guwahati', state: 'Assam', country: 'India', lat: 26.1445, lon: 91.7362, timezone: 'Asia/Kolkata' },
  { name: 'Dehradun', state: 'Uttarakhand', country: 'India', lat: 30.3165, lon: 78.0322, timezone: 'Asia/Kolkata' },
  { name: 'Haridwar', state: 'Uttarakhand', country: 'India', lat: 29.9457, lon: 78.1642, timezone: 'Asia/Kolkata' },
  { name: 'Rishikesh', state: 'Uttarakhand', country: 'India', lat: 30.0869, lon: 78.2676, timezone: 'Asia/Kolkata' },
  { name: 'Shimla', state: 'Himachal Pradesh', country: 'India', lat: 31.1048, lon: 77.1734, timezone: 'Asia/Kolkata' },
  { name: 'Srinagar', state: 'Jammu & Kashmir', country: 'India', lat: 34.0837, lon: 74.7973, timezone: 'Asia/Kolkata' },
  { name: 'Jammu', state: 'Jammu & Kashmir', country: 'India', lat: 32.7266, lon: 74.8570, timezone: 'Asia/Kolkata' },
  { name: 'Goa', state: 'Goa', country: 'India', lat: 15.2993, lon: 74.1240, timezone: 'Asia/Kolkata' },

  // Major Global Cities
  { name: 'London', state: 'England', country: 'United Kingdom', lat: 51.5074, lon: -0.1278, timezone: 'Europe/London' },
  { name: 'New York', state: 'New York', country: 'United States', lat: 40.7128, lon: -74.0060, timezone: 'America/New_York' },
  { name: 'San Francisco', state: 'California', country: 'United States', lat: 37.7749, lon: -122.4194, timezone: 'America/Los_Angeles' },
  { name: 'Los Angeles', state: 'California', country: 'United States', lat: 34.0522, lon: -118.2437, timezone: 'America/Los_Angeles' },
  { name: 'Chicago', state: 'Illinois', country: 'United States', lat: 41.8781, lon: -87.6298, timezone: 'America/Chicago' },
  { name: 'Dallas', state: 'Texas', country: 'United States', lat: 32.7767, lon: -96.7970, timezone: 'America/Chicago' },
  { name: 'Toronto', state: 'Ontario', country: 'Canada', lat: 43.6532, lon: -79.3832, timezone: 'America/Toronto' },
  { name: 'Vancouver', state: 'BC', country: 'Canada', lat: 49.2827, lon: -123.1207, timezone: 'America/Vancouver' },
  { name: 'Dubai', state: 'Dubai', country: 'UAE', lat: 25.2048, lon: 55.2708, timezone: 'Asia/Dubai' },
  { name: 'Abu Dhabi', state: 'Abu Dhabi', country: 'UAE', lat: 24.4539, lon: 54.3773, timezone: 'Asia/Dubai' },
  { name: 'Singapore', state: 'Singapore', country: 'Singapore', lat: 1.3521, lon: 103.8198, timezone: 'Asia/Singapore' },
  { name: 'Bangkok', state: 'Bangkok', country: 'Thailand', lat: 13.7563, lon: 100.5018, timezone: 'Asia/Bangkok' },
  { name: 'Kuala Lumpur', state: 'Federal Territory', country: 'Malaysia', lat: 3.1390, lon: 101.6869, timezone: 'Asia/Kuala_Lumpur' },
  { name: 'Sydney', state: 'NSW', country: 'Australia', lat: -33.8688, lon: 151.2093, timezone: 'Australia/Sydney' },
  { name: 'Melbourne', state: 'Victoria', country: 'Australia', lat: -37.8136, lon: 144.9631, timezone: 'Australia/Melbourne' },
  { name: 'Tokyo', state: 'Tokyo', country: 'Japan', lat: 35.6762, lon: 139.6503, timezone: 'Asia/Tokyo' },
  { name: 'Paris', state: 'Ile-de-France', country: 'France', lat: 48.8566, lon: 2.3522, timezone: 'Europe/Paris' },
  { name: 'Berlin', state: 'Berlin', country: 'Germany', lat: 52.5200, lon: 13.4050, timezone: 'Europe/Berlin' },
  { name: 'Kathmandu', state: 'Bagmati', country: 'Nepal', lat: 27.7172, lon: 85.3240, timezone: 'Asia/Kathmandu' },
  { name: 'Colombo', state: 'Western', country: 'Sri Lanka', lat: 6.9271, lon: 79.8612, timezone: 'Asia/Colombo' },
  { name: 'Dhaka', state: 'Dhaka', country: 'Bangladesh', lat: 23.8103, lon: 90.4125, timezone: 'Asia/Dhaka' },
];

export function findCityOrFallback(search: string): City {
  const trimmed = search.trim().toLowerCase();
  if (!trimmed) {
    // Default to Surat if empty
    return POPULAR_CITIES[0];
  }
  const match = POPULAR_CITIES.find(
    c => c.name.toLowerCase() === trimmed ||
         c.name.toLowerCase().startsWith(trimmed) ||
         `${c.name}, ${c.state}`.toLowerCase().includes(trimmed)
  );
  if (match) return match;

  // Graceful fallback for any custom city name so validation NEVER fails
  return {
    name: search.trim(),
    state: 'Gujarat',
    country: 'India',
    lat: 21.2095, // Default Surat
    lon: 72.8317,
    timezone: 'Asia/Kolkata',
  };
}
