import { useState,useEffect } from 'react'

import {useNavigate} from 'react-router-dom'

import Navbar from '../../../components/Navbar'

import './index.css'

const DoctorList = () => {
   const [response,setResponse] = useState([])
   const navigate = useNavigate()

   useEffect(() => {
      async function fetchData() {
        const token  = localStorage.getItem('token')
        const res = await fetch('http://localhost:5000/api/doctor',{
            method: "GET",
            headers: {
              'Authorization': `Bearer ${token}`,
             "Content-Type": "application/json",
            }
        })
        const data = await res.json()
        console.log(data)
        if (res.ok){
            setResponse(data)
        }
      }
      fetchData()
   },[])

   const OnAddDoctor = () => {
   navigate('/doctorform')
   }

   const onDeleteDoctor = async(id) => {
     console.log("Clicked")
     const token = localStorage.getItem('token')
      try{
        const res = await fetch(`http://localhost:5000/api/doctor/${id}`,{
            method: "DELETE",
            headers: {
              'Authorization': `Bearer ${token}`,
             "Content-Type": "application/json",
            }
        })
       const data = await res.json()
       console.log(data)
       if (res.ok){
           setResponse((prevDoctors) => prevDoctors.filter((doctor) => doctor.id !== id));
       }else{
        console.log("Failed to delete from the server.")
       }
      }catch(err){
        console.log("Error: ",err)
      }

   }

    return(
      <>
      <Navbar />
      <div className='doctors-container'>
    <div className='add-doctor-card'>
      <h1 className='heading'>Doctor Management</h1>
      <button className='add-doctor-btn' type="button" onClick={OnAddDoctor}>+ Add Doctor</button>
      </div>
      <input type="search" className='input-box'   />
      <div className='table'>
         <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Specialization</th>
                        <th>Experience</th>
                        <th>Fee</th>
                        <th>Actions</th>
                        </tr>
                    </thead>
              <tbody>
                {
                response.length > 0 && response.map(each =>
                    <tr key={each.id}>
                    <td>{each.name}</td>
                    <td>{each.specialization}</td>
                    <td>{each.experience}</td>
                    <td>{each.fee}</td>
                    <td>
                        <button type="button" onClick={() => onDeleteDoctor(each.id)} className='del-btn'>Delete</button>
                    </td>
                    </tr>
                )
                }
                
              </tbody>
             </table>
       
      </div>
      </div>
      </>
    )
}


export default DoctorList