import {Navigate} from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

//ProtectedRoute
// Guards private pages. Waits while initial token verification finishes,
//then redirects to /login if no authenticated user is present.

const ProtectedRoute = ({ children }) =>{
    const {user, loading} = useAuth();

    if(loading){
        return <div className='status-message'>Checking session...</div>;
    }
    if(!user){
        return <Navigate to="/login" replace />;
    }
    return children;
};
export default ProtectedRoute;