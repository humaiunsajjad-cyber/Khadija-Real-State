import React from 'react';
import { Award, Users, Home as HomeIcon, TrendingUp } from 'lucide-react';

const About = () => {
    return (
        <div className="pt-24 min-h-screen bg-white">
            {/* Header */}
            <div className="bg-primary text-white py-20">
                <div className="container mx-auto px-6 text-center">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">About Khadija Real State</h1>
                    <p className="text-gray-300 max-w-2xl mx-auto text-lg font-light">
                        Building trust and delivering excellence in the Pakistan real estate market.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-6 py-20">
                {/* Founder Section */}
                <div className="flex flex-col md:flex-row items-center gap-16 mb-24">
                    <div className="md:w-1/2">
                        <div className="relative">
                            <div className="absolute top-4 -left-4 w-full h-full border-2 border-secondary rounded-sm z-0"></div>
                            <img
                                src="/sajjad.png"
                                alt="Humaiun Sajjad - Founder"
                                className="relative z-10 w-full h-[500px] object-cover rounded-sm shadow-xl"
                            />
                            <div className="absolute bottom-10 right-10 z-20 bg-white p-6 shadow-lg max-w-xs hidden md:block">
                                <p className="font-serif text-2xl text-primary italic">"We don't just sell properties; we help you build a legacy."</p>
                            </div>
                        </div>
                    </div>

                    <div className="md:w-1/2">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="h-1 w-12 bg-secondary"></div>
                            <span className="text-secondary font-bold tracking-widest uppercase">The Visionary</span>
                        </div>
                        <h2 className="text-4xl font-serif text-primary mb-2">Humaiun Sajjad</h2>
                        <h3 className="text-xl text-gray-500 mb-8 font-light">Owner & Founder</h3>

                        <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                            Humaiun Sajjad is the driving force behind Khadija Real State. With years of dedicated experience and a profound understanding of the local real estate dynamics, he has established the firm as a beacon of trust and transparency in Lahore.
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                            His philosophy is simple yet powerful: prioritize the client's interest above all else. Under his leadership, Khadija Real State has grown from a boutique agency to a premier destination for luxury and investment properties.
                        </p>

                        <div className="grid grid-cols-2 gap-8">
                            <div>
                                <h4 className="text-3xl font-bold text-primary mb-1">10+</h4>
                                <p className="text-sm text-gray-500 uppercase tracking-wider">Years Experience</p>
                            </div>
                            <div>
                                <h4 className="text-3xl font-bold text-primary mb-1">500+</h4>
                                <p className="text-sm text-gray-500 uppercase tracking-wider">Happy Clients</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mission/Values */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                    <div className="p-8 border border-gray-100 hover:shadow-xl transition-shadow rounded-sm bg-gray-50">
                        <Award className="w-12 h-12 text-secondary mx-auto mb-6" />
                        <h3 className="text-xl font-bold text-primary mb-3">Excellence</h3>
                        <p className="text-gray-500">We set high standards for ourselves to ensure you get the best service possible.</p>
                    </div>
                    <div className="p-8 border border-gray-100 hover:shadow-xl transition-shadow rounded-sm bg-gray-50">
                        <Users className="w-12 h-12 text-secondary mx-auto mb-6" />
                        <h3 className="text-xl font-bold text-primary mb-3">Client Focus</h3>
                        <p className="text-gray-500">Your needs are our priority. We listen, understand, and deliver customized solutions.</p>
                    </div>
                    <div className="p-8 border border-gray-100 hover:shadow-xl transition-shadow rounded-sm bg-gray-50">
                        <TrendingUp className="w-12 h-12 text-secondary mx-auto mb-6" />
                        <h3 className="text-xl font-bold text-primary mb-3">Integrity</h3>
                        <p className="text-gray-500">Honesty and transparency are the pillars of our business relationships.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
