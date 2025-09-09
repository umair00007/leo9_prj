"use client";

export default function Clients() {
  return (
    <section className="our-clients-sec flex flex-col md:flex-row items-center justify-between px-10 py-16">
      {/* Left text */}
      <div className="ocs-left px-8 w-full md:w-1/3 mb-4 md:mb-0">
        <p className="text-lg  text-black">Your trusted UI UX design agency.</p>
      </div>

      {/* Right image */}
      <div className="ocs-right w-full  md:w-4/5 flex justify-center">
        <img
          src="/client.png"
          alt="Clients"
          className="max-w-full h-auto object-contain"
        />
      </div>
    </section>
  );
}
