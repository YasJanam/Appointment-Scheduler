'use client';
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

import React, { useRef,useEffect, useState, useCallback } from 'react';
//import api from '../services/api'
import toast, { Toaster } from 'react-hot-toast';

import { getCookie } from 'cookies-next';
import { useRouter } from 'next/navigation';

import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import listPlugin from '@fullcalendar/list';
import rrulePlugin from '@fullcalendar/rrule';
import bootstrapPlugin from '@fullcalendar/bootstrap';
import momentTimezonePlugin from '@fullcalendar/moment-timezone';

import { Calendar } from '@fullcalendar/core/index.js';
import { DateTime , Duration } from 'luxon';


import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { FormControl, InputLabel, Select, MenuItem,
   IconButton, Typography ,Stack, duration, Box} from '@mui/material';

import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

import ArrowBackIcon from '@mui/icons-material/ArrowBack';
//import IconButton from '@mui/material/IconButton';
import PersonIcon from '@mui/icons-material/Person';
import ScheduleIcon from '@mui/icons-material/Schedule';
import AddCircleIcon from '@mui/icons-material/AddCircle';


import SaveIcon from '@mui/icons-material/Save';
import SaveAsIcon from '@mui/icons-material/SaveAs';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import CheckIcon from '@mui/icons-material/Check';
import DoneIcon from '@mui/icons-material/Done';

import Swal from 'sweetalert2';

import tippy from 'tippy.js';
import 'tippy.js/dist/tippy.css';    
import 'tippy.js/themes/light.css'; 
import 'tippy.js/themes/material.css'; 

import Link from 'next/link';

import useSWR from 'swr';



const weekDays = [
  'Sunday',
  'Monday', 
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday'
];

const weekMap = {
    0: 'SU', 
    1: 'MO', 
    2: 'TU', 
    3: 'WE', 
    4: 'TH', 
    5: 'FR', 
    6: 'SA'  
};


