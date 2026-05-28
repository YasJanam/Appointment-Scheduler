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

import '../style/buttons.css';
import '../style/containers.css';
import '../style/common.css';
import '../style/fc.css';
import '../style/login.css';
import '../style/sidebar.css';

function UserProf({user,initialUserEvents,initialGroupEvents}){
    const token = getCookie('access_token');
    const router = useRouter();

    const [userEvents,setUserEvents] = useState(initialUserEvents);
    const [selectedSession,setSelectedSession] = useState(null);

    const [groupEvents,setGroupEvents] = useState(initialGroupEvents)

    /*
    useEffect(() => {
        fetchUserEvents();
    },[user])*/

    const fetchUserEvents = async() => {
        await fetch(`${API_BASE_URL}/event-types?user_id=${user.id}&&type=one_to_one&&visibility=public`,{
            method:'GET',
            headers:{
            'x-token':token
            }
        }).then(res => res.json()).then(data => data.msg).then(data => setUserEvents(data)).catch(err => console.error(err))

    }

    const onClickEventType = (event) => {
        let id = event.id;
        router.push(`/user-event-types/${id}`);
    }

    const onClickGroupEventType = (event) => {
        let id = event.id;
        router.push(`/group-events/${id}/calendar`);
    }

    /*
    if(selectedSession){
        return <BookASession eventType={selectedSession} handleBack={handleBack}/>
    }*/


    return (<div>
    <IconButton>
            <ArrowBackIcon onClick={() => router.back()}/>
    </IconButton>
   
    <div style={{display:'grid',alignItems:'flex-start',gap:'15px',gridTemplateColumns:'repeat(1,minmax(100px,1fr))',
    textAlign:'center',backgroundColor:'#ffffffff',paddingLeft:'20px', paddingBottom:'40px',paddingRight:'20px'}}
    //className='active-div2'
    >
    <div className='form-container2'>
        <p style={{color:'black', fontSize:'30px'}} >{user.username}</p>
        <p >{user.first_name} {user.last_name}</p>
        <span>{user.email}</span>
    </div>
    <hr></hr>
    <div >
        
        <TableContainer>
            <p>رویداد های تکی </p>
        <Table>
            <TableHead>
                <TableRow>
                    <TableCell>title</TableCell>
                    <TableCell>location</TableCell>
                    
                    <TableCell width={'80px'}><VisibilityIcon /></TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {userEvents?(
                    userEvents.map((event) => (
                        <TableRow key={event.id}>
                            <TableCell>{event.title}</TableCell>
                            <TableCell>{event.location}</TableCell>
                            <TableCell><IconButton><VisibilityIcon onClick={() => onClickEventType(event)}/></IconButton></TableCell>
                        </TableRow>
                    ))
                ):<></>}
            </TableBody>
        </Table>
        </TableContainer>
    </div>

    <hr></hr>

 <div>
        <TableContainer>
            <p>رویداد های گروهی </p>
        <Table>
            <TableHead>
                <TableRow>
                    <TableCell>title</TableCell>
                    <TableCell>location</TableCell>
                    
                    <TableCell width={'80px'}><VisibilityIcon /></TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {groupEvents?(
                    groupEvents.map((event) => (
                        <TableRow key={event.id}>
                            <TableCell>{event.title}</TableCell>
                            <TableCell>{event.location}</TableCell>
                            <TableCell><IconButton><VisibilityIcon onClick={() => onClickGroupEventType(event)}/></IconButton></TableCell>
                        </TableRow>
                    ))
                ):<></>}
            </TableBody>
        </Table>
        </TableContainer>
    </div>
    </div>
      
    </div>)
}


export default UserProf;