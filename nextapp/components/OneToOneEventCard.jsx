import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Box,
  Chip,
  Button,
  Avatar,
  Divider,
  Stack,
  IconButton
} from '@mui/material';
/*import {
  AccessTimeIcon,
  LocationOnIcon,
  DescriptionIcon,
  GroupIcon,
  PersonIcon,
  EditIcon,
  DeleteIcon
} from '@mui/icons-material';*/
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import DescriptionIcon from '@mui/icons-material/Description';
import GroupIcon from '@mui/icons-material/Group';
import PersonIcon from '@mui/icons-material/Person';
import EditIcone from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';

/*import SendIcon from '@mui/icons-material/Send';
import OutboxIcon from '@mui/icons-material/Outbox';
import ForwardIcon from '@mui/icons-material/Forward';*/
import TelegramIcon from '@mui/icons-material/Telegram';
/*import NearMeIcon from '@mui/icons-material/NearMe';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';*/

import '../style/buttons.css';
import '../style/containers.css';
import '../style/common.css';
import '../style/fc.css';
import '../style/login.css';

import tippy from 'tippy.js';
import 'tippy.js/dist/tippy.css';  

import VisibilityIcon from '@mui/icons-material/Visibility';    
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';

import DateRangeIcon from '@mui/icons-material/DateRange';


const OneToOneEventCard = ({ event,onCalendar, onEdit, onDelete ,onSenedEvent,chanegVisibility}) => {
 
  const formatTime = (time) => {
    if (!time) return 'Not set';
    return new Date(`2000-01-01T${time}`).toLocaleTimeString('fa-IR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  
  const getTypeColor = (type) => {
    return type === 'one_to_one' ? 'primary' : 'secondary';
  };

  
  const getTypeIcon = (type) => {
    return type === 'one_to_one' ? <PersonIcon /> : <GroupIcon />;
  };


  const handleTipy = (event, name) => {
    tippy(event.currentTarget, {  
        content: name,
        placement: 'top',
        //theme: 'light',
        inertia: false,
    });
    };
  

  return (
    <Card
    
      sx={{
        maxWidth: 345,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.3s, box-shadow 0.3s',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: 6,
        },
        cursor: 'pointer',
        borderRadius: 3,
        position: 'relative',
        overflow: 'visible'
      }}

    >
        
      <Box
        sx={{
          position: 'absolute',
          top: -12,
          right: 16,
          zIndex: 1
        }}
      >
        <Chip
          icon={getTypeIcon(event.type)}
          color={getTypeColor(event.type)}
          size="small"
          sx={{
            fontWeight: 'bold',
            boxShadow: 2
          }}
        />
      </Box>

    

      <CardContent sx={{ flexGrow: 1, pt: 4 }} >
        <Typography
        
          variant="h6"
          component="h2"
          sx={{
            fontWeight: 'bold',
            mb: 2,
            fontSize: '1.1rem',
            lineHeight: 1.3,
            
          }}
        >
          {event.title}
        </Typography>
        

        <Divider sx={{ my: 1.5 }} />
        

  
        <Stack spacing={1.5}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <AccessTimeIcon sx={{ fontSize: 20, color: 'text.secondary' }} />
            <Typography variant="body2" color="text.secondary" className='span-container'>
              Duration : {event.duration}
            </Typography>
            <Typography variant="body2" color="text.secondary" className='span-container'>
                Gap : {event.gap}
              </Typography>
          </Box>

      

       
          {event.location && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <LocationOnIcon sx={{ fontSize: 20, color: 'text.secondary' }} />
              <Typography variant="body2" color="text.secondary">
                {event.location}
              </Typography>
            </Box>
          )}

         
          {event.description && (
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
              <DescriptionIcon sx={{ fontSize: 20, color: 'text.secondary', mt: 0.2 }} />
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical'
                }}
              >
                {event.description.substring(0, 30)} ...
              </Typography>
            </Box>
          )}



        {event.visibility && (
          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
            <span variant="body2" color="text.secondary" 
            className={event.visibility==='private'?'span-container2':'span-container3'}>
              {event.visibility}
            </span>
          </Box>
        )}

          
        </Stack>
        <Divider sx={{ my: 1.5 }} />
        <div style={{direction:'rtl'}} >
        <IconButton onMouseEnter={(e) => handleTipy(e,'edit details')}>
            <EditIcone  onClick={() => onEdit(event)}/>
        </IconButton>

        <IconButton onMouseEnter={(e) => handleTipy(e,'delete')}>
          <DeleteIcon onClick={() => onDelete(event)}/>
        </IconButton>
        <IconButton onMouseEnter={(e) => handleTipy(e,'calendar and related events')}>
            <DateRangeIcon onClick={() => onCalendar(event)}/>
        </IconButton>

        <IconButton onMouseEnter={(e) => handleTipy(e,'send event')}>
          <TelegramIcon onClick={() => onSenedEvent(event)}/>
        </IconButton>

        <IconButton onClick={() => chanegVisibility()}>
          {event.visibility==='private'?<VisibilityIcon sx={{ fontSize: 20, color: 'text.secondary' }} />:
              <VisibilityOffIcon sx={{ fontSize: 20, color: 'text.secondary' }}/>}
        </IconButton>

        </div>
      </CardContent>

     
    </Card>
  );
};

export default OneToOneEventCard;