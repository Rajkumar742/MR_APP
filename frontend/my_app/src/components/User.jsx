import axios from "axios";
import { useEffect, useState } from "react";

function User() {
  const [users, setUsers] = useState([]);

  const getUsers = async () => {
    try {
      const result = await axios.get("http://localhost:3000/api/users");
      setUsers(result.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Hero Section */}
      <div className="bg-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold">
            Our User Community
          </h1>

          <p className="mt-4 text-lg">
            Connecting healthcare professionals through innovation,
            collaboration, and technology.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* About Users */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            About Our Users
          </h2>

          <p className="text-gray-600 leading-8">
            Our platform serves medical representatives, healthcare
            professionals, and organizations by providing modern
            digital tools that simplify communication, reporting,
            doctor engagement, and performance tracking.
          </p>

          <p className="text-gray-600 leading-8 mt-4">
            We believe in empowering our users with technology that
            enhances productivity and improves healthcare outcomes.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">

          <div className="bg-white rounded-xl shadow p-6 text-center">
            <h3 className="text-4xl font-bold text-blue-600">
              {users.length}
            </h3>
            <p className="mt-2 text-gray-600">
              Registered Users
            </p>
          </div>

          <div className="bg-white rounded-xl shadow p-6 text-center">
            <h3 className="text-4xl font-bold text-green-600">
              {new Set(users.map((u) => u.city)).size}
            </h3>
            <p className="mt-2 text-gray-600">
              Cities Covered
            </p>
          </div>

          <div className="bg-white rounded-xl shadow p-6 text-center">
            <h3 className="text-4xl font-bold text-purple-600">
              98%
            </h3>
            <p className="mt-2 text-gray-600">
              User Satisfaction
            </p>
          </div>

        </div>

        {/* Benefits */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-10">
          <h2 className="text-3xl font-bold mb-6">
            Benefits for Our Users
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div>✅ Easy doctor information management</div>
            <div>✅ Real-time visit tracking</div>
            <div>✅ Secure healthcare data</div>
            <div>✅ Smart analytics and reports</div>
            <div>✅ Better communication tools</div>
            <div>✅ User-friendly interface</div>
          </div>
        </div>

        {/* Users List */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Registered Users
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {users.map((user) => (
              <div
                key={user.id}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition"
              >
                <div className="flex items-center gap-4 mb-4">

                  <div className="w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-gray-800">
                      {user.name}
                    </h3>

                    <p className="text-gray-500 text-sm">
                      User ID: {user.id}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 text-gray-700">
                  <p>📧 {user.email}</p>
                  <p>📞 {user.phone}</p>
                  <p>🎂 Age: {user.age}</p>
                  <p>📍 {user.city}</p>
                  <p>
                    📅 Joined:{" "}
                    {new Date(user.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}

          </div>
        </div>

        {/* Vision Section */}
        <div className="bg-blue-600 text-white rounded-2xl p-8">
          <h2 className="text-3xl font-bold mb-4">
            Our Vision
          </h2>

          <p className="leading-8">
            To create a connected healthcare ecosystem where
            medical representatives, doctors, and healthcare
            organizations collaborate efficiently through modern
            technology and data-driven solutions.
          </p>
        </div>

      </div>
    </div>
  );
}

export default User;