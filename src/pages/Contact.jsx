import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
    return (
        <div className="pt-24 min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <div className="bg-primary text-white py-20 mb-20">
                <div className="container mx-auto px-6 text-center">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Contact Us</h1>
                    <p className="text-gray-300 max-w-2xl mx-auto text-lg font-light">
                        We are here to assist you with all your real estate needs. Reach out to us for a consultation.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <div>
                        <h2 className="text-3xl font-serif text-primary mb-8">Get In Touch</h2>
                        <p className="text-gray-500 mb-10 leading-relaxed">
                            Whether you're looking to buy, sell, or rent, our team of experienced agents is ready to help you achieve your goals. Visit our office or contact us directly.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-start">
                                <div className="bg-white p-4 rounded shadow-sm border border-gray-100 mr-6 text-secondary">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-primary mb-1">Visit Us</h4>
                                    <p className="text-gray-500">15-Main Barkat Town,</p>
                                    <p className="text-gray-500">GT Road Shahdara, Lahore</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="bg-white p-4 rounded shadow-sm border border-gray-100 mr-6 text-secondary">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-primary mb-1">Call Us</h4>
                                    <p className="text-gray-500">Main: 0308 4531561</p>
                                    <p className="text-gray-500">Support: 042 111 222 333</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="bg-white p-4 rounded shadow-sm border border-gray-100 mr-6 text-secondary">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-primary mb-1">Email Us</h4>
                                    <p className="text-gray-500">info@khadijarealstate.com</p>
                                    <p className="text-gray-500">sales@khadijarealstate.com</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="bg-white p-4 rounded shadow-sm border border-gray-100 mr-6 text-secondary">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-primary mb-1">Office Hours</h4>
                                    <p className="text-gray-500">Mon - Sat: 9:00 AM - 8:00 PM</p>
                                    <p className="text-gray-500">Sunday: Closed</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-10 shadow-xl border-t-4 border-secondary rounded-sm">
                        <h3 className="text-2xl font-serif text-primary mb-6">Send a Message</h3>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">First Name</label>
                                    <input type="text" className="w-full p-3 border border-gray-200 outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all" placeholder="John" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Last Name</label>
                                    <input type="text" className="w-full p-3 border border-gray-200 outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all" placeholder="Doe" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                                <input type="email" className="w-full p-3 border border-gray-200 outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all" placeholder="john@example.com" />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                                <input type="tel" className="w-full p-3 border border-gray-200 outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all" placeholder="+92 300 0000000" />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                                <textarea rows="5" className="w-full p-3 border border-gray-200 outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all" placeholder="How can we help you?"></textarea>
                            </div>

                            <button type="submit" className="btn-primary w-full py-4 text-lg shadow-lg">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
            {/* Google Map */}
            <div className="container mx-auto px-6 mt-20">
                <h2 className="text-3xl font-serif text-primary mb-8 text-center">Locate Us</h2>
                <div className="w-full h-96 bg-gray-200 rounded-sm shadow-lg overflow-hidden">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3398.672776361845!2d74.270500!3d31.604500!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39191c7867332d75%3A0x6b80302396c5c086!2sShahdara%2C%20Lahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>
            </div>
        </div>
    );
};

export default Contact;
