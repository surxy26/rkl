import {
  Mail,
  Phone,
  MapPin,
  ChevronRight,
} from "lucide-react";

import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-950 text-white mt-24">

      {/* Top */}

      <div className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-4 md:grid-cols-2 gap-12">

        {/* Company */}

        <div>

          <h2 className="text-3xl font-black text-green-500">

            GreenLine

          </h2>

          <p className="text-gray-400 mt-5 leading-8">

            Premium Glass, Aluminum and Steel fabrication for
            residential, commercial and industrial projects.

          </p>

        </div>

        {/* Navigation */}

        <div>

          <h3 className="text-xl font-bold mb-6">

            Quick Links

          </h3>

          <ul className="space-y-4">

            <li>

              <Link
                to="/"
                className="flex items-center gap-2 text-gray-400 hover:text-green-500 transition"
              >
                <ChevronRight size={18} />
                Home
              </Link>

            </li>

            <li>

              <Link
                to="/products"
                className="flex items-center gap-2 text-gray-400 hover:text-green-500 transition"
              >
                <ChevronRight size={18} />
                Products
              </Link>

            </li>

            <li>

              <Link
                to="/services"
                className="flex items-center gap-2 text-gray-400 hover:text-green-500 transition"
              >
                <ChevronRight size={18} />
                Services
              </Link>

            </li>

            <li>

              <Link
                to="/projects"
                className="flex items-center gap-2 text-gray-400 hover:text-green-500 transition"
              >
                <ChevronRight size={18} />
                Projects
              </Link>

            </li>

            <li>

              <Link
                to="/about"
                className="flex items-center gap-2 text-gray-400 hover:text-green-500 transition"
              >
                <ChevronRight size={18} />
                About
              </Link>

            </li>

            <li>

              <Link
                to="/contact"
                className="flex items-center gap-2 text-gray-400 hover:text-green-500 transition"
              >
                <ChevronRight size={18} />
                Contact
              </Link>

            </li>

          </ul>

        </div>

        {/* Services */}

        <div>

          <h3 className="text-xl font-bold mb-6">

            Our Services

          </h3>

          <ul className="space-y-4 text-gray-400">

            <li>Glass Installation</li>

            <li>Aluminum Fabrication</li>

            <li>Steel Fabrication</li>

            <li>Glass Railings</li>

            <li>Sliding Doors</li>

            <li>Custom Projects</li>

          </ul>

        </div>

        {/* Contact */}

        <div>

          <h3 className="text-xl font-bold mb-6">

            Contact

          </h3>

          <div className="space-y-5">

            <div className="flex items-start gap-3">

              <Phone
                size={20}
                className="text-green-500 mt-1"
              />

              <div>

                <p className="text-gray-300">

                  +63 912 345 6789

                </p>

              </div>

            </div>

            <div className="flex items-start gap-3">

              <Mail
                size={20}
                className="text-green-500 mt-1"
              />

              <div>

                <p className="text-gray-300">

                  sample@email.com

                </p>

              </div>

            </div>

            <div className="flex items-start gap-3">

              <MapPin
                size={20}
                className="text-green-500 mt-1"
              />

              <div>

                <p className="text-gray-300">

                  Quezon City,
                  Philippines

                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className="border-t border-slate-800">

        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center">

          <p className="text-gray-500">

            © 2026 GreenLine. All Rights Reserved.

          </p>

          <p className="text-gray-500 mt-4 md:mt-0">

            Designed & Developed by GreenLine

          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;