
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL


import GroupEventTypes from '../../components/group_events';
import SidebarComp from '../../components/sidebarComp';

import { cookies } from 'next/headers';



export default async function MyGroupEvents() {

    const cookieStore = await cookies();
    const token = cookieStore.get('access_token')?.value;


    const initialData = await fetch(`${API_BASE_URL}/my-event-types?type_of=group`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        cache: 'no-store'
      }).then(res => res.json()).catch(err => console.error(err));

      return (<SidebarComp>
                <GroupEventTypes initialEventTypes={initialData}/>
            </SidebarComp>);
}

