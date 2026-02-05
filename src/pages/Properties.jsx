import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Filter, MapPin, Bed, Bath, Search } from 'lucide-react';


const propertiesData = [
    { id: 1, title: 'The Grand Orchest', price: 'PKR 54,00,00,000', location: 'Beverly Hills, CA', beds: 5, baths: 6, sqft: 4500, type: 'Sale', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 2, title: 'Modern Villa', price: 'PKR 32,00,00,000', location: 'Miami, FL', beds: 4, baths: 3, sqft: 3200, type: 'Sale', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 3, title: 'Seaside Penthouse', price: 'PKR 15,00,000/mo', location: 'Malibu, CA', beds: 3, baths: 3, sqft: 2100, type: 'Rent', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 4, title: 'Urban Loft', price: 'PKR 12,00,00,000', location: 'New York, NY', beds: 2, baths: 2, sqft: 1500, type: 'Sale', image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 5, title: 'Country Estate', price: 'PKR 85,00,00,000', location: 'Aspen, CO', beds: 7, baths: 8, sqft: 8000, type: 'Sale', image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 6, title: 'Lake House', price: 'PKR 28,00,00,000', location: 'Lake Tahoe, NV', beds: 4, baths: 4, sqft: 3600, type: 'Sale', image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
];


const Properties = () => {
    const [filter, setFilter] = useState('All');

    return (
        <div className="pt-24 min-h-screen bg-gray-50 pb-20">
            <div className="container mx-auto px-6">
                {/* Header & Filter */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-10">
                    <div>
                        <h1 className="text-4xl font-serif text-primary mb-2">Exclusive Listings</h1>
                        <p className="text-gray-500">Find your perfect home from our curated collection.</p>
                    </div>

                    <div className="flex gap-4 mt-6 md:mt-0">
                        <div className="relative">
                            <Search className="absolute left-3 top-3 text-gray-400" size={18} />
                            <input type="text" placeholder="Search location..." className="pl-10 pr-4 py-2 border border-gray-200 rounded-sm focus:outline-none focus:border-secondary w-64" />
                        </div>
                        <button className="flex items-center gap-2 btn-outline border-gray-300 text-gray-600 hover:bg-gray-100 hover:text-primary">
                            <Filter size={18} /> Filters
                        </button>
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {propertiesData.map((property) => (
                        <Link to={`/properties/${property.id}`} key={property.id} className="bg-white group hover:shadow-2xl transition-all duration-300 rounded-sm overflow-hidden border border-gray-100">
                            <div className="h-64 overflow-hidden relative">
                                <img src={property.image} alt={property.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute top-4 left-4 bg-primary text-secondary text-xs px-3 py-1 font-bold tracking-wider uppercase">
                                    For {property.type}
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-xl font-serif text-primary">{property.title}</h3>
                                    <span className="text-secondary font-bold">{property.price}</span>
                                </div>
                                <div className="flex items-center text-gray-500 text-sm mb-4">
                                    <MapPin size={14} className="mr-1" /> {property.location}
                                </div>

                                <div className="flex items-center justify-between text-gray-400 text-sm border-t pt-4">
                                    <div className="flex items-center gap-1"><Bed size={16} /> {property.beds} Beds</div>
                                    <div className="flex items-center gap-1"><Bath size={16} /> {property.baths} Baths</div>
                                    <div className="flex items-center gap-1">{property.sqft} sqft</div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Properties;
