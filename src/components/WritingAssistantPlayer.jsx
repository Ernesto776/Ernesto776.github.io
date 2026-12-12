/*
 * Dedicated showcase wrapper for the Microsoft Word Writing Assistant.
 * Delegates layout, availability checks, and controls to EmbedDemoShell.
 */
import React from 'react';
import { FileCheck2 } from 'lucide-react';
import EmbedDemoShell from './EmbedDemoShell';
import { WRITING_ASSISTANT_CONFIG } from '../data/projectsData';

// Renders the Writing Assistant browser showcase inside the shared demo shell
export default function WritingAssistantPlayer() {
    return (
        <EmbedDemoShell
            config={WRITING_ASSISTANT_CONFIG}
            icon={FileCheck2}
            stageClassName="w-full max-w-7xl h-full"
            stageBgClass="bg-slate-50"
            controlsTitle="Tips:"
            preventGameKeyScroll={false}
        />
    );
}
