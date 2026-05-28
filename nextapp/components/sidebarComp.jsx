'use client';
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL

import { useEffect, useState, useRef } from 'react';

import { useRouter } from 'next/navigation';
//import toast, { Toaster } from 'react-hot-toast';

import OneToOneEventTypes from './1_1events';

import dynamic from 'next/dynamic';

import Autocomplete from '@mui/material/Autocomplete';

import SearchIcon from '@mui/icons-material/Search';
import TextField from '@mui/material/TextField';

import LogoutIcon from '@mui/icons-material/Logout';
import IconButton from '@mui/material/IconButton';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
//import PersonIcon from '@mui/icons-material/Person';

import '../style/buttons.css';
import '../style/containers.css';
import '../style/common.css';
import '../style/fc.css';
import '../style/login.css';
import '../style/sidebar.css';


import { getCookie } from 'cookies-next';


import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import { FormControl, InputLabel, Select, MenuItem, Stack } from '@mui/material';

import TimezoneSelect from 'react-timezone-select';

/*
import PowerSettingsNewIcon from '@mui/icons-material/PowerSettingsNew';

import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import DoorBackIcon from '@mui/icons-material/DoorBack';
// یا
import DoorFrontIcon from '@mui/icons-material/DoorFront';
*/
import MenuIcon from '@mui/icons-material/Menu';
import PeopleIcon from '@mui/icons-material/People';
import PublicIcon from '@mui/icons-material/Public';
import SettingsIcon from '@mui/icons-material/Settings';
import PersonIcon from '@mui/icons-material/Person';
import ScheduleIcon from '@mui/icons-material/Schedule';

import tippy from 'tippy.js';
import 'tippy.js/dist/tippy.css';    
//import 'tippy.js/themes/light.css'; 
import 'tippy.js/themes/material.css'; 

import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Box,
  Chip,
  Avatar,
  Divider,
} from '@mui/material';


