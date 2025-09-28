const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Load groundwater data
const groundwaterData = JSON.parse(fs.readFileSync('./data/groundwater-data.json', 'utf8'));

// Simple NLP class for query processing
class IngesNLP {
    constructor() {
        this.intents = {
            'status_query': ['status', 'groundwater', 'condition', 'situation', 'state'],
            'overexploited': ['overexploited', 'over-exploited', 'critical', 'danger', 'depleted'],
            'safe_areas': ['safe', 'good', 'secure', 'healthy'],
            'recharge': ['recharge', 'replenishment', 'refill'],
            'extraction': ['extraction', 'pumping', 'usage', 'consumption'],
            'recommendations': ['recommend', 'suggest', 'advice', 'solution', 'improve'],
            'statistics': ['statistics', 'stats', 'numbers', 'overview', 'summary'],
            'compare': ['compare', 'comparison', 'levels', 'versus', 'vs'],
            'trends': ['trend', 'trends', 'analysis', 'pattern', 'change']
        };
        
        this.locations = this.extractLocations(groundwaterData);
    }
    
    extractLocations(data) {
        const locations = [];
        for (const [stateKey, state] of Object.entries(data.states)) {
            locations.push(state.name.toLowerCase());
            for (const [districtKey, district] of Object.entries(state.districts)) {
                locations.push(district.name.toLowerCase());
                for (const [blockKey, block] of Object.entries(district.blocks)) {
                    locations.push(block.name.toLowerCase());
                }
            }
        }
        return locations;
    }
    
    processQuery(query) {
        const normalizedQuery = query.toLowerCase();
        
        // Extract intent
        let intent = 'general';
        for (const [intentName, keywords] of Object.entries(this.intents)) {
            if (keywords.some(keyword => normalizedQuery.includes(keyword))) {
                intent = intentName;
                break;
            }
        }
        
        // Extract location
        let location = null;
        for (const loc of this.locations) {
            if (normalizedQuery.includes(loc)) {
                location = loc;
                break;
            }
        }
        
        return { intent, location, query: normalizedQuery };
    }
}

const nlp = new IngesNLP();

// Query response logic
class QueryProcessor {
    constructor(data) {
        this.data = data;
    }
    
    findLocationData(location) {
        if (!location) return null;
        
        for (const [stateKey, state] of Object.entries(this.data.states)) {
            if (state.name.toLowerCase() === location) {
                return { type: 'state', data: state, key: stateKey };
            }
            
            for (const [districtKey, district] of Object.entries(state.districts)) {
                if (district.name.toLowerCase() === location) {
                    return { type: 'district', data: district, key: districtKey, parent: state };
                }
                
                for (const [blockKey, block] of Object.entries(district.blocks)) {
                    if (block.name.toLowerCase() === location) {
                        return { type: 'block', data: block, key: blockKey, parent: district };
                    }
                }
            }
        }
        return null;
    }
    
    processQuery(parsedQuery) {
        const { intent, location } = parsedQuery;
        
        switch (intent) {
            case 'status_query':
                return this.handleStatusQuery(location);
            case 'overexploited':
                return this.handleOverexploitedQuery();
            case 'safe_areas':
                return this.handleSafeAreasQuery();
            case 'recharge':
                return this.handleRechargeQuery(location);
            case 'extraction':
                return this.handleExtractionQuery(location);
            case 'recommendations':
                return this.handleRecommendationsQuery(location);
            case 'statistics':
                return this.handleStatisticsQuery();
            case 'compare':
                return this.handleCompareQuery();
            case 'trends':
                return this.handleTrendsQuery();
            default:
                return this.handleGeneralQuery();
        }
    }
    
    handleStatusQuery(location) {
        if (!location) {
            return {
                response: "I can help you check groundwater status for specific locations. Please mention a state, district, or block name. For example: 'What is the groundwater status in Rajasthan?'",
                type: 'info'
            };
        }
        
        const locationData = this.findLocationData(location);
        if (!locationData) {
            return {
                response: `I don't have data for "${location}". Available locations include Rajasthan (Jaipur, Jodhpur), Punjab (Ludhiana, Amritsar), and Maharashtra (Pune).`,
                type: 'error'
            };
        }
        
        if (locationData.type === 'block') {
            const block = locationData.data;
            const category = this.data.categories[block.category];
            return {
                response: `**${block.name} Groundwater Status (${block.year})**\n\n` +
                         `📊 **Category:** ${block.category} (${category.status})\n` +
                         `💧 **Annual Recharge:** ${block.annual_recharge} MCM\n` +
                         `🚰 **Extraction:** ${block.extraction} MCM\n` +
                         `📈 **Stage of Extraction:** ${block.stage_of_extraction}%\n` +
                         `📉 **Trend:** ${block.trend}\n\n` +
                         `${category.description}`,
                type: 'success',
                data: block
            };
        }
        
        return {
            response: `I have groundwater data for ${locationData.data.name}. Please specify a particular district or block for detailed information.`,
            type: 'info'
        };
    }
    
