/*
 * Unit and component tests for ProjectCard component.
 */
import React from 'react';
import {
    describe,
    it,
    expect,
    vi,
    afterEach
} from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ProjectCard from '../src/components/ProjectCard';

describe('ProjectCard Component', () => {
    const mockProject = {
        id: 'test-project',
        title: 'Innovative App',
        description: 'An advanced test project for unit verification.',
        tags: ['React', 'Vite', 'Vitest'],
        highlights: [
            'Modular micro-architecture',
            'Full end-to-end test suite'
        ],
        demoUrl: 'https://example.com/demo',
        githubUrl: 'https://github.com/example/repo',
        featured: true,
        stats: 'Active'
    };

    let openSpy;

    afterEach(() => {
        if (openSpy) {
            openSpy.mockRestore();
            openSpy = undefined;
        }
    });

    it('renders project title and description', () => {
        render(<ProjectCard project={mockProject} />);
        expect(screen.getByText('Innovative App')).toBeInTheDocument();
        expect(
            screen.getByText('An advanced test project for unit verification.')
        ).toBeInTheDocument();
    });

    it('renders tags and badges correctly', () => {
        render(<ProjectCard project={mockProject} />);
        expect(screen.getByText('React')).toBeInTheDocument();
        expect(screen.getByText('Vitest')).toBeInTheDocument();
        expect(screen.getByText('Featured')).toBeInTheDocument();
        expect(screen.getByText('Active')).toBeInTheDocument();
    });

    it('toggles architecture highlights on button click', () => {
        render(<ProjectCard project={mockProject} />);
        const toggleBtn = screen.getByText('View Architecture & Highlights');
        expect(toggleBtn).toBeInTheDocument();

        // Highlights initially not in the document
        expect(
            screen.queryByText('Modular micro-architecture')
        ).not.toBeInTheDocument();

        // Click to expand
        fireEvent.click(toggleBtn);
        expect(
            screen.getByText('Modular micro-architecture')
        ).toBeInTheDocument();
        expect(screen.getByText('Hide Key Highlights')).toBeInTheDocument();

        // Click to collapse
        fireEvent.click(screen.getByText('Hide Key Highlights'));
        expect(
            screen.queryByText('Modular micro-architecture')
        ).not.toBeInTheDocument();
    });

    it('contains correct external links for demo and code', () => {
        render(<ProjectCard project={mockProject} />);
        const demoLink = screen.getByText('Explore Repo').closest('a');
        const codeLink = screen
            .getByLabelText('Source code for Innovative App');

        expect(demoLink).toHaveAttribute('href', 'https://example.com/demo');
        expect(demoLink).toHaveAttribute('target', '_blank');
        expect(codeLink).toHaveAttribute(
            'href',
            'https://github.com/example/repo'
        );
        expect(codeLink).not.toHaveClass('flex-1');
    });

    it('renders full-width GitHub link when demoUrl is omitted', () => {
        const repoOnlyProject = {
            ...mockProject,
            id: 'portfolio-test',
            title: 'Dev Portal Portfolio',
            demoUrl: undefined
        };

        render(<ProjectCard project={repoOnlyProject} />);

        expect(screen.queryByText('Explore Repo')).not.toBeInTheDocument();

        const links = screen.getAllByRole('link');
        expect(links).toHaveLength(1);

        const codeLink = screen.getByLabelText(
            'Source code for Dev Portal Portfolio'
        );
        expect(codeLink).toHaveAttribute(
            'href',
            'https://github.com/example/repo'
        );
        expect(codeLink).toHaveClass('flex-1', 'justify-center');
    });

    it('renders Play Game CTA and opens a new window for game demos', () => {
        const mockPopup = { opener: window, focus: vi.fn() };
        openSpy = vi.spyOn(window, 'open').mockReturnValue(mockPopup);

        const gameProject = {
            ...mockProject,
            id: 'try-harder-test',
            demoUrl: './play-try-harder.html',
            demoLabel: 'Play Game',
            demoType: 'game',
            demoWindowName: 'TryHarderGameWindow'
        };

        render(<ProjectCard project={gameProject} />);
        const playLink = screen.getByText('Play Game').closest('a');

        expect(playLink).toHaveAttribute('href', './play-try-harder.html');
        expect(playLink).toHaveAttribute('target', '_blank');

        fireEvent.click(playLink);
        expect(openSpy).toHaveBeenCalledWith(
            './play-try-harder.html',
            'TryHarderGameWindow',
            expect.stringContaining('resizable=yes')
        );
        expect(mockPopup.focus).toHaveBeenCalledTimes(1);
    });

    it('renders Try Interactive Demo CTA and custom popup size', () => {
        const mockPopup = { opener: window, focus: vi.fn() };
        openSpy = vi.spyOn(window, 'open').mockReturnValue(mockPopup);

        const interactiveProject = {
            ...mockProject,
            id: 'writing-assistant-test',
            demoUrl: './play-writing-assistant.html',
            demoLabel: 'Try Interactive Demo',
            demoType: 'interactive',
            demoWindowName: 'WritingAssistantDemoWindow',
            demoWindowOptions: { width: 1240, height: 820 }
        };

        render(<ProjectCard project={interactiveProject} />);
        const demoLink = screen
            .getByText('Try Interactive Demo')
            .closest('a');

        expect(demoLink).toHaveAttribute(
            'href',
            './play-writing-assistant.html'
        );
        expect(demoLink).toHaveAttribute('target', '_blank');

        fireEvent.click(demoLink);
        expect(openSpy).toHaveBeenCalledWith(
            './play-writing-assistant.html',
            'WritingAssistantDemoWindow',
            expect.stringContaining('width=1240,height=820')
        );
        expect(mockPopup.focus).toHaveBeenCalledTimes(1);
    });

    it('renders Launch Live App CTA for external hosted demos', () => {
        const mockPopup = { opener: window, focus: vi.fn() };
        openSpy = vi.spyOn(window, 'open').mockReturnValue(mockPopup);

        const externalProject = {
            ...mockProject,
            id: 'internship-scraper-test',
            demoUrl: 'https://internship-scraper.streamlit.app/',
            demoLabel: 'Launch Live App',
            demoType: 'external',
            demoWindowName: 'InternshipTrackerDemoWindow',
            demoWindowOptions: { width: 1280, height: 840 }
        };

        render(<ProjectCard project={externalProject} />);
        const launchLink = screen.getByText('Launch Live App').closest('a');

        expect(launchLink).toHaveAttribute(
            'href',
            'https://internship-scraper.streamlit.app/'
        );
        expect(launchLink).toHaveAttribute('target', '_blank');

        fireEvent.click(launchLink);
        expect(openSpy).toHaveBeenCalledWith(
            'https://internship-scraper.streamlit.app/',
            'InternshipTrackerDemoWindow',
            expect.stringContaining('width=1280,height=840')
        );
        expect(mockPopup.focus).toHaveBeenCalledTimes(1);
    });

    it('renders Review the Code when demoUrl is omitted', () => {
        const codeOnlyProject = {
            ...mockProject,
            id: 'code-only-test',
            demoUrl: undefined
        };

        render(<ProjectCard project={codeOnlyProject} />);
        const codeLink = screen.getByText('Review the Code').closest('a');

        expect(codeLink).toHaveAttribute(
            'href',
            'https://github.com/example/repo'
        );
        expect(codeLink).toHaveClass('flex-1', 'justify-center');
    });
});
