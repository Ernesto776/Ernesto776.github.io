/*
 * Navigation bar component styled as a 2000s developer portal toolbar.
 */
import React, { useState } from 'react';
import { Menu, Terminal, X } from 'lucide-react';
import GithubIcon from './GithubIcon';

// Renders the sticky top portal navigation bar with mobile menu support
export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    // Toggles visibility of the mobile dropdown menu
    const toggleMenu = () => {
        setIsOpen((prev) => !prev);
    };

    const navLinks = [
        { name: 'Projects', href: '#projects' },
        { name: 'Skills', href: '#skills' },
        { name: 'About', href: '#about' },
        { name: 'Contact', href: '#contact' }
    ];

    return (
        <header className="sticky top-0 z-50 px-4 py-3 sm:px-6">
            <div
                className="max-w-6xl mx-auto portal-window px-4 py-2.5
                    flex items-center justify-between gap-4"
            >
                <div className="flex items-center gap-3 min-w-0">
                    <a
                        href="#top"
                        className="flex items-center gap-2 text-base sm:text-lg
                            font-bold tracking-tight text-slate-900
                            hover:text-blue-700 transition-colors"
                    >
                        <span
                            className="p-1.5 rounded bg-blue-700 text-white
                                border border-blue-900"
                        >
                            <Terminal className="w-4 h-4" />
                        </span>
                        <span className="font-display">Ernesto776</span>
                    </a>

                    <span
                        className="hidden sm:inline-block font-mono text-xs
                            px-2 py-0.5 portal-chip rounded-sm text-slate-600"
                    >
                        ~/portfolio
                    </span>
                </div>

                <nav className="hidden md:flex items-center gap-2">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="px-3 py-1.5 rounded text-sm font-medium
                                text-slate-700 hover:text-blue-700
                                hover:bg-slate-100 border border-transparent
                                hover:border-slate-300 transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                    <a
                        href="https://github.com/Ernesto776"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bevel-btn px-3 py-1.5 rounded text-xs
                            font-mono font-semibold flex items-center gap-1.5"
                        aria-label="GitHub Profile"
                    >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                    </a>
                </nav>

                <button
                    type="button"
                    onClick={toggleMenu}
                    className="md:hidden bevel-btn p-1.5 rounded text-slate-800"
                    aria-label="Toggle navigation menu"
                >
                    {isOpen ? (
                        <X className="w-5 h-5" />
                    ) : (
                        <Menu className="w-5 h-5" />
                    )}
                </button>
            </div>

            {isOpen && (
                <div
                    className="md:hidden max-w-6xl mx-auto mt-2 portal-window
                        p-4 flex flex-col gap-2"
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="text-slate-800 hover:text-blue-700
                                font-medium py-1.5 px-2 rounded
                                hover:bg-slate-100 transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                    <a
                        href="https://github.com/Ernesto776"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bevel-btn px-3 py-2 rounded text-xs
                            font-mono font-semibold flex items-center
                            justify-center gap-2 mt-1"
                    >
                        <GithubIcon className="w-4 h-4" />
                        <span>GitHub Profile</span>
                    </a>
                </div>
            )}
        </header>
    );
}
