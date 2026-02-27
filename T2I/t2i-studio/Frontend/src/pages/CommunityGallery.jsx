import { useState } from 'react';

const CommunityGallery = () => {
    // Simulating a list of community assets or curated images
    // In a real app, this might fetch from a public API endpoint
    const communityImages = [
        {
            id: 1,
            src: '/assets/hero_background.png',
            prompt: 'Futuristic Cyberpunk City',
            author: 'AI Architect'
        },
        {
            id: 2,
            src: '/assets/gallery_robot.png',
            prompt: 'Cute Robot Gardener',
            author: 'RoboBot'
        },
        {
            id: 3,
            src: '/assets/gallery_nature.png',
            prompt: 'Serene Mountain Lake',
            author: 'Nature Lover'
        },
        // Duplicate for grid effect
        {
            id: 4,
            src: '/assets/gallery_nature.png',
            prompt: 'Reflections',
            author: 'Artist X'
        },
        {
            id: 5,
            src: '/assets/hero_background.png',
            prompt: 'Neon Nights',
            author: 'CyberPunk'
        },
        {
            id: 6,
            src: '/assets/gallery_robot.png',
            prompt: 'Greenhouse Helper',
            author: 'BotMaster'
        }
    ];

    return (
        <div className="p-8 max-w-7xl mx-auto">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                    Community Showcase
                </h2>
                <p className="text-gray-400">Explore what the T2I Community is creating.</p>
            </div>

            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                {communityImages.map((img) => (
                    <div key={img.id} className="break-inside-avoid relative group rounded-xl overflow-hidden shadow-lg border border-gray-700/50">
                        <img
                            src={img.src}
                            alt={img.prompt}
                            className="w-full h-auto transform group-hover:scale-105 transition duration-500"
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-6">
                            <p className="text-white font-medium mb-1">"{img.prompt}"</p>
                            <p className="text-gray-400 text-sm">by {img.author}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CommunityGallery;
