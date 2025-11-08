import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import { useState } from 'react';
import axios from 'axios';


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};



function Edit({url,user,userid,getUserApi}) {
const navigate=useNavigate()
    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    

    const [editUser, setEditUser]=useState({
      name:"",
      phone:"",
      email:""
    })

    useEffect(() => {
      handleOpen()
    }, [])

    const editContact= async()=>{
      try {
       const result = await axios.put(`${url}/${userid}`,editUser)
       getUserApi()
       navigate('/')
       
      } catch (error) {
        console.log(error);
        
      }
    }

    const getUserdatas=async()=>{
     

      try {
         const result = await axios.get(`${url}/${userid}`)
         console.log(result);
         setEditUser(result.data)
        
      } catch (error) {
        console.log(error);
        
      }
    } 

    useEffect(() => {
  getUserdatas()
    }, [])
    

    console.log(userid);
    
    
  return (
    <div>
        <Modal
        open={open}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <i class="bi bi-person-circle " style={{fontSize:'130px',marginLeft:'90px'}}></i>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            <input value={editUser?.name} onChange={(e)=>setEditUser({...editUser,name:e.target.value})} className='ms-2' type="text" placeholder='Name' style={{width:'300px',height:'50px', border:'3px solid purple',borderRadius:'7px'}}/>
          </Typography>
          <Typography className='mt-4' id="modal-modal-title" variant="h6" component="h2">
            <input value={editUser?.phone}  onChange={(e)=>setEditUser({...editUser,phone:e.target.value})} className='ms-2' type="text" placeholder='Phone' style={{width:'300px',height:'50px',border:'3px solid purple',borderRadius:'7px'}}/>
          </Typography>
          <Typography className='mt-4' id="modal-modal-title" variant="h6" component="h2">
            <input value={editUser?.email}  onChange={(e)=>setEditUser({...editUser,email:e.target.value})} className='ms-2' type="text" placeholder='Email' style={{width:'300px', height:'50px',border:'3px solid purple',borderRadius:'7px'}}/>
          </Typography>

          <Button onClick={()=>editContact()} className="btn mt-3 " >Update<i class="bi bi-person-plus ms-3" style={{fontSize:'25px'}}></i></Button>
          <Link to={'/'}><Button className="btn mt-3 ms-3" >back<i class="bi bi-house" style={{fontSize:'25px'}}></i></Button></Link>

        </Box>
      </Modal>
    </div>
  )
}

export default Edit