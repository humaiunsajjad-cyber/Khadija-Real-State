import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-primary text-gray-300 pt-16 pb-8 border-t border-gray-800">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                {/* Brand Column */}
                <div>
                    <Link to="/" className="text-2xl font-serif font-bold tracking-widest text-secondary block mb-6">
                        KHADIJA <span className="text-white">REAL STATE</span>
                    </Link>
                    <p className="text-sm leading-relaxed mb-6 font-light">
                        Experience the epitome of luxury living. We connect discerning clients with the most exclusive properties in prime locations.
                    </p>
                    {/* Social Icons */}
                    <div className="flex space-x-4">
                        <a href="#" className="hover:text-secondary transition-colors"><Facebook size={20} /></a>
                        <a href="#" className="hover:text-secondary transition-colors"><Twitter size={20} /></a>
                        <a href="#" className="hover:text-secondary transition-colors"><Instagram size={20} /></a>
                        <a href="#" className="hover:text-secondary transition-colors"><Linkedin size={20} /></a>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="text-white text-lg font-bold mb-6">Quick Links</h4>
                    <ul className="space-y-3 font-light text-sm">
                        <li><Link to="/" className="hover:text-secondary transition-colors">Home</Link></li>
                        <li><Link to="/properties" className="hover:text-secondary transition-colors">Properties</Link></li>
                        <li><Link to="/about" className="hover:text-secondary transition-colors">About Us</Link></li>
                        <li><Link to="/contact" className="hover:text-secondary transition-colors">Contact</Link></li>
                        <li><a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a></li>
                    </ul>
                </div>

                {/* Properties */}
                <div>
                    <h4 className="text-white text-lg font-bold mb-6">Properties</h4>
                    <ul className="space-y-3 font-light text-sm">
                        <li><Link to="/properties" className="hover:text-secondary transition-colors">Luxury Villas</Link></li>
                        <li><Link to="/properties" className="hover:text-secondary transition-colors">Penthouses</Link></li>
                        <li><Link to="/properties" className="hover:text-secondary transition-colors">Modern Apartments</Link></li>
                        <li><Link to="/properties" className="hover:text-secondary transition-colors">Commercial Spaces</Link></li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h4 className="text-white text-lg font-bold mb-6">Contact Us</h4>
                    <ul className="space-y-4 font-light text-sm">
                        <li className="flex items-start">
                            <MapPin size={18} className="mr-3 text-secondary mt-1 min-w-[18px]" />
                            <span>15-Main Barkat Town,<br />GT Road Shahdara, Lahore</span>
                        </li>
                        <li className="flex items-center">
                            <Phone size={18} className="mr-3 text-secondary" />
                            <span>0308 4531561</span>
                        </li>
                        <li className="flex items-center">
                            <Mail size={18} className="mr-3 text-secondary" />
                            <span>info@khadijarealstate.com</span>
                        </li>
                    </ul>
                    <div className="mt-6">
                        <Link to="/contact" className="text-secondary text-sm font-bold flex items-center hover:underline">
                            SEND MESSAGE <ArrowRight size={16} className="ml-2" />
                        </Link>
                    </div>
                </div>
            </div>

            <div className="border-t border-gray-800 pt-8 text-center text-xs font-light tracking-wide text-gray-500">
                <p>&copy; {new Date().getFullYear()} KHADIJA REAL STATE. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
