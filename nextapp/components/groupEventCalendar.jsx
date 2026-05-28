'use client';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

//import { useTimezone } from '../context/TimeZoneContext';

import React , {useState,useEffect,useRef,useCallback} from 'react';
import { useRouter } from 'next/navigation';
import { getCookie } from 'cookies-next';

import toast, { Toaster } from 'react-hot-toast';
import { FormControl, TextField, Stack , Card,
   DialogActions, Button, Container, Box, Typography, Tab, Dialog, DialogTitle, DialogContent, Select, MenuItem } from '@mui/material';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';


import IconButton from '@mui/material/IconButton';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import PeopleIcon from '@mui/icons-material/People';

//import { DataGrid } from '@mui/x-data-grid';

import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import {DateTimePicker} from '@mui/x-date-pickers/DateTimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
//import Grid from '@mui/material/Grid';

import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import listPlugin from '@fullcalendar/list';
import rrulePlugin from '@fullcalendar/rrule';
import bootstrapPlugin from '@fullcalendar/bootstrap';
import momentTimezonePlugin from '@fullcalendar/moment-timezone';

import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';

import CalendarTodayIcon from '@mui/icons-material/CalendarToday';

import tippy from 'tippy.js';
import 'tippy.js/dist/tippy.css';

import Link from 'next/link';

import useSWR from 'swr';

const addDurationToDate = (startDate, durationStr) => {
    const result = new Date(startDate);
    const [hours, minutes, seconds = 0] = durationStr.split(':').map(Number);
    
    result.setHours(result.getHours() + hours);
    result.setMinutes(result.getMinutes() + minutes);
    result.setSeconds(result.getSeconds() + seconds);
    
    return result;
};

