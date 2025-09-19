import React from 'react';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link'; 

const Footer = () => {
  const links = {
    'Know More': ['About Us', 'Information', 'Privacy Policy', 'Terms & Conditions'],
    'Support': ['FAQs', 'Shipping & Returns', 'Contact Support', 'Track Order'],
  };

  const generateSlug = (text: string) => {
    return '/' + text.toLowerCase().replace(/ & /g, '-and-').replace(/\s+/g, '-');
  };

  return (
    <footer className="bg-light-gray border-t border-medium-gray text-dark-gray mt-16">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        <div className="space-y-4 pr-8">
          <Link href="/" aria-label="DripDrop Home">
            <Image
              src="https://res.cloudinary.com/dpjdnoqii/image/upload/v1758200629/Gemini_Generated_Image_iftmkniftmkniftm_omqiyx.png"
              alt="DripDrop Logo"
              width={160}
              height={40}
            />
          </Link>
          <p className="text-sm">
            Your one-stop destination for the most exclusive and authentic sneakers from around the globe.
          </p>
          <div className="flex space-x-4">
            <a href="https://facebook.com" className="hover:text-brand-blue transition-colors" aria-label="Facebook"><Facebook size={20} /></a>
            <a href="https://twitter.com" className="hover:text-brand-blue transition-colors" aria-label="Twitter"><Twitter size={20} /></a>
            <a href="https://instagram.com" className="hover:text-brand-blue transition-colors" aria-label="Instagram"><Instagram size={20} /></a>
          </div>
        </div>

        {Object.entries(links).map(([title, items]) => (
          <div key={title}>
            <h4 className="font-heading text-lg text-brand-black mb-4 uppercase tracking-wider">{title}</h4>
            <ul className="space-y-2">
              {items.map(link => (
                <li key={link}>
                  <Link href={generateSlug(link)} className="text-sm hover:text-brand-blue transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        
        <div>
          <h4 className="font-heading text-lg text-brand-black mb-4 uppercase tracking-wider">Contact Us</h4>
          <ul className="space-y-3">
            <li className="flex items-center gap-3">
              <Mail size={16} />
              <a href="mailto:gdg.arcade.rahul.290901@gmail.com" className="text-sm hover:text-brand-blue transition-colors">
                gdg.arcade.rahul.290901@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} />
              <a href="tel:8868022329" className="text-sm hover:text-brand-blue transition-colors">
                +91 8868022329
              </a>
            </li>
            <li className="flex items-start gap-3 mt-2">
              <MapPin size={16} className="mt-1 flex-shrink-0" />
              <p className="text-sm">
                DripDrop Store,<br />
                Dehradun, Uttarakhand 248002
              </p>
            </li>
          </ul>
          <div className="mt-4 rounded-lg overflow-hidden border border-medium-gray">
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110194.2519175394!2d77.93473356253456!3d30.32554740263309!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390929c356c888af%3A0x4c3562c032518799!2sDehradun%2C%20Uttarakhand!5e0!3m2!1sen!2sin!4v1726681659879!5m2!1sen!2sin" 
               width="100%" 
               height="150" 
               style={{border:0}} 
               allowFullScreen={true} 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade">
             </iframe>
          </div>
        </div>
      </div>
      <div className="bg-medium-gray py-4">
          <p className="text-center text-xs text-dark-gray">
            © {new Date().getFullYear()} DripDrop. All Rights Reserved.
          </p>
      </div>
    </footer>
  );
};

export default Footer;