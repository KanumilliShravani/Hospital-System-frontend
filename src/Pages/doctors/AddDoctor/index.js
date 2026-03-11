import { useState } from 'react'

import Navbar from '../../../components/Navbar'

import './index.css'

const AddDoctor = () => {
    const [msg,setMsg] = useState("")
    const [successMsg,setSuccessMsg] = useState("")
    const [name,setName] = useState("")
    const [email,setEmail] = useState("")
     const [specialization,setSpecializatiion] = useState("")
    const [fee,setFee] = useState("")
    const [availability,setAvailability] = useState("")
    const [experience,setExperience] = useState("")
    //user_id,specialization, experience, fee, availability,

    const onAddDoctor  = async(e) => {
        e.preventDefault()
        try{
            const doctorFormData = {name,specialization,fee,availability,experience,email}
            const token = localStorage.getItem("token")
            const res = await fetch('http://localhost:5000/api/doctor',{
                method: 'POST',
                headers: {
                     'Authorization': `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
            
                body: JSON.stringify(doctorFormData)
            })
            const data = await res.json()
            console.log(data)
            if (res.ok){
                setSuccessMsg(data.message)
                setMsg("")
            }
            else{
                setMsg(data.message)
                setSuccessMsg("")
            }

        }catch(err){
            console.log("Error: ",err)
        }
    }

    return (
        <>
        <Navbar/>
        <div className='doctor-form-container'>
        <h1 className='heading'>Add Doctor</h1>
           <form className='form-container' onSubmit={onAddDoctor}>
         <div className='input-container'>
            <label htmlFor='name'>Name:</label>
            <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} className='input-box' />
        </div>
         <div className='input-container'>
            <label htmlFor='email'>Email:</label>
            <input id="email"  type="text" value={email} onChange={(e) => setEmail(e.target.value)} className='input-box' />
        </div>
         <div className='input-container'>
            <label htmlFor='special'>Specialization:</label>
            <input id="special"  type="text" value={specialization} onChange={(e) => setSpecializatiion(e.target.value)} className='input-box' />
        </div>
          <div className='input-container'>
            <label htmlFor='experience'>Experience:</label>
            <input id="experience" placeholder='Enter experience in years...'  type="number" value={experience} onChange={(e) => setExperience(e.target.value)} className='input-box' />
        </div>
          <div className='input-container'>
            <label htmlFor='fee'>Doctor Fee:</label>
            <input id="fee" placeholder='Enter doctor fee per visit...' type="number" value={fee} onChange={(e) => setFee(e.target.value)} className='input-box' />
        </div>
          <div className='input-container'>
            <label htmlFor='availability'>Availability:</label>
            <input id="availability" placeholder='Enter Yes or No...'  type="text" value={availability} onChange={(e) => setAvailability(e.target.value)} className='input-box' />
        </div>
         <button className='Submit-btn' type="submit">Submit</button>
        </form>
        <p className='msg'>{successMsg}{msg}</p>
        </div>
        </>
    )
}


export default AddDoctor