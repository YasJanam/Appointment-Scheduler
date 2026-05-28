'use client'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

import {useState,useEffect,useRef} from 'react';
import { useRouter } from 'next/navigation';
import toast, { Toaster } from 'react-hot-toast';
import { getCookie } from 'cookies-next'

import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { FormControl, InputLabel, Select, MenuItem, Stack, Chip, Typography } from '@mui/material';

import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import Grid from '@mui/material/Grid';

import Autocomplete from '@mui/material/Autocomplete';


import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import DateRangeIcon from '@mui/icons-material/DateRange';
import VisibilityIcon from '@mui/icons-material/Visibility';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import IconButton from '@mui/material/IconButton';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import ForwardIcon from '@mui/icons-material/Forward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';


import AddIcon from '@mui/icons-material/Add';
import PlusOneIcon from '@mui/icons-material/PlusOne';
import CloseIcon from '@mui/icons-material/Close'; 
import ClearIcon from '@mui/icons-material/Clear';  
//import MultiplyIcon from '@mui/icons-material/Multiply';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

import '../style/buttons.css';
import '../style/containers.css';
import '../style/common.css';
import '../style/fc.css';
import '../style/login.css';

import Link from 'next/link';



import {
  Card,
  CardContent,
  CardActions,
  Box,
  Avatar,
  Divider,
} from '@mui/material';
import { type } from 'node:os';


export default function Invitation({initialInvitattions}) {
  const router = useRouter();
  const token = getCookie('access_token');

  const [invitations,setInvitations] = useState(initialInvitattions);
  const socketRef = useRef(null);

    useEffect(() => {
        invitationsSeen();
        fetchInvitation();
    },[])




     useEffect(() => {
        
        //alert('socket');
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
        
        socketRef.current.onAny((event, ...args) => {
            console.log('📡 هر رویدادی اومد:', event, args);
        });
        
       
        socketRef.current.on('send_invite', () => {
            console.log('✅ send_event دریافت شد:');
            fetchInvitation();
            invitationsSeen();
        });
    
    
        socketRef.current.on('delete_event_type',() => {
          console.log(`✅ change_event دریافت شد`);
          fetchInvitation();
        })
    
        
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


    /*const userSeenTypeCalendar = async(type) => {
        let id = localStorage.getItem('user_id');
        socketRef.current.emit('event_type_join',{
            userId:id,
            token:token,
            event_type:type
        })
    }*/


    const fetchInvitation = async() => {
        //let id = localStorage.getItem('user_id');
        await fetch(`${API_BASE_URL}/invitation/mine`,{
            method:'GET',
            headers:{
                Authorization: `Bearer ${token}`
            }
        }).then(res => res.json()).then(data => setInvitations(data))
    }



    const invitationsSeen = async() => {
        await fetch(`${API_BASE_URL}/invitation/seen`,{
            method:'PATCH',
            headers:{
                Authorization: `Bearer ${token}`
            }
        }).catch(err => console.error(err))
    }

    


    const handleDeleteInvitation = async(invit) => {
        await fetch(`${API_BASE_URL}/invitation/${invit._id}`,{
            method:'DELETE',
            headers:{
                Authorization: `Bearer ${token}` 
            }
        }).then(res => fetchInvitation())
    }


    /*const userSeenTypeCalendar = async(type) => {
        await fetch(`${API_BASE_URL}/event-types/${type}/join/`,{
            method:'POST',
            headers:{
                'x-token':token  
            }
        })
    }*/

   




  return (<div>

    {invitations&&invitations.length>0?(
    <div style={{display:'grid',alignItems:'flex-start',gridTemplateColumns:'repeat(2,minmax(100px,1fr))',padding:'20px 50px 40px 50px',
        backgroundColor:'#defff4ff'
    }} >    
    {invitations.map(invit => invit.event_type&&(<Card key={invit._id}  style={{padding:'15px',margin:'10px'}}>
    <h2 style={{fontSize:'24px',fontWeight:'bold',color:'#40658cff'}}>{invit.event_type?.title}</h2>
    <CardContent>
    
    <Stack direction={'column'} spacing={1}>
    <p>{
        invit.event_type.type === 'one_to_one' 
            ?`You have been invited to this ${invit.event_type.type} event. Please use this link to book a time slot.`
            : `You have been invited to this ${invit.event_type.type} event. Please use this link to select your preferred time slots for this event.`
        }<span>({invit.event_type.duration} min)</span></p>
    <p><Link 
        href={invit.event_type.type === 'one_to_one' 
            ? `/user-event-types/${invit.event_type._id}` 
            : `/group-events/${invit.event_type._id}/calendar`
        }
        //onClick={() => userSeenTypeCalendar(invit.event_type)}
        style={{ textDecoration: 'underline' }}
        className='span-container-red'
    >
        {invit.event_type.title} 
    </Link></p>
    {/*<div>
    <Button>Join Event</Button>
    </div>*/}
    </Stack>
 
    
    
    <br></br>
    <Stack direction={'row'}>
    {invit.event_type.description?<div className='span-container3'><p>{invit.event_type.description}</p></div>:<></>}
  
    
    
    </Stack>

    </CardContent>
    
    
    <span>sender : <Link href={`/users/${invit.event_type.owner._id}`}
                 style={{ textDecoration: 'underline' }}>
        {invit.event_type.owner.first_name} {invit.event_type.owner.last_name} ({invit.event_type.owner.username})
    </Link></span>

    <CardActions style={{float:'right'}}>
        <IconButton onClick={() => handleDeleteInvitation(invit)}><DeleteIcon/></IconButton>
    </CardActions>

    </Card>))}</div>):<div style={{backgroundColor:'#eaeaeaff',height:'200px',width:'100%',textAlign:'center',marginTop:'70px'}} >
                <span style={{lineHeight:'150px'}}>No invitation to display</span>
            </div>}

    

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


