/*
 * Entrypoint mounting the Writing Assistant Interactive Showcase page.
 */
import React from 'react';
import ReactDOM from 'react-dom/client';
import WritingAssistantPlayer from './components/WritingAssistantPlayer';
import './index.css';

const rootElement = document.getElementById('root');

if (rootElement) {
    ReactDOM.createRoot(rootElement).render(
        <React.StrictMode>
            <WritingAssistantPlayer />
        </React.StrictMode>
    );
}
