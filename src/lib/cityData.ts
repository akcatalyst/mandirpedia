// =====================================================
// CITY COORDINATES DATABASE
// =====================================================

export interface CityCoords {
  name: string;
  lat: number;
  lng: number;
  tz: number; // IST = 5.5
  state: string;
}

export const CITY_DB: CityCoords[] = [
  { name: "New Delhi", lat: 28.6139, lng: 77.2090, tz: 5.5, state: "Delhi" },
  { name: "Delhi", lat: 28.6139, lng: 77.2090, tz: 5.5, state: "Delhi" },
  { name: "Mumbai", lat: 19.0760, lng: 72.8777, tz: 5.5, state: "Maharashtra" },
  { name: "Bangalore", lat: 12.9716, lng: 77.5946, tz: 5.5, state: "Karnataka" },
  { name: "Kolkata", lat: 22.5726, lng: 88.3639, tz: 5.5, state: "West Bengal" },
  { name: "Chennai", lat: 13.0827, lng: 80.2707, tz: 5.5, state: "Tamil Nadu" },
  { name: "Hyderabad", lat: 17.3850, lng: 78.4867, tz: 5.5, state: "Telangana" },
  { name: "Pune", lat: 18.5204, lng: 73.8567, tz: 5.5, state: "Maharashtra" },
  { name: "Ahmedabad", lat: 23.0225, lng: 72.5714, tz: 5.5, state: "Gujarat" },
  { name: "Surat", lat: 21.1702, lng: 72.8311, tz: 5.5, state: "Gujarat" },
  { name: "Jaipur", lat: 26.9124, lng: 75.7873, tz: 5.5, state: "Rajasthan" },
  { name: "Lucknow", lat: 26.8467, lng: 80.9462, tz: 5.5, state: "Uttar Pradesh" },
  { name: "Kanpur", lat: 26.4499, lng: 80.3319, tz: 5.5, state: "Uttar Pradesh" },
  { name: "Nagpur", lat: 21.1458, lng: 79.0882, tz: 5.5, state: "Maharashtra" },
  { name: "Indore", lat: 22.7196, lng: 75.8577, tz: 5.5, state: "Madhya Pradesh" },
  { name: "Thane", lat: 19.2183, lng: 72.9781, tz: 5.5, state: "Maharashtra" },
  { name: "Bhopal", lat: 23.2599, lng: 77.4126, tz: 5.5, state: "Madhya Pradesh" },
  { name: "Visakhapatnam", lat: 17.6868, lng: 83.2185, tz: 5.5, state: "Andhra Pradesh" },
  { name: "Patna", lat: 25.5941, lng: 85.1376, tz: 5.5, state: "Bihar" },
  { name: "Vadodara", lat: 22.3072, lng: 73.1812, tz: 5.5, state: "Gujarat" },
  { name: "Pimpri-Chinchwad", lat: 18.6279, lng: 73.8009, tz: 5.5, state: "Maharashtra" },
  { name: "Ujjain", lat: 23.1765, lng: 75.7885, tz: 5.5, state: "Madhya Pradesh" },
  { name: "Varanasi", lat: 25.3176, lng: 82.9739, tz: 5.5, state: "Uttar Pradesh" },
  { name: "Ayodhya", lat: 26.7955, lng: 82.1944, tz: 5.5, state: "Uttar Pradesh" },
  { name: "Mathura", lat: 27.4924, lng: 77.6737, tz: 5.5, state: "Uttar Pradesh" },
  { name: "Haridwar", lat: 29.9457, lng: 78.1642, tz: 5.5, state: "Uttarakhand" },
  { name: "Rishikesh", lat: 30.0869, lng: 78.2676, tz: 5.5, state: "Uttarakhand" },
  { name: "Amritsar", lat: 31.6340, lng: 74.8723, tz: 5.5, state: "Punjab" },
  { name: "Chandigarh", lat: 30.7333, lng: 76.7794, tz: 5.5, state: "Punjab/Haryana" },
  { name: "Dehradun", lat: 30.3165, lng: 78.0322, tz: 5.5, state: "Uttarakhand" },
  { name: "Allahabad", lat: 25.4358, lng: 81.8463, tz: 5.5, state: "Uttar Pradesh" },
  { name: "Prayagraj", lat: 25.4358, lng: 81.8463, tz: 5.5, state: "Uttar Pradesh" },
  { name: "Agra", lat: 27.1767, lng: 78.0081, tz: 5.5, state: "Uttar Pradesh" },
  { name: "Gwalior", lat: 26.2183, lng: 78.1828, tz: 5.5, state: "Madhya Pradesh" },
  { name: "Jabalpur", lat: 23.1815, lng: 79.9864, tz: 5.5, state: "Madhya Pradesh" },
  { name: "Raipur", lat: 21.2514, lng: 81.6296, tz: 5.5, state: "Chhattisgarh" },
  { name: "Coimbatore", lat: 11.0168, lng: 76.9558, tz: 5.5, state: "Tamil Nadu" },
  { name: "Madurai", lat: 9.9252, lng: 78.1198, tz: 5.5, state: "Tamil Nadu" },
  { name: "Kochi", lat: 9.9312, lng: 76.2673, tz: 5.5, state: "Kerala" },
  { name: "Thiruvananthapuram", lat: 8.5241, lng: 76.9366, tz: 5.5, state: "Kerala" },
  { name: "Mangalore", lat: 12.9141, lng: 74.8560, tz: 5.5, state: "Karnataka" },
  { name: "Mysuru", lat: 12.2958, lng: 76.6394, tz: 5.5, state: "Karnataka" },
  { name: "Bhubaneswar", lat: 20.2961, lng: 85.8245, tz: 5.5, state: "Odisha" },
  { name: "Guwahati", lat: 26.1445, lng: 91.7362, tz: 5.5, state: "Assam" },
  { name: "Ranchi", lat: 23.3441, lng: 85.3096, tz: 5.5, state: "Jharkhand" },
  { name: "Dhanbad", lat: 23.7957, lng: 86.4304, tz: 5.5, state: "Jharkhand" },
  { name: "Jodhpur", lat: 26.2389, lng: 73.0243, tz: 5.5, state: "Rajasthan" },
  { name: "Kota", lat: 25.2138, lng: 75.8648, tz: 5.5, state: "Rajasthan" },
  { name: "Bikaner", lat: 28.0229, lng: 73.3119, tz: 5.5, state: "Rajasthan" },
  { name: "Udaipur", lat: 24.5854, lng: 73.7125, tz: 5.5, state: "Rajasthan" },
  { name: "Ajmer", lat: 26.4499, lng: 74.6399, tz: 5.5, state: "Rajasthan" },
  { name: "Nashik", lat: 19.9975, lng: 73.7898, tz: 5.5, state: "Maharashtra" },
  { name: "Aurangabad", lat: 19.8762, lng: 75.3433, tz: 5.5, state: "Maharashtra" },
  { name: "Tirupati", lat: 13.6288, lng: 79.4192, tz: 5.5, state: "Andhra Pradesh" },
  { name: "Vijayawada", lat: 16.5062, lng: 80.6480, tz: 5.5, state: "Andhra Pradesh" },
  { name: "Shirdi", lat: 19.7659, lng: 74.4772, tz: 5.5, state: "Maharashtra" },
];

// Find city coords by name (fuzzy match)
export function getCityCoords(cityName: string): CityCoords {
  const lower = cityName.toLowerCase();
  
  // Exact match first
  let found = CITY_DB.find(c => c.name.toLowerCase() === lower || 
    `${c.name.toLowerCase()}, ${c.state.toLowerCase()}` === lower);
  
  // Partial match
  if (!found) {
    found = CITY_DB.find(c => lower.includes(c.name.toLowerCase()) || c.name.toLowerCase().includes(lower.split(',')[0].trim()));
  }
  
  // Default to Indore if not found
  return found || { name: "Indore", lat: 22.7196, lng: 75.8577, tz: 5.5, state: "Madhya Pradesh" };
}
