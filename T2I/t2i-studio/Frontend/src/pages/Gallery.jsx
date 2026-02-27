import { useState, useEffect } from 'react';
import API from '../services/api';

const Gallery = () => {
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchImages = async () => {
            try {
                const res = await API.get('/image/my-images');
                setImages(res.data);
            } catch (err) {
                console.error('Failed to fetch images');
            } finally {
                setLoading(false);
            }
        };

        fetchImages();
    }, []);

    if (loading) return <div className="text-center mt-20 text-white">Loading gallery...</div>;

    return (
        <div className="p-8 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center text-white">Your Creations</h2>

            {images.length === 0 ? (
                <p className="text-center text-gray-400">No images yet. Go generate some!</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {images.map((img) => (
                        <div key={img._id} className="bg-gray-800 rounded-xl overflow-hidden shadow-lg border border-gray-700 hover:transform hover:scale-105 transition duration-300">
                            <img src={img.imageUrl} alt={img.prompt} className="w-full h-64 object-cover" />
                            <div className="p-4">
                                <p className="text-gray-300 text-sm italic truncate">"{img.prompt}"</p>
                                <p className="text-gray-500 text-xs mt-2">{new Date(img.createdAt).toLocaleDateString()}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Gallery;
