import mr from "../assets/mr.jpg";

function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 text-white">
      <div className="max-w-7xl mx-auto px-6 py-24">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div>
            <span className="bg-white/20 px-4 py-2 rounded-full text-sm font-medium">
              🚀 Smart Medical Representative Platform
            </span>

            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mt-6">
              Empowering Medical Representatives
              <span className="block text-yellow-300">
                With Smart Healthcare Solutions
              </span>
            </h1>

            <p className="mt-6 text-lg text-blue-100 leading-relaxed">
              Manage doctors, track visits, create DCR reports,
              monitor achievements, promote products, and improve
              healthcare engagement through a single intelligent platform.
            </p>
{/* 
            <div className="mt-8 flex flex-wrap gap-4">
              <button className="bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                Get Started
              </button>

              <button className="border-2 border-white px-8 py-3 rounded-lg hover:bg-white hover:text-blue-700 transition">
                Learn More
              </button>
            </div> */}

            {/* Statistics */}
            <div className="grid grid-cols-3 gap-6 mt-12">
              <div>
                <h3 className="text-3xl font-bold">10K+</h3>
                <p className="text-blue-100">Doctors</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">50K+</h3>
                <p className="text-blue-100">Visits</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">99%</h3>
                <p className="text-blue-100">Satisfaction</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <img
              src={mr}
              alt="Medical Representative"
              className="w-full rounded-3xl shadow-2xl border-4 border-white/20"
            />

            {/* <div className="absolute -bottom-6 -left-6 bg-white text-gray-800 p-4 rounded-xl shadow-xl">
              <h4 className="font-bold text-blue-600">
                📈 Performance Growth
              </h4>

              <p className="text-sm">
                Track activities and achievements in real time
              </p>
            </div> */}

            {/* <div className="absolute -top-6 -right-6 bg-white text-gray-800 p-4 rounded-xl shadow-xl">
              <h4 className="font-bold text-green-600">
                👨‍⚕️ Doctor Network
              </h4>

              <p className="text-sm">
                Connect with thousands of healthcare professionals
              </p>
            </div> */}
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;