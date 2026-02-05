import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-primary/95 shadow-lg py-4' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center text-white">
                {/* Logo */}
                <Link to="/" className="text-2xl font-serif font-bold tracking-widest text-secondary">
                    KHADIJA <span className="text-white">REAL STATE</span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center space-x-8">
                    {['Home', 'Properties', 'Agents', 'About', 'Contact'].map((item) => (
                        <Link
                            key={item}
                            to={`/${item.toLowerCase().replace(' ', '-')}`}
                            className="text-sm uppercase tracking-wider hover:text-secondary transition-colors"
                        >
                            {item}
                        </Link>
                    ))}
                </div>

                {/* CTA Button */}
                <div className="hidden md:flex items-center">
                    <Link to="/properties" className="btn-primary border border-secondary px-6 py-2 text-sm">
                        Explore
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-primary absolute top-full w-full left-0 py-8 px-6 shadow-xl border-t border-gray-800">
                    <div className="flex flex-col space-y-4">
                        {['Home', 'Properties', 'Agents', 'About', 'Contact'].map((item) => (
                            <Link
                                key={item}
                                to={`/${item.toLowerCase().replace(' ', '-')}`}
                                className="text-white text-lg font-serif hover:text-secondary"
                                onClick={() => setIsOpen(false)}
                            >
                                {item}
                            </Link>
                        ))}
                        <Link to="/properties" className="btn-primary text-center mt-4">
                            Explore Properties
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
