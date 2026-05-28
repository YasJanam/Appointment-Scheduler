'use client';
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

import React, { useRef,useEffect, useState, useCallback,useContext } from 'react';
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
import { FormControl, InputLabel, Select, MenuItem, IconButton,
   Typography ,Stack, duration, Box} from '@mui/material';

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


import '../style/buttons.css';
import '../style/containers.css';
import '../style/common.css';
import '../style/fc.css';
import '../style/login.css';


import Link from 'next/link';

import { initSocket,getSocket } from '../context/socket';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

dayjs.extend(utc);
dayjs.extend(timezone);

//import { start } from 'node:repl';

//let socket;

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


const addDurationToTime = (startDate, durationStr) => {
    const result = new Date(startDate);
    const [hours, minutes, seconds = 0] = durationStr.split(':').map(Number);
    
    result.setHours(result.getHours() + hours);
    result.setMinutes(result.getMinutes() + minutes);
    result.setSeconds(result.getSeconds() + seconds);
    
    //alert(result.toString())
    let time = result.toString().split(' ')[4]

    return time;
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

const addTimes2 = (duration, gap) => {
  const slot = convertNumberToTiem(duration + gap);
  return slot;
  
};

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

/*
const convertToUTC = (dateStr, timeStr, fromTimezone) => {
    const localDateTime = `${dateStr}T${timeStr}`;
    
    const date = new Date(localDateTime);
    
    return date.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
};
*/


const convertToUTC = (dateStr, timeStr, fromTimezone) => {
  const localTime = dayjs.tz(`${dateStr} ${timeStr}`, fromTimezone);
  const utcFormatted = localTime.utc().format('YYYYMMDDTHHmmss[Z]');
  return utcFormatted;
};
//const SocketContext = createContext();
//export const useSocket = () => useContext(SocketContext);


function BookASession({eventType,initialOwner,intialDuration,intialSlotDuration,initialWorkingHours,initialReservedEvents}){
  const token = getCookie('access_token');
  const router = useRouter();
  const [timezone,setTimezone] = useState(initialOwner.timezone);
  /*const [timezone, setTimezone] = useState(() => {
        if(typeof window !== 'undefined') {
            return localStorage.getItem('timezone') || 'Asia/Tehran';
        }
        return 'Asia/Tehran';
    });*/
  const calendarRef = useRef(null);
  const socketRef = useRef(null);
  const [type,setType] = useState(eventType);
  const [owner,setOwner] = useState(initialOwner);
  const [slotDuration,setSlotDuration] = useState(intialSlotDuration);
  const [eventDuration,setEventDuration] = useState(intialDuration);


  const [typeRanges,setTypeRanges] = useState([]);
  const [changeEvents,setChangeEvents] = useState(false);
    
  const [dialogeOpen,setDialogeOpen] = useState(false);
  const [selectedEvent,setSelectedEvent] = useState(null);

  const [eventForm,setEventForm] = useState({
    title:'',
    status:'',
    priority:'',
  });


  const [openAbout,setOpenAbout] = useState(false);
  const [myRole,setMyRole] = useState('user');
  const [myId,setMyId] = useState('');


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
    duration:60,
  })

  const [reservedEvents,setReservedEvents] = useState(initialReservedEvents || []);
  const [showReserved,setShowReserved] = useState(false);

  const [openHeightSlider,setOpenHeightSlider] = useState(false);
  const [slotHeight, setSlotHeight] = useState(60);
  //const [openCreateDialog,setOpenCreateDialog] = useState(false);
  //let slot = addTimes(eventType.duration,eventType.gap);
 
 


   /*useEffect(() => {

      console.log('🟢 Getting socket...');

      
      if(!socketRef.current) {
            console.log('🟢 Creating socket once...');
            socketRef.current = initSocket(token);
        }
      
      if(socketRef.current.connected) {
          console.log('✅ Socket already connected');
          //isConnected.current = true;
      }
      
      socketRef.current.on('connect', () => {
          console.log('✅✅✅ Socket CONNECTED in component!');
          //isConnected.current = true;
      });
        

        const handleCreateEvent = (data) => {
            console.log('Event received:', data);
            //if(data?.event_type.toString() === type?._id) {
            calendarRef.current?.getApi()?.refetchEvents();
            //}
        };
        
        socketRef.current.on('create_event', handleCreateEvent);
        
        return () => {
            socketRef.current.off('create_event', handleCreateEvent);
        };
    }, [type?._id,token,type]);*/


  useEffect(() => {
    //alert('socket');
    const { io } = require('socket.io-client');
    const userId = localStorage.getItem('user_id');
    
    socketRef.current = io('http://localhost:4000', {
      //transports: ['websocket', 'polling'],
      auth: { 
          token: token,
          userId: userId
      },
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 1000
    });

    socketRef.current.emit('event_type_join',{
            userId:userId,
            token:token,
            event_type:eventType.id
        })

    
    /*socketRef.current.onAny((event, ...args) => {
        console.log('📡 هر رویدادی اومد:', event, args);
    });*/
    
   
    socketRef.current.on('create_event', (data) => {
        console.log('✅ create_event دریافت شد:', data);
        calendarRef.current?.getApi()?.refetchEvents();
    });

    socketRef.current.on('change_event',(data) => {
      console.log(`✅ change_event (${data.msg}) دریافت شد`);
      calendarRef.current?.getApi()?.refetchEvents();
    })

    socketRef.current.on('change_timezone', (data) => {
        console.log('✅ change_timezone دریافت شد:');
        //localStorage.setItem('timezone',data.timezone);
          setTimezone(data.timezone)
        calendarRef.current?.getApi()?.refetchEvents();     
        });
    
    socketRef.current.on('connect', () => {
        console.log('✅ سوکت متصل شد');
    });

    /*socketRef.current.on('crud_rule',() => {
        if(!showReserved){
          console.log('crud_rule دریافت شد !')
          calendarRef.current?.getApi()?.refetchEvents(); 
        }
    })*/
    
    socketRef.current.on('connect_error', (err) => {
        console.log('❌ خطای اتصال:', err.message);
    });
    
    return () => {
        socketRef.current.disconnect();
    };
}, []);


  useEffect(() => {
    setTimezone(localStorage.getItem('timezone'));

    let my_id = localStorage.getItem('user_id');
    setMyId(my_id);
    if(my_id===owner.id){
      setMyRole('manager');
    }


    let dur = eventType.duration;
    let slo = eventType.gap+dur;

    let slot = convertNumberToTiem(slo);//addTimes2(dur,gap);
    setSlotDuration(slot);

    let even = convertNumberToTiem(dur);
    setEventDuration(even);
  },[])


  useEffect(() => {
    handleFetchReservedEvents();
  })


  const resetRuleForm = () => {
      setWorkingHoursForm({
        day_of_week:0,
        start:'08:00:00',
        duration:60
      })
    }

  
  
    /*useEffect(() => {
      let dur = eventType.duration;
      let slo = eventType.gap+dur;

      let slot = convertNumberToTiem(slo);//addTimes2(dur,gap);
      setSlotDuration(slot);

      let even = convertNumberToTiem(dur);
      setEventDuration(even);
    },[type])*/



    /*useEffect(() => {
      fetchTypeRanges();
    },[type])*/
   

  const onChangeEventForm = (arg) => {
    const {name,value} = arg.target;
    setEventForm(prev => ({
      ...prev,
      [name]:value
    }))
  }

   const getVisibleRange = () => {
    const calendarApi = calendarRef.current?.getApi();
    if (!calendarApi) return {startDate:null,endDate:null};
    
    return {
      startDate: calendarApi.view.activeStart.toISOString() ,
      endDate: calendarApi.view.activeEnd.toISOString()
    };
};

  const handleUpdateEventInfos = async() => {
    await fetch(`${API_BASE_URL}/events/${selectedEvent.id}/`,{
        method:'PATCH',
        headers:{
        'Content-Type': 'application/json',
        'x-token':token
        },
        body:JSON.stringify(eventForm)
    }).then(res => res.json())
    .then(res => {
      if(res.ok){
        calendarRef.current.getApi().refetchEvents()
      }
    }).catch(err => {console.error(err)})
    .finally(() => setDialogeOpen(false))
  }
  


  const fetchTypeRanges = async() => {
    await fetch(`${API_BASE_URL}/slotes/${type.id}/`,{
        method:'GET',
        headers:{
            'x-token':token 
        }
    }).then(res => res.json()).then(data => setTypeRanges(data.msg))
    .catch(err => console.error(err))   
  }


  const createEvent = async(eventData) => {
      await fetch(`${API_BASE_URL}/events/`,{
          method:'POST',
          headers:{
              'Content-Type': 'application/json',
              'x-token':token
          },
          body:JSON.stringify(eventData)
      }).then(res => res.json()).then(res => {
        if(!res.ok){
          toast.error(res.msg)
        }else if(res.ok){
          calendarRef.current.getApi().refetchEvents();
        }
      })
      .catch(err =>  console.error(err))
  }

  

  const handleDateClick = async(arg) => {
     if(rules&&rules.length>0){
        return  
    }

    if(myRole==='user'){
      return
    }

    let create_ = false;
    const name  = await Swal.fire({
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
          create_ = true;
          return name  ;
        }
      
      })

    let event_type_id = type.id;
    let manager_id = type.owner;
    
    let startDate = arg.date.toISOString();
    let endDate = addDurationToDate(startDate, eventDuration).toISOString();
    
    if(!create_){
      return;
    }

    const eventData = {
      event_type:event_type_id,
      manager:manager_id,
      user:localStorage.getItem('user_id'),
      title:name.value,
      start:startDate,
      end:endDate 
    }
    createEvent(eventData);
  }


  const updateEvent = async(eventData,eventId,revertFunc) => {
    await fetch(`${API_BASE_URL}/events/${eventId}/`,{
        method:'PATCH',
        headers:{
        'Content-Type': 'application/json',
        'x-token':token
        },
        body:JSON.stringify(eventData)
    }).then(res => calendarRef.current.getApi().refetchEvents()).catch(err => revertFunc())
     .finally(() => setDialogeOpen(false))
  }



  const handleEventDrop = (args) => {
    const event = args.event;
    const revertFunc = args.revertFunc;

    const eventDate = {
      start:event.start.toISOString(),
      end:event.end?.toISOString()
    }

    let my_id = localStorage.getItem('user_id');


    if( event.extendedProps.manager.toString()===my_id){
        updateEvent(eventDate,event.id,revertFunc);
    }else if (event.extendedProps.user && event.extendedProps.user.toString() === my_id){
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
    let my_id = localStorage.getItem('user_id');
    if(event.extendedProps.manager.toString()===my_id || (event.extendedProps.user && event.extendedProps.user.toString() === my_id)){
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
    let event_type_id = type.id;
    let manager_id = type.owner//.toString();
    
    //let startDate = arg.date.toISOString();
    //let endDate = addDurationToDate(startDate, type.duration).toISOString();
    
    const eventData = {
      event_type:event_type_id,
      manager:manager_id,
      user:myId,
      title:type.title,
      description:type.description,
      start:startDate,//.toISOString(),
      end:endDate  //arg.date.toISOString() ,
    }
    createEvent(eventData);
  }
  }




  
  const handleEventClick2 = async(arg) => { 

    let manager = arg.event.extendedProps.manager;
    let user = arg.event.extendedProps.user;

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
      await fetch(`${API_BASE_URL}/events/${arg.event.id}/`,{
        method:'DELETE',
        headers:{
            'x-token':token
        }
      }).then(res => calendarRef.current?.getApi().refetchEvents())
    }
  })
  }




  const handleFetchEvents = useCallback((info,successCallback,failureCallback) => {
    const startDate = info.start.toISOString();
    const endDate = info.end.toISOString();   
    const et = String(eventType.id)
   
    fetch(`${API_BASE_URL}/events?event_type=${et}&start=${startDate}&end=${endDate}`,{
        method:'GET',
        headers:{
            'x-token':token
        }
    }).then(res => res.json()).then(resu => resu.msg).then(data => {
      //let id = localStorage.getItem('user_id')
      if(data&&myId){
        data.map(d => {
          if((d.manager&&d.manager.toString()===myId)||(d.user&&d.user.toString()===myId)){
            d.color='#00c92fff'
            d.className='my-event'
          }else{
            d.title=''
            d.color='#9E9E9E'
            d.className='other-event'
          }
        })
      }
      return data;
    }).then(data => successCallback(data))
    .catch(err => failureCallback(err))   

  },[myId]);


  const eventDidMount= (info) => {
    //let startDate = info.event.start.toISOString().split('T')[1].split('Z')[0];
    //let endDate = info.event.end.toISOString().split('T')[1].split('Z')[0];
    let start = convertUTCToTimezone(info.event.start.toISOString(),timezone);
    let end = convertUTCToTimezone(info.event.end.toISOString(),timezone);
    //let user_id = localStorage.getItem('user_id');
    

    let manager = info.event.extendedProps.manager;
    let user = info.event.extendedProps.user;

    //if(info.event.extendedProps.manager===myId || info.event.extendedProps.user===myId){
      tippy(info.el, {
      content: `${info.event.title} (${start} - ${end})`, 
      placement: 'top',
      theme: 'light',
    });


    /*info.el.addEventListener('mouseenter', () => {
      info.el.style.backgroundColor = '#ff6b6b'; 
      info.el.style.borderColor = '#ff0000';
      info.el.style.transition = 'all 0.3s ease';
    });
    
    info.el.addEventListener('mouseleave', () => {
      info.el.style.backgroundColor = info.event.backgroundColor || '#3788d8';
      info.el.style.borderColor = info.event.borderColor || '#3788d8';
    });*/

    if(calendarRef.current?.weekDays){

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
  
    //}
    
  }

  
  const deleteSelectedEvent = async() => {
    await fetch(`${API_BASE_URL}/events/${selectedEvent.id}/`,{
        method:'DELETE',
        headers:{
            'Content-Type': 'application/json',
            'x-token':token
        },
    }).then(res => {
      
      setSelectedEvent(null);
      setDialogeOpen(false);
      calendarRef.current.getApi().refetchEvents();
    }).catch(err => {console.error(err);})

  }


  const getUserValidRange = () => {
  switch(myRole) {
    case 'manager':
      return null; 
    
    case 'user':
      return {
        start: new Date().toISOString().split('T')[0]// فقط از امروز به بعد
      };
  }
};


const handleFetchReservedEvents = async() => {
    const {startDate,endDate} = getVisibleRange();
    //if(!startDate || ! endDate) return;  
   
    fetch(`${API_BASE_URL}/events?event_type_id=${eventType.id}&start=${startDate}&end=${endDate}`,{
        method:'GET',
        headers:{
            'x-token':token 
        }
    }).then(res => res.json()).then(data => data.msg).then(data => {data.map(d => (d.color='#e3e3e3ff'))})
    .then(data => setReservedEvents(data))
    //.then(data => data)
    .catch(err => err)   
  }

  

  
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
        //const untilStr = `${untilYear}${untilMonth}${untilDay}T235959Z`;
        const untilStr = `${untilYear}${untilMonth}${untilDay}T235959`;
        const rruleStr = `DTSTART:${utcDateTime}\nRRULE:FREQ=WEEKLY;BYDAY=${weekMap[rule.day_of_week]};UNTIL=${untilStr}`;
        
        let dur = duration;//`${type.duration}:00`; 
        if(rule.duration){
          dur = convertNumberToTiem(rule.duration);
        }
        
        events.push({
            //title: type.title,
            rrule: rruleStr,
            duration: dur,
            color: '#3593f1ff',
        });
    });

    successCallback(events);
}, [rules, type?.duration]);



  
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

  const fetchRules = async() => {
    await fetch(`${API_BASE_URL}/rules?event_type_id=${type.id}`,{
        method: 'GET',
        headers: {
          'x-token':token 
        }
      }).then(res => res.json()).then(data => setRules(data.msg)).catch(err => console.error(err))
  }
  
  const updateRule = async(id) => {
    //alert(workingHoursForm.duration);
    await fetch(`${API_BASE_URL}/rules/${id}/`,{
      method:'PATCH',
      headers:{
        'Content-Type': 'application/json', 
        'x-token':token 
      },
      body:JSON.stringify({
        timezone: timezone,
        start:workingHoursForm.start,
        duration:parseInt(workingHoursForm.duration,)
      })
    }).then(res => fetchRules()).then(() => {
      resetRuleForm();
      setWorkingHoursEditId(0);
    }).catch(err => console.error(err));
  }


  
  const deleteRule = async(id) => {
    await fetch(`${API_BASE_URL}/rules/${id}/`,{
      method:'DELETE',
      headers:{
        //'Content-Type': 'application/json',
        'x-token':token 
      },
    }).then(res => fetchRules()).then(res => {
      resetRuleForm();
    }).catch(err => console.error(err))
  }


  const checkRulesConflict = () => { 
    const rulFil = rules.filter(item => item.day_of_week===workingHoursForm.day_of_week)
    const start = dayjs(`2000-01-01 ${workingHoursForm.start}`);
    const end = start.add(workingHoursForm.duration, 'minute');

    for (const item of rulFil) {
      const itemStart = dayjs(`2000-01-01 ${item.start}`);
      const itemEnd = itemStart.add(item.duration, 'minute');

      if (start.isBefore(itemEnd) && end.isAfter(itemStart)) {
        toast.error('تداخل داره');
        return true;
      }
    }

    return false
  }

  
 const createRule = async() => {
    const conf = checkRulesConflict();
    if(conf)
      return;

    //alert(timezone);

    await fetch(`${API_BASE_URL}/rules/`,{
      method:'POST',
      headers:{
        'Content-Type': 'application/json',
        'x-token':token  
      },
      body:JSON.stringify({
        event_type:type.id,
        timezone: timezone,
        start:workingHoursForm.start,
        duration:workingHoursForm.duration,
        day_of_week:workingHoursForm.day_of_week
        //...workingHoursForm
      })
    }).then(res => fetchRules()).then(data => {
      resetRuleForm();
      setWorkingHoursEditId(-1);
    }).catch(err => console.error(err))
  }


  return (
    <>
    
    <IconButton>
      <ArrowBackIcon onClick={() => router.back()}/>
    </IconButton>
    
      <h1 style={{fontSize:'xx-large',color:'#7e0087ff'}}>{eventType.title} 
      {/*<span>(organizer : <Link href={`/users/${owner.username}`} legacyBehavior>
        <a  style={{ textDecoration: 'underline' }}>
          {owner.username}
        </a>
      </Link>)</span>*/}
      {showReserved?<span className='active-div' style={{color:'#ff8080ff'}}>Reserved-slots</span>:<></>}
      </h1>
      
    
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
            text:showReserved?'	🔓':'🔒',
            click:() => setShowReserved(!showReserved),
            hint:showReserved?'reservation':'reserved'
          },

          heightSlider: {
            text: '⤡',
            click: () => setOpenHeightSlider(!openHeightSlider),
            hint: 'تنظیم ارتفاع'
          }

        }}
        //locale="fa"
        navLinks={true}

        headerToolbar={{
          left: 'prevYear,prev,next,nextYear today about',
          center: 'title',
          right: roleButtons[myRole],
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
        defaultTimedEventDuration={slotDuration}
        slotLabelInterval="00:15:00"
        slotLabelFormat= {{
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        }}
      /*slotLaneDidMount={(info) => {
          info.el.style.backgroundColor = '#f2f2f2ff';
          
          const hour = new Date(info.date).getHours();
          if (hour%2 === 1) {
              info.el.style.backgroundColor = '#fcfcfcff';
          }
        }}*/

        
        forceEventDuration={true}
        height="auto"
        selectable={true}
        //select={handleSelect}
        //selectConstraint={{start:'09:00:00',end:'19:00:00',daysOfWeek :[0,1,2,3]}}
        eventDidMount={eventDidMount}
        validRange={getUserValidRange()}
        //eventColor='yellow'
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
          <span className='span-container'>{selectedEvent.start.toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
            } - {selectedEvent.end.toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })}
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
          
            <p>organizer : <Link href={`/users/${owner.id}`} legacyBehavior>
                <a  style={{ textDecoration: 'underline' }} className='span-container-red'>
                {owner.username}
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
              <TextField type='number'  label='duration' name='duration' value={workingHoursForm.duration} onChange={onChangeWorkingHoursForm}/>
              <IconButton><AddCircleIcon onClick={() => createRule()}/></IconButton>

            </Stack>
          {/*):<></>*/}
          {rules&&rules.length>0?(rules.map((w) => (
            (workinHoursEditId===w.id)?(<Stack className='active-div2' direction={'row'} spacing={2}>
              <TextField disabled={true}  name='day_of_week' value={weekDays[workingHoursForm.day_of_week]}/>
              <TextField label='start' name='start' value={workingHoursForm.start} onChange={onChangeWorkingHoursForm}/>
              <TextField type='number'  label='duration' name='duration' value={workingHoursForm.duration} onChange={onChangeWorkingHoursForm}/>
              <IconButton><DeleteIcon onClick={() => deleteRule(w.id)}/></IconButton>
              <IconButton><DoneIcon onClick={() => updateRule(w.id)}/></IconButton>
            </Stack>):(
            <Stack className='active-div2' direction={'row'} spacing={2}>
              <TextField disabled={true} label='day_of_week' name='day_of_week' value={weekDays[w.day_of_week]}/>
              <TextField disabled={true}  label='start' name='start' value={w.start}/>
              <TextField disabled={true} type='number'  label='duration' name='duration' value={w.duration}/>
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