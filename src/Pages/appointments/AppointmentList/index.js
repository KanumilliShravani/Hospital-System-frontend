import { useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import Navbar from "../../../components/Navbar";

import "./index.css";

const AppointmentList = () => {
  const [response, setResponse] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchAppointmentsData() {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/appointment", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();
      console.log(data);
      if (res.ok) {
        setResponse(data.result);
      } else {
        console.log(data.message);
      }
    }

    fetchAppointmentsData();
  }, []);

  const onDeleteAppointment = async (id) => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`http://localhost:5000/api/appointment/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();
      console.log(data);
      if (res.ok) {
        setResponse((prevApps) => prevApps.filter((a) => a.id !== id));
      } else {
        console.log("Failed to delete from the server.");
      }
    } catch (err) {
      console.log("Error: ", err);
    }
  };

  const onAddAppointment = () => {
    navigate("/app-form");
  };

  return (
    <>
      <Navbar />
      <div className="app-list-container">
        <div className="add-app-card">
          <h1 className="heading">Appointments Management</h1>
          <button
            className="add-app-btn"
            onClick={onAddAppointment}
            type="button"
          >
            + Add Appointment
          </button>
        </div>
        <table>
          <thead>
            <tr>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {response.length > 0 &&
              response.map((each) => (
                <tr key={each.id}>
                  <td>{each.patient_name}</td>
                  <td>{each.doctor_name}</td>
                  <td>{each.appointment_date.substring(0, 10)}</td>
                  <td>{each.appointment_date.substring(11, 16)}</td>
                  <td>{each.status}</td>
                  <td>
                    <button
                      type="button"
                      className="del-btn"
                      onClick={() => onDeleteAppointment(each.id)}
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default AppointmentList;
