import axios from "axios";
import { useState, useEffect } from "react";

function Doctor_list() {
  const [data, setData] = useState([]);
  const [search_doctors,set_search_doctors]=useState([]);

  const doctors_list = async () => {
    try {
      const result = await axios.get(
        "http://localhost:3000/api/doctors/get_doctors"
      );
      setData(result.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    doctors_list();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 p-6">
       
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <h1 className="text-4xl font-bold text-gray-800">
          👨‍⚕️ Doctors Directory
        </h1>
        <p className="text-gray-600 mt-2">
          Manage and view all registered doctors
        </p>
      </div>
        <input
    type="text"
    placeholder="Search doctors..."
    className="w-full mb-7 pl-10 pr-4 py-2 border border-gray-300 rounded-lg 
               focus:outline-none focus:ring-2 focus:ring-blue-500 
               focus:border-blue-500 shadow-sm"
    onChange={(e) => set_search_doctors(e.target.value)}
  />

      {/* Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {[...data].sort((a,b)=>a.doctor_name.localeCompare(b.doctor_name))
        .filter((doctor)=> doctor.doctor_name.toLowerCase().includes(search_doctors))
        .map((doctor) => (
          <div
            key={doctor.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-6 border border-gray-100"
          >

            {/* Avatar + Name */}
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-red-500 text-white flex items-center justify-center rounded-full font-bold text-lg">
                {doctor.doctor_name?.charAt(4)} 
              </div>

              <div>
                <h2 className="text-lg font-bold text-gray-800">
                   {doctor.doctor_name}
                </h2>
                
              </div>
            </div> 

            {/* Info */}
            <div className="space-y-2 text-gray-700 text-sm">
                <p>
                🩺 <span className="font-medium">specialization: </span>{" "}
                {doctor.specialization || "Not Added"}
              </p>

              <p>
                🏥 <span className="font-medium">Hospital:</span>{" "}
                {doctor.hospital_name || "Not Added"}
              </p>

              <p>
                📍 <span className="font-medium">City:</span>{" "}
                {doctor.city  || "Not Added"}, {doctor.address}
              </p>

              <p>
                📞 <span className="font-medium">Phone:</span>{" "}
                {doctor.phone || "Not Added"}
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 mt-6">
              {/* <button className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-xl transition">
                Note Book
              </button>

              <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-xl transition">
                Favorite
              </button> */}
            </div>

          </div>
        ))}
      </div>

      {/* Empty State */}
      {data.length === 0 && (
        <div className="text-center mt-20">
          <p className="text-gray-500 text-lg">
            No doctors found 🚫
          </p>
        </div>
      )}
    </div>
  );
}

export default Doctor_list;