const addTimes = (duration, gap) => {
  const [durH, durM] = duration.split(':').map(Number);
  const [gapH, gapM] = gap.split(':').map(Number);
  
  const totalMinutes = (durH * 60 + durM) + (gapH * 60 + gapM);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:00`;
};

function convertUTCToTimezone(utcDateString, targetTimezone) {
    const date = new Date(utcDateString);
    return date.toLocaleString('en-US', {
        timeZone: targetTimezone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    });
}


function GroupEventCalendar({eventType}){ // eventRanges
    const token = getCookie('access_token');
    const router = useRouter();
    const [type,setType] = useState(eventType);
    const calendarRef = useRef(null);
    //const { timezone } = useTimezone();
    const timezone = localStorage.getItem('timezone');

    //const [timeRanges,setTimeRanges] = useState(eventRanges);
   

    const [timeForm,setTimeForm] = useState({
        id:0, // استفاده برای آپدیت
        start:0,
        end:'',
        choice_count:1
    });
   
    const [slotDuration,setSlotDuration] = useState(eventType.duration);

    const [openAbout,setOpenAbout] = useState(false);
    
    const [role,setRole] = useState('user');

    const [slotHeight, setSlotHeight] = useState(60);

    useEffect(() => {
    let slot = addTimes(eventType.duration,eventType.gap);
    setSlotDuration(slot);
    },[eventType])


    useEffect(() => {
      let myId = parseInt(localStorage.getItem('user_id'));
      if(myId===parseInt(eventType.owner.id)){
        setRole('manager');
      }
    })


  const fetcher = (url) => fetch(url,{
    method:'GET',
    headers:{
      'Authorization': `Bearer ${token}` 
    }
  }).then(res => res.json());


  const getVisibleRange = () => {
    const calendarApi = calendarRef.current?.getApi();
    if (!calendarApi) return {startDate:null,endDate:null};
    
    return {
      startDate: calendarApi.view.activeStart.toISOString() ,
      endDate: calendarApi.view.activeEnd.toISOString()
    };
  };

  // --------- swr (polling) ---------
  const {startDate,endDate} = getVisibleRange();
  const {data,error,mutate} = useSWR(`${API_BASE_URL}/my-events?start=${startDate}&end=${endDate}`,
      fetcher,{
        refreshInterval:4000,
        revalidateOnFocus:true,
        revalidateOnReconnect:true
      }
    )
  
  useEffect(() => {
    if (data) {
      calendarRef.current?.getApi().refetchEvents();
    }
  }, [data]);


    const handleFetchEvents = useCallback((info,successCallback,failureCallback) => {
        //const token = getCookie('access_token');
        const startDate = info.start.toISOString();
        const endDate = info.end.toISOString();  
        
        fetch(`${API_BASE_URL}/event/time-ranges?event_type_id=${type.id}&start=${startDate}&end=${endDate}`,{
            method:'GET',
            headers:{
            'Authorization': `Bearer ${token}` 
            }
        }).then(res => res.json()).then(data => {if(data&&data[0]){data[0].color='red'};return data}).then(data => successCallback(data)).catch(err => failureCallback(err))
    },[]);



    

    const voteDate = async(data) => {
        const time = await fetch(`${API_BASE_URL}/event/time-ranges/`,{
            method:'POST',
            headers:{
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body:JSON.stringify(data)
        }).then(res => res.json())  //setOpenAddRangeDialog(false);
        .catch(err => {toast.error(err.response.data)})

        await fetch(`${API_BASE_URL}/voters/`,{
                    method:'POST',
                    headers:{
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body:JSON.stringify({
                        time_id:parseInt(time.id),
                        user_id:parseInt(localStorage.getItem('user_id'))
                    })
                }).then(res => {calendarRef.current.getApi().refetchEvents()})  
                .catch(err => {toast.error(err.response.data)})
    }



 const handleDateClick = async(arg) => {

  if(role==='user'){
    return;
  }

    let startDate = convertUTCToTimezone(arg.date.toISOString(),timezone);
    
    const res = await Swal.fire({
            title: `${startDate}`,
            //text: `${startDate}`,
            text:`ساعت ${eventType.duration} به مدت `,
            //icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#6851aaff',
            cancelButtonColor: 'rgba(170, 170, 170, 1)',
            confirmButtonText: 'انتخاب',
            cancelButtonText: 'بستن ×'
        }).then((result) => {
            if (result.isConfirmed) {
                //Swal.fire('تایید شد!', 'عملیات با موفقیت انجام شد.', 'success');
                return true;
            } else {
                //Swal.fire('رد شد!', 'عملیات لغو گردید.', 'error');
                return false;
            }
        });

    if(res){
    const startDate = arg.date;
    const endDate = addDurationToDate(startDate, type.duration);    
    const eventData = {
      event_id : parseInt(type.id),
      start:arg.date.toISOString(),
      end:endDate.toISOString() ,
      
    }
    voteDate(eventData);
    }

  }




  const handleEventClick = async(arg) => {

    const has_voted = await fetch(`${API_BASE_URL}/event/time-ranges/${arg.event.id}/has-voted/`,{
        method:'GET',
        headers:{
            'Authorization': `Bearer ${token}` 
        },
    })
    .then(res => res.json()).catch(err => console.error(err))
    
    let startDate = convertUTCToTimezone(arg.event.start.toISOString(),timezone);
    let endDate = convertUTCToTimezone(arg.event.end.toISOString(),timezone);
   
    if(has_voted.found===false){
       await Swal.fire({
            title: `${startDate} - ${endDate}`,
            text: `تعداد موافقان تا کنون : ${arg.event.extendedProps.choice_count}`,
            //icon: 'info',
            showCancelButton: true,
            confirmButtonColor: '#a9198cff',
            cancelButtonColor: 'rgba(176, 176, 176, 1)',
            confirmButtonText: 'رای دادن',
            cancelButtonText: 'بستن',
            //reverseButtons: true
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`${API_BASE_URL}/event/time-ranges/${arg.event.id}/vote/`,{
                method:'POST',
                headers:{
                    //'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}` 
                }
            }).then(res => {calendarRef.current.getApi().refetchEvents()})
            .catch(err => console.error(err))
            } 
        });

    }else {
        await Swal.fire({
            title: `${startDate} - ${endDate}`,
            text: `تعداد موافقان تا کنون : ${arg.event.extendedProps.choice_count}`,
            //icon: 'warning',
            showCancelButton: true,
            showDenyButton: role==='manager',
            confirmButtonColor: 'rgba(255, 187, 0, 1)',
            cancelButtonColor: 'rgba(51, 85, 221, 1)',
            denyButtonColor:'#d33',
            confirmButtonText: 'پس گرفتن رای',
            cancelButtonText: 'بستن',
            denyButtonText:'delete',
            background: '#fff',

   
            //reverseButtons:true
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`${API_BASE_URL}/event/time-ranges/${arg.event.id}/revoke/`,{
                method:'POST',
                headers:{
                    'Authorization': `Bearer ${token}` 
                }
            })
            .then(res => {calendarRef.current.getApi().refetchEvents()}).catch(err => console.error(err))
            } else if (result.isDenied) {
              fetch(`${API_BASE_URL}/event/time-ranges/${arg.event.id}/`,{
                method:'DELETE',
                headers:{
                    'Authorization': `Bearer ${token}` 
                }
              }).then(res => {calendarRef.current.getApi().refetchEvents()}).catch(err => console.error(err))
            }
        });

    }

  }



  const updateEvent = async(eventData,eventId,revertFunc) => {
    try{
        const res = await fetch(`${API_BASE_URL}/event/time-ranges/${eventId}/`,{
            method:'PATCH',
            headers:{
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}` 
            },
            body:JSON.stringify(eventData)
        })
        if(res.status>=200&&res.status<300){
            calendarRef.current.getApi().refetchEvents();
        }
    }catch(err){
        revertFunc();
    }
  }


  const handleEventDrop = (args) => {
    const event = args.event;
    const revertFunc = args.revertFunc;

    const eventData = {
      start:event.start.toISOString(),
      end:event.end?.toISOString()
    }

    let my_id = parseInt(localStorage.getItem('user_id'));
    if((event.extendedProps.manager.id===my_id && !event.extendedProps.user)){
      updateEvent(eventData,event.id,revertFunc);
    }
  }

    const onClickAddButton = () => {
        setTimeForm({
            id:0, 
            dayOfWeek:0,
            startTime:'',
            endTime:''
        });
        setOpenAddRangeDialog(true);
    }

    const onClickEditIcon = (range) => {
        setTimeForm({
            id:range.id,
            dayOfWeek:range.dayOfWeek,
            startTime:range.startTime,
            endTime:range.endTime
        });
        setOpenUpdateRangeDialog(true);
    }

    const onChangeRangeForm = (e) => {
        const {name,value} = e.target;
        setTimeForm(prev => ({
            ...prev,
            [name]:value
        }))
    }


    const eventDidMount= (info) => {
        let start = convertUTCToTimezone(info.event.start.toISOString(),timezone);
        let end = convertUTCToTimezone(info.event.end.toISOString(),timezone);
        let votes = info.event.extendedProps.choice_count;

        tippy(info.el, {
        content: `${start} - ${end} - ${votes} `, 
        placement: 'top',
        theme: 'light',
        });
        
    }

    
    const onClickAbout = () => {
        setOpenAbout(true);
    }


const getUserValidRange = () => {
  const id = parseInt(localStorage.getItem('user_id'));
  let role = 'user'
  if(type.owner.id===id){
    role = 'manager'
  }
  
  switch(role) {
    case 'manager':
      return null; 
    
    case 'user':
      /*if(type.start  && type.end){
        return {
          start: '9999-12-30',
          end:'9999-12-29'
        }
      }*/
      return {
        start: new Date().toISOString().split('T')[0]
      };
  }
};

/*
const getUserSelectAllow = () => {
  const id = parseInt(localStorage.getItem('user_id'));
  let role = 'user'
  if(type.owner.id===id){
    role = 'manager'
  }
  
  switch(role) {
    case 'manager':
      return true; 
    
    case 'user':
      if(type.start&&type.end){
        return false
      }
      return true
  }
};*/





    /*style={{display:'grid',alignItems:'flex-start',gridTemplateColumns:'repeat(4,minmax(100px,200px))',gap:'15px'}} */
    return(<div>
        <IconButton>
            <ArrowBackIcon onClick={() => router.back()}/>
        </IconButton>
        
      <style jsx global>{`
        .fc .fc-timegrid-slot {
          height: ${slotHeight}px !important;
        }


        .fc .fc-button {
          text-transform: capitalize;
          border: none;
          margin-top: 5px;
          background-color: #0e4784;
          color: rgb(255, 255, 255);
        }
      `}
    </style>

        <h2><p style={{fontSize:'xx-large',color:'#4a08a5'}}>{eventType.title} <PeopleIcon/></p></h2>
    <div dir="rtl" style={{ padding: '20px', fontFamily: 'tahoma' }}>

      <FullCalendar
      //hiddenDays={getHidden}
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin,listPlugin,rrulePlugin,bootstrapPlugin,momentTimezonePlugin]}
        initialView="timeGridWeek"
        ref={calendarRef}
        
        customButtons={{
            about: {
            text: '?',
            click: onClickAbout,
            hint:'about'
            }
        }}
        headerToolbar={{
          left: 'prevYear,prev,next,nextYear today about',
          center: 'title',
          right: 'dayGridMonth,timeGridWeek,timeGridDay,listWeek',
        }}
        buttonText={{
          prevYear:'◁◁',
          prev: '◁',
          next: '▷',
          nextYear:'▷▷',
          today: '◯',
        }} 
        //selectAllow={() => getUserSelectAllow()}
        navLinks={true}
        timeZone={timezone}
        events={handleFetchEvents}
        dateClick={role==='manager'?handleDateClick:null}
        eventClick={handleEventClick}
        eventDrop={handleEventDrop}
        eventResize={handleEventDrop}
        eventOverlap={false}
        editable={false}
        eventDurationEditable={false}
        slotDuration={'00:30:00'}
        snapDuration={'00:30:00'}
        defaultTimedEventDuration={eventType.duration}
        slotLabelInterval="00:15:00"
        slotLabelFormat= {{
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        }}
        //slotLabelClassNames='span-container'

        slotLaneDidMount={(info) => {
          info.el.style.backgroundColor = '#f2f2f2ff';
          
          const hour = new Date(info.date).getHours();
          if (hour%2 === 1) {
              info.el.style.backgroundColor = '#fcfcfcff';
          }
      }}

        forceEventDuration={true}
        height="auto"
        selectable={true}
        selectConstraint={{start:'09:00:00',end:'19:00:00',daysOfWeek :[0,1,2,3]}}
        eventDidMount={eventDidMount}
        validRange={getUserValidRange}
      />

    <Box sx={{ mt: 2, p: 2, bgcolor: '#f5f5f5', borderRadius: 2 }}>
      <Typography variant="caption" sx={{ ml: 2 }}>
        تنظیم ارتفاع اسلات‌ها: {slotHeight}px
      </Typography>
      <input 
        type="range" 
        min="20" 
        max="140" 
        value={slotHeight} 
        onChange={(e) => setSlotHeight(parseInt(e.target.value))}
        style={{ width: '100%' }}
      />
      </Box>

    </div>

        

      <Dialog open={openAbout} onClose={() => setOpenAbout(false)}>
        <DialogTitle>
            <p style={{fontSize:'22px',color:'#4a08a5'}}>{type.title}</p>
            
        </DialogTitle>
        <DialogContent>
            <p>organizer : <Link href={`/users/${type.owner.id}`} legacyBehavior>
                <a  style={{ textDecoration: 'underline' }} className='span-container-red'>
                {type.owner.username}
                </a>
            </Link></p>
            <span>group</span>
            <span>{type.location}</span>
            <p>{type.description}</p>
            <span >duration : {type.duration} </span>
            <span>gap : {type.gap}</span>
            <br></br>
            
            <p className='span-container'>Select your preferred time slots. The time with the most votes will be selected</p>
            
        </DialogContent>
        <DialogActions>
            <Button onClick={() => setOpenAbout(false)}>ok</Button>
        </DialogActions>
      </Dialog>

       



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
    </div>);

}

export default GroupEventCalendar;