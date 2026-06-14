import axios from "axios";
import { useState, useEffect } from "react";

function Dcr() {
  const [data, setData] = useState([]);

  const get_dcr = async () => {
    try {
      const result = await axios.get(
        "http://localhost:3000/api/dcr"
      );

      setData(result.data);
    } catch (err) {
      console.log(err);
    }
  };


 

  useEffect(() => {
    get_dcr();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-6">
        Daily Call Reports (DCR)
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((item) => (
          <div
            key={item.id}
            className="bg-white p-6 rounded-xl shadow"
          >
            <h2 className="text-xl font-bold text-blue-600">
              👨‍⚕️ {item.doctor_name}
            </h2>

            <p className="mt-2">
              🏥 {item.hospital_name}
            </p>

            <p>
              🩺 {item.specialization}
            </p>

            <p>
              📅 {item.visit_date}
            </p>

            <p>
              📝 {item.remarks}
            </p>

            <span className="inline-block mt-3 bg-green-100 text-green-700 px-3 py-1 rounded-full">
              {item.status}
            </span>
          </div>
        ))}
      </div>

      {data.length === 0 && (
        <p className="text-center mt-10 text-gray-500">
          No DCR Records Found
        </p>
      )}
    </div>
  );
}

export default Dcr;