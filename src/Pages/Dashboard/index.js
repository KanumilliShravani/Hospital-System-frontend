import { useEffect, useState } from "react";

import Navbar from "../../components/Navbar";
import StatCard from "../../components/StatCard";
import QuickAction from "../../components/QuickAction";
import "./index.css";

const Dashboard = () => {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    async function fetchStats() {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/dashboard", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      console.log(data, "dashboard");
      if (res.ok) {
        setStats(data);
      }
    }
    fetchStats();
  }, []);
  return (
    <>
      <Navbar />
      <div className="dashboard-container">
        <h1 className="dahboard-heading">Welcome, Admin</h1>
        <div className="stats-grid">
          <StatCard title="Doctors" value={stats.doctors} />
          <StatCard title="Patients" value={stats.patients} />
          <StatCard
            title="Today's Appointments"
            value={stats.todayAppointments}
          />
          <StatCard title="Pending" value={stats.pendingAppointments} />
        </div>

        <div className="actions">
          <QuickAction label="Add Doctor" to="/doctorform" />
          <QuickAction label="Add Patient" to="/patientform" />
          <QuickAction label="Book Appointment" to="/app-form" />
          <QuickAction label="View Appointments" to="/appointments" />
        </div>
      </div>
    </>
  );
};

export default Dashboard;
