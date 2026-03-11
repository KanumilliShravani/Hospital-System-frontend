import './index.css'

import { useState } from 'react'

import Navbar from '../../../components/Navbar'

const AddPatient = () => {
   const [name,setName] = useState("")
   const [age,setAge] = useState("")
   const [gender,setGender] = useState("")
   const [phone,setPhone] = useState("")
   const [address,setAddress] = useState("")
   const [blood_group,setBloodGroup] = useState("")
   const [msg,setMsg] = useState("")
   

    const onAddPatientForm = async(e) => {
      e.preventDefault()
      const token = localStorage.getItem('token')
      const pateintData = {name,age,gender,phone,blood_group,address}
      try{
         const res = await fetch(
            'http://localhost:5000/api/patient',{
            method:"POST",
            headers:{
                'Authorization': `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(pateintData)
        }
         )
         const data = await res.json()
         if(res.ok){
           setMsg(data.message)
         }else{
            setMsg(data.message)
         }
      }catch(err){
        console.log("Error: ",err)
      }
    }

    return(
        <>
        <Navbar />
        <div className='add-patient-container'>
        <h1 className='heading'>Add Patient</h1>
         <form className='form-container' onSubmit={onAddPatientForm}>
           <div className='input-container'>
                <label htmlFor='name'>Name:</label>
                <input id='name' value={name} onChange={(e) => setName(e.target.value)} type="text" className='input-box'/>
            </div>
             <div className='input-container'>
                <label htmlFor='age' >Age:</label>
                <input id='age' value={age} onChange={(e) => setAge(e.target.value)} type="text" className='input-box'/>
            </div>
             <div className='input-container'>
                <label htmlFor='gender'>Gender:</label>
                <input id='gender' value={gender} onChange={(e) => setGender(e.target.value)} type="text" className='input-box'/>
            </div>
             <div className='input-container'>
                <label htmlFor='phone'>Phone Number:</label>
                <input id='phone' value={phone} onChange={(e) => setPhone(e.target.value)} type="text" className='input-box'/>
            </div>
             <div className='input-container'>
                <label htmlFor='bloodgroup'>Blood Group:</label>
                <input id='bloodgroup' value={blood_group} onChange={(e) => setBloodGroup(e.target.value)} type="text" className='input-box'/>
            </div>
             <div className='input-container'>
                <label htmlFor='address'>Address:</label>
                <input id='address' value={address} onChange={(e) => setAddress(e.target.value)} type="text" className='input-box'/>
            </div>
            <button type="submit" className='Submit-btn'>Submit</button>
         </form>
         <p className='msg'>{msg}</p>
        </div>
        </>
    )
}

export default AddPatient