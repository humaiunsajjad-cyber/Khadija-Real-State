import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Bed, Bath, ArrowLeft, Check } from 'lucide-react';

const PropertyDetails = () => {
    const { id } = useParams();

    // Mock data - in real app would fetch by ID
    const property = {
        title: 'The Grand Orchest', price: 'PKR 54,00,00,000', location: 'Beverly Hills, CA', beds: 5, baths: 6, sqft: 4500,
        description: "Experience the pinnacle of luxury living in this architectural masterpiece. Featuring panoramic city views, an infinity pool, and custom Italian marble finishes throughout. This estate defines modern elegance.",
        features: ['Infinity Pool', 'Home Theater', 'Wine Cellar', 'Smart Home System', 'Guest House', '4-Car Garage'],
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
        agent: { name: 'Humaiun Sajjad', phone: '0308 4531561', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' }
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Image */}
            <div className="h-[60vh] relative">
                <img src={property.image} alt={property.title} className="w-full h-full object-cover" />
                <Link to="/properties" className="absolute top-24 left-6 bg-white/90 p-2 rounded-full hover:bg-secondary hover:text-primary transition-colors">
                    <ArrowLeft size={24} />
                </Link>
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-10 text-white">
                    <div className="container mx-auto">
                        <h1 className="text-4xl md:text-5xl font-serif mb-2">{property.title}</h1>
                        <div className="flex items-center text-gray-200">
                            <MapPin size={18} className="mr-2" /> {property.location}
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 py-12 flex flex-col lg:flex-row gap-12">
                {/* Main Content */}
                <div className="lg:w-2/3">
                    <div className="flex justify-between items-end border-b pb-6 mb-8">
                        <div>
                            <span className="text-secondary font-bold text-3xl block mb-2">{property.price}</span>
                            <div className="flex gap-6 text-gray-500">
                                <span className="flex items-center gap-2"><Bed size={20} /> {property.beds} Beds</span>
                                <span className="flex items-center gap-2"><Bath size={20} /> {property.baths} Baths</span>
                                <span className="flex items-center gap-2">{property.sqft} sqft</span>
                            </div>
                        </div>
                        <button className="btn-primary">Schedule Tour</button>
                    </div>

                    <div className="mb-10">
                        <h3 className="text-2xl font-serif text-primary mb-4">Description</h3>
                        <p className="text-gray-600 leading-relaxed text-lg font-light">{property.description}</p>
                    </div>

                    <div className="mb-10">
                        <h3 className="text-2xl font-serif text-primary mb-6">Features & Amenities</h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {property.features.map(f => (
                                <div key={f} className="flex items-center gap-2 text-gray-600">
                                    <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                                        <Check size={12} />
                                    </div>
                                    {f}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sidebar / Agent Card */}
                <div className="lg:w-1/3">
                    <div className="bg-gray-50 p-8 border border-gray-100 rounded-sm sticky top-24">
                        <h3 className="text-xl font-serif text-primary mb-6">Interested in this property?</h3>
                        <div className="flex items-center gap-4 mb-6">
                            <img src={property.agent.image} alt={property.agent.name} className="w-16 h-16 rounded-full object-cover" />
                            <div>
                                <p className="font-bold text-primary">{property.agent.name}</p>
                                <p className="text-sm text-gray-500">Senior Real Estate Agent</p>
                            </div>
                        </div>

                        <form className="flex flex-col gap-4">
                            <input type="text" placeholder="Your Name" className="p-3 border border-gray-200 outline-none focus:border-secondary" />
                            <input type="email" placeholder="Email Address" className="p-3 border border-gray-200 outline-none focus:border-secondary" />
                            <input type="tel" placeholder="Phone Number" className="p-3 border border-gray-200 outline-none focus:border-secondary" />
                            <textarea placeholder="I am interested in this property..." rows={4} className="p-3 border border-gray-200 outline-none focus:border-secondary"></textarea>
                            <button className="btn-primary w-full">Send Message</button>
                        </form>
                        <div className="mt-4 text-center text-gray-400 text-sm">
                            or call <span className="text-primary font-bold">{property.agent.phone}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PropertyDetails;
