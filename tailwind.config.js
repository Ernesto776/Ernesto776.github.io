/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './index.html',
        './play-try-harder.html',
        './play-writing-assistant.html',
        './src/**/*.{js,ts,jsx,tsx}'
    ],
    theme: {
        extend: {
            colors: {
                portal: {
                    canvas: '#eef2f6',
                    surface: '#ffffff',
                    chrome: '#e2e8f0',
                    border: '#94a3b8',
                    ink: '#0f172a',
                    cobalt: '#1d4ed8',
                    amber: '#d97706'
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
                display: [
                    'Space Grotesk',
                    'Inter',
                    'system-ui',
                    'sans-serif'
                ],
                mono: [
                    'JetBrains Mono',
                    'ui-monospace',
                    'SFMono-Regular',
                    'monospace'
                ]
            }
        }
    },
    plugins: []
};
