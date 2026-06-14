import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Achivements from "./pages/Achivements";
import Dcr from "./pages/Dcr";
import AboutDoctor from "./pages/AboutDoctor";

import User from "./components/User";
import ContactUs from "./components/Contactus";
import Doctor_list from "./components/Doctors_list";
import DcrForm from "./components/Dcr_form";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div>
      <Navbar></Navbar>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user" element={<User />} />
        <Route path="/contact_us" element={<ContactUs />} />
        <Route path="/doctors_list" element={<Doctor_list />} />
        <Route path="/achivements" element={<Achivements />} />
        <Route path="/dcr" element={<Dcr />} />
        <Route path="/dcr_form" element={<DcrForm />} />
        <Route path="/about_doctor" element={<AboutDoctor />} />
      </Routes>
    </div>
  );
}

export default App;