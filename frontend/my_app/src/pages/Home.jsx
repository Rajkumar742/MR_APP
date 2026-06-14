 import { Link } from "react-router-dom";
 import mr from "../assets/mr.jpg"
 import About from "../components/About";
 import Features from "../components/Feautures";
 import Contact from "../components/Contact";
 import Hero from "../components/Hero";
 function Home() {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      

<Hero></Hero>
<About></About>
<Features></Features>
<Contact></Contact>
      

      

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-6">
        <p>© 2026 MedRep Connect. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
export default Home;