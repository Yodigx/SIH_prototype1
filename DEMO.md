# INGRES ChatBot MVP - Demo Guide 🎯

## How to Run the Demo

### 1. Start the Server
```bash
npm start
```
You should see:
```
🌊 INGRES ChatBot server is running on http://localhost:3000
💬 Ready to assist with groundwater queries!
```

### 2. Open in Browser
Navigate to: http://localhost:3000

### 3. Try These Demo Queries

#### Quick Actions (Click the buttons)
- 📊 National Statistics
- 🚨 Over-exploited Areas  
- ✅ Safe Areas
- 🏜️ Rajasthan Status
- 🌾 Punjab Status
- 💡 Get Recommendations

#### Type These Queries:

**Status Queries:**
```
What is the groundwater status in Amber?
Show me the condition in Chomu
Groundwater situation in Bilara
What is the status in Ludhiana?
```

**Category-based Queries:**
```
Show me over-exploited areas
What are the safe areas?
List critical regions
Show me all over-exploited blocks
```

**Data Queries:**
```
What is the recharge rate in Amber?
Extraction data for Ludhiana-1
Annual recharge in Chomu
Show me extraction levels in Punjab
```

**Statistics & Recommendations:**
```
Show me groundwater statistics
Recommendations for Amber
What are the recommendations for over-exploited areas?
National overview
```

## Expected Responses

### 1. Status Query Example
**Input:** "What is the groundwater status in Amber?"

**Expected Output:**
```
**Amber Groundwater Status (2023)**

📊 **Category:** Over-Exploited (Critical)
💧 **Annual Recharge:** 45.2 MCM
🚰 **Extraction:** 52.8 MCM
📈 **Stage of Extraction:** 116.8%
📉 **Trend:** declining

Stage of groundwater extraction is more than 100%
```

### 2. Over-exploited Areas Query
**Input:** "Show me over-exploited areas"

**Expected Output:**
```
🚨 **Over-Exploited Groundwater Areas:**

• **Amber, Rajasthan** - 116.8% extraction
• **Bilara, Rajasthan** - 117.1% extraction
• **Ludhiana-1, Punjab** - 139.0% extraction

⚠️ These areas require immediate attention and conservation measures.
```

### 3. Statistics Query
**Input:** "Show me groundwater statistics"

**Expected Output:**
```
📊 **India Groundwater Statistics (2023-03-31)**

🏛️ **Total Assessment Units:** 6881
✅ **Safe Units:** 4559 (66.2%)
⚠️ **Semi-Critical Units:** 736 (10.7%)
🟠 **Critical Units:** 888 (12.9%)
🔴 **Over-Exploited Units:** 698 (10.1%)

📈 **Key Insight:** 66.2% of India's groundwater units are in safe category.
```

## Key Features Demo

### 1. Natural Language Understanding
The bot can understand variations like:
- "What's the water status in Punjab?"
- "Show me Punjab groundwater data"
- "Punjab water condition"
- "How is the groundwater in Punjab?"

### 2. Context-Aware Responses
- Provides relevant data based on query type
- Different response formats for different categories
- Helpful suggestions when data is not available

### 3. Interactive UI Features
- **Typing Indicator**: Shows when bot is processing
- **Quick Action Buttons**: Common queries with one click  
- **Message Types**: Color-coded responses (success, warning, error, info)
- **Responsive Design**: Works on mobile and desktop
- **Auto-scroll**: Automatically scrolls to latest messages

### 4. Data Categories
- **Safe**: < 70% extraction (Green)
- **Semi-Critical**: 70-90% extraction (Yellow)
- **Critical**: 90-100% extraction (Orange)  
- **Over-Exploited**: > 100% extraction (Red)

## Sample Data Coverage

### Rajasthan
- **Jaipur District**
  - Amber Block (Over-Exploited - 116.8%)
  - Chomu Block (Safe - 73.2%)
- **Jodhpur District**  
  - Bilara Block (Over-Exploited - 117.1%)

### Punjab
- **Ludhiana District**
  - Ludhiana-1 Block (Over-Exploited - 139.0%)
- **Amritsar District**
  - Ajnala Block (Semi-Critical - 81.4%)

### Maharashtra  
- **Pune District**
  - Pune City Block (Safe - 78.3%)

## Technical Testing

### API Testing
Run the test script:
```bash
node test-api.js
```

This will test various query types and show API responses.

### Browser Testing
1. Open Developer Tools (F12)
2. Check Network tab for API calls
3. Check Console for any errors
4. Test responsive design by resizing window

## Performance Notes

- **Response Time**: ~1 second (includes simulated processing delay)
- **Memory Usage**: Minimal - JSON-based mock database
- **Concurrent Users**: Can handle multiple simultaneous queries
- **Browser Compatibility**: Works on all modern browsers

## Troubleshooting

### Common Issues:

1. **Port 3000 already in use**
   ```bash
   # Change PORT in server.js or:
   set PORT=3001 && npm start
   ```

2. **Module not found errors**  
   ```bash
   npm install
   ```

3. **CORS errors in browser**
   - The server includes CORS middleware
   - Access via http://localhost:3000 not file://

4. **API not responding**
   - Check server is running
   - Verify network connectivity
   - Check browser console for errors

## Next Steps

This MVP demonstrates:
- ✅ Basic NLP for groundwater queries
- ✅ Interactive chat interface  
- ✅ Mock data integration
- ✅ Real-time responses
- ✅ Multiple query types
- ✅ Responsive design

**For Production:**
- Connect to real INGRES database
- Add user authentication
- Implement advanced NLP
- Add data visualizations
- Support multiple languages
- Add export functionality

---

**Ready to explore India's groundwater data? Start the demo and ask INGRES ChatBot anything about groundwater resources!** 🌊
