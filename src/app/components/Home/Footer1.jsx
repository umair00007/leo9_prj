"use client";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Column 1 */}
          <div>
            <h2 className="text-4xl font-bold text-black mb-4">Leo9 Studio</h2>
            <ul className="flex space-x-4 mb-4">
              <li>
                <a
                  href="https://www.facebook.com/leo9studio"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image src="fb.svg" alt="Facebook" width={12} height={12} />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/leo9-design/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image src="in.svg" alt="LinkedIn" width={18} height={18} />
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/leo9.design/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="inst.svg"
                    alt="Instagram"
                    width={18}
                    height={18}
                  />
                </a>
              </li>
              <li>
                <a
                  href="https://www.dribbble.com/Leo9"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image src="soc.svg" alt="Dribbble" width={18} height={18} />
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/leo9_design"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image src="x.svg" alt="Twitter" width={18} height={18} />
                </a>
              </li>
            </ul>
            <div className="text-sm text-black">
              © Leo9Studio.
              <br />
              All rights reserved 2025
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="text-xl text-bold font-semibold mb-3">Services</h4>
            <ul className="space-y-2 text-black">
              <li>
                <a href="./design/">Design</a>
              </li>
              <li>
                <a href="./technology/">Technology</a>
              </li>
              <li>
                <a href="./marketing/">Neuromarketing</a>
              </li>
              <li>
                <a href="./marketing/digital-marketing/">Digital Marketing</a>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="text-xl text-bold font-semibold mb-3">About</h4>
            <ul className="space-y-2 text-black">
              <li>
                <a href="./about/about-us.html">About Us</a>
              </li>
              <li>
                <a href="./about/team.html">Team</a>
              </li>
              <li>
                <a href="./about/career.html">Career</a>
              </li>
              <li>
                <a href="./clients.html">Clients</a>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h4 className="text-xl text-bold font-semibold mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2 text-black">
              <li>
                <a href="./our-work/">Work</a>
              </li>
              <li>
                <a href="https://www.leo9studio.com/blog" target="_blank">
                  Blog
                </a>
              </li>
              <li>
                <a href="./contact-us.html">Reach Us</a>
              </li>
              <li>
                <a href="./sitemap/" target="_blank">
                  Site Map
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5 */}
          <div>
            <h4 className="text-xl text-bold font-semibold mb-3">Policies</h4>
            <ul className="space-y-2 text-black">
              <li>
                <a href="./privacy-policy/" target="_blank">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="./terms-of-use/" target="_blank">
                  Terms of Use
                </a>
              </li>
              <li>
                <a href="./refund-policy/" target="_blank">
                  Refund Policy
                </a>
              </li>
              <li>
                <a href="./copyrights-policy/" target="_blank">
                  Copyrights Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Mobile Copy */}
        <div className="mt-8 text-center text-sm text-gray-600 md:hidden">
          © Leo9Studio. All rights reserved 2025
        </div>
      </div>
    </footer>
  );
}
