'use client';
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL

//import { useTimezone } from '../context/TimeZoneContext';
import React, { useRef,useEffect, useState, useCallback } from 'react';
//import api from '../services/api'
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import listPlugin from '@fullcalendar/list';
import rrulePlugin from '@fullcalendar/rrule';
import bootstrapPlugin from '@fullcalendar/bootstrap';
import momentTimezonePlugin from '@fullcalendar/moment-timezone';

import toast, { Toaster } from 'react-hot-toast';

import { Calendar } from '@fullcalendar/core/index.js';


import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { FormControl, InputLabel, Select, MenuItem,
   IconButton, Stack, Box, Typography } from '@mui/material';

import Swal from 'sweetalert2';

import { getCookie } from 'cookies-next';

//import { useCalendarSettings } from '../contexts/CalendarSettingsContext';
import '../style/buttons.css';
import '../style/containers.css';
import '../style/common.css';
import '../style/fc.css';
import '../style/login.css';


import AccessTimeIcon from '@mui/icons-material/AccessTime';
import DeleteIcon from '@mui/icons-material/Delete';
import DownloadIcon from '@mui/icons-material/Download';

import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import {DateTimePicker} from '@mui/x-date-pickers/DateTimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';

import tippy from 'tippy.js';
import 'tippy.js/dist/tippy.css';

import Link from 'next/link';

import { Document, Page, Text, View, StyleSheet, PDFDownloadLink } from '@react-pdf/renderer';
import { pdf,Font } from '@react-pdf/renderer';

//import TimePicker from 'react-time-picker';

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

