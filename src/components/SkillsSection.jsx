/*
 * Technical skills matrix styled as windowed directory panels.
 */
import React from 'react';
import { Cpu } from 'lucide-react';
import PortalWindow from './PortalWindow';
import { SKILL_CATEGORIES } from '../data/projectsData';

// Converts a category title into a clean directory slug path
function toDirPath(title) {
    return (
        'dir://' +
        title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '')
    );
}

// Renders windowed cards showing categorized technical competencies
export default function SkillsSection() {
    return (
        <section id="skills" className="py-12 px-4 max-w-6xl mx-auto">
            <div className="mb-8">
                <div
                    className="flex items-center gap-2 font-mono text-xs
                        font-semibold text-blue-700 mb-1"
                >
                    <Cpu className="w-4 h-4" />
                    <span>SYSTEM // /TECH-STACK</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                    Skills &amp; Tech Stack
                </h2>
                <p className="mt-1 text-sm text-slate-600 max-w-xl">
                    Languages, frameworks, and tools used across these
                    repositories.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {SKILL_CATEGORIES.map((category) => (
                    <PortalWindow
                        key={category.title}
                        titlePath={toDirPath(category.title)}
                        rightLabel={`${category.skills.length} ITEMS`}
                        showControls={false}
                        className="portal-window-hover"
                    >
                        <h3
                            className="text-base font-bold text-slate-900
                                mb-3 pb-2 border-b border-slate-200"
                        >
                            {category.title}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {category.skills.map((skill) => (
                                <span
                                    key={skill}
                                    className="portal-chip px-2.5 py-1
                                        rounded-sm font-mono text-xs
                                        font-medium"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </PortalWindow>
                ))}
            </div>
        </section>
    );
}
