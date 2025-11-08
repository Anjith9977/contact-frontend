import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { useEffect } from 'react';
import { Link } from 'react-router';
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

function Addcontact({url,getUserApi}) {

  const [input,setInput]=useState({
    name:"",
    phone:"",
    email:""
  })

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  useEffect(() => {
    handleOpen()
  }, [])

  const addUser=(data)=>{
    axios.post(url,data).then(res=>{
      console.log(res);
      getUserApi()

      
    }).catch(err=>{
      console.log(err);
      
    })
  }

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
            <input onChange={(e)=>setInput({...input,name:e.target.value})} className='ms-2' type="text" placeholder='Name' style={{width:'300px',height:'50px', border:'3px solid purple',borderRadius:'7px'}}/>
          </Typography>
          <Typography className='mt-4' id="modal-modal-title" variant="h6" component="h2">
            <input onChange={(e)=>setInput({...input,phone:e.target.value})} className='ms-2' type="text" placeholder='Phone' style={{width:'300px',height:'50px',border:'3px solid purple',borderRadius:'7px'}}/>
          </Typography>
          <Typography className='mt-4' id="modal-modal-title" variant="h6" component="h2">
            <input onChange={(e)=>setInput({...input,email:e.target.value})} className='ms-2' type="text" placeholder='Email' style={{width:'300px', height:'50px',border:'3px solid purple',borderRadius:'7px'}}/>
          </Typography>

          <Link to={'/'}><Button onClick={()=>addUser(input)} className="btn mt-3 " >Add<i class="bi bi-person-plus ms-3" style={{fontSize:'25px'}}></i></Button></Link>
          <Link to={'/'}><Button className="btn mt-3 ms-3" >back<i class="bi bi-house" style={{fontSize:'25px'}}></i></Button></Link>

        </Box>
      </Modal>
    </div>
  )
}

export default Addcontact