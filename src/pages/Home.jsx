import React from 'react';

const Home = () => {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <div className="relative h-screen bg-primary">
                {/* Gradient Overlay - reduced opacity to show image better */}
                <div className="absolute inset-0 bg-black/40 z-10"></div>

                {/* Hero Image - High quality luxury home */}
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center"></div>

                <div className="relative z-20 container mx-auto px-6 h-full flex flex-col justify-center items-center text-center">
                    <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 animate-fade-in-up">
                        Discover <span className="text-secondary">Luxury</span> Living
                    </h1>
                    <p className="text-gray-200 text-lg md:text-xl max-w-2xl mb-10 font-light">
                        Exclusive properties in the most desirable locations. Experience the art of fine living with Khadija Estates.
                    </p>
                    <div className="flex flex-col md:flex-row gap-4">
                        <button className="btn-primary">View Listings</button>
                        <button className="btn-outline text-white border-white hover:border-secondary">Contact Agent</button>
                    </div>
                </div>
            </div>

            <div className="py-20 container mx-auto px-6">
                <h2 className="text-3xl font-serif text-primary text-center mb-12">Featured Properties</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <div className="border border-gray-100 shadow-lg hover:shadow-xl transition-shadow group">
                        <div className="h-64 bg-gray-200 relative overflow-hidden">
                            <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="House" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            <div className="absolute top-4 left-4 bg-primary text-secondary text-xs px-3 py-1 uppercase tracking-widest">For Sale</div>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-serif text-primary mb-2">The Grand Orchest</h3>
                            <p className="text-gray-500 text-sm mb-4">Beverly Hills, CA</p>
                            <div className="flex justify-between items-center border-t pt-4">
                                <span className="text-secondary font-bold text-lg">PKR 54,00,00,000</span>
                                <button className="text-primary text-sm font-semibold hover:text-secondary">Details &rarr;</button>
                            </div>
                        </div>
                    </div>
                    {/* Card 2 */}
                    <div className="border border-gray-100 shadow-lg hover:shadow-xl transition-shadow group">
                        <div className="h-64 bg-gray-200 relative overflow-hidden">
                            <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="House" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            <div className="absolute top-4 left-4 bg-primary text-secondary text-xs px-3 py-1 uppercase tracking-widest">For Sale</div>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-serif text-primary mb-2">Modern Villa</h3>
                            <p className="text-gray-500 text-sm mb-4">Miami, FL</p>
                            <div className="flex justify-between items-center border-t pt-4">
                                <span className="text-secondary font-bold text-lg">PKR 32,00,00,000</span>
                                <button className="text-primary text-sm font-semibold hover:text-secondary">Details &rarr;</button>
                            </div>
                        </div>
                    </div>
                    {/* Card 3 */}
                    <div className="border border-gray-100 shadow-lg hover:shadow-xl transition-shadow group">
                        <div className="h-64 bg-gray-200 relative overflow-hidden">
                            <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="House" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            <div className="absolute top-4 left-4 bg-primary text-secondary text-xs px-3 py-1 uppercase tracking-widest">For Rent</div>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-serif text-primary mb-2">Seaside Penthouse</h3>
                            <p className="text-gray-500 text-sm mb-4">Malibu, CA</p>
                            <div className="flex justify-between items-center border-t pt-4">
                                <span className="text-secondary font-bold text-lg">PKR 15,00,000/mo</span>
                                <button className="text-primary text-sm font-semibold hover:text-secondary">Details &rarr;</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
