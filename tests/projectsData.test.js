/*
 * Unit tests validating schema and integrity of projectsData.
 */
import { describe, it, expect } from 'vitest';
import {
    PROJECTS,
    CATEGORIES,
    SKILL_CATEGORIES,
    TRY_HARDER_CONFIG,
    WRITING_ASSISTANT_CONFIG,
    INTERNSHIP_TRACKER_CONFIG
} from '../src/data/projectsData';

describe('projectsData Integrity', () => {
    it('has non-empty project list and categories', () => {
        expect(PROJECTS.length).toBeGreaterThan(0);
        expect(CATEGORIES.length).toBeGreaterThan(0);
        expect(SKILL_CATEGORIES.length).toBeGreaterThan(0);
    });

    it('ensures each project has required fields with valid types', () => {
        PROJECTS.forEach((project) => {
            expect(project.id).toBeTruthy();
            expect(typeof project.title).toBe('string');
            expect(typeof project.description).toBe('string');
            expect(Array.isArray(project.tags)).toBe(true);
            expect(project.tags.length).toBeGreaterThan(0);
            expect(typeof project.category).toBe('string');
            expect(typeof project.githubUrl).toBe('string');
        });
    });

    it('ensures all project categories exist in CATEGORIES list', () => {
        const validCategoryIds = CATEGORIES.map((c) => c.id);
        PROJECTS.forEach((project) => {
            expect(validCategoryIds).toContain(project.category);
        });
    });

    it('ensures each skill category has title and non-empty list', () => {
        SKILL_CATEGORIES.forEach((cat) => {
            expect(cat.title).toBeTruthy();
            expect(Array.isArray(cat.skills)).toBe(true);
            expect(cat.skills.length).toBeGreaterThan(0);
        });
    });

    it('configures Try Harder with playable HTML5 arcade settings', () => {
        expect(TRY_HARDER_CONFIG.playerUrl).toBe('./play-try-harder.html');
        expect(TRY_HARDER_CONFIG.embedUrl).toBe(
            './games/try-harder/index.html'
        );
        expect(TRY_HARDER_CONFIG.branch).toBe('main');
        expect(TRY_HARDER_CONFIG.controls.length).toBeGreaterThan(0);

        const tryHarder = PROJECTS.find(
            (proj) => proj.id === 'try-harder-restoration-project'
        );
        expect(tryHarder).toBeDefined();
        expect(tryHarder.demoType).toBe('game');
        expect(tryHarder.demoLabel).toBe('Play Game');
        expect(tryHarder.demoUrl).toBe('./play-try-harder.html');
    });

    it('configures Writing Assistant with interactive demo settings', () => {
        expect(WRITING_ASSISTANT_CONFIG.playerUrl).toBe(
            './play-writing-assistant.html'
        );
        expect(WRITING_ASSISTANT_CONFIG.embedUrl).toBe(
            './demos/writing-assistant/index.html'
        );
        expect(WRITING_ASSISTANT_CONFIG.branch).toBe('main');
        expect(WRITING_ASSISTANT_CONFIG.controls.length).toBeGreaterThan(0);

        const writingApp = PROJECTS.find(
            (proj) => proj.id === 'microsoft-grammar-spellcheck'
        );
        expect(writingApp).toBeDefined();
        expect(writingApp.demoType).toBe('interactive');
        expect(writingApp.demoLabel).toBe('Try Interactive Demo');
        expect(writingApp.demoUrl).toBe('./play-writing-assistant.html');
        expect(writingApp.demoWindowOptions).toEqual({
            width: 1240,
            height: 820
        });
    });

    it('configures Internship Tracker with live Streamlit URL', () => {
        expect(INTERNSHIP_TRACKER_CONFIG.liveUrl).toBe(
            'https://internship-scraper.streamlit.app/'
        );
        expect(INTERNSHIP_TRACKER_CONFIG.repoUrl).toBe(
            'https://github.com/Ernesto776/Internship-scraper'
        );

        const scraper = PROJECTS.find(
            (proj) => proj.id === 'internship-scraper'
        );
        expect(scraper).toBeDefined();
        expect(scraper.demoType).toBe('external');
        expect(scraper.demoLabel).toBe('Launch Live App');
        expect(scraper.demoUrl).toBe(
            'https://internship-scraper.streamlit.app/'
        );
        expect(scraper.demoWindowOptions).toEqual({
            width: 1280,
            height: 840
        });
    });

    it('describes the portfolio project with current Dev Portal info', () => {
        const portfolio = PROJECTS.find(
            (proj) => proj.id === 'portfolio-v1'
        );
        expect(portfolio).toBeDefined();
        expect(portfolio.title).toBe('Dev Portal Portfolio');
        expect(portfolio.githubUrl).toBe(
            'https://github.com/Ernesto776/Ernesto776.github.io'
        );
        expect(portfolio.description).not.toMatch(/glass/i);
        expect(
            portfolio.highlights.some((h) => /glassmorphic/i.test(h))
        ).toBe(false);
    });

    it('includes updated featured repository stack without duplicates', () => {
        const allSkills = SKILL_CATEGORIES.flatMap((cat) => cat.skills);
        const expected = [
            'C++',
            'Lime',
            'Pandas',
            'Plotly',
            'BeautifulSoup4',
            'LanguageTool',
            'Webpack',
            'Streamlit Cloud',
            'GitHub Pages',
            'Android SDK / NDK',
            'Docker'
        ];

        expected.forEach((skill) => {
            expect(allSkills).toContain(skill);
        });

        SKILL_CATEGORIES.forEach((cat) => {
            const unique = new Set(cat.skills);
            expect(unique.size).toBe(cat.skills.length);
        });
    });
});
