/*
 * Footer component with windowed contact card and retro status bar.
 */
import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import GithubIcon from './GithubIcon';
import PortalWindow from './PortalWindow';

// Renders the contact portal window and bottom status strip
export default function Footer() {
    // Scrolls smoothly back to the top of the portal page
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer id="contact" className="mt-16 px-4 pb-8 max-w-6xl mx-auto
            w-full">
            <PortalWindow
                titlePath="net://contact/ernesto.eml"
                rightLabel="CONTACT"
                tone="aqua"
                bodyClassName="p-6"
            >
                <div
                    className="flex flex-col md:flex-row items-center
                        justify-between gap-6 text-center md:text-left"
                >
                    <div>
                        <h3 className="text-xl font-bold text-slate-900">
                            Feel free to explore my GitHub page!
                        </h3>
                        <p className="mt-1 text-sm text-slate-600 font-mono">
                            {/* Maybe I can add something onto here later */}
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <a
                            href="https://github.com/Ernesto776"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bevel-btn px-3.5 py-2 rounded text-xs
                                font-mono font-semibold flex items-center
                                gap-2"
                            aria-label="Ernesto776's GitHub Profile"
                        >
                            <GithubIcon className="w-4 h-4" />
                            <span>GitHub</span>
                        </a>
                        <a
                            href="mailto:galianaernesto@gmail.com"
                            className="bevel-btn bevel-btn-primary px-3.5 py-2
                                rounded text-xs font-mono font-semibold flex
                                items-center gap-2"
                            aria-label="Email Contact"
                        >
                            <Mail className="w-4 h-4" />
                            <span>Send Email</span>
                        </a>
                        <button
                            type="button"
                            onClick={scrollToTop}
                            className="bevel-btn p-2 rounded"
                            aria-label="Back to top"
                        >
                            <ArrowUp className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </PortalWindow>

            <div
                className="mt-4 px-3 py-2 bg-slate-200/80 border
                    border-slate-400 rounded flex flex-wrap items-center
                    justify-between gap-2 text-xs font-mono text-slate-700"
            >
                <span>HOSTED ON GITHUB PAGES</span>
                <span>&copy; {new Date().getFullYear()} Ernesto776</span>
            </div>
        </footer>
    );
}
