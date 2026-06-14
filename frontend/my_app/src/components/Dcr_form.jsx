import axios from "axios";
import { useState } from "react";

function DcrForm() {
  const [formData, setFormData] = useState({
    doctor_id: "",
    doctor_name: "",
    mr_name: "",
    visit_date: "",
    visit_time: "",
    specialization: "",
    hospital_name: "",
    products_discussed: "",
    remarks: "",
    next_followup_date: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const add_dcr = async (e) => {
    e.preventDefault();

    try {
      const result = await axios.post(
        "http://localhost:3000/api/add_dcr",
        formData
      );

      alert(result.data.message);

      setFormData({
        doctor_id: "",
        doctor_name: "",
        mr_name: "",
        visit_date: "",
        visit_time: "",
        specialization: "",
        hospital_name: "",
        products_discussed: "",
        remarks: "",
        next_followup_date: "",
      });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow">
      <h1 className="text-3xl font-bold mb-6">Add DCR</h1>

      <form onSubmit={add_dcr} className="grid md:grid-cols-2 gap-4">

        <input
          type="number"
          name="doctor_id"
          placeholder="Doctor ID"
          value={formData.doctor_id}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="text"
          name="doctor_name"
          placeholder="Doctor Name"
          value={formData.doctor_name}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="text"
          name="mr_name"
          placeholder="MR Name"
          value={formData.mr_name}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="date"
          name="visit_date"
          value={formData.visit_date}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="time"
          name="visit_time"
          value={formData.visit_time}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="text"
          name="specialization"
          placeholder="Specialization"
          value={formData.specialization}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="text"
          name="hospital_name"
          placeholder="Hospital Name"
          value={formData.hospital_name}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="text"
          name="products_discussed"
          placeholder="Products Discussed"
          value={formData.products_discussed}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <label htmlFor="">Next Visit Date:</label>
        <input
          type="date"
          name="next_followup_date"
          value={formData.next_followup_date}
          onChange={handleChange}
          className="border p-2 rounded"

        />

        <textarea
          name="remarks"
          placeholder="Remarks"
          value={formData.remarks}
          onChange={handleChange}
          className="border p-2 rounded md:col-span-2"
          rows="4"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 md:col-span-2"
        >
          Submit DCR
        </button>

      </form>
    </div>
  );
}

export default DcrForm;