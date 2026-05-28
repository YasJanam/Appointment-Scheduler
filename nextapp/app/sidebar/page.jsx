//'use client';
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL

//import OneToOneEventTypes from '@/components/1_1events';
import SidebarComponent from '@/components/sidebarComp';
import MyCalendar from '@/components/myCalendarComp';
import { cookies } from 'next/headers';

export default async function Sidebar() {
  const cookieStore = await cookies();
  const token = cookieStore.get('access_token')?.value;

  /*
  const users = await fetch(`${API_BASE_URL}/users/`,{
      method:'GET',
      headers:{
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}` 
      },
    }).then(res => res.json()).catch(err => console.error(err)) 
*/



    return(<SidebarComponent> 
      <MyCalendar/>
    </SidebarComponent>)
}



