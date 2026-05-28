const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL

import BookASession from '../../../components/bookSession';
import SidebarComp from '../../../components/sidebarComp';

import { cookies } from 'next/headers';


function convertNumberToTiem(num) {
  let time = '';
  let hour = parseInt(num/60);
  let min = num - hour*60;
  if(hour<10)
    time += `0${hour}:`
  else
    time += `${hour}:`

  if(min<10)
    time += `0${min}:`
  else
    time += `${min}:`
  
  time += '00'

  return time;
}

export default async function BookSessionPage({params}) {
    const {id} = await params;
    const cookiStore = await cookies();
    const token = cookiStore.get('access_token')?.value;


    const eventType = await fetch(`${API_BASE_URL}/event-types/${id}/`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'x-token':token
        },
        cache: 'no-cache'
      }).then(res => res.json()).then(data => data.msg).catch(err => console.error(err))

    //alert(eventType.owner)
    //let owner_id = eventType.owner;
    if (!eventType) {
      return <div>Loading...</div>;
    }   

    let owner_id = eventType.owner//.toString();

    const initialOwner = await fetch(`${API_BASE_URL}/auth/users/${owner_id}/`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'x-token':token
        },
        cache: 'force-cache'
      }).then(res => res.json()).then(data => data.msg).catch(err => console.error(err))

      const duration = convertNumberToTiem(eventType.duration);
      const slot = convertNumberToTiem(eventType.gap+eventType.duration);


      const rules = await fetch(`${API_BASE_URL}/rules?event_type_id=${id}`,{
        method: 'GET',
        headers: {
          'x-token':token
        }
      }).then(res => res.json()).then(data => data.msg).catch(err => console.error(err))


      const reservedEvents = await fetch(`${API_BASE_URL}/events?event_type_id=${id}`,{
          method:'GET',
          headers:{
              'x-token':token
          }
      }).then(res => res.json()).then(data => data.msg)//.then(data => {data.map(d => (d.color='#e3e3e3ff'))})
      //.then(data => data)
      .catch(err => err)  


      return (
        <SidebarComp>
            <BookASession eventType={eventType} initialOwner={initialOwner} intialSlotDuration={slot} intialDuration={duration} 
            initialWorkingHours={rules} initialReservedEvents={reservedEvents}/>
        </SidebarComp>
      )
}