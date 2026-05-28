
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL

import GroupEventCalendar from '../../../../components/groupEventCalendar';
import SidebarComp from '../../../../components/sidebarComp';

import { cookies } from 'next/headers';


export default async function EventTypeDetailsServerComp({ params }) {
    const { id } = await params;
    const cookiStore = await cookies();
    const token = cookiStore.get('access_token')?.value;

    const eventType = await fetch(`${API_BASE_URL}/event-types/${id}/`,{
        method:'GET',
        headers:{
            'Authorization': `Bearer ${token}`
        },
        cache: 'no-store'
    }).then(res => res.json()).catch(err => console.error(err));
    
    /*
    const eventRanges = await fetch(`${API_BASE_URL}/event/time-ranges?event_type_id=${id}`,{
        method:'GET',
        headers:{
            'Authorization': `Bearer ${token}`
        },
        cache: 'no-store'
    }).then(res => res.json()).catch(err => console.error(err));
    */
         // eventRanges={eventRanges}
    return (
        <SidebarComp>
            <GroupEventCalendar eventType={eventType}/>
        </SidebarComp>
    );
}