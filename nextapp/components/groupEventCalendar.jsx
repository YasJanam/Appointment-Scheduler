'use client';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

//import { useTimezone } from '../context/TimeZoneContext';

import React , {useState,useEffect,useRef,useCallback} from 'react';
import { useRouter } from 'next/navigation';
import { getCookie } from 'cookies-next';

import toast, { Toaster } from 'react-hot-toast';
import { FormControl, TextField, Stack , Card,
     DialogActions, Button, Container, Box, Tab, Dialog, DialogTitle,
      DialogContent, Select, MenuItem, Typography } from '@mui/material';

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

import CalendarTodayIcon from '@mui/icons-material/CalendarToday';

import tippy from 'tippy.js';
import 'tippy.js/dist/tippy.css';

import '../style/buttons.css';
import '../style/containers.css';
import '../style/common.css';
import '../style/fc.css';
import '../style/login.css';

import Link from 'next/link';
import { initSocket,getSocket } from '../context/socket';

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


function GroupEventCalendar({eventType,initialOwner,intitalSlotDuration,initialEventDuration}){ // eventRanges
    const token = getCookie('access_token');
    const router = useRouter();
    const [type,setType] = useState(eventType);
    const calendarRef = useRef(null);
    const [refetch,setRefetch] = useState(false);
    //const { timezone } = useTimezone();
    const [timezone,setTimezone] = useState(localStorage.getItem('timezone'));
    const [openAbout,setOpenAbout] = useState(false);
    const [myRole,setMyRole] = useState('user');
    const [myId,setMyId] = useState('');
    const [owner,setOwner] = useState(initialOwner);
    //const [timeRanges,setTimeRanges] = useState(eventRanges);
    const socketRef = useRef(null);

    const [timeForm,setTimeForm] = useState({
        id:0, // استفاده برای آپدیت
        start:0,
        end:'',
        choice_count:1
    });
   
    const [slotDuration,setSlotDuration] = useState(intitalSlotDuration);
    const [eventDuration,setEventDuration] = useState(initialEventDuration)

    const [slotHeight, setSlotHeight] = useState(60);

    useEffect(() => {
        let my_id = localStorage.getItem('user_id');
        setMyId(my_id);
        if(my_id===type.owner.toString()){
            setMyRole('manager');
        }


        let dur = eventType.duration;
        let slo = eventType.gap+dur;

        let slot = convertNumberToTiem(slo);//addTimes2(dur,gap);
        setSlotDuration(slot);

        let even = convertNumberToTiem(dur);
        setEventDuration(even);
    },[eventType])



     useEffect(() => {
        //alert('socket');
        const { io } = require('socket.io-client');
        const userId = localStorage.getItem('user_id');
        
        socketRef.current = io('http://localhost:3001', {
          //transports: ['websocket', 'polling'],
          auth: { 
              token: token,
              userId: userId
          },
            reconnection: true,
            reconnectionAttempts: 5,
            reconnectionDelay: 1000
        });
    
        socketRef.current.emit('join',`event_type_${String(eventType._id)}`)
    
        
        /*socketRef.current.onAny((event, ...args) => {
            console.log(' هر رویدادی اومد:', event, args);
        });*/
        
       
        socketRef.current.on('create_slot', (data) => {
            console.log('✅ create_slot دریافت شد:', data);
            calendarRef.current?.getApi()?.refetchEvents();
        });


        socketRef.current.on('change_slot', () => {
            console.log('✅ change_slot دریافت شد');
            calendarRef.current?.getApi()?.refetchEvents();
        });


        socketRef.current.on('change_timezone', (data) => {
            console.log('✅ change_timezone دریافت شد:');
            //localStorage.setItem('timezone',data.timezone);
            setTimezone(data.timezone)
            calendarRef.current?.getApi()?.refetchEvents(); 
        });
    
    
        socketRef.current.on('connect', () => {
            console.log('✅ سوکت متصل شد');
        });
    
        socketRef.current.on('connect_error', (err) => {
            console.log('❌ خطای اتصال:', err.message);
        });
        
        return () => {
            socketRef.current.disconnect();
        };
    }, []);

    useEffect(() => {
        calendarRef.current?.getApi()?.refetchEvents();
    },[refetch])


    const handleFetchEvents = useCallback((info,successCallback,failureCallback) => {
        //const token = getCookie('access_token');
        const startDate = info.start.toISOString();
        const endDate = info.end.toISOString();  
        
        fetch(`${API_BASE_URL}/slots?event_type=${type._id}&start=${startDate}&end=${endDate}`,{
            method:'GET',
            headers:{
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            }
        }).then(res => res.json())
        .then(data => {if(data&&data[0]){data[0].color='red'};return data}).then(data => successCallback(data)).catch(err => failureCallback(err))
    
    },[]);



    

    const voteDate = async(data) => {
        const time = await fetch(`${API_BASE_URL}/slots`,{
            method:'POST',
            headers:{
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            },
            body:JSON.stringify(data)
        }).then(res => res.json()) //setOpenAddRangeDialog(false);
        .catch(err => {toast.error(err.response.data)})


        await fetch(`${API_BASE_URL}/voters`,{
            method:'POST',
            headers:{
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            },
            body:JSON.stringify({
                slot:time.id,
                user:localStorage.getItem('user_id')
            })
        }).then(res => {calendarRef.current.getApi().refetchEvents()})  
        .catch(err => {toast.error(err.response)})
    }



 const handleDateClick = async(arg) => {
    let startDate = arg.date.toUTCString();
    
    const res = await Swal.fire({
            title: `${startDate}`,
            //text: `${startDate}`,
            text:`ساعت ${eventType.duration} به مدت `,
            //icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#30d635ff',
            cancelButtonColor: '#d33',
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
    const endDate = addDurationToDate(startDate, eventDuration);    
    const eventData = {
      event_type : type._id,
      start:arg.date.toISOString(),
      end:endDate.toISOString() ,
      
    }
    voteDate(eventData);
    }
  }




  const handleEventClick = async(arg) => {

    const has_voted = await fetch(`${API_BASE_URL}/slots/${arg.event.extendedProps._id}/has-voted`,{
        method:'GET',
        headers:{
            //'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
        },
    }).then(res => res.json()).catch(err => console.error(err))

    //alert(has_voted);

    let startDate = convertUTCToTimezone(arg.event.start.toISOString(),timezone);
    let endDate = convertUTCToTimezone(arg.event.end.toISOString(),timezone);
   
    if(!has_voted){
       await Swal.fire({
            title: `${startDate} - ${endDate}`,
            text: `تعداد موافقان تا کنون : ${arg.event.extendedProps.choice_count}`,
            //icon: 'info',
            showCancelButton: true,
            showDenyButton: myRole==='manager',
            confirmButtonColor: '#a9198cff',
            denyButtonColor:'#ff0000ff',
            cancelButtonColor: 'rgba(176, 176, 176, 1)',
            confirmButtonText: 'رای دادن',
            cancelButtonText: 'بستن',
            denyButtonText:'delete',
            //reverseButtons: true
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`${API_BASE_URL}/slots/${arg.event.extendedProps._id}/vote`,{
                method:'POST',
                headers:{
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}` 
                }
            }).then(res => {calendarRef.current.getApi().refetchEvents()})
            .catch(err => console.error(err))
            }  else if (result.isDenied) {
              fetch(`${API_BASE_URL}/slots/${arg.event.extendedProps._id}`,{
                method:'DELETE',
                headers:{
                    Authorization: `Bearer ${token}`
                }
              }).then(res => {calendarRef.current.getApi().refetchEvents()}).catch(err => console.error(err))
            }
        });

    }else {
        await Swal.fire({
            title: `${startDate} - ${endDate}`,
            text: `تعداد موافقان تا کنون : ${arg.event.extendedProps.choice_count}`,
            //icon: 'warning',
            showCancelButton: true,
            showDenyButton: myRole==='manager',
            confirmButtonColor: 'rgba(255, 187, 0, 1)',
            cancelButtonColor: 'rgba(0, 64, 255, 1)',
            denyButtonColor:'#d33',
            confirmButtonText: 'پس گرفتن رای',
            cancelButtonText: 'بستن',
            denyButtonText:'delete',
            background: '#fff',
            
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`${API_BASE_URL}/slots/${arg.event.extendedProps._id}/revoke`,{
                method:'PATCH',
                headers:{
                    Authorization: `Bearer ${token}`
                }
            })
            .then(res => {calendarRef.current.getApi().refetchEvents()}).catch(err => console.error(err))
            } else if (result.isDenied) {
              fetch(`${API_BASE_URL}/slots/${arg.event.extendedProps._id}`,{
                method:'DELETE',
                headers:{
                    Authorization: `Bearer ${token}` 
                }
              }).then(res => {calendarRef.current.getApi().refetchEvents()}).catch(err => console.error(err))
            }

        });

    }
  }



  const updateEvent = async(eventData,eventId,revertFunc) => {
    try{
        const res = await fetch(`${API_BASE_URL}/slots/${eventId}/`,{
            method:'PATCH',
            headers:{
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}` 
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

    let my_id = localStorage.getItem('user_id');
    if((event.extendedProps.manager===my_id && !event.extendedProps.user)){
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


    const getUserValidRange = () => {
        const id = localStorage.getItem('user_id');
        let role = 'user'
        if(String(type.owner)===id){
            role = 'manager'
        }
    }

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


    <div dir="rtl" style={{ padding: '20px', fontFamily: 'tahoma' }}>

      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin,listPlugin,rrulePlugin,bootstrapPlugin,momentTimezonePlugin]}
        initialView="timeGridWeek"
        ref={calendarRef}
        
        customButtons={{
            about: {
            text: '?',
            click: () => setOpenAbout(true),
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
        buttonHints={{
          prevYear:'prev year',
          prev:'prev week/month',
          next:'next week/month',
          nextYear:'next year',
          today:'today',
        }} 
        //selectAllow={() => getUserSelectAllow()}
        navLinks={true}
        timeZone={timezone}
        events={handleFetchEvents}
        dateClick={myRole==='manager'?handleDateClick:null}
        eventClick={handleEventClick}
        eventDrop={handleEventDrop}
        eventResize={handleEventDrop}
        eventOverlap={false}
        editable={false}
        eventDurationEditable={false}
        slotDuration={slotDuration}
        snapDuration={slotDuration }
        defaultTimedEventDuration={eventDuration}
        forceEventDuration={true}
        height="auto"
        selectable={true}
        slotLabelFormat= {{
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        }}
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
            <p>organizer : <Link href={`/users/${type.owner}`} legacyBehavior>
                <a  style={{ textDecoration: 'underline' }} className='span-container-red'>
                {owner.first_name} {owner.last_name} ({owner.username})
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