const addTimes = (duration, gap) => {
  const [durH, durM] = duration.split(':').map(Number);
  const [gapH, gapM] = gap.split(':').map(Number);
  
  const totalMinutes = (durH * 60 + durM) + (gapH * 60 + gapM);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:00`;
};


const addDurationToDate = (startDate, durationStr) => {
    const result = new Date(startDate);
    const [hours, minutes, seconds = 0] = durationStr.split(':').map(Number);
    
    result.setHours(result.getHours() + hours);
    result.setMinutes(result.getMinutes() + minutes);
    result.setSeconds(result.getSeconds() + seconds);
    
    return result;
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



// برای تبدیل rule ها
const convertToUTC = (dateStr, timeStr, fromTimezone) => {
    const localDateTime = `${dateStr}T${timeStr}`;
    
    const date = new Date(localDateTime);
    
    return date.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
};






function BookASession({eventType,initialWorkingHours,initialReservedEvents}){
  const token = getCookie('access_token');
  const router = useRouter();
  const timezone = localStorage.getItem('timezone');
  const calendarRef = useRef(null);
  const [type,setType] = useState(eventType);
  const [typeRanges,setTypeRanges] = useState([]);
    
  const [dialogeOpen,setDialogeOpen] = useState(false);
  const [selectedEvent,setSelectedEvent] = useState(null);

  const [eventForm,setEventForm] = useState({
    title:'',
    status:'',
    priority:'',
  });

  const [openAbout,setOpenAbout] = useState(false);
  
  const [slotDuration,setSlotDuration] = useState(eventType.duration);
  const [role,setRole] = useState('user');
  const [myId,setMyId] = useState(parseInt(localStorage.getItem('user_id')));
  const [roleButtons,setRoleButtons] =useState({
    manager: 'Rules showReservedEvents dayGridMonth,timeGridWeek,timeGridDay,listWeek',
    user: `showReservedEvents dayGridMonth,timeGridWeek,timeGridDay,listWeek`
  });

  const [rules,setRules] = useState(initialWorkingHours);
  const [openWorkingHours,setOpenWorkingHours] = useState(false);
  const [workinHoursEditId,setWorkingHoursEditId] = useState(0);

  //const [filteredWeekDays,setFilteredWeekDays] = useState([0,1,2,3,4,5,6]);
  const [workingHoursForm,setWorkingHoursForm] = useState({
    day_of_week:0,
    start:'08:00:00',
    duration:type.duration,
  })

  const [reservedEvents,setReservedEvents] = useState(initialReservedEvents || []);
  const [showReserved,setShowReserved] = useState(true);

  const [slotHeight, setSlotHeight] = useState(60);



    useEffect(() => {
      let slot = addTimes(eventType.duration,eventType.gap);
      setSlotDuration(slot);

      //handleFetchReservedEvents();
    },[eventType])

    useEffect(() => {
      handleFetchReservedEvents();
    },[])


    useEffect(() => {
      fetchTypeRanges();
    },[type])

   
    useEffect(() => {
      let my_id = parseInt(localStorage.getItem('user_id'));
      setMyId(my_id);
      if(eventType.owner.id===my_id){
        setRole('manager');
      }
    },[])

    /*
    useEffect(() => {
      filterWeekDays();
    },[workingHours])*/


  
    const resetRuleForm = () => {
      setWorkingHoursForm({
        day_of_week:0,
        start:'08:00:00',
        duration:type.duration
      })
    }

  // --------- swr (polling) ---------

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

  const {startDate,endDate} = getVisibleRange();
  const {data,error,mutate} = useSWR(`${API_BASE_URL}/events?user_id=${eventType.owner.id}&start=${startDate}&end=${endDate}`,
      fetcher,{
        refreshInterval:5000,
        revalidateOnFocus:true,
        revalidateOnReconnect:true
      }
    )
  
  useEffect(() => {
    if (data) {
      calendarRef.current?.getApi().refetchEvents();
      //handleFetchReservedEvents();
    }
  }, [data]);




  const fetchRules = async() => {
    await fetch(`${API_BASE_URL}/rules?event_type_id=${type.id}`,{
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}` 
        }
      }).then(res => res.json()).then(data => setRules(data)).catch(err => console.error(err))
  }

  const onChangeEventForm = (arg) => {
    const {name,value} = arg.target;
    setEventForm(prev => ({
      ...prev,
      [name]:value
    }))
  }

  const handleUpdateEventInfos = async() => {
    await fetch(`${API_BASE_URL}/my-events/${selectedEvent.id}/`,{
        method:'PATCH',
        headers:{
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}` 
        },
        body:JSON.stringify(eventForm)
    }).then(res => calendarRef.current.getApi().refetchEvents()).catch(err => {console.error(err)})
    .finally(() => setDialogeOpen(false))

  }


  const fetchTypeRanges = async() => {
    await fetch(`${API_BASE_URL}/event/time-ranges/${type.id}/`,{
        method:'GET',
        headers:{
            'Authorization': `Bearer ${token}` 
        }
    }).then(res => res.json()).then(data => setTypeRanges(data))
    .catch(err => console.error(err))   
  }


    const createEvent = async(eventData) => {
        await fetch(`${API_BASE_URL}/events/`,{
            method:'POST',
            headers:{
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body:JSON.stringify(eventData)
        }).then(res => {calendarRef.current.getApi().refetchEvents();
          //if(res.status>=200 && res.status<300)
//toast.success('reserved!')
        })
        .then(res => handleFetchReservedEvents()).catch(err => console.error(err))
    }



  const handleDateClick = async(arg) => {
    if(rules&&rules.length>0){
      return
    }

    const name = await Swal.fire({
        title: 'ثبت رزرو',
        html: `
          <input type="text" id="name" class="swal2-input" placeholder="title">
        `,
        confirmButtonText: 'ثبت رزرو',
        cancelButtonText: 'انصراف',
        showCancelButton: true,
        preConfirm: () => {
          const name = document.getElementById('name').value;
          
          if (!name) {
            Swal.showValidationMessage('نام الزامی است');
            return false;
          }
          return name ;
        }
      })
      
    let event_type_id = parseInt(type.id);
    let manager_id = parseInt(type.owner.id);
    //alert(name.value);
    
    let startDate = arg.date.toISOString();
    //alert(startDate.toISOString());
    let endDate = addDurationToDate(startDate, type.duration).toISOString();
    //alert(`${startDate} - ${endDate}`);
    
    const eventData = {
      event_type_id:event_type_id,
      manager_id:manager_id,
      user_id:myId,
      title:name.value,
      description:type.description,
      start:startDate,//.toISOString(),
      end:endDate  //arg.date.toISOString() ,
    }
    createEvent(eventData);
  }


  const updateEvent = async(eventData,eventId,revertFunc) => {
    await fetch(`${API_BASE_URL}/events/${eventId}/`,{
        method:'PATCH',
        headers:{
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}` 
        },
        body:JSON.stringify(eventData)
    }).then(res => calendarRef.current.getApi().refetchEvents()).catch(err => revertFunc())
     .finally(() => setDialogeOpen(false))
  }



  const handleEventDrop = (args) => {
    const revertFunc = args.revertFunc;

    /*if(rules&&rules.length>0){
      revertFunc;
      return
    }*/

    const event = args.event;
    

    const eventDate = {
      start:event.start.toISOString(),
      end:event.end?.toISOString()
    }

    let my_id = parseInt(localStorage.getItem('user_id'));

    

    if( event.extendedProps.manager.id===my_id){
        updateEvent(eventDate,event.id,revertFunc);
    }else if (event.extendedProps.user && event.extendedProps.user.id === my_id){
        updateEvent(eventDate,event.id,revertFunc);
    }else {
      calendarRef.current.getApi().refetchEvents();
      toast.error('فقط نوبت خودتان را میتوانید تغییر دهید');
    }
    //calendarRef.current.getApi().refetchEvents();
  }


  /*
  const handleEventClick = (arg) => {
    const event = arg.event;
    let my_id = parseInt(localStorage.getItem('user_id'));
    if(event.extendedProps.manager.id===my_id || (event.extendedProps.user && event.extendedProps.user.id === my_id)){
    setSelectedEvent(arg.event);
    setDialogeOpen(true);
    setEventForm({
      title:arg.event.title,
      status : arg.event.extendedProps?.status,
      priority : arg.event.extendedProps?.priority
    });
  }

  }*/


  
  const handleEventClick = async(arg) => { 

    let startDate = arg.event.start.toISOString();
    let endDate = arg.event.end.toISOString();
    
    let stTime = convertUTCToTimezone(startDate,timezone).split(' ')[1];
    let enTime = convertUTCToTimezone(endDate,timezone).split(' ')[1];
   
    let stDate = convertUTCToTimezone(startDate,timezone).split(',')[0];
    let enDate = convertUTCToTimezone(endDate,timezone).split(',')[0];

    const name = await Swal.fire({
    title: `${stTime}-${enTime}`,
    text: `${stDate}-${enDate}`,
    confirmButtonText: 'اخذ',
    cancelButtonText: 'انصراف',
    showCancelButton: true,
    preConfirm: () => {
      return true
    }
  })

  if(name){
    let event_type_id = parseInt(type.id);
    let manager_id = parseInt(type.owner.id);
    
    //let startDate = arg.date.toISOString();
    //let endDate = addDurationToDate(startDate, type.duration).toISOString();
    
    const eventData = {
      event_type_id:event_type_id,
      manager_id:manager_id,
      user_id:myId,
      title:type.title,
      description:type.description,
      start:startDate,//.toISOString(),
      end:endDate  //arg.date.toISOString() ,
    }
    createEvent(eventData);
  }
  }


  
  const handleEventClick2 = async(arg) => { 

    let manager = arg.event.extendedProps.manager?.id;
    let user = arg.event.extendedProps.user?.id;

    let editability = (manager&&myId===manager) || (user&&myId===user)

    if(!editability)
      return;


    let startDate = arg.event.start.toISOString();
    let endDate = arg.event.end.toISOString();
    
    let stTime = convertUTCToTimezone(startDate,timezone).split(' ')[1];
    let enTime = convertUTCToTimezone(endDate,timezone).split(' ')[1];
   
    let stDate = convertUTCToTimezone(startDate,timezone).split(',')[0];
    let enDate = convertUTCToTimezone(endDate,timezone).split(',')[0];

    await Swal.fire({
    title: `${stTime}-${enTime}`,
    text: `${stDate}-${enDate}`,
    confirmButtonText: `delete`,
    cancelButtonText: 'close',
    showCancelButton: true,
    showConfirmButton:editability,
    preConfirm: async() => {
      await fetch(`${API_BASE_URL}/events/${parseInt(arg.event.id)}/`,{
        method:'DELETE',
        headers:{
            'Authorization': `Bearer ${token}` 
        }
      }).then(res => calendarRef.current?.getApi().refetchEvents())
    }
  })

  }


  const handleFetchEvents = useCallback((info,successCallback,failureCallback) => {
    const startDate = info.start.toISOString();
    const endDate = info.end.toISOString();   
    
    //user_id=${eventType.owner.id}
    
    fetch(`${API_BASE_URL}/events?event_type_id=${parseInt(eventType.id)}&start=${startDate}&end=${endDate}`,{
        method:'GET',
        headers:{
            'Authorization': `Bearer ${token}` 
        }
    }).then(res => res.json()).then(data => {
      let id = parseInt(localStorage.getItem('user_id'));
      if(data){
        data.map(d => {
          if((d.manager&&d.manager.id===id)||(d.user&&d.user.id===id)){
            d.color='#00c92fff'
          }else{
            d.title=''
            d.color='#9E9E9E'
          }
        })
      }
      return data;
    }).then(data => successCallback(data))
    .catch(err => failureCallback(err))   

  },[]);



   const handleFetchReservedEvents = async() => {
    const {startDate,endDate} = getVisibleRange();
    //if(!startDate || ! endDate) return;  
   
    fetch(`${API_BASE_URL}/events?event_type_id=${parseInt(eventType.id)}&start=${startDate}&end=${endDate}`,{
        method:'GET',
        headers:{
            'Authorization': `Bearer ${token}` 
        }
    }).then(res => res.json()).then(data => {data.map(d => (d.color='#e3e3e3ff'))})
    .then(data => setReservedEvents(data))
    //.then(data => data)
    .catch(err => err)   
  }