function SidebarComponent({children}) {
  const router = useRouter();
  const token = getCookie('access_token');

  const [currentPage, setCurrentPage] = useState('mycalendar'); 
  const [showSideBar,setShowSideBar] = useState(false);
  
  const [users,setUsers] = useState([]);
  const [query,setQuery] = useState('');
  const [selectedUser,setSelectedUser] = useState(null);

  const [openSearchUser,setOpenSearchUser] = useState(false);

  const [openTimeZoneForm,setOpenTimeZoneForm] = useState(false);
  
  //Intl.DateTimeFormat().resolvedOptions().timeZone
  const [selectedTimezone, setSelectedTimezone] = useState('Asia/Tehran');
    //'Asia/Tehran'
 
  const socketRef = useRef(null);

  const [openMyProf,setOpenMyProf] = useState(false);
  const [loginedUser,setLoginedUser] = useState(null);
  const [userForm,setUserForm] = useState({
    first_name: '',
    last_name: '',
    email: ''
  })

  const [unseenInvitationsCount,setUnseenInvitationsCount] = useState(0);

  const menuItems = [
    {
      id:'my-calendar',
      label:'تقویم من'
    },
    {
      id: 'one-to-one-events',
      label: 'جلسات فردی',
    },
    {
      id: 'group-events',
      label: 'جلسات گروهی'
    },
    {
      id:'invitations',
      label:'دعوت ها'
    }
  ]

  useEffect(() => {
    let tz = localStorage.getItem('timezone');
    setSelectedTimezone(tz)
  },[])

  useEffect(() => {
    fetchUsers();
    fetchLoginedUser();
    fetchInvitationsCount();
  },[])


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
    
    /*socketRef.current.onAny((event, ...args) => {
        console.log('📡 هر رویدادی اومد:', event, args);
    });*/
    
   
    socketRef.current.on('send_invite', () => {
        console.log('✅ send_event دریافت شد:');
        fetchInvitationsCount();
    });


    socketRef.current.on('delete_event_type',() => {
      console.log(`✅ change_event (${data.msg}) دریافت شد`);
      fetchInvitationsCount();
    })


    /*socketRef.current.on('change_timezone', (data) => {
            console.log('✅ change_timezone دریافت شد:');
             localStorage.setItem('timezone',data.timezone);
             setTimezone(data.timezone)
            calendarRef.current?.getApi()?.refetchEvents();
             
        });*/

    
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


  const fetchInvitationsCount = async() => {
  await fetch(`${API_BASE_URL}/invitation/unseen-count`,{
    method:'GET',
    headers:{
          //'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
    }
  }).then(res => res.json()).then(res => setUnseenInvitationsCount(parseInt(res.count)))
  .catch(err => console.error(err))
 }


  /*
 useEffect(() => {
  if(selectedTimezone !== localStorage.getItem('timezone')){
    changeTimeZine();
  }
 },[selectedTimezone])*/


 const fetchLoginedUser = async() => {
  const id = localStorage.getItem('user_id');
  await fetch(`${API_BASE_URL}/users/${id}`,{
      method:'GET',
      headers:{
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
            //'x-token':token 
      }
  }).then(res => res.json())//.then(data => data)
  .then(data => {
    setLoginedUser(data);
    setUserForm({
      first_name:data.first_name,
      last_name:data.last_name,
      email:data.email
    });
    return data
  }).catch(err => console.log(err))
 }


  const fetchUsers = async() => {
    let url = `${API_BASE_URL}/users`;
    /*if(query!==''){
      const params = new URLSearchParams();
      params.append('search', query);
      url += `?${params.toString()}`; 
    }*/
    await fetch(url,{
      method:'GET',
      headers:{
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
            //'x-token':token 
      },
    }).then(res => res.json()).then(data => setUsers(data)).catch(err => console.error(err))  
  }

  const handleMenuItemClick = (menu) => {
    let id = localStorage.getItem('user_id');
    const routes = {
      'my-calendar': '/sidebar',
      'one-to-one-events': '/myevents',
      'group-events': '/my-group-events',
      'invitations':`/invitations/${id}`
    };
    
    const route = routes[menu];
    if (route) {
      router.push(route);
    }
    }


  const onClickUser = (value) => {
    let id = value._id
    router.push(`/users/${id}`);
  }


  const handleLogout = async() => {
    document.cookie = 'access_token=; path=/; expires=Thu,01 Jan 1970 00:00:00 UTC;';
    localStorage.removeItem('access_token');
    router.push('/');
  }



  
 const changeTimeZine = async() => {
  await fetch(`${API_BASE_URL}/users/change-timezone`,{
    method:'POST',
    headers:{
          'Content-Type': 'application/json',
          //'x-token':token 
          Authorization: `Bearer ${token}`
    },
    body:JSON.stringify({
      timezone:selectedTimezone.value
    })
  }).then(res => {
    if(res.status>=200 && res.status<300){
     
      localStorage.setItem('timezone',selectedTimezone.value);
      router.refresh();
    }
  }).catch(err => {console.error(err);}).finally(() => setOpenTimeZoneForm(false))
 }


 
 const onClickMyProf = () => {
  /*setUserForm({
    first_name:loginedUser.first_name ,
    last_name:loginedUser.last_name ,
    email:loginedUser.email 
  })*/
  setOpenTimeZoneForm(!openTimeZoneForm);
 }


 const handleUpdateUserInfo = async() => {
  await fetch(`${API_BASE_URL}/users/${loginedUser._id}`,{
    method:'PATCH',
    headers:{
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
    },
    body:JSON.stringify(userForm)
  }).then(res => res.json()).then(data => {setLoginedUser(data)}).then(() => setOpenMyProf(false)).catch(err => console.log(err))
 }


 const onChangeUserForm = (e) => {
  const {name,value} = e.target;

  setUserForm(prev => ({
    ...prev,
    [name]:value
  }))
 }


  const handleTipy = (event, name) => {
    tippy(event.currentTarget, {  
        content: name,
        placement: 'top',
        //theme: 'light',
    });
  };



    return (<div>
   
      <div className='navbar' style={{paddingRight:'5px',paddingLeft:'5px'}}>
        <div style={{width:'100%'}} >
        <ul>
          
          <li onMouseEnter={(e) => handleTipy(e,'menubar')}>
            {/*<IconButton onClick={() => setShowSideBar(!showSideBar)} style={{fontSize:'15px',fontWeight:'bold'}}>
              <MenuIcon/>
            </IconButton>*/}
            <MenuIcon onClick={() => setShowSideBar(!showSideBar)}/>
          </li>

          <li onMouseEnter={(e) => handleTipy(e,'timezone')}>
           {/* <IconButton onClick={() => setOpenTimeZoneForm(!openTimeZoneForm)}>
              <PublicIcon/>
            </IconButton>*/}
            <PublicIcon onClick={() => onClickMyProf()}/>
          </li>

          <li onMouseEnter={(e) => handleTipy(e,'my profile')}>
            <PersonIcon onClick={() => setOpenMyProf(!openMyProf)}/>
          </li>
          
          <li onMouseEnter={(e) => handleTipy(e,'search user')}>
            {/*<IconButton onClick={() => setOpenSearchUser(!openSearchUser)}><SearchIcon/></IconButton>*/}
            <SearchIcon onClick={() => setOpenSearchUser(!openSearchUser)}/>
            </li>
          {openSearchUser?(
            <li style={{width:'100%'}}>  
                
            <Autocomplete
            size='small'
              options={users}
              getOptionLabel={(option) => option.first_name||option.last_name?`${option.first_name} ${option.last_name} (${option.username})`:option.username}
              renderInput={(params) => <TextField {...params} label="search user ..."  
              style={{padding:'6px'}} />}
              onChange={(event, value) => onClickUser(value)}
              sx={{
                height:'50px',
                '& .MuiAutocomplete-popper': {
                  zIndex: 600, 
                }, 
                
              }}
            />
            </li>
          ):<></>}
         
          {/*<li>
            <IconButton>
              <SettingsIcon/>
            </IconButton>
          </li>*/}
        </ul>
        </div>
        <div >
        <ul>
          <li onMouseEnter={(e) => handleTipy(e,'logout')}>
            {/*<IconButton onClick={handleLogout}>
              <LogoutIcon/>
            </IconButton>*/}
            <LogoutIcon onClick={handleLogout}/>
          </li>
        </ul>
        </div>
      </div>


    <div className='sidebar_container' >

        {showSideBar?(
        <div id='saler-sidebar' className='sidebar'>
          <div style={{textAlign:'center'}}>Menu</div>
       <br></br>
       
        {menuItems.map((menu) => (
            <div
            key={menu.id}
            className='menu-section' 
            >
                <div
                className={'menu-item'}
                onClick={() => handleMenuItemClick(menu.id)}
                >
                    {menu.label}
                    {menu.id==='invitations'&&unseenInvitationsCount>0?<Chip label={unseenInvitationsCount}
                    style={{backgroundColor:'white'}}
                    size="small"
                    />:<></>}
                   
                </div>
            </div>
            ))}
        </div>):<></>}

    <div id="content" className='content'>
        {children}
    </div>

    </div>
    

    <Dialog open={openTimeZoneForm} onClose={() => setOpenTimeZoneForm(false)} fullWidth>
      <DialogTitle><div className='span-container'>TimeZone</div></DialogTitle>

      <DialogContent >
        <FormControl fullWidth>
        <TimezoneSelect fullWidth
          value={selectedTimezone}
          onChange={setSelectedTimezone}
          //menuPortalTarget={document.body} 
              menuPortalTarget={typeof document !== 'undefined' ? document.body : undefined}
              styles={{
                menuPortal: (base) => ({ 
                  ...base, 
                  zIndex: 9999  
                }),
                
                control: (base) => ({
                  ...base,
                  minHeight: 56,
                  
                }),
              }}
        />
        </FormControl>
      </DialogContent>
      
      <DialogActions>
        <Button variant='contained' onClick={changeTimeZine}>Save</Button>
      </DialogActions>
    </Dialog>



    {loginedUser?(<Dialog open={openMyProf} onClose={() => setOpenMyProf(false)} fullWidth>
      <DialogTitle><div className='span-container'>{loginedUser.username}</div></DialogTitle>
      <DialogContent >
       
        <Stack direction={'row'} spacing={2}>
        <TextField margin='dense' style={{flexGrow:'1'}} label='first-name' name='first_name' value={userForm.first_name} onChange={onChangeUserForm}/>
        <TextField margin='dense' style={{flexGrow:'1'}} label='last-name' name='last_name' value={userForm.last_name} onChange={onChangeUserForm}/>
       </Stack>
       <TextField margin='dense' fullWidth  label='email' name='email' value={userForm.email}  onChange={onChangeUserForm}/>
      </DialogContent>

      <DialogActions>
        <Button variant='contained' onClick={handleUpdateUserInfo}>Save</Button>
      </DialogActions>
    </Dialog>):<></>}


  {/*<Dialog open={openSearchUser} onClose={() => setOpenSearchUser(false)} fullWidth>
      <DialogTitle><h2 className='span-container'>users <PeopleIcon/></h2></DialogTitle>

      <DialogContent >
       <FormControl  fullWidth>
       <Autocomplete
       
            size='small'
              options={users}
              getOptionLabel={(option) => option.username}
              renderInput={(params) => <TextField {...params} label="search user ..."  
              style={{padding:'6px',backgroundColor:'white'}} />}
              onChange={(event, value) => onClickUser(value)}
              sx={{
                
                height:'70px',
                '& .MuiAutocomplete-popper': {
                  zIndex: 600, 
                }, 
                
              }}
        />
        </FormControl>
      </DialogContent>
    
      <DialogActions>
        <Button variant='contained'>View</Button>
      </DialogActions>
    </Dialog>*/}
   </div> 
  );
}


export default SidebarComponent ;
