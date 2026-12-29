/*
 * Central data source for portfolio projects.
 * Single source of truth for all project metadata, demo links, and tags.
 */

export const CATEGORIES = [
    { id: 'all', label: 'All Projects' },
    { id: 'systems', label: 'Systems & Architecture' },
    { id: 'tools', label: 'Tools & Automation' },
    { id: 'web', label: 'Web Applications' }
];

export const TRY_HARDER_CONFIG = {
    title: 'Try Harder',
    branch: 'main',
    badgeLabel: 'HTML5 • main branch',
    playerUrl: './play-try-harder.html',
    embedUrl: './games/try-harder/index.html',
    iframeTitle: 'Try Harder HTML5 Game',
    reloadAriaLabel: 'Reload game',
    loadingMessage: 'Loading Try Harder HTML5 build...',
    unavailableTitle: 'HTML5 Game Build Unavailable',
    unavailableMessage:
        'The compiled HTML5 bundle could not be loaded. For local ' +
        'development, run the Lime HTML5 build in ' +
        'Try-Harder-restoration-project. For live GitHub Pages, configure ' +
        'TRY_HARDER_REPO_TOKEN in repository secrets.',
    footerTip:
        'Click the game once to enable sound; Chrome/Edge/Firefox ' +
        'recommended for OGG audio.',
    repoUrl: 'https://github.com/Ernesto776/Try-Harder-restoration-project',
    windowName: 'TryHarderGameWindow',
    controls: [
        { keys: 'Space / W / Up / Click', action: 'Jump & Double Jump' },
        { keys: 'Hold Jump', action: 'Glide (when unlocked)' },
        { keys: 'P / Esc', action: 'Pause Menu' }
    ]
};

export const WRITING_ASSISTANT_CONFIG = {
    title: 'Word Grammar & Context Add-On',
    branch: 'main',
    badgeLabel: 'React • main branch',
    playerUrl: './play-writing-assistant.html',
    embedUrl: './demos/writing-assistant/index.html',
    iframeTitle: 'Writing Assistant Interactive Showcase',
    reloadAriaLabel: 'Reload demo',
    loadingMessage: 'Loading Writing Assistant showcase...',
    unavailableTitle: 'Writing Assistant Showcase Unavailable',
    unavailableMessage:
        'The compiled Writing Assistant bundle could not be loaded. For ' +
        'local development, run npm run build in ' +
        'Microsoft-grammar-spellcheck/frontend. For live GitHub Pages, ' +
        'ensure WRITING_ASSISTANT_REPO_TOKEN (or TRY_HARDER_REPO_TOKEN) ' +
        'is configured in repository secrets.',
    footerTip:
        'Runs offline out-of-the-box with built-in sample essays, or ' +
        'connect a live FastAPI URL.',
    repoUrl: 'https://github.com/Ernesto776/Microsoft-grammar-spellcheck',
    windowName: 'WritingAssistantDemoWindow',
    windowOptions: { width: 1240, height: 820 },
    controls: [
        { keys: 'Sample Presets', action: 'Load Raw Essays Offline' },
        { keys: 'Click Underline', action: 'Jump to Issue Card' },
        { keys: 'Server Settings', action: 'Optional Live FastAPI URL' }
    ]
};

export const INTERNSHIP_TRACKER_CONFIG = {
    title: 'Automated Internship Tracker & Analytics',
    liveUrl: 'https://internship-scraper.streamlit.app/',
    repoUrl: 'https://github.com/Ernesto776/Internship-scraper',
    windowName: 'InternshipTrackerDemoWindow',
    windowOptions: { width: 1280, height: 840 }
};

