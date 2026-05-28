'use client';

import { useState } from 'react';
import { useRouter,useSearchParams } from 'next/navigation';
//import api from '../services/api';
import '../style/buttons.css';
import '../style/containers.css';
import '../style/common.css';
import '../style/fc.css';
import '../style/login.css';


import { setCookie, getCookie, deleteCookie } from 'cookies-next';
import toast, { Toaster } from 'react-hot-toast';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL

import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

/*
export const dynamic = 'force-dynamic';

export const metadata = {
  cacheControl: 'no-store, no-cache, must-revalidate',
};
*/


function LoginComp() {
    //const navigate = useNavigate();
    const router = useRouter();
    const searchParams = useSearchParams();

    const [loading,setLoading] = useState(false);
    const [error,setError] = useState('');

    const [data,setData] = useState({
        username:'',
        password:''
    });

    

    const handleChange = (e) => {
        const {name,value} = e.target;
        setData(prev => ({
            ...prev,
            [name]:value
        }));

        if (error) setError('');
    };


    const handleSubmit = async(e) => {
        e.preventDefault();

        const {username,password} = data;

        /*if(!formData.username || !formData.password  ){
      if(!formData.username){
        setAllErrors(prev => ({...prev,username:' فیلد یوزرنیم را پر کنید'}))
      }
      
      if ( !formData.password) {
        setAllErrors(prev => ({...prev,password:' فیلد پسورد را پر کنید'}))
      }
      return;
    }*/


        if (!username || !password){
            setError('لطفاً همه فیلدها را پر کنید');
            return;
        }

        setLoading(true);
        setError('');

        try{
            //alert(`${API_BASE_URL}/auth/login`);
            const tokenResponse = await fetch(`${API_BASE_URL}/auth/login`,{
              method:'POST',
              headers:{
                'Content-Type': 'application/json',
              },
              body:JSON.stringify({
                username,
                password
            })});

            
            const res = await tokenResponse.json();
            const {token,timezone,uid,user_name} = res;

            //alert(timezone);
            
            localStorage.setItem('access_token',token);
            
            setCookie('access_token', token, {
                //httpOnly: true,    
                secure: process.env.NODE_ENV === 'production', 
                sameSite: 'lax',  
                maxAge: 60 * 60 * 24, 
                path: '/',
                });


            localStorage.setItem('user_id',uid);
            localStorage.setItem('timezone',timezone);
            
            
            /*const redirectUrl = searchParams.get('redirect') || '/sidebar';
            router.push(redirectUrl);*/
            if(token){
                 router.push('/sidebar');
            }else{
                toast.error('Unauthorized');
            }
           


        }catch(err){
            console.error('خطای لاگین:', err);

        }finally {
            setLoading(false);
        }
    };

    const goToRegister = () => {
        router.push('/register');
    };

    return (
        <div className='login-page'>
        <div className='login-container'>
            <h2>ورود به پنل</h2>
            <form onSubmit={handleSubmit}>
                <TextField
                type="text"
                name = 'username'
                value={data.username}
                onChange={handleChange}
                disabled={loading}
                style={{width:'100%',height:'7%'}}
                />

                <TextField
                type='password'
                name = 'password'
                value={data.password}
                onChange={handleChange}
                disabled={loading}
                style={{width:'100%',height:'7%'}}
                />
                
                {error?<span style={{color:'red'}}>{error}</span>:<></>}

                <Button
                    type="submit"
                    disabled={loading}
                    onClick={handleSubmit}
                    className={loading ? 'loading' : ''}
                    style={{width:'100%'}}
                >
                    {loading? (
                        <span>
                            در حال ورود ...
                        </span>
                    ) : 'ورود'}
                </Button>

                <Button
                type='button'
                onClick={goToRegister}
                disabled={loading}
                className="register-btn"
                >
                    ثبت نام
                </Button>
                
            </form>

            


            {/*<div className="login-footer">
                <a href='/forget-password'>
                رمز عبور را فراموش کرده‌اید؟
                </a>
            </div>*/}
        </div>
    <Toaster 
        position="top-center"
        reverseOrder={false}
        gutter={8}
        toastOptions={{
        duration: 3000,
        style: {   
            fontSize: '18px',    
            background: '#363636',
            color: '#fff',
            fontFamily: 'IRANSans',
        },
        }}
    /> 
        </div>
    )
}

export default LoginComp;