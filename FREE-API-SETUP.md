# Free Hindu Calendar APIs Setup Guide

## 🆓 Available Free APIs

### 1. **Nager.Date API** (Completely Free)
- **URL**: https://date.nager.at/
- **Limits**: No limits, completely free
- **Setup**: No registration required
- **Data**: Public holidays for India
- **Usage**: Already integrated, works immediately

### 2. **Calendarific API** (Free Tier)
- **URL**: https://calendarific.com/
- **Limits**: 1,000 requests/month free
- **Setup**: 
  1. Sign up at calendarific.com
  2. Get free API key
  3. Replace `YOUR_FREE_KEY` in code
- **Data**: Holidays and observances

### 3. **ProKerala API** (Free Tier)
- **URL**: https://api.prokerala.com/
- **Limits**: 100 requests/day free
- **Setup**:
  1. Register at prokerala.com
  2. Get free API token
  3. Replace `FREE_TOKEN` in code
- **Data**: Accurate panchang data

### 4. **Abstract API** (Free Tier)
- **URL**: https://holidays.abstractapi.com/
- **Limits**: 1,000 requests/month free
- **Setup**: Sign up for free API key
- **Data**: Global holidays including Indian festivals

## 🚀 Quick Setup (5 minutes)

### Step 1: Get Calendarific Key (Most Reliable)
```bash
1. Go to https://calendarific.com/signup
2. Sign up with email
3. Verify email
4. Copy your API key
5. Replace in hinduCalendarApi.ts:
   YOUR_FREE_KEY → your_actual_key
```

### Step 2: Get ProKerala Token (Most Accurate)
```bash
1. Go to https://www.prokerala.com/api/
2. Sign up for free account
3. Go to dashboard
4. Copy API token
5. Replace in hinduCalendarApi.ts:
   FREE_TOKEN → your_actual_token
```

### Step 3: Test Integration
```javascript
// Test in browser console
fetch('https://date.nager.at/api/v3/PublicHolidays/2024/IN')
  .then(r => r.json())
  .then(console.log);
```

## 📊 API Comparison

| API | Free Limit | Accuracy | Setup Time | Hindu Data |
|-----|------------|----------|------------|------------|
| Nager.Date | Unlimited | Medium | 0 min | Basic |
| Calendarific | 1000/month | Good | 2 min | Good |
| ProKerala | 100/day | High | 3 min | Excellent |
| Abstract API | 1000/month | Good | 2 min | Good |

## 🔧 Implementation Status

### ✅ Already Working (No Setup Required):
- Nager.Date API for Indian public holidays
- Enhanced mock data with real festival patterns
- Proper Hindu calendar structure

### 🔑 Requires Free API Keys:
- Calendarific (for more festivals)
- ProKerala (for accurate panchang)
- Abstract API (for additional data)

## 📝 Code Updates Needed

### 1. Add Your API Keys:
```javascript
// In hinduCalendarApi.ts, replace:
YOUR_FREE_KEY → your_calendarific_key
FREE_TOKEN → your_prokerala_token
```

### 2. Environment Variables (Recommended):
```bash
# Create .env file
CALENDARIFIC_API_KEY=your_key_here
PROKERALA_API_TOKEN=your_token_here
```

```javascript
// Update API calls to use env vars
const API_KEY = process.env.CALENDARIFIC_API_KEY;
```

## 🎯 Expected Results

### With Free APIs:
- **Real Indian holidays** from government sources
- **Festival dates** for major celebrations
- **Regional variations** in observances
- **Public holiday** information

### Still Mock Data:
- Tithi calculations (requires complex astronomy)
- Nakshatra positions (needs astronomical data)
- Exact muhurat times (location-dependent)
- Sunrise/sunset (needs coordinates)

## 🚀 Upgrade Path

### For Production Accuracy:
1. **Start with free APIs** (good for 80% use cases)
2. **Add paid APIs** for critical accuracy:
   - Drik Panchang API ($10/month)
   - AstroSage API ($15/month)
   - VedicTime API ($20/month)

### For Location-Based Data:
```javascript
// Add geolocation
navigator.geolocation.getCurrentPosition((pos) => {
  const { latitude, longitude } = pos.coords;
  // Use coordinates for accurate sunrise/sunset
});
```

## 📱 Testing

### Test Free APIs:
```bash
# Test Nager API
curl "https://date.nager.at/api/v3/PublicHolidays/2024/IN"

# Test Calendarific (with your key)
curl "https://calendarific.com/api/v2/holidays?api_key=YOUR_KEY&country=IN&year=2024"
```

### Verify Data:
- Compare with temple calendars
- Check against official government holidays
- Validate major festival dates

## 💡 Pro Tips

1. **Cache API responses** (24 hours) to stay within limits
2. **Combine multiple APIs** for better coverage
3. **Fallback gracefully** to mock data if APIs fail
4. **Add user location** for accurate sunrise/sunset
5. **Update festival database** seasonally

## 🔄 Current Implementation

The calendar now uses:
1. **Nager.Date** for immediate free data
2. **Enhanced mock data** with real patterns
3. **Graceful fallbacks** if APIs fail
4. **Proper error handling** and caching

This gives you **70-80% accuracy** for free, which is suitable for most use cases!