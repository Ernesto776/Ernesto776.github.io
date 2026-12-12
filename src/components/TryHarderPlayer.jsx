/*
 * Dedicated arcade player wrapper for Try Harder HTML5 build.
 * Delegates layout, availability checks, and controls to EmbedDemoShell.
 */
import React from 'react';
import { Gamepad2 } from 'lucide-react';
import EmbedDemoShell from './EmbedDemoShell';
import { TRY_HARDER_CONFIG } from '../data/projectsData';

// Renders the Try Harder HTML5 game inside the shared arcade demo shell
export default function TryHarderPlayer() {
    return (
        <EmbedDemoShell
            config={TRY_HARDER_CONFIG}
            icon={Gamepad2}
            stageClassName={
                'w-full max-w-[min(1280px,calc((100vh-148px)*16/9))] ' +
                'aspect-video'
            }
            stageBgClass="bg-black"
            controlsTitle="Controls:"
            preventGameKeyScroll={true}
        />
    );
}
