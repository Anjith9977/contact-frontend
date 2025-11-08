import React, { useEffect, useState } from 'react'
import Button from '@mui/material/Button';
import axios from 'axios'
import { Link } from 'react-router';

export default function Landingpage({ url, user, setuser, getUserApi,setuserid }) {

  const deleteUser = (id) => {
    axios.delete(`${url}/${id}`).then(res => {
      setuser(user.filter(users => users.id != id))
      getUserApi()

    }).catch(err => {
      console.log(err);

    })
  }
  



  return (
    <div className='d-flex align-items-center justify-content-center mt-5'>
      <div className='header d-flex align-items-center  flex-column' >
        <div>
          <h1 className='header-title text-center'>Contact</h1>
        </div>
        <div>
          {
            user.length > 0 &&
            <Link to={'/add'}><Button className="btn mt-3" >Add Contact<i class="bi bi-person-plus ms-3" style={{ fontSize: '25px' }}></i></Button></Link>
          }
        </div>
        {
          user.length > 0 ?

            user.map(users => (
              <div className='contact-list mt-4 ps-5'>
                <i class="bi bi-person-circle pe-2 pb-2" style={{ fontSize: '30px' }}></i>
                <h3>{users.name}</h3>
                <p className='mt-2'>{users.phone}</p>
                <p className='mt-2'>{users.email}</p>
                <Link to={'/edit'}><Button onClick={()=>setuserid(users.id)} className='btn ms-5'><i class="bi bi-pencil-square" style={{ fontSize: '20px' }}></i></Button></Link>
                <Button onClick={() => deleteUser(users.id)} className='btn ms-1'><i class="bi bi-trash3-fill text-danger" style={{ fontSize: '20px' }}></i></Button>
              </div>
            ))
            :
            <div className=' p-5'>
              <h1 className=' text-dark' style={{ fontWeight: 'bold' }}>No contacts added yet.</h1>
              <Link to={'/add'}><Button className="btnn mt-3">Add Contact<i class="bi bi-person-plus ms-3" style={{ fontSize: '25px' }}></i></Button></Link>
            </div>

        }
      </div>
    </div>
  )
}
