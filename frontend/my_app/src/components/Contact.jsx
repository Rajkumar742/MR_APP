import { Link } from "react-router-dom";

function Contact() {
  return (
    <section
      id="contact"
      className="py-20 px-6 bg-gradient-to-r from-blue-600 to-indigo-700 text-white"
    >
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Contact Us
        </h2>

        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-10">
          Ready to transform your medical representative workflow?
          Connect with our team for product demonstrations, support,
          partnership opportunities, and personalized solutions.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
            <h3 className="text-2xl font-bold mb-3">
              📞 Call Us
            </h3>

            <p>+91 9876543210</p>
            <p>+91 9876543211</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
            <h3 className="text-2xl font-bold mb-3">
              📧 Email Us
            </h3>

            <p>support@medrepconnect.com</p>
            <p>sales@medrepconnect.com</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
            <h3 className="text-2xl font-bold mb-3">
              📍 Visit Us
            </h3>

            <p>Bengaluru, Karnataka</p>
            <p>India</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/contact_us"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Contact Our Team
          </Link>

          
        </div>

        <div className="mt-12 border-t border-white/20 pt-8">
          <p className="text-sm text-gray-200">
            Our support team is available Monday to Friday,
            9:00 AM – 6:00 PM IST. We typically respond to
            all inquiries within 24 hours.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Contact;