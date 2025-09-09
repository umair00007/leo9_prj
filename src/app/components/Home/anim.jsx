import React from "react";

const anim = () => {
  return (
    <div>
      <div className="flex gap-40 items-center justify-between ">
        {/* Left Side - Image */}
        <div className="w-1/2 flex justify-center">
          <img src="banner1.png" alt="Hero" className="max-w-full h-100" />
        </div>

        {/* Right Side - Content */}
        <div className="w-1/2">
          <h1 className="text-8xl font-bold text-black">Design</h1>
          <h1 className="text-8xl font-bold text-black">Transform</h1>
          <h1 className="text-8xl font-bold text-black">Accelerate</h1>
          <p className="text-3xl mt-4 text-black">
            Redefining user experiences through <br />
            <span>Behavioural Science &amp; AI</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default anim;
