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

import AccessTimeIcon from '@mui/icons-material/AccessTime';
import DeleteIcon from '@mui/icons-material/Delete';

import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import {DateTimePicker} from '@mui/x-date-pickers/DateTimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';

import tippy from 'tippy.js';
import 'tippy.js/dist/tippy.css';

import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
//import TimePicker from 'react-time-picker';

import useSWR from 'swr';

import { Document, Page, Text, View, StyleSheet, PDFDownloadLink } from '@react-pdf/renderer';
import { pdf,Font } from '@react-pdf/renderer';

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



function MyCalendar() {

  //const {slotDuration,eventDuration} = useCalendarSettings();
  const token = getCookie('access_token');
  //const { timezone } = useTimezone();
  const timezone = localStorage.getItem('timezone');
  const calendarRef = useRef(null);
  const [dialogeOpen,setDialogeOpen] = useState(false);
  const [selectedEvent,setSelectedEvent] = useState(null);

  const [eventForm,setEventForm] = useState({
    title:'',
    description:'',
    status:'',
    priority:'',
  });

  const [eventDuration,setEventDuration] = useState('00:34:00');
  const [slotDuration,setSlotDuration] = useState('00:45:00');

  const [settingForm,setSettingForm] = useState({
    //slotDuration:slotDuration,
    eventDuration:eventDuration,
    slotDuration:slotDuration
  })
  const [openCalendarSettings,setOpenCalendarSettings] = useState(false);

  const [slotHeight, setSlotHeight] = useState(60);

  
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

  


  const onChangeEventForm = (arg) => {
    const {name,value} = arg.target;
    setEventForm(prev => ({
      ...prev,
      [name]:value
    }))
  }
  

  const createEvent = async(eventData) => {
    try{
        const res = await fetch(`${API_BASE_URL}/my-events/`,{
            method:'POST',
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
        console.error(err);
    }
  }


  const updateEvent = async(eventData,eventId,revertFunc) => {
    try{
        const res = await fetch(`${API_BASE_URL}/my-events/${eventId}/`,{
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


  const handleUpdateEventInfos = async() => {
    try{
        const res = await fetch(`${API_BASE_URL}/my-events/${selectedEvent.id}/`,{
            method:'PATCH',
            headers:{
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}` 
            },
            body:JSON.stringify(eventForm)
        })
        if(res.status>=200&&res.status<300){
            calendarRef.current.getApi().refetchEvents();
        }
    }catch(err){
       console.error('error');
    }finally{
        setDialogeOpen(false);
    }
  }

  const handleDateClick = async(arg) => {
    const startDate = arg.date;
    const endDate = addDurationToDate(startDate, eventDuration);

    let start = convertUTCToTimezone(startDate.toISOString(),timezone);
    let end = convertUTCToTimezone(endDate.toISOString(),timezone);

    const name = await Swal.fire({
            title: `${start} - ${end}`,
            //text:`${start} - ${end}`,
            html: `
              <input type="text" id="name" class="swal2-input" placeholder="title">
            `,
            confirmButtonText: 'ثبت',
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
   
    

    const eventData = {
      manager_id:parseInt(localStorage.getItem('user_id')),
      //user_id:parseInt(localStorage.getItem('user_id')),
      title:name.value,
      start:arg.date.toISOString(),
      end:endDate.toISOString() ,
    }
    createEvent(eventData);
  }


  const handleEventClick = (arg) => {
    setSelectedEvent(arg.event);
    setDialogeOpen(true);
    setEventForm({
      title:arg.event.title,
      description:arg.event.extendedProps?.description,
      status : arg.event.extendedProps?.status,
      priority : arg.event.extendedProps?.priority
    });
  }


  const handleEventDrop = (args) => {
    
    let hasEventType = args.event.extendedProps.event_type?true:false;
    let hasTwoAttendee = (args.event.extendedProps.manager !== null && args.event.extendedProps.manager !== undefined) && 
                     (args.event.extendedProps.user !== null && args.event.extendedProps.user !== undefined);

    //alert(hasTwoAttendee);
    if(hasEventType){
      toast.error(`قادر به تغییر رویدادهای مربوط به ${args.event.extendedProps.event_type.title} نمیباشید!`);
      calendarRef.current.getApi().refetchEvents();
      return;
    }

    if(hasTwoAttendee){
      toast.error('قادر به تغییر رویدادهای بیش از یک نفره نیستید');
      calendarRef.current.getApi().refetchEvents();
      return;
    }

    if(args.event.extendedProps.type === 'group'){
      toast.error('قادر به تغییر زمان رویداد های گروهی نیستید !');
      calendarRef.current.getApi().refetchEvents();
    }



    const event = args.event;
    const revertFunc = args.revertFunc;

    const eventDate = {
      start:event.start.toISOString(),
      end:event.end?.toISOString()
    }

    let my_id = parseInt(localStorage.getItem('user_id'));
    if((event.extendedProps.manager.id===my_id && !event.extendedProps.user)){
      updateEvent(eventDate,event.id,revertFunc);
    }
  }




  const handleFetchEvents = useCallback((info,successCallback,failureCallback) => {
    //const token = getCookie('access_token');
    const startDate = info.start.toISOString();
    const endDate = info.end.toISOString();  
    
        fetch(`${API_BASE_URL}/my-events?start=${startDate}&end=${endDate}`,{
            method:'GET',
            headers:{
            'Authorization': `Bearer ${token}` 
            }
        }).then(res => res.json()).then(data => successCallback(data)).catch(err => failureCallback(err))
       
  },[]);

  
  const onClickCalendarSettingButton = () => {
    //let slot = addTimes(settingForm.duration,settingForm.gap);
    let slot = settingForm.slotDuration;
    let eventt = settingForm.eventDuration;
    
    
    if(isValidTimeFormat(slot) && isValidTimeFormat(eventt)){
      setSlotDuration(slot);
      setEventDuration(eventt);
      setOpenCalendarSettings(false);
    }else{
      toast.error('فرمت ورودی معتبر نیست ');
    }
    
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
      await fetch(`${API_BASE_URL}/events/${selectedEvent.id}/`,{
        method:'DELETE',
        headers:{
          'Authorization': `Bearer ${token}` 
        }
      }).then(res => {calendarRef.current.getApi().refetchEvents();setDialogeOpen(false);}).catch(err => console.error(err))
    }

/*
    const downloadButton = () => {
    <PDFDownloadLink document={<MyDocument events={events} />} fileName="weekEvents.pdf">
      {({ loading }) => (
        <button>
          {loading ? 'در حال ساخت...' : 'دانلود PDF'}
        </button>
      )}
    </PDFDownloadLink>
                  
    }*/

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
      {/*<IconButton><AccessTimeIcon onClick={() => setOpenCalendarSettings(true)}/></IconButton>*/}
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin,listPlugin,rrulePlugin,bootstrapPlugin,momentTimezonePlugin]}
        //themeSystem='bootstrap'
        initialView="timeGridWeek"
        ref={calendarRef}
        
        timeZone={timezone}
        //locale="fa" 
        customButtons={{
          settings: {
          text: '⚙',
          click: () => setOpenCalendarSettings(true),
          hint:'settings'
          },
          downloadEvents: {
            text:'pdf',
            click:() => {
              handleDownloadPDF()
              //const link = document.createElement('a')
              
            }
          }
        }}
        headerToolbar={{
          left: 'prevYear,prev,next,nextYear today',
          center: 'title',
          right: 'downloadEvents dayGridMonth,timeGridWeek,timeGridDay,listWeek settings',
        }}
        themeSystem="standard"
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
        navLinks={true}
        //themeSystem= 'standard'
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
        slotLabelInterval="00:15:00"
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
          margin='dense'
          onChange={onChangeEventForm}
          />
          <TextField fullWidth margin='dense' label='description' value={eventForm.description} onChange={onChangeEventForm}
          name='description'/>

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
          {selectedEvent.extendedProps?.event_type?(<>
          <br></br>       
          <span className='span-container-red'>{selectedEvent.extendedProps?.type} event</span>
          
          </>):<></>}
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
        <Stack spacing={3} direction={'row'}>
        <TextField fullWidth name='slotDuration' label='Slot-Duration' value={settingForm.slotDuration}
        onChange={(e) => setSettingForm(prev => ({...prev,slotDuration:e.target.value}))}/>

        {/*<FormControl style={{margin:'10px'}}>
            <TimePicker
            label='slotDuration'
            name='slotDuration'
            ampm={false}
            onChange={(newValue) => setSettingForm(prev => ({...prev,slotDuration:newValue}))}
            renderInput={(params) => <TextField {...params}  />}
          
            //timezone="UTC"
            //views={['hours', 'minutes']}
            />

          <TimePicker 
          fullWidth
            onChange={(value) => setSettingForm(prev => ({...prev,slotDuration:value}))}  
            value={settingForm.slotDuration}
            format="HH:mm"
            disableClock={false}     
            clearIcon={null}         
            disabled={false}  
          />

        </FormControl>*/}

        {/*<FormControl style={{margin:'10px'}}>
            <TimePicker
            label='eventDuration'
            name='eventDuration'
            ampm={false}
            onChange={(newValue) => setSettingForm(prev => ({...prev,eventDuration:newValue}))}
            renderInput={(params) => <TextField {...params}  />}
            format='HH:mm:ss'
        
            //views={['hours', 'minutes']}
            />

            <TimePicker 
            fullWidth
              onChange={(value) => setSettingForm(prev => ({...prev,eventDuration:value}))}  
              value={settingForm.eventDuration}
              format="HH:mm"
              disableClock={false}     // پنل رو نشون بده
              clearIcon={null}         // آیکون پاک‌کن رو حذف کن
              disabled={false}  
              
              //clearIcon={null}
            />
        </FormControl>*/}

        <TextField fullWidth   name='eventDuration' label='Event-Duration' value={settingForm.eventDuration}
        onChange={(e) => setSettingForm(prev => ({...prev,eventDuration:e.target.value}))}/>
        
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

export default MyCalendar;
/*
Font.register({
  family: 'Vazir',
  src: '/fonts/Vazirmatn-Regular.ttf'
});
*/

const styles = StyleSheet.create({
  page: {  padding: 30, backgroundColor: '#fff' },
  table: {   display: "table", width: "auto", marginTop: 10 },
  tableRow: {   flexDirection: "row" },
  tableCol: {  width: "33%", borderStyle: "solid", borderWidth: 1, borderColor: "#000", padding: 5 },
  tableCol2: {   width: "100%",borderBottom:'solid', borderWidth: 1, borderColor: "#f4f4f4ff", padding: 5,margin:10 },

  headerCell: {   backgroundColor: "#f0f0f0", fontWeight: "bold" },
  cell: { fontSize: 10 }
});

const MyDocument = ({events}) => {
  return (
    <Document>
    <Page size="A4" style={styles.page}>
      <View><Text>week events</Text></View>
      {/*<View style={styles.table}>
        
        <View style={styles.tableRow}>
          <View style={[styles.tableCol, styles.headerCell]}><Text>title</Text></View>
          <View style={[styles.tableCol, styles.headerCell]}><Text>start</Text></View>
          <View style={[styles.tableCol, styles.headerCell]}><Text>end</Text></View>
          <View style={[styles.tableCol, styles.headerCell]}><Text>priority</Text></View>
          <View style={[styles.tableCol, styles.headerCell]}><Text>status</Text></View>
          <View style={[styles.tableCol, styles.headerCell]}><Text>type</Text></View>
          <View style={[styles.tableCol, styles.headerCell]}><Text>description</Text></View>
        </View>
        
        {events.map((item) => (
          <View key={item.id} style={styles.tableRow}>
            <View style={[styles.tableCol, styles.headerCell]}><Text>{item.title}</Text></View>
            <View style={[styles.tableCol, styles.headerCell]}><Text>{convertUTCToTimezone(item.start.toISOString(),localStorage.getItem('timezone'))}</Text></View>
            <View style={[styles.tableCol, styles.headerCell]}><Text>{convertUTCToTimezone(item.end.toISOString(),localStorage.getItem('timezone'))}</Text></View>
            <View style={[styles.tableCol, styles.headerCell]}><Text>{item.priority}</Text></View>
            <View style={[styles.tableCol, styles.headerCell]}><Text>{item.status}</Text></View>
            <View style={[styles.tableCol, styles.headerCell]}><Text>{item.extendedProps?.event_type?item.type:'--'}</Text></View>
            <View style={[styles.tableCol, styles.headerCell]}><Text>{item.description}</Text></View>
          </View>

        ))}
        </View>
        */}

        {events.map((item) => (<View style={[styles.tableCol2]}>
          <View><Text>{item.title}</Text></View>
            <View ><Text>{convertUTCToTimezone(item.start.toISOString(),localStorage.getItem('timezone'))} - {convertUTCToTimezone(item.end.toISOString(),localStorage.getItem('timezone'))}</Text></View>
            <View ><Text>{item.extendedProps?.status}</Text></View>
            <View><Text>{item.extendedProps?.event_type?item.type:''}</Text></View>
            <View><Text>{item.extendedProps?.description}</Text></View>
          
          </View>
        ))}

        
      
    </Page>
  </Document>
  )
}