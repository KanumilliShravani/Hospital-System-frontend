import { useEffect,useState } from 'react'

import { useNavigate } from 'react-router-dom'

import Navbar from '../../../components/Navbar'

import './index.css' 

const PatientList = () => {
    const [response,setResponse] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
     async function  fetchPateintsData() {
        const token = localStorage.getItem('token')
        const res = await fetch('http://localhost:5000/api/patient',{
            method:"GET",
            headers:{
                'Authorization': `Bearer ${token}`,
                "Content-Type": "application/json",
            }
        })
        const data = await res.json()
        console.log(data)
        if(res.ok){
            setResponse(data.patients)
        }else{
         console.log(data.message)
        }
     }
     fetchPateintsData()
    },[])

    const onAddPatient = () => {
        navigate('/patientform')
    }

    const onDeletePatient = async(id) => {
        console.log("Clicked")
        const token = localStorage.getItem('token')
        try{
             const res = await fetch(`http://localhost:5000/api/patient/${id}`,{
            method:"DELETE",
            headers:{
                'Authorization': `Bearer ${token}`,
                "Content-Type": "application/json",
            }
        })
        if(res.ok){
            setResponse((prevPatients) => prevPatients.filter(each => each.id !== id))
        }else{
            console.log("Falied to delete the Patient.")
        }

        }catch(err){
            console.log("Error: ",err)
        }
    }

    return(
        <>
        <Navbar/>
        <div className='patient-list-container'>
        <div className='add-doctor-card'>
            <h1 className='heading'>Patients Management</h1>
            <button className='add-doctor-btn' onClick={onAddPatient} type='button'>+ Add Patient</button>
        </div>
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Gender</th>
                    <th>Blood Group</th>
                    <th>Phone Number</th>
                    <th>Address</th>
                </tr>
                </thead>
                <tbody>
                    {response.length > 0 && response.map(each => 
                        <tr key={each.id}>
                          <td>{each.name}</td>
                          <td>{each.age}</td>
                          <td>{each.gender}</td>
                          <td>{each.blood_group}</td>
                          <td>{each.phone}</td>
                          <td>{each.address}</td>
                          <td><button type="button" className='del-btn' onClick={() =>onDeletePatient(each.id)}>Delete</button></td>
                        </tr>
                    )}
                </tbody>
            
        </table>
        </div>
        </>
    )
}

export default PatientList