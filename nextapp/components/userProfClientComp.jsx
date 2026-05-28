'use client';
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL

import React , {useState,useEffect} from 'react';
import toast, { Toaster } from 'react-hot-toast';

import { useRouter } from 'next/navigation';

import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { FormControl, InputLabel, Select, MenuItem, Card, CardHeader } from '@mui/material';
import Typography from '@mui/material/Typography';

import { Avatar, Badge,Box } from '@mui/material';

import { Edit, Email, Phone, LocationOn } from '@mui/icons-material';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

import VisibilityIcon from '@mui/icons-material/Visibility';
import IconButton from '@mui/material/IconButton';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

import Grid from '@mui/material';
//import BookASession from './bookSession';

import { getCookie } from 'cookies-next';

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


// پروفایلی که دیگر کاربران میبینند 
function UserProf({user,initialUserEvents,initialGroupEvents}){
    const token = getCookie('access_token');
    const router = useRouter();

    const timezone = localStorage.getItem('timezone');

    const [userEvents,setUserEvents] = useState(initialUserEvents);
    const [selectedSession,setSelectedSession] = useState(null);

    const [groupEvents,setGroupEvents] = useState(initialGroupEvents)

    /*
    useEffect(() => {
        fetchUserEvents();
    },[user])*/

    const fetchUserEvents = async() => {
        await fetch(`${API_BASE_URL}/one-to-one-events?user_id=${user.id}&visibility=public`,{
            method:'GET',
            headers:{
            'Authorization': `Bearer ${token}` 
            }
        }).then(res => res.json()).then(data => setUserEvents(data)).catch(err => console.error(err))

    }

    const onClickEventType = (event) => {
        let id = parseInt(event.id);
        router.push(`/user-event-types/${id}`);
    }

    const onClickGroupEventType = (event) => {
        let id = parseInt(event.id);
        router.push(`/group-events/${id}/calendar`);
    }

    /*
    if(selectedSession){
        return <BookASession eventType={selectedSession} handleBack={handleBack}/>
    }*/


        // display:'grid',alignItems:'flex-start',gap:'15px',gridTemplateColumns:'repeat(6,minmax(100px,1fr))',
    return (<div >
    <IconButton>
            <ArrowBackIcon onClick={() => router.back()}/>
    </IconButton>
    <div >
    <div style={{border:'none'}}
    className='active-div'>
        <p style={{fontSize:'23px',width:'fit-content'}} className='span-container-red'>{user.username}</p>
        <p>{user.first_name} {user.last_name}</p>
        {user.email?<p className='span-container-red'>{user.email}</p>:<></>}
    </div>
        <br></br>
        
    <div style={{display:'grid',alignItems:'flex-start',gap:'15px',gridTemplateColumns:'repeat(2,minmax(100px,1fr))'}}>

        <div>
        <TableContainer className='active-div2'>
            <Typography style={{fontSize:'19px'}}>رویداد های تکی </Typography>
        <Table>
            <TableHead>
                <TableRow>
                    <TableCell>title</TableCell>
                    <TableCell>location</TableCell>
                    <TableCell>duration</TableCell>
                    <TableCell>gap</TableCell>
                    
                    <TableCell width={'30px'}><VisibilityIcon /></TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {userEvents?(
                    userEvents.map((event) => (
                        <TableRow key={event.id}>
                            <TableCell>{event.title}</TableCell>
                            <TableCell>{event.location}</TableCell>
                            <TableCell>{event.duration}</TableCell>
                            <TableCell>{event.gap}</TableCell>

                            <TableCell><IconButton><VisibilityIcon onClick={() => onClickEventType(event)}/></IconButton></TableCell>
                        </TableRow>
                    ))
                ):<></>}
            </TableBody>
        </Table>
        </TableContainer>
    </div>


 <div >
        <TableContainer className='active-div2'>
            <Typography>رویداد های گروهی </Typography>
        <Table>
            <TableHead>
                <TableRow>
                    <TableCell>title</TableCell>
                    <TableCell>location</TableCell>
                    <TableCell>start</TableCell>
                    <TableCell>end</TableCell>
                    <TableCell width={'30px'}><VisibilityIcon /></TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {groupEvents?(
                    groupEvents.map((event) => (
                        <TableRow key={event.id}>
                            <TableCell>{event.title}</TableCell>
                            <TableCell>{event.location}</TableCell>
                            <TableCell>{event.start?convertUTCToTimezone(event.start,timezone):''}</TableCell>
                            <TableCell>{event.end?convertUTCToTimezone(event.end,timezone):''}</TableCell>
                            <TableCell><IconButton><VisibilityIcon onClick={() => onClickGroupEventType(event)}/></IconButton></TableCell>
                        </TableRow>
                    ))
                ):<></>}
            </TableBody>
        </Table>
        </TableContainer>
    </div>
    </div>


    </div>
        
    </div>)
}


export default UserProf;