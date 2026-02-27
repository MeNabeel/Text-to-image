const OpenAI = require('openai');
const Image = require('../models/imageModel');

// @desc    Generate image
// @route   POST /api/image/generate
// @access  Private
const generateImage = async (req, res) => {
    const { prompt } = req.body;

    if (!prompt) {
        return res.status(400).json({ message: 'Please provide a prompt' });
    }

    console.log('Request Body:', req.body);
    console.log('User:', req.user);
    console.log('API Key present:', !!process.env.NEBIUS_API_KEY);

    const client = new OpenAI({
        baseURL: 'https://api.tokenfactory.nebius.com/v1/',
        apiKey: process.env.NEBIUS_API_KEY,
    });

    try {
        console.log('Calling Nebius API...');
        const response = await client.images.generate({
            model: 'black-forest-labs/flux-dev',
            prompt: prompt,
            n: 1,
            size: '1024x1024',
            response_format: 'url',
        });
        console.log('Nebius API Response:', JSON.stringify(response, null, 2));

        // OpenAI SDK returns response.data as an array of objects basically
        // based on user's snippet, they are logging response.
        // The standard format is response.data[0].url for image generation
        const imageUrl = response.data[0].url;

        // Save to Database
        const image = await Image.create({
            user: req.user.id,
            prompt,
            imageUrl,
        });

        res.status(200).json(image);
    } catch (error) {
        console.error('Nebius API Error Full:', error);
        res.status(500).json({
            message: 'Image generation failed',
            error: error.message,
            stack: error.stack // Temporary for debug
        });
    }
};

// @desc    Get user images
// @route   GET /api/image/my-images
// @access  Private
const getImages = async (req, res) => {
    try {
        const images = await Image.find({ user: req.user.id }).sort({
            createdAt: -1,
        });
        res.status(200).json(images);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch images' });
    }
};

module.exports = {
    generateImage,
    getImages,
};
