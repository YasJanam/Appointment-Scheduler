'use client'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

import {useState,useEffect} from 'react';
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

import Link from 'next/link';

import { refresh } from 'next/cache';
import useSWR from 'swr';

import {
  Card,
  CardContent,
  CardActions,
  Box,
  Avatar,
  Divider,
} from '@mui/material';

export default function Invitation({initialInvitattions}) {
  const router = useRouter();
  const token = getCookie('access_token');

  const [invitations,setInvitations] = useState(initialInvitattions);
  

    useEffect(() => {
        invitationsSeen();
        fetchInvitation();
    },[])



    // --- swr ---
    const fetcher = (url) => fetch(url,{
    method:'GET',
    headers:{
        'Authorization': `Bearer ${token}` 
    }
    }).then(res => res.json());


    const {data,error,mutate} = useSWR(`${API_BASE_URL}/invitations/`,
        fetcher,{
        refreshInterval:5000,
        revalidateOnFocus:true,
        revalidateOnReconnect:true
        }
    )

    useEffect(() => {
    if (data) {
        setInvitations(data)
    }
    }, [data]);

    // -----------


    const invitationsSeen = async() => {
        await fetch(`${API_BASE_URL}/invitations/seen/`,{
            method:'PATCH',
            headers:{
                'Authorization': `Bearer ${token}` 
            }
        }).catch(err => console.error(err))
    }

    const fetchInvitation = async(invit) => {
        await fetch(`${API_BASE_URL}/invitations/`,{
            method:'GET',
            headers:{
                'Authorization': `Bearer ${token}` 
            }
        }).then(res => res.json()).then(res => setInvitations(res))
    }

    const handleClickInvitation = async(invit) => {
        await fetch(`${API_BASE_URL}/invitations/${parseInt(invit.id)}/`,{
            method:'DELETE',
            headers:{
                'Authorization': `Bearer ${token}` 
            }
        }).then(res => fetchInvitation())
    }




  return (<div>

  

    {invitations&&invitations.length>0?(
    <div style={{display:'grid',alignItems:'flex-start',gridTemplateColumns:'repeat(2,minmax(100px,1fr))',padding:'0px 50px 10px 50px',
        backgroundColor:'#defff4ff'
    }} >    
    {invitations.map(invit => (<Card key={invit.id}  style={{padding:'15px',margin:'10px'}}>
    <h2 style={{fontSize:'24px',fontWeight:'bold',color:'#62009aff'}}>{invit.event_type.title}</h2>
    <CardContent>
    
    <Stack direction={'row'} spacing={1}>
    <p>{
        invit.event_type.type === 'one_to_one' 
            ?`You have been invited to this ${invit.event_type.type} event. Please use this link to book a time slot.`
            : `You have been invited to this ${invit.event_type.type} event. Please use this link to select your preferred time slots for this event.`
        }<span>({invit.event_type.duration})</span></p>
    <p><Link 
        href={invit.event_type.type === 'one_to_one' 
            ? `/user-event-types/${parseInt(invit.event_type.id)}` 
            : `/group-events/${parseInt(invit.event_type.id)}/calendar`
        }
        style={{ textDecoration: 'underline' }}
        className='span-container-red'
    >
        {invit.event_type.title} 
    </Link></p>
    </Stack>
 
    
    
    <br></br>
    <Stack >
    {invit.event_type.description?<div><span className='span-container'>{invit.event_type.description}</span></div>:<></>}
  
   
    
    </Stack>
    </CardContent>
    
    
    <span>sender : <Link href={`/users/${invit.event_type.owner.id}`}
                 style={{ textDecoration: 'underline' }}>
        {invit.event_type.owner.first_name} {invit.event_type.owner.last_name} ({invit.event_type.owner.username})
    </Link></span>

    <CardActions style={{float:'right'}}>
        <IconButton onClick={() => handleClickInvitation(invit)}><DeleteIcon/></IconButton>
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


