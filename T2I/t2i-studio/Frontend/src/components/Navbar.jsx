import { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const location = useLocation();

    return (
        <nav className="fixed top-0 w-full z-40 bg-gray-900/80 backdrop-blur-md border-b border-white/10">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <Link to="/" className="text-2xl font-black tracking-tighter bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent transform hover:scale-105 transition duration-300">
                    T2I STUDIO
                </Link>

                <div className="flex gap-8 items-center font-medium">
                    <Link
                        to="/"
                        className={`${location.pathname === '/' ? 'text-white' : 'text-gray-400'} hover:text-purple-400 transition duration-300`}
                    >
                        Create
                    </Link>
                    <Link
                        to="/community"
                        className={`${location.pathname === '/community' ? 'text-white' : 'text-gray-400'} hover:text-purple-400 transition duration-300`}
                    >
                        Community
                    </Link>

                    {user ? (
                        <>
                            <Link
                                to="/gallery"
                                className={`${location.pathname === '/gallery' ? 'text-white' : 'text-gray-400'} hover:text-purple-400 transition duration-300`}
                            >
                                My Gallery
                            </Link>
                            <Link
                                to="/profile"
                                className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold hover:ring-2 hover:ring-white transition"
                            >
                                {user.name?.charAt(0)}
                            </Link>
                        </>
                    ) : (
                        <Link
                            to="/login"
                            className="bg-white text-gray-900 px-5 py-2 rounded-full font-bold hover:bg-purple-500 hover:text-white transition duration-300 shadow-lg hover:shadow-purple-500/50"
                        >
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
