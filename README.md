# INGRES ChatBot MVP 🌊

An AI-driven ChatBot for INGRES (India Ground Water Resource Estimation System) - Your virtual assistant for India's groundwater data.

## Overview

This is a Minimum Viable Product (MVP) of an intelligent virtual assistant that enables users to easily query groundwater data, access historical and current assessments, and obtain instant insights from India's groundwater resource database.

### Key Features ✨

- **Intelligent Query Handling**: Natural language processing for groundwater-related questions
- **Real-time Data Access**: Instant access to groundwater assessment results
- **Interactive Chat Interface**: Modern, responsive web-based chat UI
- **Multi-category Support**: Safe, Semi-Critical, Critical, and Over-Exploited area classifications
- **Quick Actions**: Pre-defined buttons for common queries
- **Responsive Design**: Works on desktop and mobile devices

## Supported Queries 💬

The chatbot can handle various types of groundwater-related queries:

### 1. Status Queries
- "What is the groundwater status in Rajasthan?"
- "Show me the condition in Punjab"
- "Groundwater situation in Amber"

### 2. Category-based Queries
- "Show me over-exploited areas"
- "What are the safe areas?"
- "List critical regions"

### 3. Data Queries
- "What is the recharge rate in Punjab?"
- "Extraction data for Ludhiana"
- "Annual recharge in Amber"

### 4. Statistics & Recommendations
- "Show me national statistics"
- "Recommendations for water management in Amber"
- "Overall groundwater summary"

## Sample Data 📊

The MVP includes mock data for:

### States Covered:
- **Rajasthan**: Jaipur (Amber, Chomu), Jodhpur (Bilara)
- **Punjab**: Ludhiana (Ludhiana-1), Amritsar (Ajnala)  
- **Maharashtra**: Pune (Pune City)

### Data Points:
- Annual Recharge (MCM - Million Cubic Meters)
- Extraction levels (MCM)
- Stage of Extraction (%)
- Category classification
- Trend analysis
- Management recommendations

## Technical Architecture 🏗️

### Backend
- **Node.js** with Express framework
- **JSON-based** mock database
- **RESTful API** for chat interactions
- **Simple NLP** for intent recognition and entity extraction

### Frontend
- **Vanilla JavaScript** for chat functionality
- **Responsive CSS** with modern design
- **Real-time messaging** interface
- **Quick action buttons** for common queries

### Key Components
1. **IngesNLP Class**: Intent recognition and location extraction
2. **QueryProcessor Class**: Business logic for different query types
3. **Chat Interface**: Interactive web-based UI
4. **Mock Database**: Sample groundwater data in JSON format

## Quick Start 🚀

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Installation

1. **Clone/Download the project**
   ```bash
   cd ingreschatbot
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```

4. **Access the application**
   Open your browser and go to: `http://localhost:3000`

### Development Mode
```bash
npm run dev
```
This uses nodemon for auto-restart during development.

## File Structure 📁

```
ingreschatbot/
├── data/
│   └── groundwater-data.json    # Mock groundwater database
├── public/
│   └── index.html              # Frontend chat interface
├── server.js                   # Main server file with NLP & API logic
├── package.json               # Project dependencies & scripts
└── README.md                  # This file
```

## API Endpoints 🔗

### POST /api/chat
Send a message to the chatbot and get a response.

**Request:**
```json
{
  "message": "What is the groundwater status in Rajasthan?"
}
```

**Response:**
```json
{
  "query": "What is the groundwater status in Rajasthan?",
  "response": "I have groundwater data for Rajasthan. Please specify a particular district or block for detailed information.",
  "type": "info",
  "data": null
}
```

## Example Interactions 💭

### 1. Status Query
**User**: "What is the groundwater status in Amber?"

**Bot**: 
```
**Amber Groundwater Status (2023)**

📊 **Category:** Over-Exploited (Critical)
💧 **Annual Recharge:** 45.2 MCM
🚰 **Extraction:** 52.8 MCM
📈 **Stage of Extraction:** 116.8%
📉 **Trend:** declining

Stage of groundwater extraction is more than 100%
```

### 2. Statistics Query
**User**: "Show me groundwater statistics"

**Bot**:
```
📊 **India Groundwater Statistics (2023-03-31)**

🏛️ **Total Assessment Units:** 6881
✅ **Safe Units:** 4559 (66.2%)
⚠️ **Semi-Critical Units:** 736 (10.7%)
🟠 **Critical Units:** 888 (12.9%)
🔴 **Over-Exploited Units:** 698 (10.1%)

📈 **Key Insight:** 66.2% of India's groundwater units are in safe category.
```

## Future Enhancements 🎯

### Phase 2 Features:
- **Real INGRES Database Integration**: Connect to actual groundwater database
- **Advanced NLP**: More sophisticated natural language understanding
- **Multilingual Support**: Support for Indian regional languages
- **Data Visualizations**: Interactive charts and graphs
- **Historical Trends**: Time-series analysis and comparisons
- **Export Functionality**: PDF reports and data export
- **User Authentication**: Personalized queries and saved preferences

### Technical Improvements:
- **Database Integration**: PostgreSQL/MongoDB for production data
- **Caching Layer**: Redis for improved performance
- **API Rate Limiting**: Prevent abuse and ensure fair usage
- **Logging & Analytics**: Track usage patterns and popular queries
- **Error Handling**: Better error messages and recovery
- **Testing Suite**: Unit and integration tests

## Contributing 🤝

This is an MVP created for demonstration purposes. To contribute:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License 📜

MIT License - Feel free to use this code for educational and development purposes.

## Contact & Support 📧

For questions about this MVP or the INGRES ChatBot project, please reach out to the development team.

---

**Built for**: Central Ground Water Board (CGWB), Ministry of Jal Shakti  
**Category**: Software - Smart Automation  
**Theme**: AI-driven virtual assistant for groundwater resource management

---

*This MVP demonstrates the core functionality of an AI-powered chatbot for groundwater data queries. It serves as a foundation for building a more comprehensive system integrated with the actual INGRES database.*