export const PROJECTS = [
    {
        id: 'microsoft-grammar-spellcheck',
        title: 'Microsoft Word Grammar and Context Add-On',
        description:
            'A Microsoft Word taskpane copilot built with ' +
            'React, Fluent UI, and Office.js, backed by a FastAPI backend. ' +
            'Features live in-document cursor navigation, one-click text ' +
            'replacements, APA/MLA citation preservation, and vocabulary ' +
            'profiling via Damerau-Levenshtein distance.',
        category: 'systems',
        tags: [
            'React',
            'TypeScript',
            'Office.js',
            'Fluent UI',
            'FastAPI',
            'Python',
            'Docker'
        ],
        highlights: [
            'Interactive browser showcase synced directly from the main ' +
                'branch via CI/CD with offline sample essays.',
            'Deep Word.js document integration: reads active document text, ' +
                'auto-locates sentences, and replaces text in-place.',
            'Multi-engine analysis facade: pairs LanguageTool and ' +
                'pyspellchecker with custom syntax rules and citation filters.',
            'Dynamic DocumentLexicon & TranspositionMatcher profiler: ' +
                'ranks suggestions using Damerau-Levenshtein distance.',
            'Dockerized FastAPI backend with optional stateless BYO-AI ' +
                'relay (Ollama, Gemini, Claude, OpenAI) and SSRF guards.'
        ],
        demoUrl: WRITING_ASSISTANT_CONFIG.playerUrl,
        demoLabel: 'Try Interactive Demo',
        demoType: 'interactive',
        demoWindowName: WRITING_ASSISTANT_CONFIG.windowName,
        demoWindowOptions: WRITING_ASSISTANT_CONFIG.windowOptions,
        githubUrl: WRITING_ASSISTANT_CONFIG.repoUrl,
        featured: true,
        stats: 'Interactive Demo & Office.js'
    },
    {
        id: 'internship-scraper',
        title: 'Automated Internship Tracker & Analytics',
        description:
            'A full-stack job monitoring system hosted live on Streamlit ' +
            'Cloud that crawls listings, persists records to PostgreSQL, ' +
            'visualizes trends with Plotly, and supports guest searches plus ' +
            'OTP/HMAC-verified email alerts on a 15-min cron.',
        category: 'tools',
        tags: [
            'Python',
            'Streamlit',
            'PostgreSQL',
            'GitHub Actions',
            'BeautifulSoup',
            'Plotly'
        ],
        highlights: [
            'Live Streamlit Cloud app with instant guest board scraping ' +
                'and interactive Plotly analytics.',
            'Email ownership verification via 6-digit OTPs and HMAC links, ' +
                'with anti-spam throttling and SSRF URL guards.',
            'Serverless GitHub Actions background scraping running every ' +
                '15 min with automated HTML email alerts.',
            'Relational persistence and deduplication on cloud PostgreSQL ' +
                '(Render).'
        ],
        demoUrl: INTERNSHIP_TRACKER_CONFIG.liveUrl,
        demoLabel: 'Launch Live App',
        demoType: 'external',
        demoWindowName: INTERNSHIP_TRACKER_CONFIG.windowName,
        demoWindowOptions: INTERNSHIP_TRACKER_CONFIG.windowOptions,
        githubUrl: INTERNSHIP_TRACKER_CONFIG.repoUrl,
        featured: true,
        stats: 'Live Streamlit App & Cron'
    },
    {
        id: 'try-harder-restoration-project',
        title: 'Try Harder Game Restoration & Port',
        description:
            'Source code restoration with an HTML5 web build playable ' +
            'directly from the main branch. A 64-bit port of the game ' +
            'Try Harder, usable on modern android devices using Haxe, ' +
            'HaxeFlixel, OpenFL, and Lime.',
        category: 'systems',
        tags: [
            'Haxe',
            'HaxeFlixel',
            'OpenFL',
            'HTML5',
            'Android SDK',
            'C++ / Lime'
        ],
        highlights: [
            'Automated HTML5 release builds to this webpage synced directly ' + 
                'from the main branch via CI/CD.',
            'Targeting modern Android SDK 34 with 64-bit arm64 and x64 support.',
            'Native cross-platform compilation via Lime and Haxe C++ toolchains.',
            'Adaptive viewport, score persistence, animated respawn logo, ' +
                'and 20+ Haxe test suites.'
        ],
        demoUrl: TRY_HARDER_CONFIG.playerUrl,
        demoLabel: 'Play Game',
        demoType: 'game',
        demoWindowName: TRY_HARDER_CONFIG.windowName,
        githubUrl: TRY_HARDER_CONFIG.repoUrl,
        featured: true,
        stats: 'Playable HTML5 & 64-bit Android'
    },
    {
        id: 'portfolio-v1',
        title: 'Dev Portal Portfolio',
        description:
            'A responsive developer portal portfolio built with React, ' +
            'Vite, and Tailwind CSS featuring windowed chrome frames, ' +
            'multi-page demo launchers, Vitest suites, and cross-repo ' +
            'GitHub Actions CI/CD.',
        category: 'web',
        tags: ['React', 'Vite', 'Tailwind CSS', 'GitHub Actions', 'Vitest'],
        highlights: [
            'light-chrome window UI with 1px grid backdrop and ' +
                'tactile beveled controls.',
            'Multi-page Vite build & dev middleware serving live ' +
                'cross-repo browser demos.',
            'Cross-repo GitHub Actions CI/CD syncing upstream main ' +
                'branches to GitHub Pages.',
            'Decoupled project data registry verified with Vitest unit ' +
                'and integration suites.'
        ],
        demoUrl: 'https://ernesto776.github.io',
        githubUrl: 'https://github.com/Ernesto776/Ernesto776.github.io',
        featured: false,
        stats: 'Live on GitHub Pages'
    }
];

export const SKILL_CATEGORIES = [
    {
        title: 'Languages & Core',
        skills: [
            'Python',
            'TypeScript',
            'JavaScript',
            'Haxe',
            'C++',
            'SQL',
            'HTML5 & CSS3'
        ]
    },
    {
        title: 'Frameworks & Libraries',
        skills: [
            'React',
            'FastAPI',
            'Office.js',
            'Fluent UI',
            'Streamlit',
            'Pandas',
            'Plotly',
            'BeautifulSoup4',
            'LanguageTool',
            'HaxeFlixel',
            'OpenFL',
            'Lime',
            'Tailwind CSS'
        ]
    },
    {
        title: 'Cloud, Systems & Tools',
        skills: [
            'PostgreSQL',
            'GitHub Actions (CI/CD)',
            'GitHub Pages',
            'Streamlit Cloud',
            'Render',
            'Android SDK / NDK',
            'Webpack',
            'Git',
            'Vite',
            'Docker',
            'Vitest / Pytest'
        ]
    }
];
