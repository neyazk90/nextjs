'use client'
import Link from 'next/link';
import './Header.css';
import React from 'react';

const navLinks = [
    { href: '/about', label: 'About' },
    { href: '/chat', label: 'Chat' },
    { href: '/todo', label: 'TO DO' },
    { href: '/posts', label: 'Posts' },
    { href: '/services', label: 'Service' },
    { href: '/blogs', label: 'Blogs' },
];

const Header = () => {
    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            <nav className="container mx-auto px-4 py-3 flex items-center justify-between">

                <div className="hidden nav-list-container md:flex gap-6">
                    <Link className='no-underline' href="/">My App</Link>
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
            </nav>
        </header>
    );
};

export default Header;