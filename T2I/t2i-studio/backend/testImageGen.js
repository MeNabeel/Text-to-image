const OpenAI = require('openai');
const dotenv = require('dotenv');
const path = require('path');

// Load env vars
dotenv.config({ path: path.join(__dirname, '.env') });

console.log('Testing Nebius Image API...');
console.log('API Key exists:', !!process.env.NEBIUS_API_KEY);

const client = new OpenAI({
    baseURL: 'https://api.tokenfactory.nebius.com/v1/',
    apiKey: process.env.NEBIUS_API_KEY,
});

async function testGen() {
    try {
        console.log('Sending request...');
        const response = await client.images.generate({
            model: "black-forest-labs/flux-dev",
            prompt: "A cute robot sitting on a cloud",
            n: 1,
            size: "1024x1024",
            response_format: "url",
        });
        console.log('Success!');
        console.log(JSON.stringify(response, null, 2));
    } catch (error) {
        console.error('Error:', error);
    }
}

testGen();
