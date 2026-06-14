import axios from "axios";
import { useState } from "react";

function Contactus() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const sendMessage = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:3000/api/contact/add",
        formData
      );

      alert("Message Sent Successfully");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      console.log(err);
      alert("Failed to Send Message");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800">
            Contact Us
          </h1>

          <p className="text-gray-600 mt-3">
            We'd love to hear from you. Get in touch with our team.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Contact Information */}
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-semibold mb-6">
              Get In Touch
            </h2>

            <div className="space-y-5">

              <div>
                <h3 className="font-semibold text-gray-700">
                  📍 Address
                </h3>

                <p className="text-gray-600">
                  Bengaluru, Karnataka, India
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-700">
                  📞 Phone
                </h3>

                <p className="text-gray-600">
                  +91 9876543210
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-700">
                  📧 Email
                </h3>

                <p className="text-gray-600">
                  support@medrep.com
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-700">
                  🕒 Working Hours
                </h3>

                <p className="text-gray-600">
                  Monday - Friday
                </p>

                <p className="text-gray-600">
                  9:00 AM - 6:00 PM
                </p>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-semibold mb-6">
              Send Message
            </h2>

            <form
              onSubmit={sendMessage}
              className="space-y-4"
            >
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />

              <textarea
                rows="5"
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              ></textarea>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Contactus;