    handleOverexploitedQuery() {
        const overexploitedAreas = [];
        
        for (const [stateKey, state] of Object.entries(this.data.states)) {
            for (const [districtKey, district] of Object.entries(state.districts)) {
                for (const [blockKey, block] of Object.entries(district.blocks)) {
                    if (block.category === 'Over-Exploited') {
                        overexploitedAreas.push({
                            name: block.name,
                            state: state.name,
                            extraction: block.stage_of_extraction
                        });
                    }
                }
            }
        }
        
        if (overexploitedAreas.length === 0) {
            return {
                response: "No over-exploited areas found in the current dataset.",
                type: 'info'
            };
        }
        
        let response = "🚨 **Over-Exploited Groundwater Areas:**\n\n";
        overexploitedAreas.forEach(area => {
            response += `• **${area.name}, ${area.state}** - ${area.extraction}% extraction\n`;
        });
        
        response += `\n⚠️ These areas require immediate attention and conservation measures.`;
        
        return {
            response: response,
            type: 'warning',
            data: overexploitedAreas
        };
    }
    
    handleSafeAreasQuery() {
        const safeAreas = [];
        
        for (const [stateKey, state] of Object.entries(this.data.states)) {
            for (const [districtKey, district] of Object.entries(state.districts)) {
                for (const [blockKey, block] of Object.entries(district.blocks)) {
                    if (block.category === 'Safe') {
                        safeAreas.push({
                            name: block.name,
                            state: state.name,
                            extraction: block.stage_of_extraction
                        });
                    }
                }
            }
        }
        
        if (safeAreas.length === 0) {
            return {
                response: "No safe areas found in the current dataset.",
                type: 'info'
            };
        }
        
        let response = "✅ **Safe Groundwater Areas:**\n\n";
        safeAreas.forEach(area => {
            response += `• **${area.name}, ${area.state}** - ${area.extraction}% extraction\n`;
        });
        
        response += `\n🌱 These areas have sustainable groundwater usage.`;
        
        return {
            response: response,
            type: 'success',
            data: safeAreas
        };
    }
    
    handleRechargeQuery(location) {
        if (!location) {
            return {
                response: "Please specify a location to get recharge information. For example: 'What is the recharge rate in Punjab?'",
                type: 'info'
            };
        }
        
        const locationData = this.findLocationData(location);
        if (!locationData || locationData.type !== 'block') {
            return {
                response: `Please specify a specific block/area for recharge data. Available areas include Amber, Chomu, Bilara, Ludhiana-1, Ajnala, and Pune City.`,
                type: 'info'
            };
        }
        
        const block = locationData.data;
        return {
            response: `💧 **${block.name} Annual Groundwater Recharge**\n\n` +
                     `📊 **Recharge Rate:** ${block.annual_recharge} MCM (Million Cubic Meters)\n` +
                     `📈 **Extraction:** ${block.extraction} MCM\n` +
                     `⚖️ **Balance:** ${(block.annual_recharge - block.extraction).toFixed(1)} MCM\n` +
                     `📉 **Trend:** ${block.trend}`,
            type: 'success',
            data: block
        };
    }
    
    handleExtractionQuery(location) {
        if (!location) {
            return {
                response: "Please specify a location to get extraction information. For example: 'What is the extraction in Rajasthan?'",
                type: 'info'
            };
        }
        
        const locationData = this.findLocationData(location);
        if (!locationData || locationData.type !== 'block') {
            return {
                response: `Please specify a specific block/area for extraction data.`,
                type: 'info'
            };
        }
        
        const block = locationData.data;
        return {
            response: `🚰 **${block.name} Groundwater Extraction**\n\n` +
                     `📊 **Current Extraction:** ${block.extraction} MCM\n` +
                     `📈 **Stage of Extraction:** ${block.stage_of_extraction}%\n` +
                     `🏷️ **Category:** ${block.category}\n` +
                     `📉 **Trend:** ${block.trend}`,
            type: 'success',
            data: block
        };
    }
    
    handleRecommendationsQuery(location) {
        if (!location) {
            return {
                response: "Please specify a location to get recommendations. For example: 'What are the recommendations for Punjab?'",
                type: 'info'
            };
        }
        
        const locationData = this.findLocationData(location);
        if (!locationData || locationData.type !== 'block') {
            return {
                response: `Please specify a specific block/area for recommendations.`,
                type: 'info'
            };
        }
        
        const block = locationData.data;
        let response = `💡 **Recommendations for ${block.name}**\n\n`;
        block.recommendations.forEach((rec, index) => {
            response += `${index + 1}. ${rec}\n`;
        });
        
        response += `\n📊 **Current Status:** ${block.category}`;
        
        return {
            response: response,
            type: 'info',
            data: block
        };
    }
    
