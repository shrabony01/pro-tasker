import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

//Login Page
// Handles user sign-in via AuthContext, displays loading/error states,
//and redirects to /dashboard upon success.

const Login = () =>{
    const [email,setEmail]=useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const {login}= useAuth();
    const navigate =useNavigate();

    const handleSubmit = async (e) =>{
        e.preventDefault();
        setError('');
        setSubmitting(true);

        try{
            await login(email, password);
            navigate('/dashboard');
        }catch(err){
            setError(err.message);
        }finally{
            setSubmitting(false);
        }
    };
    return(
        <div className='auth-container'>
            <form onSubmit={handleSubmit} className='card auth-form'>
                <h2>Welcome Back</h2>
                <p className="subtitle">Sign in to manage your projects and tasks</p>
                {error && <div className='error-banner'>{error}</div>}

                <label htmlFor='email'>Email</label>
                <input
                    id='email'
                    type='email'
                    placeholder='you@example.com'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <label htmlFor='password'>Password</label>
                <input 
                    id='password'
                    type='password'
                    placeholder='........'
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type='submit' className='btn btn-primary btn-full' disabled={submitting}>
                    {submitting? 'Signing in...': 'Log In'}
                </button>

                <p className='auth-footer'>
                    Don&apos;t have an account? <Link to='/register'>Register here</Link>
                </p>
            </form>
        </div>
    );

};
export default Login;