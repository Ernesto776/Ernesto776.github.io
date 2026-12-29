/*
 * Reusable Frutiger Aero portal window chrome component.
 * Renders crisp bordered frames with split-horizon glossy titlebars.
 */
import React from 'react';

const AERO_TONES = {
    sky: {
        barClass: 'aero-bar-sky',
        jewelClass: 'bg-sky-200',
        pillClass: 'bg-sky-950/35 border-white/40 text-white'
    },
    aqua: {
        barClass: 'aero-bar-aqua',
        jewelClass: 'bg-cyan-100',
        pillClass: 'bg-cyan-950/35 border-white/40 text-white'
    },
    emerald: {
        barClass: 'aero-bar-emerald',
        jewelClass: 'bg-emerald-200',
        pillClass: 'bg-emerald-950/35 border-white/40 text-white'
    },
    amber: {
        barClass: 'aero-bar-amber',
        jewelClass: 'bg-amber-100',
        pillClass: 'bg-amber-950/35 border-white/40 text-white'
    },
    ice: {
        barClass: 'aero-bar-ice',
        jewelClass: 'bg-sky-500',
        pillClass: 'bg-white/80 border-sky-300 text-slate-800'
    }
};

// Renders a structured windowed container with Frutiger Aero header bar
export default function PortalWindow({
        titlePath,
        rightLabel = null,
        tone,
        active = false,
        className = '',
        bodyClassName = 'p-5',
        id,
        children
}) {
    const resolvedTone = tone || (active ? 'sky' : 'ice');
    const style = AERO_TONES[resolvedTone] || AERO_TONES.ice;

    return (
        <div id={id} className={`portal-window overflow-hidden ${className}`}>
            <div
                className={`aero-bar ${style.barClass} px-3.5 py-2 flex
                    items-center justify-between gap-3 select-none`}
            >
                <div className="flex items-center gap-2 min-w-0">
                    <span
                        className={`aero-jewel ${style.jewelClass}`}
                        aria-hidden="true"
                    />
                    <span className="font-mono text-xs font-semibold truncate">
                        {titlePath}
                    </span>
                </div>

                {rightLabel && (
                    <span
                        className={`aero-pill font-mono text-[11px] px-2.5
                            py-0.5 border flex-shrink-0 ${style.pillClass}`}
                    >
                        {rightLabel}
                    </span>
                )}
            </div>

            <div className={bodyClassName}>{children}</div>
        </div>
    );
}