    handleStatisticsQuery() {
        const stats = this.data.statistics;
        return {
            response: `📊 **India Groundwater Statistics (${stats.last_updated})**\n\n` +
                     `🏛️ **Total Assessment Units:** ${stats.total_assessment_units}\n` +
                     `✅ **Safe Units:** ${stats.safe_units} (${((stats.safe_units/stats.total_assessment_units)*100).toFixed(1)}%)\n` +
                     `⚠️ **Semi-Critical Units:** ${stats.semi_critical_units} (${((stats.semi_critical_units/stats.total_assessment_units)*100).toFixed(1)}%)\n` +
                     `🟠 **Critical Units:** ${stats.critical_units} (${((stats.critical_units/stats.total_assessment_units)*100).toFixed(1)}%)\n` +
                     `🔴 **Over-Exploited Units:** ${stats.over_exploited_units} (${((stats.over_exploited_units/stats.total_assessment_units)*100).toFixed(1)}%)\n\n` +
                     `📈 **Key Insight:** ${((stats.safe_units/stats.total_assessment_units)*100).toFixed(1)}% of India's groundwater units are in safe category.`,
            type: 'success',
            data: stats
        };
    }
    
    handleCompareQuery() {
        const allBlocks = [];
        
        for (const [stateKey, state] of Object.entries(this.data.states)) {
            for (const [districtKey, district] of Object.entries(state.districts)) {
                for (const [blockKey, block] of Object.entries(district.blocks)) {
                    allBlocks.push({
                        name: block.name,
                        state: state.name,
                        extraction: block.stage_of_extraction,
                        category: block.category,
                        recharge: block.annual_recharge,
                        trend: block.trend
                    });
                }
            }
        }
        
        return {
            response: `📊 **Groundwater Extraction Comparison Across India**\n\n` +
                     `Comparing extraction levels across all assessment units:\n\n` +
                     allBlocks.map(block => 
                         `• **${block.name}, ${block.state}**: ${block.extraction}% (${block.category})`
                     ).join('\n') +
                     `\n\n📈 **Interactive chart shows detailed comparison below.**`,
            type: 'info',
            data: allBlocks
        };
    }
    
    handleTrendsQuery() {
        const trendData = [];
        
        for (const [stateKey, state] of Object.entries(this.data.states)) {
            for (const [districtKey, district] of Object.entries(state.districts)) {
                for (const [blockKey, block] of Object.entries(district.blocks)) {
                    trendData.push({
                        name: block.name,
                        state: state.name,
                        trend: block.trend,
                        extraction: block.stage_of_extraction,
                        category: block.category
                    });
                }
            }
        }
        
        const declining = trendData.filter(b => b.trend === 'declining').length;
        const stable = trendData.filter(b => b.trend === 'stable').length;
        const improving = trendData.filter(b => b.trend === 'improving').length;
        
        return {
            response: `📈 **Groundwater Trend Analysis**\n\n` +
                     `**Current Trends Across Assessment Units:**\n` +
                     `📉 **Declining:** ${declining} units\n` +
                     `➡️ **Stable:** ${stable} units\n` +
                     `📈 **Improving:** ${improving} units\n\n` +
                     `**Detailed Analysis:**\n` +
                     trendData.map(block => 
                         `• **${block.name}**: ${block.trend} (${block.extraction}%)`
                     ).join('\n') +
                     `\n\n📊 **Visual trend analysis shown in chart below.**`,
            type: declining > stable ? 'warning' : 'info',
            data: trendData
        };
    }
    
    handleGeneralQuery() {
        return {
            response: `🙏 Welcome to INGRES ChatBot Enhanced - Your AI-powered virtual assistant!\n\n` +
                     `I can help you with interactive visualizations for:\n` +
                     `• 📊 Groundwater status with charts and graphs\n` +
                     `• 🚨 Over-exploited areas with comparison charts\n` +
                     `• ✅ Safe groundwater areas analysis\n` +
                     `• 💧 Recharge vs extraction visualizations\n` +
                     `• 💡 Smart recommendations with data insights\n` +
                     `• 📈 National statistics with interactive charts\n` +
                     `• 🔍 Trend analysis and comparisons\n\n` +
                     `Try: "Show statistics", "Compare extraction levels", or "Trend analysis"`,
            type: 'info'
        };
    }
}

const queryProcessor = new QueryProcessor(groundwaterData);

// API Routes
app.post('/api/chat', (req, res) => {
    try {
        const { message } = req.body;
        
        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }
        
        const parsedQuery = nlp.processQuery(message);
        const result = queryProcessor.processQuery(parsedQuery);
        
        res.json({
            query: message,
            response: result.response,
            type: result.type,
            data: result.data || null
        });
        
    } catch (error) {
        console.error('Chat API error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Serve static files
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index_enhanced.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`🌊 INGRES ChatBot server is running on http://localhost:${PORT}`);
});