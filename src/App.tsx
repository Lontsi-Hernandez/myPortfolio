
// import { Home } from "lucide-react";
import Footer from "./components/Footer";

import Navbar from "./components/Navbar";

import Home from "./components/Home";
import SpotlightCursor from "./components/SpotlightCursor";
import About from "./components/About";

export default function App() {
  return (
    <div>
      <SpotlightCursor />
      <div className="p-5 md:px-[15%]">
        <Navbar />
      
      </div>

      <Home />

      <div className="p-5 md:px-[15%]">
      <About />
      </div>

      <Footer/>

    </div>
  )
}