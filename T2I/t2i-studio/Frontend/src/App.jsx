import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Gallery from './pages/Gallery';
import Profile from './pages/Profile';
import CommunityGallery from './pages/CommunityGallery';
import PrivateRoute from './routes/PrivateRoute';
import Navbar from './components/Navbar';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="bg-gray-900 min-h-screen text-white pt-20"> {/* Added pt-20 for fixed navbar */}
          <Navbar />
          <Routes>
            <Route path="/" element={<Dashboard />} /> {/* Public Dashboard */}
            <Route path="/community" element={<CommunityGallery />} /> {/* Public Gallery */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Protected Routes */}
            <Route element={<PrivateRoute />}>
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/profile" element={<Profile />} />
            </Route>
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
