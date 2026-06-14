function About() {
  return (
    <section id="about" className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            About Our Company
          </h2>

          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            MedRep Connect is a modern healthcare engagement platform
            designed to simplify the daily activities of Medical
            Representatives (MRs). Our mission is to bridge the gap
            between pharmaceutical companies and healthcare
            professionals through innovative digital solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>
            <h3 className="text-3xl font-bold text-blue-600 mb-4">
              Who We Are
            </h3>

            <p className="text-gray-600 mb-4 leading-relaxed">
              We help medical representatives efficiently manage doctor
              relationships, schedule visits, track product promotions,
              maintain daily call reports (DCR), and monitor business
              performance from a single platform.
            </p>

            <p className="text-gray-600 leading-relaxed">
              Our system is built to improve productivity, strengthen
              doctor engagement, and provide pharmaceutical companies
              with real-time insights into field activities.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-blue-50 p-6 rounded-xl shadow">
              <h4 className="text-3xl font-bold text-blue-600">10K+</h4>
              <p className="text-gray-600 mt-2">Doctors Connected</p>
            </div>

            <div className="bg-green-50 p-6 rounded-xl shadow">
              <h4 className="text-3xl font-bold text-green-600">5K+</h4>
              <p className="text-gray-600 mt-2">Daily Visits Tracked</p>
            </div>

            <div className="bg-purple-50 p-6 rounded-xl shadow">
              <h4 className="text-3xl font-bold text-purple-600">500+</h4>
              <p className="text-gray-600 mt-2">Pharma Products</p>
            </div>

            <div className="bg-orange-50 p-6 rounded-xl shadow">
              <h4 className="text-3xl font-bold text-orange-600">99%</h4>
              <p className="text-gray-600 mt-2">Customer Satisfaction</p>
            </div>
          </div>

        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-16">

          <div className="bg-gray-50 p-8 rounded-xl shadow">
            <h3 className="text-2xl font-bold mb-4 text-blue-600">
              Our Mission
            </h3>

            <p className="text-gray-600">
              To empower medical representatives with intelligent tools
              that simplify doctor management, improve communication,
              and drive better healthcare outcomes.
            </p>
          </div>

          <div className="bg-gray-50 p-8 rounded-xl shadow">
            <h3 className="text-2xl font-bold mb-4 text-blue-600">
              Our Vision
            </h3>

            <p className="text-gray-600">
              To become the most trusted digital platform for
              pharmaceutical field operations, enabling efficient and
              data-driven healthcare engagement worldwide.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;