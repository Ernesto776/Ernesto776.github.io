/*
 * Reusable glassmorphic wrapper for embedded interactive demos and games.
 * Probes build availability, manages reload/fullscreen, and renders controls.
 */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
    AlertCircle,
    ArrowLeft,
    Keyboard,
    Maximize2,
    Minimize2,
    RotateCcw
} from 'lucide-react';

// Probes whether the compiled demo HTML entrypoint is served cleanly
async function probeBuildStatus(embedUrl) {
    try {
        const response = await fetch(embedUrl, {
            method: 'HEAD',
            cache: 'no-store'
        });

        if (!response.ok) {
            return 'unavailable';
        }

        const rawType = response.headers
            ? response.headers.get('content-type') || ''
            : '';
        const contentType = rawType.toLowerCase();
        const isHtml = contentType === '' || contentType.includes('text/html');

        return isHtml ? 'ready' : 'unavailable';
    } catch {
        return 'unavailable';
    }
}

// Renders header toolbar, centered demo stage iframe, and footer bar
export default function EmbedDemoShell({
        config,
        icon: HeaderIcon,
        stageClassName,
        stageBgClass = 'bg-black',
        controlsTitle = 'Controls:',
        preventGameKeyScroll = false
}) {
    const [status, setStatus] = useState('checking');
    const [reloadKey, setReloadKey] = useState(0);
    const [isFullscreen, setIsFullscreen] = useState(false);

    const stageRef = useRef(null);
    const iframeRef = useRef(null);
    const mountedRef = useRef(true);

    // Checks availability of the compiled bundle and updates view state
    const checkAvailability = useCallback(async () => {
        setStatus('checking');
        const nextStatus = await probeBuildStatus(config.embedUrl);
        if (mountedRef.current) {
            setStatus(nextStatus);
        }
    }, [config.embedUrl]);

    useEffect(() => {
        mountedRef.current = true;
        checkAvailability();

        return () => {
            mountedRef.current = false;
        };
    }, [checkAvailability]);

    useEffect(() => {
        // Syncs local fullscreen state when browser fullscreen changes
        const handleFullscreenChange = () => {
            setIsFullscreen(Boolean(document.fullscreenElement));
        };

        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => {
            document.removeEventListener(
                'fullscreenchange',
                handleFullscreenChange
            );
        };
    }, []);

    useEffect(() => {
        if (status !== 'ready' || !preventGameKeyScroll) {
            return undefined;
        }

        // Prevents page scroll when pressing game control keys
        const handleKeyDown = (event) => {
            const isGameKey =
                event.code === 'Space' ||
                event.key === ' ' ||
                event.key === 'ArrowUp' ||
                event.key === 'ArrowDown';

            if (isGameKey) {
                event.preventDefault();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [status, preventGameKeyScroll]);

    // Moves keyboard focus into the embedded demo iframe
    const focusDemo = () => {
        if (iframeRef.current) {
            iframeRef.current.focus();
            try {
                iframeRef.current.contentWindow?.focus();
            } catch {
                // Ignore cross-frame focus restrictions
            }
        }
    };

    // Reloads the embedded demo iframe cleanly
    const handleReload = () => {
        setReloadKey((prev) => prev + 1);
    };

    // Toggles native browser fullscreen on the demo stage
    const handleToggleFullscreen = async () => {
        try {
            if (document.fullscreenElement) {
                await document.exitFullscreen();
            } else if (stageRef.current?.requestFullscreen) {
                await stageRef.current.requestFullscreen();
            }
        } catch {
            // Ignore fullscreen API rejection when blocked by browser
        }
    };

    const isReady = status === 'ready';
    const badgeText = config.badgeLabel || `HTML5 • ${config.branch} branch`;
    const reloadAriaLabel = config.reloadAriaLabel || 'Reload demo';

    return (
        <div
            className="h-screen w-screen flex flex-col overflow-hidden
                relative text-slate-100"
        >
            {/* Ambient background glowing orbs */}
            <div
                className="glow-orb w-80 h-80 bg-indigo-600/20 top-4 left-8"
                aria-hidden="true"
            />
            <div
                className="glow-orb w-96 h-96 bg-purple-600/15
                    bottom-8 right-8"
                aria-hidden="true"
            />

            {/* Header toolbar */}
            <header className="relative z-10 px-4 pt-3 pb-2">
                <div
                    className="max-w-7xl mx-auto glass-panel rounded-2xl
                        px-4 py-2.5 flex flex-wrap items-center
                        justify-between gap-3"
                >
                    <div className="flex items-center gap-3">
                        <div
                            className="p-1.5 rounded-lg bg-indigo-600/30
                                border border-indigo-400/30 text-indigo-300"
                        >
                            {HeaderIcon && <HeaderIcon className="w-4 h-4" />}
                        </div>
                        <h1 className="text-base sm:text-lg font-bold">
                            {config.title}
                        </h1>
                        <span
                            className="glass-pill text-xs px-2.5 py-0.5
                                rounded-full text-indigo-300"
                        >
                            {badgeText}
                        </span>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={handleReload}
                            disabled={!isReady}
                            className="glass-pill px-3 py-1.5 rounded-xl
                                text-xs font-medium text-slate-200
                                hover:text-white hover:border-indigo-400/50
                                disabled:opacity-40 disabled:cursor-not-allowed
                                flex items-center gap-1.5 transition-all"
                            aria-label={reloadAriaLabel}
                        >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Reload</span>
                        </button>

                        <button
                            type="button"
                            onClick={handleToggleFullscreen}
                            disabled={!isReady}
                            className="glass-pill px-3 py-1.5 rounded-xl
                                text-xs font-medium text-slate-200
                                hover:text-white hover:border-indigo-400/50
                                disabled:opacity-40 disabled:cursor-not-allowed
                                flex items-center gap-1.5 transition-all"
                            aria-label={
                                isFullscreen
                                    ? 'Exit fullscreen'
                                    : 'Enter fullscreen'
                            }
                        >
                            {isFullscreen ? (
                                <Minimize2 className="w-3.5 h-3.5" />
                            ) : (
                                <Maximize2 className="w-3.5 h-3.5" />
                            )}
                            <span>
                                {isFullscreen ? 'Exit Full' : 'Fullscreen'}
                            </span>
                        </button>

                        <a
                            href="./index.html"
                            className="glass-pill px-3 py-1.5 rounded-xl
                                text-xs font-medium text-slate-200
                                hover:text-white hover:border-indigo-400/50
                                flex items-center gap-1.5 transition-all"
                        >
                            <ArrowLeft className="w-3.5 h-3.5" />
                            <span>Portfolio</span>
                        </a>
                    </div>
                </div>
            </header>

            {/* Centered responsive stage */}
            <main
                className="relative z-10 flex-1 flex items-center
                    justify-center px-4 py-1 min-h-0"
            >
                <div
                    ref={stageRef}
                    className={`${stageClassName} glass-panel rounded-2xl
                        overflow-hidden relative ${stageBgClass} flex
                        items-center justify-center`}
                >
                    {status === 'checking' && (
                        <div className="text-center p-6">
                            <div
                                className="w-8 h-8 border-2 border-indigo-400
                                    border-t-transparent rounded-full
                                    animate-spin mx-auto mb-3"
                            />
                            <p className="text-sm text-slate-300">
                                {config.loadingMessage}
                            </p>
                        </div>
                    )}

                    {status === 'ready' && (
                        <iframe
                            ref={iframeRef}
                            key={reloadKey}
                            src={config.embedUrl}
                            title={config.iframeTitle}
                            className={`w-full h-full border-0 block
                                ${stageBgClass}`}
                            allow="autoplay; fullscreen"
                            allowFullScreen
                            onLoad={focusDemo}
                        />
                    )}

                    {status === 'unavailable' && (
                        <div
                            className="max-w-md text-center p-6 space-y-4
                                bg-slate-950/90 rounded-2xl"
                        >
                            <div
                                className="w-12 h-12 rounded-2xl bg-amber-500/15
                                    border border-amber-400/30 text-amber-300
                                    flex items-center justify-center mx-auto"
                            >
                                <AlertCircle className="w-6 h-6" />
                            </div>
                            <h2 className="text-lg font-bold text-white">
                                {config.unavailableTitle}
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-300">
                                {config.unavailableMessage}
                            </p>
                            <div
                                className="flex flex-wrap items-center
                                    justify-center gap-3 pt-1"
                            >
                                <button
                                    type="button"
                                    onClick={checkAvailability}
                                    className="px-4 py-2 rounded-xl
                                        bg-indigo-600 hover:bg-indigo-500
                                        text-white text-xs font-medium
                                        transition-colors"
                                >
                                    Retry
                                </button>
                                <a
                                    href="./index.html"
                                    className="glass-pill px-4 py-2 rounded-xl
                                        text-xs font-medium text-slate-200
                                        hover:text-white transition-colors"
                                >
                                    Back to Portfolio
                                </a>
                            </div>
                        </div>
                    )}
                </div>
            </main>

            {/* Footer legend */}
            <footer className="relative z-10 px-4 pt-2 pb-3">
                <div
                    className="max-w-7xl mx-auto glass-panel rounded-2xl
                        px-4 py-2 flex flex-wrap items-center
                        justify-between gap-2 text-xs text-slate-300"
                >
                    <div className="flex flex-wrap items-center gap-3">
                        <span
                            className="flex items-center gap-1.5 font-medium
                                text-indigo-300"
                        >
                            <Keyboard className="w-3.5 h-3.5" />
                            <span>{controlsTitle}</span>
                        </span>
                        {config.controls.map((item) => (
                            <span
                                key={item.keys}
                                className="flex items-center gap-1.5"
                            >
                                <kbd
                                    className="glass-pill px-2 py-0.5 rounded
                                        text-slate-100 font-mono text-[11px]"
                                >
                                    {item.keys}
                                </kbd>
                                <span className="text-slate-400">
                                    {item.action}
                                </span>
                            </span>
                        ))}
                    </div>

                    <p className="text-[11px] text-slate-400">
                        {config.footerTip}
                    </p>
                </div>
            </footer>
        </div>
    );
}
