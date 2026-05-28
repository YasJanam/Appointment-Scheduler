const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL

import BookASession from '../../../components/bookSession';
import SidebarComp from '../../../components/sidebarComp';

import { cookies } from 'next/headers';

export default async function BookSessionPage({params}) {
    const {id} = await params;
    const cookiStore = await cookies();
    const token = cookiStore.get('access_token')?.value;


    const eventType = await fetch(`${API_BASE_URL}/event-types/${id}/`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}` 
        }
      }).then(res => res.json()).catch(err => console.error(err))


      const rules = await fetch(`${API_BASE_URL}/rules?event_type_id=${id}`,{
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}` 
        }
      }).then(res => res.json()).catch(err => console.error(err))


      const reservedEvents = await fetch(`${API_BASE_URL}/events?event_type_id=${id}`,{
          method:'GET',
          headers:{
              'Authorization': `Bearer ${token}` 
          }
      }).then(res => res.json())//.then(data => {data.map(d => (d.color='#e3e3e3ff'))})
      //.then(data => data)
      .catch(err => err)  

      

      return (
        <SidebarComp>
            <BookASession eventType={eventType} initialWorkingHours={rules} initialReservedEvents={reservedEvents}/>
        </SidebarComp>
      )
}