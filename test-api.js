// Simple test script for INGRES ChatBot API
const http = require('http');

const testQueries = [
    "What is the groundwater status in Amber?",
    "Show me over-exploited areas",
    "What are the safe areas?",
    "Show me groundwater statistics",
    "Recommendations for Punjab",
    "Hello INGRES ChatBot"
];

function testAPI(query, index) {
    const postData = JSON.stringify({ message: query });
    
    const options = {
        hostname: 'localhost',
        port: 3000,
        path: '/api/chat',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(postData)
        }
    };
    
    const req = http.request(options, (res) => {
        let data = '';
        
        res.on('data', (chunk) => {
            data += chunk;
        });
        
        res.on('end', () => {
            try {
                const response = JSON.parse(data);
                console.log(`\n--- Test ${index + 1}: ${query} ---`);
                console.log(`Response Type: ${response.type}`);
                console.log(`Response: ${response.response.substring(0, 100)}${response.response.length > 100 ? '...' : ''}`);
                console.log(`Has Data: ${response.data ? 'Yes' : 'No'}`);
                
                // Test next query
                if (index < testQueries.length - 1) {
                    setTimeout(() => testAPI(testQueries[index + 1], index + 1), 500);
                } else {
                    console.log('\n✅ All API tests completed successfully!');
                }
            } catch (error) {
                console.log(`❌ Test ${index + 1} failed: ${error.message}`);
            }
        });
    });
    
    req.on('error', (error) => {
        console.log(`❌ Request error for test ${index + 1}: ${error.message}`);
    });
    
    req.write(postData);
    req.end();
}

// Check if server is running and start tests
console.log('🧪 Starting INGRES ChatBot API Tests...');
console.log('Make sure the server is running on http://localhost:3000');
console.log('Run: npm start (in another terminal)');

setTimeout(() => {
    testAPI(testQueries[0], 0);
}, 2000);
