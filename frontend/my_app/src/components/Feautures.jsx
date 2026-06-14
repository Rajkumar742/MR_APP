function Features() {
  return (
    <section id="features" className="py-20 bg-gray-100 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-gray-800">
            Our Features
          </h2>

          <p className="text-gray-600 mt-4 text-lg">
            Comprehensive tools designed to simplify the work of
            Medical Representatives and improve healthcare engagement.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-blue-600 mb-3">
              👨‍⚕️ Doctor Management
            </h3>
            <p className="text-gray-600">
              Add, edit and manage doctor profiles, hospitals,
              specializations and contact information.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-green-600 mb-3">
              📅 Visit Tracking
            </h3>
            <p className="text-gray-600">
              Track daily doctor visits, meeting history and
              appointment schedules efficiently.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-purple-600 mb-3">
              📝 DCR Management
            </h3>
            <p className="text-gray-600">
              Create, update and monitor Daily Call Reports with
              complete visit information.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-orange-600 mb-3">
              💊 Product Promotion
            </h3>
            <p className="text-gray-600">
              Track products discussed, product samples shared and
              doctor preferences.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-red-600 mb-3">
              📊 Reports & Analytics
            </h3>
            <p className="text-gray-600">
              Generate detailed performance reports and gain
              valuable business insights.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-cyan-600 mb-3">
              🎯 Achievement Tracking
            </h3>
            <p className="text-gray-600">
              Monitor monthly targets, achievements and field
              performance metrics.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-pink-600 mb-3">
              🔔 Follow-up Reminders
            </h3>
            <p className="text-gray-600">
              Never miss important follow-ups with automated
              reminders and notifications.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-indigo-600 mb-3">
              🏥 Hospital Management
            </h3>
            <p className="text-gray-600">
              Manage hospitals, clinics and healthcare centers
              connected with doctors.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-yellow-600 mb-3">
              🔒 Secure Data Storage
            </h3>
            <p className="text-gray-600">
              Securely store doctor information, visit history and
              company records with authentication.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Features;