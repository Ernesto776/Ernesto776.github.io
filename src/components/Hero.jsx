/*
 * Two-column Indie Dev Portal hero combining welcome window and about specs.
 */
import React from 'react';
import { ArrowRight, Code2, Mail, User } from 'lucide-react';
import PortalWindow from './PortalWindow';

const PROFILE_SPECS = [
    { label: 'Developer', value: 'Ernesto776' },
    { label: 'Focus', value: 'Web Apps · Automation · Game Restoration' },
    { label: 'Live Demos', value: '3 Browser-Playable Projects' },
    { label: 'Building', value: 'Word Add-In, Web Scraper, Try Harder Game' }
];

// Renders the welcome window and developer system specs window
export default function Hero() {
    return (
        <section
            id="top"
            className="px-4 pt-8 pb-10 sm:pt-12 max-w-6xl mx-auto"
        >
            <div
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
            >
                <div className="lg:col-span-7 flex">
                    <PortalWindow
                        titlePath="ernesto://home/welcome.html"
                        rightLabel="DEV PORTAL"
                        tone="sky"
                        className="w-full flex flex-col"
                        bodyClassName="p-6 sm:p-8 flex flex-col
                            justify-between flex-1"
                    >
                        <div>
                            <div
                                className="inline-block font-mono text-xs
                                    font-semibold px-2.5 py-1 rounded-sm
                                    bg-amber-50 text-amber-800 border
                                    border-amber-300 mb-4"
                            >
                                [ PORTFOLIO // ERNESTO776 ]
                            </div>

                            <h1
                                className="text-3xl sm:text-5xl font-bold
                                    tracking-tight text-slate-900 leading-tight"
                            >
                                Software projects, tools, &amp;{' '}
                                <span className="text-blue-700">
                                    restored games.
                                </span>
                            </h1>

                            <p
                                className="mt-4 text-base text-slate-700
                                    leading-relaxed max-w-xl"
                            >
                                I&apos;m Ernesto, I built a practical developer
                                tool, full-stack web app, and restored a game
                                to be cross-platform. Every featured project below
                                has their source code and an interactive demo 
                                that can be launched directly from your browser.
                            </p>
                        </div>

                        <div
                            className="mt-7 pt-5 border-t border-slate-200
                                flex flex-wrap items-center gap-3"
                        >
                            <a
                                href="#projects"
                                className="bevel-btn bevel-btn-primary px-5
                                    py-2.5 rounded text-sm font-semibold
                                    flex items-center gap-2"
                            >
                                <Code2 className="w-4 h-4" />
                                <span>Browse Projects</span>
                            </a>

                            <a
                                href="#contact"
                                className="bevel-btn px-5 py-2.5 rounded
                                    text-sm font-semibold flex items-center
                                    gap-2"
                            >
                                <Mail className="w-4 h-4 text-slate-700" />
                                <span>Contact Info</span>
                            </a>
                        </div>
                    </PortalWindow>
                </div>

                <div className="lg:col-span-5 flex">
                    <PortalWindow
                        id="about"
                        titlePath="C:\Ernesto\about.txt"
                        rightLabel="SYS INFO"
                        tone="aqua"
                        className="w-full flex flex-col"
                        bodyClassName="p-5 sm:p-6 flex flex-col
                            justify-between flex-1"
                    >
                        <div>
                            <div
                                className="flex items-center gap-2 text-xs
                                    font-mono font-semibold text-slate-600
                                    uppercase tracking-wider mb-3"
                            >
                                <User className="w-3.5 h-3.5 text-blue-700" />
                                <span>Developer Directory</span>
                            </div>

                            <dl className="divide-y divide-slate-200 border
                                border-slate-300 rounded bg-slate-50">
                                {PROFILE_SPECS.map((spec) => (
                                    <div
                                        key={spec.label}
                                        className="px-3 py-2.5 flex
                                            items-baseline justify-between
                                            gap-3 text-xs"
                                    >
                                        <dt
                                            className="font-mono font-semibold
                                                text-slate-600 flex-shrink-0"
                                        >
                                            {spec.label}:
                                        </dt>
                                        <dd
                                            className="text-slate-900
                                                font-medium text-right"
                                        >
                                            {spec.value}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>

                        <div
                            className="mt-5 pt-4 border-t border-slate-200
                                flex items-center justify-between text-xs"
                        >
                            <span className="font-mono text-slate-600">
                                Host: GitHub Pages
                            </span>
                            <a
                                href="#projects"
                                className="font-mono font-semibold
                                    text-blue-700 hover:underline flex
                                    items-center gap-1"
                            >
                                <span>Jump to demos</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                            </a>
                        </div>
                    </PortalWindow>
                </div>
            </div>
        </section>
    );
}
