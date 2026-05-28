const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL

import UserProf from '../../../components/userProfClientComp';
import SidebarComp from '../../../components/sidebarComp';

import { cookies } from 'next/headers';

export default async function UserProfPage({params}) {
    const {id} = await params;
    const cookiStore = await cookies();
    const token = cookiStore.get('access_token')?.value;


    const initialUser = await fetch(`${API_BASE_URL}/auth/users/${id}/`,{
        method:'GET',
        headers:{
           'Content-Type': 'application/json',
           'x-token':token 
        },
        cache:'no-store'
    }).then(res => res.json()).then(data => data.msg).catch(err => console.error(err));



    const eventTypes =  await fetch(`${API_BASE_URL}/event-types?user_id=${id}&&type=one_to_one&&visibility=public`,{
            method:'GET',
            headers:{
            'Content-Type': 'application/json',
            'x-token':token  
            }
            ,cache:'no-store'
    }).then(res => res.json()).then(data => data.msg).catch(err => console.error(err));

    const groupEventTypes =  await fetch(`${API_BASE_URL}/event-types?user_id=${id}&&type=group&&visibility=public`,{
                method:'GET',
                headers:{
                'Content-Type': 'application/json',
                'x-token':token  
                }
                ,cache:'no-store'
        }).then(res => res.json()).then(data => data.msg).catch(err => console.error(err));
    /*
    const users = await fetch(`${API_BASE_URL}/users/`,{
        method:'GET',
        headers:{
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}` 
        },
    }).then(res => res.json()).catch(err => console.error(err));*/

    return (
        <SidebarComp>
            <UserProf user={initialUser} initialUserEvents={eventTypes} initialGroupEvents={groupEventTypes} />
        </SidebarComp>
    )
    
    
}