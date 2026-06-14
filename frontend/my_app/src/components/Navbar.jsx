import { Link } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        <h1 className="text-2xl font-bold text-blue-600">
          MedRep Connect
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 font-medium">
          <Link to="/">Home</Link>
          <Link to="/user">About User</Link>
          <Link to="/doctors_list">Doctors List</Link>
          <Link to="/achivements">Achievements</Link>
          <Link to="/dcr">DCR</Link>
          <Link to="/dcr_form">DCR Form</Link>
          <Link to="/about_doctor">Doctor Notes</Link>
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t">
          <div className="flex flex-col p-4 space-y-4">
            <Link to="/" onClick={() => setOpen(false)}>
              🏠 Home
            </Link>

            <Link to="/user" onClick={() => setOpen(false)}>
              👤 About User
            </Link>

            <Link to="/doctors_list" onClick={() => setOpen(false)}>
              👨‍⚕️ Doctors List
            </Link>

            <Link to="/achivements" onClick={() => setOpen(false)}>
              🏆 Achievements
            </Link>

            <Link to="/dcr" onClick={() => setOpen(false)}>
              📝 DCR
            </Link>

            <Link to="/dcr_form" onClick={() => setOpen(false)}>
              📋 DCR Form
            </Link>

            <Link to="/about_doctor" onClick={() => setOpen(false)}>
              📖 Doctor Notes
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;