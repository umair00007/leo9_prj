import React from "react";
import Navbar from "./components/Home/navbar";
import Anim from "./components/Home/anim";

import Clients from "./components/Home/Clients";
import Footer from "./components/Home/Footer1";
import Footer2 from "./components/Home/Footer2";

const page = () => {
  return (
    <div>
      <Navbar />
      <div className="flex justify-center items-center min-h-screen">
        <Anim />
      </div>
      <Clients />
      <Footer />
      <Footer2 />
    </div>
  );
};

export default page;
