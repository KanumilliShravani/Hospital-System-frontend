import { BrowserRouter, Route, Routes } from "react-router-dom";

import Dashboard from "./Pages/Dashboard";

import Register from "./Pages/auth/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./Pages/auth/Login";
import AddDoctor from "./Pages/doctors/AddDoctor";
import DoctorList from "./Pages/doctors/DoctorList";
import AddPatient from "./Pages/patients/AddPatient";
import PatientList from "./Pages/patients/PatientList";
import AddAppointment from "./Pages/appointments/AddAppointment";
import AppointmentList from "./Pages/appointments/AppointmentList";
import Unauthorised from "./Pages/unAuthorised";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/unauthorized" element={<Unauthorised />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/doctors" element={<DoctorList />} />
          <Route path="/appointments" element={<AppointmentList />} />
        </Route>
        <Route
          element={
            <ProtectedRoute allowRoles={["admin", "receptionist", "doctor"]} />
          }
        >
          <Route path="/patients" element={<PatientList />} />
        </Route>

        <Route
          element={
            <ProtectedRoute allowRoles={["patient", "admin", "receptionist"]} />
          }
        >
          <Route path="/app-form" element={<AddAppointment />} />
        </Route>
        <Route element={<ProtectedRoute allowRoles={["admin"]} />}>
          <Route path="/doctorform" element={<AddDoctor />} />
        </Route>

        <Route
          element={<ProtectedRoute allowRoles={["admin", "receptionist"]} />}
        >
          <Route path="/patientform" element={<AddPatient />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
