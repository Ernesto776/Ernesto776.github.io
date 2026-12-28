/*
 * Main application component orchestrating the Dev Portal layout.
 */
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectShowcase from './components/ProjectShowcase';
import SkillsSection from './components/SkillsSection';
import Footer from './components/Footer';

// Top-level application layout on the 2000s engineering grid canvas
export default function App() {
    return (
        <div className="min-h-screen text-slate-900 flex flex-col">
            <Navbar />
            <main className="flex-grow">
                <Hero />
                <ProjectShowcase />
                <SkillsSection />
            </main>
            <Footer />
        </div>
    );
}
