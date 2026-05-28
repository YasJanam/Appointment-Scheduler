'use client'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

import {useState,useEffect, useCallback} from 'react';
import { useRouter } from 'next/navigation';
import toast, { Toaster } from 'react-hot-toast';
import { getCookie } from 'cookies-next'
//import EventTypeDetails from './eventTypeDetails';

import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { FormControl, InputLabel, Select, MenuItem, duration } from '@mui/material';
import { Stack, Chip, Typography } from '@mui/material';

import Autocomplete from '@mui/material/Autocomplete';

import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import Grid from '@mui/material/Grid';


import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import DateRangeIcon from '@mui/icons-material/DateRange';
import VisibilityIcon from '@mui/icons-material/Visibility';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import ForwardIcon from '@mui/icons-material/Forward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';


import AddIcon from '@mui/icons-material/Add';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

import '../style/buttons.css';
import '../style/containers.css';
import '../style/common.css';

import GroupEventCard from './GroupEventCard';

import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';

export default function GroupEventTypes({initialEventTypes}) {
  const router = useRouter();
  const token = getCookie('access_token');
  
  const [eventTypes,setEventTypes] = useState(initialEventTypes);
  const [eventTypesChange,setEventTypesChange] = useState(false);

  const [openAddDialog,setOpenAddDialog] = useState(false);

  const [typeForm,setTypeForm] = useState({
    title:'',
    duration:'01:00:00',
    gap:'00:15:00',
    location:'online',
    description:'',
    type:'group',
    visibility:'public'
  });

  const [openEditDialog,setOpenEditDialog] = useState(false);
  const [editId,setEditId] = useState(0);

  const [timezone,setTimezone] = useState(localStorage.getItem('timezone'));

  //const [selectedEventType,setSelectedEventType] = useState(null);
  //const [showDetails,setShowDetails] = useState(false);

  const [selectedUsers,setSelectedUsers] = useState([]);
  //const [selectedUsersObj,setSelectedUsersObj] = useState([]);
  const [selectedUsersCount,setSelectedUsersCount] = useState(0);
  const [users,setUsers] = useState([]);
  const [query,setQuery] = useState('');

  const [openSendEventDialoge,setOpenSendEventDialoge] = useState(false);
  const [openSendEvent,setOpenSendEvent] = useState(false);

  
  useEffect(() => {
    fetchEventTypes();
  },[eventTypesChange]);

  useEffect(() => {
    fetchUsers();
  },[])
  

  const fetchEventTypes = async() => {
  try {
      const res = await fetch(`${API_BASE_URL}/my-event-types?type_of=group`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` //localStorage.getItem('access_token')
        },
        cache: 'no-store'
      });
      
      const data = await res.json();
      setEventTypes(data);
      
    } catch (err) {
      console.error('Error fetching event types:', err);
      return [];
    }
  }


  const postEventType = async(data) => {
    await fetch(`${API_BASE_URL}/my-event-types/`,{
        method:'POST',
        headers:{
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}` 
        },
        body:JSON.stringify(data)
    }).then(res => {setEventTypesChange(!eventTypesChange);})
    .catch(err => {console.error(err);})
  }

  const deleteEventType = async(type) => {
    await fetch(`${API_BASE_URL}/my-event-types/${type.id}/`,{
        method:'DELETE',
        headers:{
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}` 
        },
    }).then(res => {setEventTypesChange(!eventTypesChange);;})
    .catch(err => {console.error(err);})
  }

  const addEventType = async() => {
    await fetch(`${API_BASE_URL}/my-event-types/`,{
        method:'POST',
        headers:{
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}` 
        },
        body:JSON.stringify(typeForm)
    }).then(res => {setEventTypesChange(!eventTypesChange);setOpenAddDialog(false);})
    .catch(err => {console.error(err);})
  }

  const fetchUsers = async() => {
    let url = `${API_BASE_URL}/users`;
    if(query!==''){
      const params = new URLSearchParams();
      params.append('search', query);
      url += `?${params.toString()}`; 
    }
    await fetch(url,{
      method:'GET',
      headers:{
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}` 
      },
    }).then(res => res.json()).then(data => setUsers(data)).catch(err => console.error(err))  
  }


  const onChangeTypeForm = (e) => {
    const {name,value} = e.target;
    setTypeForm(prev => ({
      ...prev,
      [name]:value
    }));
  }


  const handleViewCalendar = (type) => {
    let id = parseInt(type.id);
    router.push(`/group-events/${id}/calendar`);
  }

  const updateGroupEvent = async() => {
    await fetch(`${API_BASE_URL}/my-event-types/${editId}/`,{
        method:'PATCH',
        headers:{
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}` 
        },
        body:JSON.stringify({
          title:typeForm.title,
          duration:typeForm.duration,
          gap:typeForm.gap,
          description:typeForm.description,
          location:typeForm.location,
          visibility:typeForm.visibility
      }) 
    }).then(res => {setEventTypesChange(!eventTypesChange);setOpenEditDialog(false);})
    .catch(err => {console.error(err);})
  }




    const onClickEditEvent = (type) => {
      setEditId(type.id);
      setTypeForm({
        title:type.title,
        duration:type.duration,
        gap:type.gap,
        description:type.description,
        location:type.location,
        visibility:type.visibility
      });
      setOpenEditDialog(true);
    }


  const setFinalTime = async(type) => {
    let id = parseInt(type.id);
    await fetch(`${API_BASE_URL}/my-event-types/${id}/set-time/`,{
      method:'POST',
      headers:{
          'Authorization': `Bearer ${token}` 
      }
    }).then(res => {setEventTypesChange(!eventTypesChange);
      if(res.status>=200&&res.status<300){
        toast.success('Optimal time picked successfully!')
      }
    }).catch(err => console.error(err))
  }


  const onCalendar = useCallback((event) => {
    handleViewCalendar(event);
  },[]);

  const onDelete = useCallback((event) => {
    deleteEventType(event);
  },[]);

  const onEdit = useCallback((event) => {
    onClickEditEvent(event);
  },[]);

  const onSetTime = useCallback((event) => {
    setFinalTime(event);
  },[]);


  const onClickSendEvent = (type) => {
    setEditId(type.id);
    setSelectedUsersCount(0);
    setSelectedUsers([]);
    setOpenSendEventDialoge(true);
  }

  const onClickUserSendEvent = (value) => {
    let obj = {id:value.id,first_name:value.first_name,last_name:value.last_name,username:value.username};
    const isSelected = selectedUsers.some(user => user.id === value.id);
    if(!isSelected){
      let su = selectedUsers
      su.push(obj);
      setSelectedUsers(su)
      setSelectedUsersCount(selectedUsers.length);
    }/*else{
      const su = selectedUsers.filter(obj => obj.id !== value.id)
      setSelectedUsers(su);
      setSelectedUsersCount(selectedUsers.length);
    }*/
  }


  const onClikForwardIcon = () => {
    
    setOpenSendEventDialoge(false);
    setOpenSendEvent(true);
  }


  const handleInvitateUsers = async() => {
    let ids = []
    selectedUsers.forEach(item => ids.push(parseInt(item.id)))
    await fetch(`${API_BASE_URL}/invitations/invitate/`,{
      method:'POST',
      headers:{
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
      },
      body:JSON.stringify({
        event_type_id:editId,
        user_ids:ids
      })
    }).then(res => {setSelectedUsers([]);setSelectedUsersCount(0);setOpenSendEvent(false)})
  }





  const onChangeVisibility = async(event) => {
    await fetch(`${API_BASE_URL}/my-event-types/${parseInt(event.id)}/change-visibility/`,{
        method:'PATCH',
        headers:{
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}` 
        },
    }).then(res => fetchEventTypes()).catch(err => console.error(err))
  }

  return (<div>
    <IconButton >
      <AddCircleIcon onClick={() => setOpenAddDialog(true)}/>
    </IconButton>

    {eventTypes&&eventTypes.length>0?(
    <div 
    className='active-div2'
    style={{display:'grid',gridTemplateColumns:'repeat(4,minmax(300px,2fr))',alignItems:'flex-start',
      gap:'15px',padding:'30px 30px 30px 30px',
      backgroundColor:'#011c95ff'
    }}>
    
      
      {eventTypes.map((event) => (
      <GroupEventCard key={event.id} event={event} onCalendar={onCalendar} 
      onEdit={onEdit} onDelete={onDelete}
      onSetTime={onSetTime} timezone={timezone} onSenedEvent={() => onClickSendEvent(event)}
      chanegVisibility={() => onChangeVisibility(event)}/>
      ))}
     
    
    </div>
    ):<div style={{backgroundColor:'#eaeaeaff',height:'200px',width:'100%',textAlign:'center'}} >
      <span style={{lineHeight:'150px'}}>No group events to display</span>
    </div>}
    
    {/*eventTypes?(
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell style={{width:'60px'}}>pick time</TableCell>
              <TableCell>Title</TableCell>
              <TableCell>Duration</TableCell>
              <TableCell>Gap</TableCell>
              <TableCell>Location</TableCell>

              <TableCell>Calendar</TableCell>
              
              <TableCell>Edit</TableCell>
              
              <TableCell>Delete</TableCell>

            </TableRow>
          </TableHead>
          <TableBody>
            {eventTypes.length?(
              eventTypes.map((type) => (
                <TableRow key={type.id}>
                  <TableCell><IconButton><AccessTimeIcon onClick={() => setFinalTime(type)}/></IconButton></TableCell>
                  <TableCell>{type.title}</TableCell>
                  <TableCell>{type.duration}</TableCell>
                  <TableCell>{type.gap}</TableCell>
                  <TableCell>{type.location}</TableCell>

                  
                  <TableCell><IconButton><CalendarTodayIcon onClick={() => handleViewCalendar(type)}/></IconButton></TableCell>
                  
                  <TableCell><IconButton><EditIcon onClick={() => onClickEditEvent(type)}/></IconButton></TableCell>
                  <TableCell><IconButton><DeleteIcon onClick={() => deleteEventType(type)}/></IconButton></TableCell>
                </TableRow>
              ))
            ):<></>}
          </TableBody>
        </Table>
      </TableContainer>
    ):<></>*/}



    {openAddDialog?(
    <LocalizationProvider dateAdapter={AdapterDayjs}>

      <Dialog open={openAddDialog} onClose={() =>setOpenAddDialog(false)}>
        <DialogTitle>
          New Group Event
        </DialogTitle>

        <DialogContent>
          <TextField  margin='dense' fullWidth  value={typeForm.title}
          label='title' name='title' onChange={onChangeTypeForm}/>
          
          <TextField margin='dense' value={typeForm.duration} style={{marginRight:'5px'}}
          name='duration' label='duration' onChange={onChangeTypeForm}/>
          <TextField margin='dense' value={typeForm.gap} style={{marginRight:'5px'}}
          name='gap' label='gap' onChange={onChangeTypeForm}/>

          <TextField margin='dense' value={typeForm.description} fullWidth
          name='description' label='description' onChange={onChangeTypeForm} />
          <TextField margin='dense'   value={typeForm.location}
          label='location' name='location' onChange={onChangeTypeForm}/>
          
          <RadioGroup value={typeForm.visibility} name='visibility' label='visibility' 
          onChange={onChangeTypeForm}>
            <Stack direction={'row'}>
            <FormControlLabel value="public" control={<Radio />} label="Public" />
            <FormControlLabel value="private" control={<Radio />} label="Private" />
            </Stack>
          </RadioGroup>

          <DialogActions>
            <Button onClick={addEventType} variant="contained">ADD</Button>
          </DialogActions>

        </DialogContent>
      </Dialog>
      </LocalizationProvider>
    ):<></>}


   

      <Dialog open={openEditDialog} onClose={() =>setOpenEditDialog(false)}>
        <DialogTitle>
          {typeForm.title} <EditIcon/>
        </DialogTitle>

        <DialogContent>
          <TextField  margin='dense' fullWidth  value={typeForm.title}
          label='title' name='title' onChange={onChangeTypeForm}/>
          
          <TextField margin='dense' value={typeForm.duration} style={{marginRight:'5px'}}
          name='duration' label='duration' onChange={onChangeTypeForm}/>
          <TextField margin='dense' value={typeForm.gap} style={{marginRight:'5px'}}
          name='gap' label='gap' onChange={onChangeTypeForm}/>

          <TextField margin='dense' value={typeForm.description}  fullWidth
          name='description' label='description' onChange={onChangeTypeForm} />

          <TextField margin='dense'   value={typeForm.location}
          label='location' name='location' onChange={onChangeTypeForm}/>
          
          <RadioGroup value={typeForm.visibility} name='visibility' label='visibility' 
          onChange={onChangeTypeForm}>
            <Stack direction={'row'}>
            <FormControlLabel value="public" control={<Radio />} label="Public" />
            <FormControlLabel value="private" control={<Radio />} label="Private" />
            </Stack>
          </RadioGroup>

          <DialogActions>
            <Button onClick={updateGroupEvent} variant="contained">Update</Button>
          </DialogActions>

        </DialogContent>
      </Dialog>
    
   



    <Dialog open={openSendEventDialoge} onClose={() =>setOpenSendEventDialoge(false)} >
        
        <DialogTitle >
          Send Event
        </DialogTitle>
        <DialogContent>

          {/*<span>{selectedUsers.length} users selected</span>*/}

          <Stack margin='dense' spacing={2}>

          
          <div style={{width:'400px'}}>
            <Chip
          label={selectedUsersCount}
          size="small"
          //color='white'
    
          />
           <Autocomplete
              size='large'
              options={users} 
              disableCloseOnSelect  
              getOptionLabel={(option) => `${option.first_name} ${option.last_name} (${option.username})`}
              renderInput={(params) => <TextField {...params} label="search user ..."  
              style={{padding:'6px',width:'100%'}} />}
              onChange={(event, value) => onClickUserSendEvent(value)}
              sx={{
                height:'50px',
                '& .MuiAutocomplete-popper': {
                  zIndex: 600, 
                }, 
              }}

            renderOption={(props, option) => {
              const isSelected = selectedUsers.some(user => user.id === option.id);
              const {key,...resetProbs} = props;
              return <li key={key} {...resetProbs} style={{
                  backgroundColor: isSelected ? 'rgba(255, 255, 0, 1)' : '',
                  borderRadius: '8px',
                  margin: '4px 8px',
                  padding: '8px 12px',
                  //color:'white'
              }}
              >
                  {option.first_name} {option.last_name} ({option.username})
                  
                  {isSelected?<IconButton 
                  size='small'
                  onClick={() => {const su = selectedUsers.filter(obj => obj.id !== option.id);setSelectedUsers(su)
                  ;setSelectedUsersCount(selectedUsersCount-1)}}
                  style={{marginLeft: '20px',color:'#757575ff',fontSize:'19px',padding:'3px'}}
                  >
                  <DeleteIcon />
                  </IconButton>:<IconButton
                  size='small'
                  onClick={() => onClickUserSendEvent(option)}
                  style={{marginLeft: '20px',color:'#757575ff',fontSize:'19px',padding:'3px'}} 
                  ><AddIcon/></IconButton>}
              </li>
           }}

            />
            </div>

          {/*<div margin='dense' style={{width:'50%'}}>
            
          {selectedUsers.length>0?(
            <Select label='selected-users' size='small' margin='dense'>
              {selectedUsers.map(su => (
                <MenuItem key={su.id} value={su.id}></MenuItem>
                ))}
            </Select>
          ):<></>}
        </div>*/}

          </Stack>


        </DialogContent>
         
         <DialogActions>
          <Button variant='contained' onClick={() => onClikForwardIcon()}><ForwardIcon/></Button>
        </DialogActions>
      </Dialog>






    <Dialog open={openSendEvent} onClose={() =>setOpenSendEvent(false)} >
        
        <DialogTitle >
          Send Event to these users
        </DialogTitle>
        <DialogContent>
          <IconButton onClick={() => {setOpenSendEvent(false);setOpenSendEventDialoge(true);}}><ArrowBackIcon/></IconButton>
          <div style={{width:'400px'}} >
          {selectedUsers.map(user => (
            <Stack key={user.id} direction={'row'} className='active-div2' spacing={2} >
              <Typography>{user.first_name} {user.last_name} ({user.username})</Typography>
              <IconButton onClick={() => {const su = selectedUsers.filter(obj => obj.id !== user.id);
              setSelectedUsers(su);setSelectedUsersCount(selectedUsersCount-1)}}>
              <DeleteIcon style={{color:'#757575ff',fontSize:'20px'}}/>
              </IconButton>
            </Stack>
          ))}
          </div>
        </DialogContent>
         
         <DialogActions>
          <Button variant='contained' onClick={handleInvitateUsers}>Send</Button>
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

//export default OneToOneEventTypes;
