/*
 * Reusable portal window wrapper for embedded interactive demos and games.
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

// Renders portal toolbar, centered demo stage iframe, and controls footer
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
        <div className="h-screen w-screen flex flex-col overflow-hidden
            text-slate-900">
            {/* Header toolbar */}
            <header className="px-4 pt-3 pb-2">
                <div
                    className="max-w-7xl mx-auto portal-window overflow-hidden"
                >
                    <div
                        className="portal-titlebar-active px-4 py-2 flex
                            flex-wrap items-center justify-between gap-3"
                    >
                        <div className="flex items-center gap-2.5">
                            <span
                                className="p-1 rounded bg-white/15 border
                                    border-white/30 text-white"
                            >
                                {HeaderIcon && (
                                    <HeaderIcon className="w-4 h-4" />
                                )}
                            </span>
                            <h1 className="text-sm sm:text-base font-bold">
                                {config.title}
                            </h1>
                            <span
                                className="font-mono text-[11px] px-2 py-0.5
                                    rounded-sm bg-blue-950/50 border
                                    border-blue-200/30 text-blue-100"
                            >
                                {badgeText}
                            </span>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={handleReload}
                                disabled={!isReady}
                                className="bevel-btn px-3 py-1 rounded text-xs
                                    font-mono font-semibold disabled:opacity-50
                                    disabled:cursor-not-allowed flex
                                    items-center gap-1.5"
                                aria-label={reloadAriaLabel}
                            >
                                <RotateCcw className="w-3.5 h-3.5" />
                                <span>Reload</span>
                            </button>

                            <button
                                type="button"
                                onClick={handleToggleFullscreen}
                                disabled={!isReady}
                                className="bevel-btn px-3 py-1 rounded text-xs
                                    font-mono font-semibold disabled:opacity-50
                                    disabled:cursor-not-allowed flex
                                    items-center gap-1.5"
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
                                className="bevel-btn px-3 py-1 rounded text-xs
                                    font-mono font-semibold flex items-center
                                    gap-1.5"
                            >
                                <ArrowLeft className="w-3.5 h-3.5" />
                                <span>Portfolio</span>
                            </a>
                        </div>
                    </div>
                </div>
            </header>

            {/* Centered responsive stage */}
            <main
                className="flex-1 flex items-center justify-center px-4 py-1
                    min-h-0"
            >
                <div
                    ref={stageRef}
                    className={`${stageClassName} portal-window overflow-hidden
                        relative ${stageBgClass} flex items-center
                        justify-center`}
                >
                    {status === 'checking' && (
                        <div
                            className="w-full h-full bg-white flex flex-col
                                items-center justify-center text-center p-6"
                        >
                            <div
                                className="w-8 h-8 border-2 border-blue-700
                                    border-t-transparent rounded-full
                                    animate-spin mb-3"
                            />
                            <p className="text-sm font-mono text-slate-700">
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
                            className="w-full h-full bg-white flex items-center
                                justify-center p-6"
                        >
                            <div className="max-w-md text-center space-y-4">
                                <div
                                    className="w-12 h-12 rounded bg-amber-50
                                        border border-amber-400 text-amber-700
                                        flex items-center justify-center
                                        mx-auto"
                                >
                                    <AlertCircle className="w-6 h-6" />
                                </div>
                                <h2
                                    className="text-lg font-bold
                                        text-slate-900"
                                >
                                    {config.unavailableTitle}
                                </h2>
                                <p
                                    className="text-xs sm:text-sm
                                        text-slate-700"
                                >
                                    {config.unavailableMessage}
                                </p>
                                <div
                                    className="flex flex-wrap items-center
                                        justify-center gap-3 pt-1"
                                >
                                    <button
                                        type="button"
                                        onClick={checkAvailability}
                                        className="bevel-btn bevel-btn-primary
                                            px-4 py-2 rounded text-xs font-mono
                                            font-semibold"
                                    >
                                        Retry
                                    </button>
                                    <a
                                        href="./index.html"
                                        className="bevel-btn px-4 py-2 rounded
                                            text-xs font-mono font-semibold"
                                    >
                                        Back to Portfolio
                                    </a>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>

            {/* Footer legend */}
            <footer className="px-4 pt-2 pb-3">
                <div
                    className="max-w-7xl mx-auto portal-window px-4 py-2 flex
                        flex-wrap items-center justify-between gap-2 text-xs
                        text-slate-700"
                >
                    <div className="flex flex-wrap items-center gap-3">
                        <span
                            className="flex items-center gap-1.5 font-mono
                                font-semibold text-blue-700"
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
                                    className="portal-chip px-2 py-0.5
                                        rounded-sm font-mono text-[11px]
                                        font-medium"
                                >
                                    {item.keys}
                                </kbd>
                                <span className="text-slate-600">
                                    {item.action}
                                </span>
                            </span>
                        ))}
                    </div>

                    <p className="text-[11px] font-mono text-slate-600">
                        {config.footerTip}
                    </p>
                </div>
            </footer>
        </div>
    );
}
