'use client';

import { useState } from 'react';
import { useRouter,useSearchParams } from 'next/navigation';
//import api from '../services/api';
import '../style/login.css';


import { setCookie, getCookie, deleteCookie } from 'cookies-next';
import toast, { Toaster } from 'react-hot-toast';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL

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

        if (!username || !password){
            setError('لطفاً همه فیلدها را پر کنید');
            return;
        }

        setLoading(true);
        setError('');

        try{
            const tokenResponse = await fetch(`${API_BASE_URL}/api/token/`,{
              method:'POST',
              //headers:`Bearer`
              headers:{
                'Content-Type': 'application/json',
              },
              body:JSON.stringify({
                username,
                password
            })});

            
            const res = await tokenResponse.json();
            const {access,refresh} = res;
            //const access = tokenResponse
            
            localStorage.setItem('access_token',access);
            localStorage.setItem('refresh_token',refresh);
            
            setCookie('access_token', access, {
                //httpOnly: true,    
                secure: process.env.NODE_ENV === 'production', 
                sameSite: 'lax',  
                maxAge: 60 * 60 * 24, 
                path: '/',
                });

            if (refresh) {
                setCookie('refresh_token', refresh, {
                    //httpOnly: true,
                    secure: process.env.NODE_ENV === 'production',
                    sameSite: 'lax',
                    maxAge: 60 * 60 * 24 * 7,
                    path: '/',
                });
            }

            //api.defaults.headers.common['Authorization'] = `Bearer ${access}`;

            const userResponse = await fetch(`${API_BASE_URL}/user-role/`,{
              method:'GET',
              headers:{
                'Authorization': `Bearer ${localStorage.getItem('access_token')}`
              }
            });
            const userData = await userResponse.json();
            //const userData = userDataRes.data;

            //localStorage.setItem('role',userData.role);
            localStorage.setItem('user_id',userData.id);
            localStorage.setItem('user',JSON.stringify(userData));
            localStorage.setItem('timezone',userData.timezone);
            
            //alert(userData.timezone);
            
            /*const redirectUrl = searchParams.get('redirect') || '/sidebar';
            router.push(redirectUrl);*/
            if(access){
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
                <input
                type="text"
                name = 'username'
                value={data.username}
                onChange={handleChange}
                disabled={loading}
                style={{width:'100%',height:'60px'}}
                />

                <input
                type='password'
                name = 'password'
                value={data.password}
                onChange={handleChange}
                disabled={loading}
                style={{width:'100%',height:'60px'}}
                />

                <button
                    type="submit"
                    disabled={loading}
                    onClick={handleSubmit}
                    className={loading ? 'loading' : ''}
                    style={{width:'100%',}}
                >
                    {loading? (
                        <span>
                            در حال ورود ...
                        </span>
                    ) : 'ورود'}
                </button>
            </form>

            <button
                onClick={goToRegister}
                disabled={loading}
                className="register-btn"
                
            >
                ثبت نام
            </button>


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