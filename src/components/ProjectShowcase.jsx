/*
 * Project showcase section with early-2000s folder-tab category filters.
 */
import React, { useState } from 'react';
import { FolderOpen } from 'lucide-react';
import ProjectCard from './ProjectCard';
import { CATEGORIES, PROJECTS } from '../data/projectsData';

// Computes count of matching projects for a given category tab
function countCategoryProjects(categoryId) {
    if (categoryId === 'all') {
        return PROJECTS.length;
    }
    return PROJECTS.filter((proj) => proj.category === categoryId).length;
}

// Renders folder-tab category filter controls and windowed project grid
export default function ProjectShowcase() {
    const [selectedCategory, setSelectedCategory] = useState('all');

    const filteredProjects =
        selectedCategory === 'all'
            ? PROJECTS
            : PROJECTS.filter((proj) => proj.category === selectedCategory);

    return (
        <section id="projects" className="py-12 px-4 max-w-6xl mx-auto">
            <div className="mb-8">
                <div
                    className="flex flex-wrap items-end justify-between
                        gap-4 mb-5"
                >
                    <div>
                        <div
                            className="flex items-center gap-2 font-mono
                                text-xs font-semibold text-blue-700 mb-1"
                        >
                            <FolderOpen className="w-4 h-4" />
                            <span>DIRECTORY // /PROJECTS</span>
                        </div>
                        <h2
                            className="text-2xl sm:text-3xl font-bold
                                text-slate-900"
                        >
                            Featured Projects
                        </h2>
                        <p className="mt-1 text-sm text-slate-600 max-w-xl">
                            Browse recent builds, interactive browser demos,
                            and source code repositories.
                        </p>
                    </div>

                    <span
                        className="font-mono text-xs px-2.5 py-1 portal-chip
                            rounded-sm"
                    >
                        SHOWING {filteredProjects.length} OF {PROJECTS.length}
                    </span>
                </div>

                {/* Folder-tab filter strip */}
                <div
                    className="flex flex-wrap items-end gap-1.5 border-b
                        border-slate-400"
                >
                    {CATEGORIES.map((cat) => {
                        const isActive = selectedCategory === cat.id;
                        const count = countCategoryProjects(cat.id);
                        return (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => setSelectedCategory(cat.id)}
                                className={`portal-tab px-3.5 py-2 text-xs
                                    sm:text-sm font-medium flex items-center
                                    gap-1.5 -mb-px ${
                                        isActive
                                            ? 'portal-tab-active font-semibold'
                                            : ''
                                    }`}
                            >
                                <span>{cat.label}</span>
                                <span
                                    className="font-mono text-[11px]
                                        opacity-75"
                                >
                                    ({count})
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Projects Grid */}
            <div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
                    gap-6 items-start"
            >
                {filteredProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>

            {filteredProjects.length === 0 && (
                <div
                    className="text-center py-12 text-slate-600 portal-window
                        font-mono text-sm"
                >
                    No projects found for this category yet.
                </div>
            )}
        </section>
    );
}
