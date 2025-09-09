"use client";
import { useTheme } from "next-themes";
import Image from "next/image";

export default function Navbar() {
  const { setTheme } = useTheme();

  return (
    <header className="w-full  bg-white shadow-md border-b border-black sticky top-0">
      <div className="container mx-auto flex justify-between items-center h-20 px-10">
        {/* Logo */}
        <a href="/" className="flex items-center">
          <Image src="/leo9_logo.svg" alt="Logo" width={135} height={55} />
        </a>

        {/* Nav Links */}
        <ul className="hidden md:flex items-center gap-8 text-black text-lg">
          <li>
            <a href="/our-work" className="hover:text-red-400">
              Work
            </a>
          </li>
          <li>
            <a href="/services" className="hover:text-red-400">
              Services
            </a>
          </li>
          <li>
            <a href="/clients" className="hover:text-red-400">
              Clients
            </a>
          </li>
          <li>
            <a href="/about" className="hover:text-red-400">
              About
            </a>
          </li>
          <li>
            <a
              href="https://www.leo9studio.com/blog"
              target="_blank"
              className="hover:text-red-400"
            >
              Knowledge
            </a>
          </li>

          <div onClick={() => setTheme("dark")}>dark</div>
          <div onClick={() => setTheme("light")} className="text-black">
            {" "}
            light
          </div>
          <div onClick={() => setTheme("system")}>system</div>

          <li>
            <a
              href="/contact-us"
              className="px-12 py-4 text-bold text-lg border bg-black rounded-lg text-white hover:text-white transition"
            >
              Contact
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
