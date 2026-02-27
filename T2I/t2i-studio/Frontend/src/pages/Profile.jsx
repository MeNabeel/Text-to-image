import { useContext } from 'react';
import AuthContext from '../context/AuthContext';

const Profile = () => {
    const { user, logout } = useContext(AuthContext);

    return (
        <div className="min-h-[80vh] flex items-center justify-center">
            <div className="bg-gray-800 p-8 rounded-xl shadow-2xl w-full max-w-md border border-gray-700 text-center">
                <div className="w-20 h-20 bg-gradient-to-tr from-purple-500 to-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-white uppercase">
                    {user?.name?.charAt(0)}
                </div>
                <h2 className="text-2xl font-bold text-white mb-1">{user?.name}</h2>
                <p className="text-gray-400 mb-6">{user?.email}</p>

                <div className="border-t border-gray-700 pt-6">
                    <button
                        onClick={logout}
                        className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded transition"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Profile;
