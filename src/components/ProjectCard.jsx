/*
 * Windowed project card component in the 2000s Indie Tech Portal style.
 * Displays project titlebar, description, expandable highlights, and CTAs.
 */
import React, { useState } from 'react';
import {
    CheckCircle2,
    ChevronDown,
    ChevronUp,
    ExternalLink,
    FileCheck2,
    Gamepad2,
    Globe,
    Star
} from 'lucide-react';
import GithubIcon from './GithubIcon';
import PortalWindow from './PortalWindow';
import { openInNewWindow } from '../utils/windowLauncher';

const DEMO_LAUNCHERS = {
    game: {
        icon: Gamepad2,
        defaultLabel: 'Play Game',
        headerTone: 'amber',
        buttonClass:
            'flex-1 py-2 px-3 rounded bevel-btn bevel-btn-amber text-xs ' +
            'font-semibold flex items-center justify-center gap-1.5'
    },
    interactive: {
        icon: FileCheck2,
        defaultLabel: 'Try Interactive Demo',
        headerTone: 'sky',
        buttonClass:
            'flex-1 py-2 px-3 rounded bevel-btn bevel-btn-primary text-xs ' +
            'font-semibold flex items-center justify-center gap-1.5'
    },
    external: {
        icon: Globe,
        defaultLabel: 'Launch Live App',
        headerTone: 'emerald',
        buttonClass:
            'flex-1 py-2 px-3 rounded bevel-btn bevel-btn-emerald text-xs ' +
            'font-semibold flex items-center justify-center gap-1.5'
    }
};

const DEFAULT_LINK_CLASS =
    'flex-1 py-2 px-3 rounded bevel-btn bevel-btn-primary text-xs ' +
    'font-semibold flex items-center justify-center gap-1.5';

// Renders an individual windowed project card with tactile controls
export default function ProjectCard({ project }) {
    const [showHighlights, setShowHighlights] = useState(false);

    const {
        id,
        title,
        description,
        tags,
        demoUrl,
        demoLabel,
        demoType,
        demoWindowName,
        demoWindowOptions,
        githubUrl,
        featured,
        stats,
        highlights
    } = project;

    const launcher = DEMO_LAUNCHERS[demoType];
    const LauncherIcon = launcher ? launcher.icon : null;
    const headerTone = launcher ? launcher.headerTone : 'ice';
    const actionLabel =
        demoLabel || (launcher ? launcher.defaultLabel : 'Explore Repo');
    const primaryLinkClass = launcher
        ? launcher.buttonClass
        : DEFAULT_LINK_CLASS;
    const githubLinkClass =
        'bevel-btn py-2 px-3 rounded text-xs font-mono font-semibold ' +
        'flex items-center gap-1.5' +
        (demoUrl ? '' : ' flex-1 justify-center');
    const githubLabel = project.githubLabel ||
        (demoUrl ? 'Code' : 'Review the Code');

    // Toggles visibility of the architecture highlights specification panel
    const toggleHighlights = () => {
        setShowHighlights((prev) => !prev);
    };

    // Opens interactive demos in a centered dedicated browser window
    const handlePrimaryAction = (event) => {
        if (launcher) {
            openInNewWindow(
                event,
                demoUrl,
                demoWindowName,
                demoWindowOptions
            );
        }
    };

    return (
        <article className="flex">
            <PortalWindow
                titlePath={`proj://${id}`}
                rightLabel={stats || 'Project'}
                tone={headerTone}
                className="portal-window-hover w-full flex flex-col"
                bodyClassName="p-5 flex flex-col justify-between flex-1"
            >
                <div>
                    {featured && (
                        <div className="mb-2.5">
                            <span
                                className="inline-flex items-center gap-1
                                    font-mono text-[11px] font-semibold px-2
                                    py-0.5 rounded-sm bg-amber-50
                                    text-amber-800 border border-amber-300"
                            >
                                <Star className="w-3 h-3" />
                                <span>Featured</span>
                            </span>
                        </div>
                    )}

                    <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                        {title}
                    </h3>

                    <p
                        className="mt-2.5 text-sm text-slate-700
                            leading-relaxed"
                    >
                        {description}
                    </p>

                    {highlights && highlights.length > 0 && (
                        <div className="mt-4">
                            <button
                                type="button"
                                onClick={toggleHighlights}
                                className="text-xs font-mono font-semibold
                                    text-blue-700 hover:text-blue-900 flex
                                    items-center gap-1.5 py-1
                                    transition-colors"
                                aria-expanded={showHighlights}
                            >
                                <span>
                                    {showHighlights
                                        ? 'Hide Key Highlights'
                                        : 'View Architecture & Highlights'}
                                </span>
                                {showHighlights ? (
                                    <ChevronUp className="w-3.5 h-3.5" />
                                ) : (
                                    <ChevronDown className="w-3.5 h-3.5" />
                                )}
                            </button>

                            {showHighlights && (
                                <ul
                                    className="mt-2.5 space-y-2 border
                                        border-slate-300 rounded bg-slate-50
                                        p-3 text-xs text-slate-700"
                                >
                                    {highlights.map((item, idx) => (
                                        <li
                                            key={idx}
                                            className="flex items-start gap-2"
                                        >
                                            <CheckCircle2
                                                className="w-3.5 h-3.5
                                                    text-emerald-700 mt-0.5
                                                    flex-shrink-0"
                                            />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    )}
                </div>

                <div className="mt-5">
                    <div className="flex flex-wrap gap-1.5 mb-5">
                        {tags.map((tag) => (
                            <span
                                key={tag}
                                className="portal-chip font-mono text-[11px]
                                    px-2 py-0.5 rounded-sm"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    <div
                        className="flex items-center gap-2.5 pt-3 border-t
                            border-slate-200"
                    >
                        {demoUrl && (
                            <a
                                href={demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={handlePrimaryAction}
                                className={primaryLinkClass}
                            >
                                {LauncherIcon ? (
                                    <>
                                        <LauncherIcon className="w-3.5 h-3.5" />
                                        <span>{actionLabel}</span>
                                    </>
                                ) : (
                                    <>
                                        <span>{actionLabel}</span>
                                        <ExternalLink className="w-3.5 h-3.5" />
                                    </>
                                )}
                            </a>
                        )}
                        {githubUrl && (
                            <a
                                href={githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={githubLinkClass}
                                aria-label={`Source code for ${title}`}
                            >
                                <GithubIcon className="w-3.5 h-3.5" />
                                <span>{githubLabel}</span>
                            </a>
                        )}
                    </div>
                </div>
            </PortalWindow>
        </article>
    );
}
