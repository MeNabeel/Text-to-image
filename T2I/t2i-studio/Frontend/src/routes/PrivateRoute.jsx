import { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const PrivateRoute = () => {
    const { user, loading } = useContext(AuthContext);

    if (loading) return <div className="text-white text-center mt-20">Loading...</div>;

    return user ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute;
