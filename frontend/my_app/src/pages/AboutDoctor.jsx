import axios from "axios";
import { useEffect, useState } from "react";

function AboutDoctor() {
  const [doctors, setDoctors] = useState([]);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    doctor_name: "",
    visiting_time: "",
    buying_products: "",
    interested_products: "",
    about_doctor: "",
  });

  const getDoctors = async () => {
    try {
      const result = await axios.get(
        "http://localhost:3000/api/about_doctor"
      );

      setDoctors(result.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getDoctors();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addDoctor = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:3000/api/about_doctor/add",
        formData
      );

      alert("Doctor Added Successfully");

      getDoctors();

      setFormData({
        doctor_name: "",
        visiting_time: "",
        buying_products: "",
        interested_products: "",
        about_doctor: "",
      });
    } catch (err) {
      console.log(err);
    }
  };

  const editDoctor = (doctor) => {
    setEditId(doctor.id);

    setFormData({
      doctor_name: doctor.doctor_name,
      visiting_time: doctor.visiting_time,
      buying_products: doctor.buying_products,
      interested_products: doctor.interested_products,
      about_doctor: doctor.about_doctor,
    });
  };

  const updateDoctor = async () => {
    try {
      await axios.put(
        `http://localhost:3000/api/about_doctor/update/${editId}`,
        formData
      );

      alert("Doctor Updated Successfully");

      getDoctors();

      setEditId(null);

      setFormData({
        doctor_name: "",
        visiting_time: "",
        buying_products: "",
        interested_products: "",
        about_doctor: "",
      });
    } catch (err) {
      console.log(err);
    }
  };

  const deleteDoctor = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:3000/api/about_doctor/delete/${id}`
      );

      alert("Doctor Deleted Successfully");

      getDoctors();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-4xl font-bold text-blue-600 mb-6">
        About Doctors
      </h1>

      {/* Form */}
      <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
        <h2 className="text-2xl font-bold mb-4">
          {editId ? "Update Doctor" : "Add Doctor"}
        </h2>

        <form
          onSubmit={editId ? (e) => {
            e.preventDefault();
            updateDoctor();
          } : addDoctor}
          className="grid md:grid-cols-2 gap-4"
        >
          <input
            type="text"
            name="doctor_name"
            placeholder="Doctor Name"
            value={formData.doctor_name}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            name="visiting_time"
            placeholder="Visiting Time"
            value={formData.visiting_time}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            name="buying_products"
            placeholder="Buying Products"
            value={formData.buying_products}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            name="interested_products"
            placeholder="Interested Products"
            value={formData.interested_products}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <textarea
            name="about_doctor"
            placeholder="About Doctor"
            value={formData.about_doctor}
            onChange={handleChange}
            rows="4"
            className="border p-3 rounded-lg md:col-span-2"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 md:col-span-2"
          >
            {editId ? "Update Doctor" : "Save Doctor"}
          </button>
        </form>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-xl shadow-lg">
        <table className="min-w-full">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Doctor Name</th>
              <th className="px-4 py-3">Visiting Time</th>
              <th className="px-4 py-3">Buying Products</th>
              <th className="px-4 py-3">Interested Products</th>
              <th className="px-4 py-3">About Doctor</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {doctors.map((doctor) => (
              <tr
                key={doctor.id}
                className="border-b hover:bg-gray-50"
              >
                <td className="px-4 py-3">{doctor.id}</td>

                <td className="px-4 py-3 font-semibold">
                  {doctor.doctor_name}
                </td>

                <td className="px-4 py-3">
                  {doctor.visiting_time}
                </td>

                <td className="px-4 py-3">
                  {doctor.buying_products}
                </td>

                <td className="px-4 py-3">
                  {doctor.interested_products}
                </td>

                <td className="px-4 py-3">
                  {doctor.about_doctor}
                </td>

                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button
                      onClick={() => editDoctor(doctor)}
                      className="bg-green-500 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteDoctor(doctor.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {doctors.length === 0 && (
        <p className="text-center mt-6 text-gray-500">
          No Doctor Details Found
        </p>
      )}
    </div>
  );
}

export default AboutDoctor;