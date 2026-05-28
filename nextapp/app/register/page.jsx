'use client';
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import '../style/login.css';

import toast, { Toaster } from 'react-hot-toast';
//import { getCookie } from 'cookies-next';

import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';


import { FormControl, Stack , Card,  Container, Box, Tab, Select, MenuItem } from '@mui/material';


function RegisterPage() {  // { setIsAuthenticated }
  const router = useRouter();
  //const token = getCookie('access_token');
  
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    first_name:'',
    last_name:'',
    email:'',
    timezone:''
  });

  const [emailError,setEmailError] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [allErrors,setAllErrors] = useState({
    username:'',
    password:'',
    first_name:'',
    last_name:'',
    email:''
  })

  
  
  const handleChange = (e) => {
    const { name, value } = e.target;

    if(name==='email'){
      if(!isValidEmail(value)){
        setEmailError(true)
      }else if(isValidEmail){
        setEmailError(false);
      }
    }

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
  
    if (error) setError('');
  };

  const isValidEmail = (email) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
};
  
 
  const handleSubmit = async (e) => {
    e.preventDefault();

    if(!formData.username || !formData.password || !formData.first_name || !formData.last_name || !formData.email){
      if(!formData.username){
        setAllErrors(prev => ({...prev,username:' فیلد یوزرنیم را پر کنید'}))
      }
      
      if ( !formData.password) {
        setAllErrors(prev => ({...prev,password:' فیلد پسورد را پر کنید'}))
      }

      if(!formData.first_name){
        setAllErrors(prev => ({...prev,first_name:' فیلد نام را پر کنید'}))
        
      }

      if(!formData.last_name){
        setAllErrors(prev => ({...prev,last_name:' فیلد نام خانوادگی را پر کنید'}))
      }

      if(!formData.email){
        setAllErrors(prev => ({...prev,email:' فیلد ایمیل را پر کنید'}))
      }

      return;
    }


    if(!isValidEmail(formData.email)){
      setEmailError(true);
      return;
    }
    
    setLoading(true);
    setError('');

    await fetch(`${API_BASE_URL}/auth/new/`,{
        method:'POST',
        headers:{
            //'Authorization': `Bearer ${token}` 
            'Content-Type': 'application/json',
        },
        body:JSON.stringify({
            username:formData.username,
            password:formData.password,
            first_name:formData.first_name,
            last_name:formData.last_name,
            email:formData.email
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
    <div className="login-page" >
     
      <div className="login-container" style={{width:'100%'}}>
        <h2>ثبت نام</h2>
        
        {error && (
          <div className="error-msg">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          
          <TextField
            type="text"
            name="username"
            label="username"
            placeholder="نام کاربری یا ایمیل"
            value={formData.username}
            onChange={handleChange}
            disabled={loading}
            autoComplete="username"
           // required={true}
            //style={{borderColor:allErrors.username?'red':''}}
            //className={allErrors.username?'login-container-error-styler':''}
          />
          {allErrors.username?<span style={{color:'red'}}>{allErrors.username}</span>:<></>}
          
          <TextField
            type="password"
            name="password"
            label="password"
            placeholder="رمز عبور"
            value={formData.password}
            onChange={handleChange}
            disabled={loading}
            autoComplete="current-password"
            //required={true}
          />
          {allErrors.password?<span style={{color:'red'}}>{allErrors.password}</span>:<></>}


          <Stack style={{width:'60%'}} spacing={2}>
          <TextField
            //type="text"
            name="first_name"
            value={formData.first_name}
            onChange={handleChange}
            disabled={loading}
            label='first name'
            autoComplete="first_name"
            //required={true}
            placeholder='first name'
          />
          {allErrors.first_name?<span style={{color:'red'}}>{allErrors.first_name}</span>:<></>}
          


          <TextField
            //type="text"
            name="last_name"
            value={formData.last_name}
            onChange={handleChange}
            disabled={loading}
            label='last name'
            autoComplete="last_name"
           // required={true}
            placeholder='last_name'
          />
          {allErrors.last_name?<span style={{color:'red'}}>{allErrors.last_name}</span>:<></>}
          

          <TextField
            name="email"
            value={formData.email}
            onChange={handleChange}
            disabled={loading}
            label='email'
            autoComplete="email"
            //required={true}
            placeholder='email'
            //style={{marginBottom:'1px'}}
          />
          {allErrors.email?<span style={{color:'red'}}>{allErrors.email}</span>:<></>}
          {emailError?<span style={{color:'red'}}>فرمت ایمیل صحیح نیست </span>:<></>}
          </Stack>
          
          <Button 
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
          </Button>

          <Button 
          type='button'
          className="register-btn"
          onClick={goToLoginPage}
          disabled={loading}
        >
         ورود
        </Button>
        </form>
        
        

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