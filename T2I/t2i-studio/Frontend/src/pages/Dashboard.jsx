import { useState, useContext } from 'react';
import API from '../services/api';
import AuthContext from '../context/AuthContext';
import AuthModal from '../components/AuthModal';

const Dashboard = () => {
    const [prompt, setPrompt] = useState('');
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [showAuthModal, setShowAuthModal] = useState(false);

    const { user } = useContext(AuthContext);

    const handleGenerate = async (e) => {
        e.preventDefault();

        // Auth Check
        if (!user) {
            setShowAuthModal(true);
            return;
        }

        setLoading(true);
        setError('');
        setImage(null);

        try {
            const res = await API.post('/image/generate', { prompt });
            setImage(res.data);
        } catch (err) {
            setError('Failed to generate image. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const downloadImage = async () => {
        if (!image) return;
        try {
            const response = await fetch(image.imageUrl);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `t2i-image-${Date.now()}.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (error) {
            console.error('Download failed', error);
        }
    };

    return (
        <div className="p-8 max-w-6xl mx-auto min-h-[85vh] flex flex-col items-center">

            <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />

            {/* Hero Section / Prompt Area */}
            <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-center bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient-x p-2">
                Visualize Your Ideas
            </h1>
            <p className="text-gray-400 text-lg mb-10 text-center max-w-2xl">
                Enter a prompt and watch AI bring it to life in seconds.
                Join the studio to create, save, and share.
            </p>

            <form onSubmit={handleGenerate} className="mb-10 w-full max-w-3xl">
                <div className="flex gap-4 relative">
                    <input
                        type="text"
                        className="flex-1 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-5 text-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent shadow-lg transition"
                        placeholder="A cyberpunk city with neon lights..."
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        required
                    />
                    <button
                        type="submit"
                        disabled={loading}
                        className="absolute right-2 top-2 bottom-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold py-2 px-6 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-purple-500/25"
                    >
                        {loading ? (
                            <span className="flex items-center gap-2">
                                ⚡ Generating...
                            </span>
                        ) : 'Generate'}
                    </button>
                </div>
            </form>

            {error && <div className="text-red-400 text-center mb-4 bg-red-500/10 p-2 rounded border border-red-500/20">{error}</div>}

            <div className="w-full flex flex-col items-center justify-center min-h-[400px]">
                {loading && (
                    <div className="flex flex-col items-center">
                        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500 mb-4"></div>
                        <p className="text-purple-400 animate-pulse">Dreaming up your image...</p>
                    </div>
                )}

                {image && !loading && (
                    <div className="relative group max-w-lg w-full">
                        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                        <div className="relative bg-gray-900 rounded-xl overflow-hidden shadow-2xl border border-gray-700">
                            <img
                                src={image.imageUrl}
                                alt={image.prompt}
                                className="w-full h-auto"
                            />
                            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                                <p className="text-white text-sm italic mb-2">"{image.prompt}"</p>
                                <button
                                    onClick={downloadImage}
                                    className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/50 px-4 py-1.5 rounded-full text-sm font-medium transition flex items-center gap-2"
                                >
                                    Download Image ⬇
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {!image && !loading && (
                    <div className="text-center opacity-50">
                        <img src="/assets/hero_background.png" alt="Example" className="max-w-md w-full rounded-lg shadow-2xl grayscale hover:grayscale-0 transition duration-500 opacity-50 hover:opacity-100" />
                        <p className="mt-4 text-sm">Example Generation</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