const isValidTimeFormat = (timeString) => {
  // الگوی HH:mm (ساعت 00-23، دقیقه 00-59)
  const timeRegex = /^([0-1][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]$/;
  return timeRegex.test(timeString);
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

function MyCalendar() {

  //const {slotDuration,eventDuration} = useCalendarSettings();
  const token = getCookie('access_token');
  //const { timezone } = useTimezone();
  const [timezone,setTimezone] = useState('Asia/Tehran');
  const calendarRef = useRef(null);
  const [dialogeOpen,setDialogeOpen] = useState(false);
  const [selectedEvent,setSelectedEvent] = useState(null);

  const [refetch,setRefetch] = useState(false);

  const [eventForm,setEventForm] = useState({
    title:'',
    status:'',
    priority:'',
  });
  const socketRef = useState(null);

  const [eventDuration,setEventDuration] = useState('00:30:00');
  const [slotDuration,setSlotDuration] = useState('00:45:00');

  const [settingForm,setSettingForm] = useState({
    //slotDuration:slotDuration,
    eventDuration:60,
    slotDuration:75
  })
  const [openCalendarSettings,setOpenCalendarSettings] = useState(false);

  const [slotHeight, setSlotHeight] = useState(60);
  


  useEffect(() => {
    let tz = localStorage.getItem('timezone')
    setTimezone(tz)
  },[])


   useEffect(() => {
    const { io } = require('socket.io-client');
    const userId = localStorage.getItem('user_id');
    
    socketRef.current = io('http://localhost:3001', {
      
      auth: { 
          token: token,
          userId: userId
      },
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 1000
    });

    
    /*socketRef.current.onAny((event, ...args) => {
        console.log('📡 هر رویدادی اومد:', event, args);
    });*/
    

    socketRef.current.on('change_timezone', (data) => {
            console.log('✅ change_timezone دریافت شد:', );
            setTimezone(data.timezone)
            calendarRef.current?.getApi()?.refetchEvents();
            //setRefetch(!refetch)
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


  const onChangeEventForm = (arg) => {
    const {name,value} = arg.target;
    setEventForm(prev => ({
      ...prev,
      [name]:value
    }))
  }
  
  
  
  const createEvent = async(eventData) => {
    
    try{
        const res = await fetch(`${API_BASE_URL}/events/`,{
            method:'POST',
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
        console.error(err);
    }
  }


  const updateEvent = async(eventData,eventId,revertFunc) => {
    try{
        const res = await fetch(`${API_BASE_URL}/events/${eventId}`,{
            method:'PATCH',
            headers:{
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}` 
            },
            body:JSON.stringify(eventData)
        })
        if(res.status>=200&&res.status<300){
          //toast.success('update event');
            calendarRef.current.getApi().refetchEvents();
        }
    }catch(err){
        revertFunc();
    }
  }


  const handleUpdateEventInfos = async() => {
    try{
        const res = await fetch(`${API_BASE_URL}/events/${selectedEvent.extendedProps._id}/`,{
            method:'PATCH',
            headers:{
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
            },
            body:JSON.stringify(eventForm)
        })
        if(res.status>=200&&res.status<300){
            calendarRef.current.getApi().refetchEvents();
            setDialogeOpen(false);
        }
    }catch(err){
       console.error('error');
    }
  }


  const handleDateClick = async(arg) => {
    const startDate = arg.date;
    const endDate = addDurationToDate(startDate, eventDuration);

    let start = convertUTCToTimezone(startDate.toISOString(),timezone);
    let end = convertUTCToTimezone(endDate.toISOString(),timezone);

    let confirm = false;
   
    const name = await Swal.fire({
            title: `${start} - ${end}`,
            //text:`${start} - ${end}`,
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
              confirm = true;

              return name  ;
            }
            
          })

    if(confirm && name){
      const eventData = {
      manager:localStorage.getItem('user_id'),
      //user_id:parseInt(localStorage.getItem('user_id')),
      title:name.value,
      start:arg.date.toISOString(),
      end:endDate.toISOString() ,
    }
    createEvent(eventData);
    }
    
  }


  const handleEventClick = (arg) => {
    //alert(arg.event.extendedProps.manager?.username)
    //toast.error(arg.event.extendedProps.status);
    setSelectedEvent(arg.event);
    setEventForm({
      title:arg.event.title,
      status : arg.event.extendedProps?.status,
      priority : arg.event.extendedProps?.priority
    });
    setDialogeOpen(true);
    
  }


  const handleEventDrop = (args) => {

    let hasEventType = args.event.extendedProps.event_type?true:false;
    let hasTwoAttendee = (args.event.extendedProps.manager !== null && args.event.extendedProps.manager !== undefined) && 
                     (args.event.extendedProps.user !== null && args.event.extendedProps.user !== undefined);

    if(hasEventType){
      toast.error(`قادر به تغییر برنامه های مربوط به یک رویداد نمیباشید!`);
      //revert();
      calendarRef.current.getApi().refetchEvents();
      return;
      //return;
    }

     if(hasTwoAttendee){
      toast.error('قادر به تغییر رویدادهای بیش از یک نفره نیستید');
      //revert()
      calendarRef.current.getApi().refetchEvents();
      return;
    }

    if(args.event.extendedProps.type === 'group'){
      toast.error('قادر به تغییر زمان رویداد های گروهی نیستید !');
      //revert()
      calendarRef.current.getApi().refetchEvents();
      return;
    }

    const event = args.event;
    const revertFunc = args.revertFunc;

    const eventDate = {
      start:event.start.toISOString(),
      end:event.end?.toISOString()
    }

    let my_id = localStorage.getItem('user_id');
    if((event.extendedProps.manager._id.toString()===my_id && !event.extendedProps.user)){
      updateEvent(eventDate,event.extendedProps._id,revertFunc);
    }
  }




  const handleFetchEvents = useCallback((info,successCallback,failureCallback) => {
    //const token = getCookie('access_token');
    const startDate = info.start.toISOString();
    const endDate = info.end.toISOString();  
    
    fetch(`${API_BASE_URL}/events/mine?start=${startDate}&end=${endDate}`,{
        method:'GET',
        headers:{
        Authorization: `Bearer ${token}` 
        }
    }).then(res => res.json()).then(data => successCallback(data)).catch(err => failureCallback(err))
    
  },[]);

  
  const onClickCalendarSettingButton = () => {
    let slot = settingForm.slotDuration;
    let eventt = settingForm.eventDuration;
    
    let slotTime = convertNumberToTiem(slot);
    let eventTime = convertNumberToTiem(eventt);
    
    setSlotDuration(slotTime);
    setEventDuration(eventTime);
    setOpenCalendarSettings(false);

    /*if(isValidTimeFormat(slot) && isValidTimeFormat(eventt)){
      setSlotDuration(slot);
      setEventDuration(eventt);
      setOpenCalendarSettings(false);
    }else{
      toast.error('فرمت ورودی معتبر نیست ');
    }*/
    
  }

  const eventDidMount = (info) => {
      //let startDate = info.event.start.toISOString().split('T')[1].split('Z')[0];
      //let endDate = info.event.end.toISOString().split('T')[1].split('Z')[0];
      let start = convertUTCToTimezone(info.event.start.toISOString(),timezone);
      let end = convertUTCToTimezone(info.event.end.toISOString(),timezone);
      tippy(info.el, {
        content: `${info.event.title} (${start} - ${end})`, 
        placement: 'top',
        theme: 'light-border',
        animation:'fade',
        arrow: true,
      });
    }


    const deleteEvent = async() => {
      //alert(selectedEvent._id);
      await fetch(`${API_BASE_URL}/events/${selectedEvent.extendedProps._id}/`,{
        method:'DELETE',
        headers:{
          Authorization: `Bearer ${token}` 
        }
      }).then(res => {calendarRef.current.getApi().refetchEvents();setDialogeOpen(false);}).catch(err => console.error(err))
    }


  const handleDownloadPDF = async () => {
       const calendarApi = calendarRef.current?.getApi();
      if (!calendarApi) return;
      
      const events = calendarApi.getEvents(); 
      const blob = await pdf(<MyDocument events={events} />).toBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'weekEvents.pdf';
      a.click();
      URL.revokeObjectURL(url);
    };


  return (
    <>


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
      

      {/*<PDFDownloadLink document={<MyDocument events={calendarRef.current?.getApi().getEvents()} />} fileName="گزارش.pdf"> 
        <Button><DownloadIcon /></Button> 
      </PDFDownloadLink>*/} 
      
      
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin,listPlugin,rrulePlugin,bootstrapPlugin,momentTimezonePlugin]}
        //themeSystem='bootstrap'
        initialView="timeGridWeek"
        ref={calendarRef}
        customButtons={{
          settings: {
          text: '⚙',
          click: () => setOpenCalendarSettings(true),
          hint:'settings'
          },
          downloadEvents: {
            //text:'pdf',
            icon:<DownloadIcon/>,
            click:() => {
              handleDownloadPDF()
              //const link = document.createElement('a')
              
            }
          },
          downloadEvents: {
            text:'pdf',
            click:() => {
              handleDownloadPDF()
              //const link = document.createElement('a')
              
            }
          }
        }}

        timeZone={timezone}
        //locale="fa"
       headerToolbar={{
          left: 'prevYear,prev,next,nextYear today',
          center: 'title',
          right: 'downloadEvents dayGridMonth,timeGridWeek,timeGridDay,listWeek settings',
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
        events={handleFetchEvents}
        dateClick={handleDateClick}
        eventClick={handleEventClick}
        eventDrop={handleEventDrop}
        eventResize={handleEventDrop}
        eventOverlap={false}
        //eventAllow={true}
        editable={true}
        //eventDurationEditable={true}
        slotDuration={slotDuration}
        snapDuration={slotDuration }
        defaultTimedEventDuration={eventDuration}
        slotLabelInterval={slotDuration}
        slotLabelFormat= {{
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        }}
       //displayEventEnd= {true}
        forceEventDuration={true}
        height="auto"
        selectable={true}
        //select={handleSelect}
        selectConstraint={{start:'09:00:00',end:'19:00:00',daysOfWeek :[0,1,2,3]}}
        eventDidMount={eventDidMount}
        slotLabelContent={(arg) => {
          return (
            <div className="custom-slot-label">
              <span>{arg.text}</span>
              <span className="slot-info">⏰</span>
            </div>
          );
        }}
        /*dateDidMount={(info) => {
          let start = convertUTCToTimezone(info.date.toISOString(),timezone);
          //let end = convertUTCToTimezone(info.event.end.toISOString(),timezone);
          tippy(info.el, {
            content: `${start} `, 
            placement: 'top',
            theme: 'light-border',
          });
        }}*/
        
        //eventColor='yellow'
        //contentHeight='auto'
        //aspectRatio={6}

      slotLabelDidMount={(info) => {
        const hour = new Date(info.date).getHours();
        const min = new Date(info.date).getMinutes();
        info.el.title = ` ${hour}:00 - ${hour >= 12 ? 'pm' : 'am'}`;
        
        tippy(info.el, {
            content:` ${hour}:${min} - ${hour >= 12 ? 'pm' : 'am'}`,
            placement: 'left',
        });
      }}


       slotLaneDidMount={(info) => {
        const hour = new Date(info.date).getHours();
        const min = new Date(info.date).getMinutes();
        
        let splitDur = slotDuration.split(':')
        let hD = parseInt(splitDur[0])
        let mD = parseInt(splitDur[1])
        let allMin = (hour*60 + min)+(hD*60+mD)


        const endHour = parseInt(allMin/60);
        const endMin = allMin%60;

        const div = document.createElement('div');
        div.textContent = `${hour}:${min} - ${endHour}:${endMin}`
       
        tippy(info.el, {
            content:div,
            placement: 'left',
        });
        
    }}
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
          <p className='span-container'>{selectedEvent.title}</p>
          <span>
            {convertUTCToTimezone(selectedEvent.start.toISOString(),timezone)} - {convertUTCToTimezone(selectedEvent.end.toISOString(),timezone)}
          </span>
        </DialogTitle>

        <DialogContent>
          
          <TextField fullWidth  label="title" name='title' value={eventForm.title}
          onChange={onChangeEventForm}
          />

          <FormControl  sx={{marginRight:'10px',marginTop:'13px',width:'27%'}} >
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

          <FormControl sx={{margin:'13px',width:'27%'}} >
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

        <Stack style={{marginTop:'6px'}} spacing={1}>
        {/*<span>
          <span className='span-container3'>my role : {selectedEvent.extendedProps.my_role}</span>
        </span>*/}
        
          {/*String(selectedEvent.my_role)==='user'?(String(selectedEvent.manager)? <p>another attendee : <Link href={`/users/${String(selectedEvent.manager)}`}
           style={{ textDecoration: 'underline' }} className='span-container-red'>
                Manger
            </Link></p> : <p><Link href={`/group-events/${String(selectedEvent.event_type)}/calendar`}
           style={{ textDecoration: 'underline' }} className='span-container-red'>
            Event Type
            </Link></p>):(<p>another attendee : <Link href={`/users/${String(selectedEvent.user)}`} 
            style={{ textDecoration: 'underline' }} className='span-container-red'>
                User
               
            </Link></p>)*/}

        {selectedEvent.extendedProps.user && selectedEvent.extendedProps.user !== 'undefined' && (
            <p>User : 
                <Link href={`/users/${selectedEvent.extendedProps.user._id}`} style={{ textDecoration: 'underline' }} className='span-container-red'>
                    {selectedEvent.extendedProps.user.first_name} {selectedEvent.extendedProps.user.last_name} ({selectedEvent.extendedProps.user.username})

                </Link>
            </p>
        )}


        {selectedEvent.extendedProps.manager && selectedEvent.extendedProps.manager !== 'undefined' && (
            <p>Manager : 
                <Link href={`/users/${selectedEvent.extendedProps.manager._id}`} style={{ textDecoration: 'underline' }} className='span-container-red'>
                    {selectedEvent.extendedProps.manager.first_name} {selectedEvent.extendedProps.manager.last_name} ({selectedEvent.extendedProps.manager.username})
                </Link>
            </p>
        )}

        {selectedEvent.extendedProps.event_type&&selectedEvent.extendedProps.event_type.type==='group'?(<>
          <p> Evebt Type : <Link href={`/group-events/${String(selectedEvent.extendedProps.event_type._id)}/calendar`}
           style={{ textDecoration: 'underline' }} className='span-container-red'>
            {selectedEvent.extendedProps.event_type.title}
            </Link></p>
        </>):(<></>)}

        {selectedEvent.extendedProps.event_type&&selectedEvent.extendedProps.event_type.type==='one_to_one'?(<>
        <p> Evebt Type : <Link href={`/user-event-types/${String(selectedEvent.extendedProps.event_type._id)}`}
           style={{ textDecoration: 'underline' }} className='span-container-red'>
            {selectedEvent.extendedProps.event_type.title}
            </Link></p>
        </>):(<></>)}

        {selectedEvent.extendedProps.event_type?.description?<span className='span-container2'>{selectedEvent.extendedProps.event_type.description}</span>:<></>}


        {/*String(selectedEvent.event_type)? (<p> Evebt Type<Link href={`/group-events/${String(selectedEvent.event_type)}/calendar`}
           style={{ textDecoration: 'underline' }} className='span-container-red'>
            Event Type
            </Link></p>):<></>*/}
       
        </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleUpdateEventInfos}>save</Button>
          <IconButton onClick={deleteEvent}><DeleteIcon/></IconButton>
        </DialogActions>
      </Dialog> 
    ):<></>}

    <LocalizationProvider dateAdapter={AdapterDayjs}>
    <Dialog open={openCalendarSettings} onClose={() => setOpenCalendarSettings(false)} fullWidth>
      <DialogTitle>
          <h3>Slots Settings</h3>
      </DialogTitle>
      <DialogContent>
        <Stack spacing={2}>
        <Typography variant="label" sx={{ ml: 2 ,direction:'rtl'}}>
          تنظیم اندازه اسلات :  {settingForm.slotDuration}min
        </Typography>
        <input type='range' min='5' max={'400'}  name='slotDuration' label='Slot-Duration' value={settingForm.slotDuration}
        style={{width:'100%'}}
         onChange={(e) => {
          if(e.target.value>=0)
            setSettingForm(prev => ({...prev,slotDuration:e.target.value}))
        }}/>

        <Typography variant="label" sx={{ ml: 2 ,direction:'rtl'}}>
          تنظیم اندازه رویداد : {settingForm.eventDuration}min
        </Typography>
        <input type='range' min='5' max={'400'}  name='eventDuration' label='Event-Duration' value={settingForm.eventDuration}
          style={{width:'100%'}}
          onChange={(e) => {
          if(e.target.value>=0)
            setSettingForm(prev => ({...prev,eventDuration:e.target.value}))
          }}/> 

        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClickCalendarSettingButton}>Set</Button>

      </DialogActions>
    </Dialog>
    </LocalizationProvider>


    <Toaster 
        position="top-center"
        reverseOrder={false}
        gutter={8}
        toastOptions={{
        duration: 3000,
        style: {   
            fontSize: '18px',    
            background: '#363636',
            color: '#fff',
            fontFamily: 'IRANSans',
        },
        }}
    /> 
    </>
  );
};




const styles = StyleSheet.create({
  page: {  padding: 30, backgroundColor: '#fff'},
  table: {   display: "table", width: "auto", marginTop: 10 },
  tableRow: {   flexDirection: "row" },
  tableCol: {  width: "33%", borderStyle: "solid", borderWidth: 1, borderColor: "#000", padding: 5 },
  tableCol2: {   width: "100%",borderBottom:'solid', borderWidth: 1, borderColor: "#000000ff", padding: 5},

  headerCell: {   backgroundColor: "#ffffffff", fontWeight: "bold" },
  cell: { fontSize: 10 }
});

const MyDocument = ({events}) => {
  return (
    <Document>
    <Page size="A4" style={styles.page}>
      <View><Text>week events</Text></View>
      <View style={styles.table}>
        
        <View style={styles.tableRow}>
          <View style={[styles.tableCol, styles.headerCell]}><Text>title</Text></View>
          <View style={[styles.tableCol, styles.headerCell]}><Text>start</Text></View>
          <View style={[styles.tableCol, styles.headerCell]}><Text>end</Text></View>
          <View style={[styles.tableCol, styles.headerCell]}><Text>type</Text></View>
        
        </View>
        
        {events&&events.length>0?events.map((item) => (
          <View key={item.id} style={styles.tableRow}>
            <View style={[styles.tableCol, styles.headerCell]}><Text>{item.title}</Text></View>
            <View style={[styles.tableCol, styles.headerCell]}><Text>{convertUTCToTimezone(item.start.toISOString(),localStorage.getItem('timezone'))}</Text></View>
            <View style={[styles.tableCol, styles.headerCell]}><Text>{convertUTCToTimezone(item.end.toISOString(),localStorage.getItem('timezone'))}</Text></View>
            <View style={[styles.tableCol, styles.headerCell]}><Text>{item.extendedProps?.event_type?item.extendedProps.type:''}</Text></View>
          </View>

        )):<></>}
        </View>
        

        {/*vents.map((item) => (<View style={[styles.tableCol2]}>
          <View><Text>{item.title}</Text></View>
            <View ><Text>{convertUTCToTimezone(item.start.toISOString(),localStorage.getItem('timezone'))} - {convertUTCToTimezone(item.end.toISOString(),localStorage.getItem('timezone'))}</Text></View>
            <View ><Text>{item.extendedProps?.status}</Text></View>
            <View><Text>{item.extendedProps?.event_type?item.type:''}</Text></View>
            <View><Text>{item.extendedProps?.description}</Text></View>
          
          </View>
        ))*/}    
      
    </Page>
  </Document>
  )
}


export default MyCalendar;