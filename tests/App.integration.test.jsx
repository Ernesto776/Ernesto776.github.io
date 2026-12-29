/*
 * Integration tests verifying portfolio filtering and game launcher flow.
 */
import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../src/App';

describe('Portfolio App Integration', () => {
    let openSpy;

    afterEach(() => {
        if (openSpy) {
            openSpy.mockRestore();
            openSpy = undefined;
        }
    });

    it('filters by Systems & Architecture and launches Try Harder', () => {
        const mockPopup = { opener: window, focus: vi.fn() };
        openSpy = vi.spyOn(window, 'open').mockReturnValue(mockPopup);

        render(<App />);

        fireEvent.click(screen.getByText('Systems & Architecture'));

        expect(
            screen.getByText('Try Harder Game Restoration & Port')
        ).toBeInTheDocument();
        expect(
            screen.queryByText('Automated Internship Tracker & Analytics')
        ).not.toBeInTheDocument();

        const playLink = screen.getByText('Play Game').closest('a');
        expect(playLink).toHaveAttribute('href', './play-try-harder.html');

        fireEvent.click(playLink);
        expect(openSpy).toHaveBeenCalledWith(
            './play-try-harder.html',
            'TryHarderGameWindow',
            expect.stringContaining('width=1120,height=740')
        );
    });

    it('launches Writing Assistant demo from Systems & Architecture', () => {
        const mockPopup = { opener: window, focus: vi.fn() };
        openSpy = vi.spyOn(window, 'open').mockReturnValue(mockPopup);

        render(<App />);

        fireEvent.click(screen.getByText('Systems & Architecture'));

        expect(
            screen.getByText('Microsoft Word Grammar and Context Add-On')
        ).toBeInTheDocument();

        const demoLink = screen
            .getByText('Try Interactive Demo')
            .closest('a');
        expect(demoLink).toHaveAttribute(
            'href',
            './play-writing-assistant.html'
        );

        fireEvent.click(demoLink);
        expect(openSpy).toHaveBeenCalledWith(
            './play-writing-assistant.html',
            'WritingAssistantDemoWindow',
            expect.stringContaining('width=1240,height=820')
        );
    });

    it('launches Internship Tracker live app from Tools filter', () => {
        const mockPopup = { opener: window, focus: vi.fn() };
        openSpy = vi.spyOn(window, 'open').mockReturnValue(mockPopup);

        render(<App />);

        fireEvent.click(screen.getByText('Tools & Automation'));

        expect(
            screen.getByText('Automated Internship Tracker & Analytics')
        ).toBeInTheDocument();

        const launchLink = screen.getByText('Launch Live App').closest('a');
        expect(launchLink).toHaveAttribute(
            'href',
            'https://internship-scraper.streamlit.app/'
        );

        fireEvent.click(launchLink);
        expect(openSpy).toHaveBeenCalledWith(
            'https://internship-scraper.streamlit.app/',
            'InternshipTrackerDemoWindow',
            expect.stringContaining('width=1280,height=840')
        );
    });

    it('renders About directory window and authentic contact info', () => {
        render(<App />);

        expect(screen.getByText('C:\\Ernesto\\about.txt')).toBeInTheDocument();
        expect(screen.getByLabelText('Email Contact')).toHaveAttribute(
            'href',
            'mailto:galianaernesto@gmail.com'
        );
    });

    it('expands one card highlights without stretching sibling cards', () => {
        const { container } = render(<App />);

        const grid = container.querySelector('#projects .grid');
        expect(grid).toHaveClass('items-start');

        const articles = container.querySelectorAll('#projects article');
        expect(articles.length).toBeGreaterThan(1);
        articles.forEach((article) => {
            expect(article).not.toHaveClass('h-full');
        });

        const toggleButtons = screen.getAllByText(
            'View Architecture & Highlights'
        );
        expect(toggleButtons.length).toBeGreaterThan(1);

        fireEvent.click(toggleButtons[0]);

        expect(toggleButtons[0].closest('button')).toHaveAttribute(
            'aria-expanded',
            'true'
        );
        expect(toggleButtons[1].closest('button')).toHaveAttribute(
            'aria-expanded',
            'false'
        );
    });

    it('renders only the GitHub link on the Dev Portal Portfolio card', () => {
        render(<App />);

        const portfolioHeading = screen.getByText('Dev Portal Portfolio');
        const portfolioCard = portfolioHeading.closest('article');
        expect(portfolioCard).not.toBeNull();

        const cardLinks = portfolioCard.querySelectorAll('a');
        expect(cardLinks).toHaveLength(1);

        const codeLink = cardLinks[0];
        expect(codeLink).toHaveAttribute(
            'href',
            'https://github.com/Ernesto776/Ernesto776.github.io'
        );
        expect(codeLink).toHaveClass('flex-1', 'justify-center');
        expect(codeLink.textContent).toContain('Review the Code');
        expect(
            screen.queryByText('Explore Repo')
        ).not.toBeInTheDocument();
    });
});
