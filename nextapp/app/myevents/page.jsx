
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL

//import fetchEventTypes from '../../../components/1_1events';
import OneToOneEventTypes from '../../components/1_1events';
import SidebarComp from '../../components/sidebarComp';
//import { getCookie } from 'cookies-next'
import { cookies } from 'next/headers';



export default async function MyEvents() {
    //const token = getCookie('access_token');
    const cookieStore = await cookies();
    const token = cookieStore.get('access_token')?.value;

    /*
    const users = await fetch(`${API_BASE_URL}/users/`,{
        method:'GET',
        headers:{
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}` 
        },
      }).then(res => res.json()).catch(err => console.error(err)) */

    const initialData = await fetch(`${API_BASE_URL}/event-types/mine?type_of=one_to_one`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'x-token':token
        },
        cache: 'no-store'
      }).then(res => res.json()).then(data => {
        if(data.ok){
          return data.msg
        }
        return []
      }).catch(err => {console.error(err);return [];});


    const  users = await fetch(`${API_BASE_URL}/auth/users`,{
      method:'GET',
      headers:{
            'Content-Type': 'application/json',
            'x-token':token
      },
      cache:'no-store'
    }).then(res => res.json()).then(data => data.msg).catch(err => console.error(err))

      return (<SidebarComp>
                <OneToOneEventTypes initialEventTypes={initialData} initialUsers={users}/>
            </SidebarComp>);
}

