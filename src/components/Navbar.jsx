import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, GraduationCap } from 'lucide-react';
import { cn } from '../utils/cn';
import WalletButton from './WalletButton';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { name: 'Courses', path: '/courses' },
        { name: 'Dashboard', path: '/dashboard' },
        { name: 'Teach', path: '/teach' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="bg-surface border-b border-slate-200 sticky top-0 z-50">
            <div className="container-custom">
                <div className="flex justify-between h-16 items-center">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                        <div className="bg-primary/10 p-2 rounded-lg">
                            <GraduationCap className="h-6 w-6 text-primary" />
                        </div>
                        <span className="font-display font-bold text-xl text-secondary">ChainTutor</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={cn(
                                    "text-sm font-medium transition-colors hover:text-primary",
                                    isActive(link.path) ? "text-primary" : "text-secondary-lighter"
                                )}
                            >
                                {link.name}
                            </Link>
                        ))}

                        <WalletButton />
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-secondary-lighter hover:text-secondary p-2"
                        >
                            <span className="sr-only">Open menu</span>
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-surface border-t border-slate-100 absolute w-full shadow-lg">
                    <div className="px-4 pt-2 pb-6 space-y-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                onClick={() => setIsOpen(false)}
                                className={cn(
                                    "block px-3 py-3 rounded-md text-base font-medium",
                                    isActive(link.path)
                                        ? "bg-primary/5 text-primary"
                                        : "text-secondary-lighter hover:bg-slate-50 hover:text-secondary"
                                )}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="pt-4 px-3 flex justify-center">
                            <WalletButton />
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