/*
const renderEventContent = (info) => {
    const startDate = new Date(info.event.start.toISOString());
    
    let isReserved = false;
    
    if (reservedEvents && reservedEvents.length) {
        for (const event of reservedEvents) {
            if (!event.start) continue;
            const st = new Date(event.start);
            const en = new Date(event.end);
            if (startDate >= st && startDate < en) {
                isReserved = true;
                break;
            }
        }
    }
    return React.createElement('div', {
        style: {
            backgroundColor: isReserved ? '#e5e5e5ff' : '',
            padding: '2px 4px',
            borderRadius: '4px',
            color: '#fff',
            fontSize: '12px'
        }
    }, isReserved ? 'reserved' : info.event.title);
};
*/





const handleFetchRules = useCallback(async(info, successCallback, failureCallback) => {
    const startDate = info.start;
    const endDate = info.end;
    let events = [];

    rules.forEach(rule => {
        const year = startDate.getFullYear();
        const month = String(startDate.getMonth() + 1).padStart(2, '0');
        const day = String(startDate.getDate()).padStart(2, '0');
        const dateStr = `${year}-${month}-${day}`;
        
        const utcDateTime = convertToUTC(dateStr, rule.start, rule.timezone);
        
        const untilYear = endDate.getFullYear();
        const untilMonth = String(endDate.getMonth() + 1).padStart(2, '0');
        const untilDay = String(endDate.getDate()).padStart(2, '0');
        const untilStr = `${untilYear}${untilMonth}${untilDay}T235959Z`;
        
        const rruleStr = `DTSTART:${utcDateTime}\nRRULE:FREQ=WEEKLY;BYDAY=${weekMap[rule.day_of_week]};UNTIL=${untilStr}`;

        let dur = `${type.duration}:00`;
        if(rule.duration){
          dur = rule.duration
        }
        
        events.push({
            title: type.title,
            rrule: rruleStr,
            duration: dur,
            color: '#3593f1ff',
        });
    });

    successCallback(events);
}, [rules, type?.duration]);




  const eventDidMount= (info) => {
    //let startDate = info.event.start.toISOString().split('T')[1].split('Z')[0];
    //let endDate = info.event.end.toISOString().split('T')[1].split('Z')[0];
    let start = convertUTCToTimezone(info.event.start.toISOString(),timezone);
    let end = convertUTCToTimezone(info.event.end.toISOString(),timezone);
    //let user_id = parseInt(localStorage.getItem('user_id'));

    let manager = info.event.extendedProps.manager?.id;
    let user = info.event.extendedProps.user?.id;
    
      tippy(info.el, {
      content: `${info.event.title} (${start} - ${end})`, 
      placement: 'top',
    });
    
    info.el.addEventListener('mouseenter', () => {
      if(showReserved){
        if((manager&&manager===myId)||(user&&user===myId)){
          info.el.style.backgroundColor = '#ff6b6b'; 
          info.el.style.borderColor = '#ff0000';
        }
      }else{
        info.el.style.backgroundColor = '#ff6b6b'; 
          info.el.style.borderColor = '#ff0000';
      }
      
    });
    
    info.el.addEventListener('mouseleave', () => {
      if(showReserved){
        if((manager&&manager===myId)||user&&user===myId){
        info.el.style.backgroundColor =  '#20e013ff';
        info.el.style.borderColor =  '#1ee011ff';
      }else{
        info.el.style.backgroundColor =  '#9E9E9E';
        info.el.style.borderColor =  '#9E9E9E';
      }
      }else {
        info.el.style.backgroundColor =  '';
        info.el.style.borderColor =  '';
      }
      
    });
  }

  
  const deleteSelectedEvent = async() => {
    await fetch(`${API_BASE_URL}/events/${selectedEvent.id}/`,{
        method:'DELETE',
        headers:{
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}` 
        },
    }).then(res => {
      calendarRef.current.getApi().refetchEvents();
      setSelectedEvent(null);
      setDialogeOpen(false);
    }).catch(err => {console.error(err);})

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
      return {
        start: new Date().toISOString().split('T')[0]// فقط از امروز به بعد
      };
  }
};



  const onClickEditWorkingHours = (working) => {
    setWorkingHoursEditId(working.id);
    setWorkingHoursForm({
      day_of_week:working.day_of_week,
      start:working.start,
      duration:working.duration
    })
  }

  const onChangeWorkingHoursForm  = (e) => {
    const {name,value} = e.target;

    setWorkingHoursForm(prev => ({
      ...prev,
      [name]:value
    }))
  }



  const updateRule = async(id) => { 
    await fetch(`${API_BASE_URL}/rules/${id}/`,{
      method:'PATCH',
      headers:{
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}` 
      },
      body:JSON.stringify({
        timezone:timezone,
        ...workingHoursForm})
    }).then(res => fetchRules()).then(() => {
      resetRuleForm();
      setWorkingHoursEditId(0);
    }).catch(err => console.error(err));
    //filterWeekDays();
  }


  const deleteRule = async(id) => {
    await fetch(`${API_BASE_URL}/rules/${id}/`,{
      method:'DELETE',
      headers:{
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}` 
      },
    
    }).then(res => fetchRules()).then(res => {
      resetRuleForm();
     
    }).catch(err => console.error(err))
    //filterWeekDays();
  }


  
 const createRule = async() => {
    await fetch(`${API_BASE_URL}/rules/`,{
      method:'POST',
      headers:{
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}` 
      },
      body:JSON.stringify({
        event_type_id:parseInt(type.id),
        timezone: timezone,
        ...workingHoursForm})
    }).then(res => fetchRules()).then(data => {
      resetRuleForm();
      setWorkingHoursEditId(-1);
    }).catch(err => console.error(err))
    //filterWeekDays();
  }



  return (
    <>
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

    <h2><p style={{fontSize:'xx-large',color:'#4a08a5'}}>{eventType.title} <PersonIcon/></p></h2>
 
     
    <div dir="rtl" style={{ padding: '10px', fontFamily: 'tahoma' }}>
      
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin,listPlugin,rrulePlugin,bootstrapPlugin,momentTimezonePlugin]}
        //themeSystem='bootstrap'
        initialView="timeGridWeek"
        ref={calendarRef}
        timeZone={timezone}
        customButtons={{
          about:{text: '?',click: () => setOpenAbout(true),hint:'about'},
          Rules:{text:`⏲`,
            click:() => setOpenWorkingHours(true),
          hint:'working hours',},
          showReservedEvents:{
            //text:showReserved?'rules':'reserved',
            text:showReserved?'	🔓':'🔒',
            click:() => setShowReserved(!showReserved),
            hint:showReserved?'reservation':'reserved'
          }
        }}
        //locale="fa"
        navLinks={true}

        headerToolbar={{
          left: 'prevYear,prev,next,nextYear today about',
          center: 'title',
          right: roleButtons[role]
          //'Rules showReservedEvents dayGridMonth,timeGridWeek,timeGridDay,listWeek',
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
        events={showReserved?handleFetchEvents:handleFetchRules}
        //eventContent={renderEventContent}
        dateClick={handleDateClick}
        eventClick={showReserved?handleEventClick2:handleEventClick}
        //eventDrop={handleEventDrop}
        //eventResize={handleEventDrop}
        //eventColor= 'gray'
        //eventAllow={handleAllow}
        editable={false}
        //editable={showReserved?true:!(rules&&rules.length)}
        selectOverlap={false}
        eventOverlap={false}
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
        //select={handleSelect}
        //selectConstraint={{start:'09:00:00',end:'19:00:00',daysOfWeek :[0,1,2,3]}}
        eventDidMount={eventDidMount}
        validRange={getUserValidRange()}
       //eventConstraint='bu'
       
        
        //eventColor={(event) => getEventColorByUser(event)}
        //contentHeight='auto'
        //aspectRatio={6}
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
    

    {selectedEvent?(
     <Dialog open={dialogeOpen} onClose={() => setDialogeOpen(false)}
     onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.preventDefault(); 
          handleFetchEvents();
        }
      }}
     >
        <DialogTitle>
          {selectedEvent.title}</DialogTitle>
        <DialogContent>
          <div style={{marginBottom:'10px'}}>
          <span className='span-container'>{selectedEvent.start.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
            } - {selectedEvent.end.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
          </span>
          </div>

          <TextField fullWidth  label="title" name='title' value={eventForm.title}
          onChange={onChangeEventForm}
          />

          <FormControl  sx={{marginRight:'10px',marginTop:'10px',width:'27%'}} >
          <InputLabel>priority</InputLabel>
          <Select label="priority" name='priority' value={eventForm.priority}
          onChange={onChangeEventForm}
          >
            <MenuItem value="">--</MenuItem>
            <MenuItem value="low">Low</MenuItem>
            <MenuItem value="medium">Medium</MenuItem>
            <MenuItem value="high">High</MenuItem>
          </Select>
          </FormControl>

          <FormControl sx={{margin:'10px',width:'27%'}} >
          <InputLabel>status</InputLabel>
          <Select label="status" name='status' value={eventForm.status}
          onChange={onChangeEventForm}
          >
            <MenuItem value="pending">Pending</MenuItem>
            <MenuItem value="ongoing">Ongoing</MenuItem>
            <MenuItem value="completed">Completed</MenuItem>
            <MenuItem value="cancelled">Cancelled</MenuItem>
          </Select>
          </FormControl>         

        </DialogContent>
        <DialogActions>
          <Button onClick={handleUpdateEventInfos} variant='contained'>save</Button>
          <IconButton><DeleteIcon onClick={deleteSelectedEvent}/></IconButton>
        </DialogActions>
      </Dialog> 
    ):<></>}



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
            <span>1-1 event</span>
            <span>{type.location}</span>

            <p>{type.description}</p>
            
            <span>duration : {type.duration} </span>
            <span>gap : {type.gap}</span>
            
            <br></br>
            
            <p className='span-container'>Select your preferred time slots. The time with the most votes will be selected</p>
            
        </DialogContent>
        <DialogActions>
            <Button onClick={() => setOpenAbout(false)}>ok</Button>
        </DialogActions>
      </Dialog>


      <Dialog open={openWorkingHours} onClose={() => setOpenWorkingHours(false)}>
        <DialogTitle>
          rules
        </DialogTitle>
        <DialogContent>
            {/*weekDays.length?(*/}
            <Stack className='active-div2' direction={'row'} spacing={2}>
              <Select label='day_of_week' name='day_of_week' value={workingHoursForm.day_of_week} onChange={onChangeWorkingHoursForm}>
                <MenuItem value={-1} style={{color:"#cbcbcbff"}}>DayOfWeek</MenuItem>
                {weekDays.map( (day,index) => (
                  <MenuItem key={index} value={index}>
                    {day}
                  </MenuItem>
                ))}

              </Select>
              <TextField   label='start' name='start' value={workingHoursForm.start} onChange={onChangeWorkingHoursForm}/>
              <TextField  label='duration' name='duration' value={workingHoursForm.duration} onChange={onChangeWorkingHoursForm}/>
              <IconButton><AddCircleIcon onClick={() => createRule()}/></IconButton>

            </Stack>
          {/*):<></>*/}
          {rules?(rules.map((w) => (
            (workinHoursEditId===w.id)?(<Stack className='active-div2' direction={'row'} spacing={2}>
              <TextField disabled={true}  name='day_of_week' value={weekDays[workingHoursForm.day_of_week]}/>
              <TextField   label='start' name='start' value={workingHoursForm.start} onChange={onChangeWorkingHoursForm}/>
              <TextField  label='duration' name='duration' value={workingHoursForm.duration} onChange={onChangeWorkingHoursForm}/>
              <IconButton><DeleteIcon onClick={() => deleteRule(w.id)}/></IconButton>
              <IconButton><DoneIcon onClick={() => updateRule(w.id)}/></IconButton>
            </Stack>):(
            <Stack className='active-div2' direction={'row'} spacing={2}>
              <TextField disabled={true} label='day_of_week' name='day_of_week' value={weekDays[w.day_of_week]}/>
              <TextField disabled={true}  label='start' name='start' value={w.start}/>
              <TextField disabled={true}  label='duration' name='duration' value={w.duration}/>
              <IconButton><DeleteIcon onClick={() => deleteRule(w.id)}/></IconButton>
              <IconButton><EditIcon onClick={() => onClickEditWorkingHours(w)}/></IconButton>
            </Stack>  
            )
            ))
          ):<></>}
        </DialogContent>
        <DialogActions>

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
    </>
  );

}


export default BookASession;