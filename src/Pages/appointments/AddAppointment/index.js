import { useEffect, useState } from "react";

import Navbar from "../../../components/Navbar";

import "./index.css";

const AddAppointment = () => {
  const [appointment_date, setAppointmentDate] = useState("");
  const [msg, setMsg] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({
    patient_id: "",
    doctor_id: "",
  });

  useEffect(() => {
    const getDoctors = async () => {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/doctor", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();
      console.log(data, "doctors");
      if (res.ok) {
        setDoctors(data);
      }
    };

    getDoctors();
  }, []);

  useEffect(() => {
    const getPatients = async () => {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/patient", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();
      console.log(data, "PATEINTS", typeof data);
      if (res.ok) {
        setPatients(data.patients);
      }
    };

    getPatients();
  }, []);

  const onAddAppointmentForm = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      const res = await fetch("http://localhost:5000/api/appointment", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          patient_id: form.patient_id,
          doctor_id: form.doctor_id,
          appointment_date: new Date(appointment_date).toISOString(),
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setMsg(data.message);
      } else {
        setMsg(data.message);
      }
    } catch (err) {
      console.log("Error: ", err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <>
      <Navbar />
      <div className="book-appointment-container">
        <h1 className="heading">Book Appointment</h1>
        <form className="form-container" onSubmit={onAddAppointmentForm}>
          <div className="input-container">
            <select
              name="doctor_id"
              className="input-box"
              onChange={handleChange}
              required
            >
              <option value="">Select Doctor</option>
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  Dr. {d.name} - {d.specialization}
                </option>
              ))}
            </select>
          </div>
          <div className="input-container">
            <select
              name="patient_id"
              className="input-box"
              onChange={handleChange}
              required
            >
              <option value="">Select Patient</option>
              {patients.length > 0 &&
                patients.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} - {p.phone}
                  </option>
                ))}
            </select>
          </div>
          <div className="input-container">
            <label htmlFor="date">Select Date & Time</label>
            <input
              id="date"
              value={appointment_date}
              onChange={(e) => setAppointmentDate(e.target.value)}
              type="datetime-local"
              className="input-box"
            />
          </div>

          <button type="submit" className="Submit-btn">
            Submit
          </button>
        </form>
        <p className="msg">{msg}</p>
      </div>
    </>
  );
};

export default AddAppointment;
