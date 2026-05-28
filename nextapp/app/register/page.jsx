'use client';
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import '../style/login.css';

import toast, { Toaster } from 'react-hot-toast';
//import { getCookie } from 'cookies-next';

function RegisterPage() {  // { setIsAuthenticated }
  const router = useRouter();
  //const token = getCookie('access_token');
  
  const [formData, setFormData] = useState({
    username: '',
    password: '',
   
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
  
    if (error) setError('');
  };
  
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.username || !formData.password) {
      setError('لطفاً همه فیلدها را پر کنید');
      return;
    }
    
    setLoading(true);
    setError('');

    await fetch(`${API_BASE_URL}/create-user/`,{
        method:'POST',
        headers:{
            //'Authorization': `Bearer ${token}` 
            'Content-Type': 'application/json',
        },
        body:JSON.stringify({
            username:formData.username,
            password:formData.password,
        })
    }).then(res => {
            setLoading(false);
            if(res.status>=200&&res.status<300){
              toast.success('ok');
            }else{
              toast.error('Error in Registery')
            } 
        }).catch(err => {
            toast.error('Error in Registery');
            console.error(err);
            setLoading(false);
            //setError(err);
        })
       
  };
  
 
  const goToLoginPage = () => {
    router.push('/');
  };
  

  return (
    <div className="login-page">
      <div className="login-container">
        <h2>ثبت نام</h2>
        
        {error && (
          <div className="error-msg">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="نام کاربری یا ایمیل"
            value={formData.username}
            onChange={handleChange}
            disabled={loading}
            autoComplete="username"
            style={{width:'100%',height:'60px'}}
          />
          
          <input
            type="password"
            name="password"
            placeholder="رمز عبور"
            value={formData.password}
            onChange={handleChange}
            disabled={loading}
            autoComplete="current-password"
            style={{width:'100%',height:'60px'}}
          />

          
          
          <button 
            type="submit" 
            disabled={loading}
            className={loading ? 'loading' : ''}
          >
            {loading ? (
              <>
                <span className="spinner"></span>
                در حال ثبت نام...
              </>
            ) : 'ثبت نام'}
          </button>
        </form>
        
        
        <button 
          className="register-btn"
          onClick={goToLoginPage}
          disabled={loading}
        >
         ورود
        </button>
        
      </div>

        <Toaster 
            position="top-center"
            reverseOrder={false}
            gutter={8}
            toastOptions={{
            duration: 3000,
            style: {   
                fontSize: '20px',    
                background: '#363636',
                color: '#fff',
                fontFamily: 'IRANSans',
            },
            }}
        />

    </div>
  );
}

export default RegisterPage;