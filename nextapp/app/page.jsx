//'use client';
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL


import LoginComp from '../components/loginComp';

import { setCookie, getCookie, deleteCookie } from 'cookies-next';

import '../style/login.css';




export default async function LoginPage() {
    return (<LoginComp/>)
}
