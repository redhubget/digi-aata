import React from 'react';
import { META } from '../data/meta';
import InstaIcon from '../assets/insta.png';
import AddressIcon from '../assets/OIP.png';
import PhoneIcon from '../assets/image.png';

const Footer: React.FC = () => {
  return (
    <footer className="bg-text-primary text-surface p-8">
      <div className="container mx-auto text-center">
        <p className="text-lg font-semibold">
          &copy; {new Date().getFullYear()} Digi-Aata. All rights reserved.
        </p>

        <div className="mt-6 space-y-4 flex flex-col items-center">

          {/* Phone */}
          <p className="flex items-center justify-center gap-3 text-base">
            <span className="w-6 h-6 flex items-center justify-center">
              <img src={PhoneIcon} alt="Phone" className="w-5 h-5" />
            </span>
            {META.phone}
          </p>

          {/* Instagram */}
          <p className="flex items-center justify-center gap-3 text-base">
            <span className="w-6 h-6 flex items-center justify-center">
              <img src={InstaIcon} alt="Instagram" className="w-5 h-5" />
            </span>
            <a
              href={`https://www.instagram.com/${META.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-muted"
            >
              @{META.instagram}
            </a>
          </p>

          {/* Address */}
          <p className="flex items-center justify-center gap-3 text-base">
            <span className="w-6 h-6 flex items-center justify-center">
              <img src={AddressIcon} alt="Address" className="w-5 h-5" />
            </span>
            {META.address}
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
