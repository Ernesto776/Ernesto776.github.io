/*
 * Reusable Early-2000s portal window chrome component.
 * Renders crisp bordered frames with monospace titlebars and controls.
 */
import React from 'react';

const WINDOW_GLYPHS = ['_', '□', '×'];

// Renders a structured windowed container with optional active cobalt bar
export default function PortalWindow({
        titlePath,
        rightLabel = null,
        active = false,
        showControls = true,
        className = '',
        bodyClassName = 'p-5',
        id,
        children
}) {
    const titlebarClass = active
        ? 'portal-titlebar-active'
        : 'portal-titlebar';

    return (
        <div id={id} className={`portal-window overflow-hidden ${className}`}>
            <div
                className={`${titlebarClass} px-3.5 py-2 flex items-center
                    justify-between gap-3 select-none`}
            >
                <div className="flex items-center gap-2 min-w-0">
                    <span
                        className={`inline-block w-2 h-2 rounded-xs
                            flex-shrink-0 ${
                                active ? 'bg-amber-300' : 'bg-blue-600'
                            }`}
                        aria-hidden="true"
                    />
                    <span className="font-mono text-xs font-semibold truncate">
                        {titlePath}
                    </span>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                    {rightLabel && (
                        <span
                            className={`font-mono text-[11px] px-2 py-0.5
                                rounded-sm border ${
                                    active
                                        ? 'bg-blue-900/50 border-blue-300/40 ' +
                                            'text-blue-100'
                                        : 'bg-white border-slate-300 ' +
                                            'text-slate-700'
                                }`}
                        >
                            {rightLabel}
                        </span>
                    )}

                    {showControls && (
                        <div
                            className="hidden sm:flex items-center gap-1"
                            aria-hidden="true"
                        >
                            {WINDOW_GLYPHS.map((glyph) => (
                                <span
                                    key={glyph}
                                    className="portal-chrome-pip"
                                >
                                    {glyph}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div className={bodyClassName}>{children}</div>
        </div>
    );
}
