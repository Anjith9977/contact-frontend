import { Route, Routes } from 'react-router-dom'
import './App.css'
import Landingpage from './components/Landingpage'
import Addcontact from './components/Addcontact'
import Edit from './components/Edit'
import { useEffect, useState } from 'react'
import axios from 'axios'

const url = "https://contact-backed.onrender.com/contact"
function App() {

  
  const [user,setuser]=useState([])
  const [userid,setuserid]=useState()

   const getUserApi=()=>{
      axios.get(url).then(res=>{
        console.log(res);
        setuser(res.data)
        
        
      }).catch(err=>{
        console.log(err);
        
      })
    }

    useEffect(() => {
      getUserApi()
    }, [])
    if(userid)console.log(userid);
    


  return (
    <>
     <Routes>
      <Route path='/' element={<Landingpage url={url} user={user} setuser={setuser} getUserApi={getUserApi} setuserid={setuserid}/>}/>
      <Route path='/add' element={<Addcontact url={url} getUserApi={getUserApi}/>}/>
      <Route path='/edit' element={<Edit url={url} getUserApi={getUserApi} user={user} userid={userid}/>}/>
     </Routes>
    </>
  )
}

export default App
