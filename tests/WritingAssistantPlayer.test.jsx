/*
 * Component tests for WritingAssistantPlayer verifying availability probing,
 * iframe rendering, reload controls, fallback UI, and normal typing keys.
 */
import React from 'react';
import {
    describe,
    it,
    expect,
    vi,
    beforeEach,
    afterEach
} from 'vitest';
import {
    render,
    screen,
    waitFor,
    fireEvent
} from '@testing-library/react';
import WritingAssistantPlayer from '../src/components/WritingAssistantPlayer';

describe('WritingAssistantPlayer Component', () => {
    let fetchSpy;

    beforeEach(() => {
        fetchSpy = vi.spyOn(globalThis, 'fetch');
    });

    afterEach(() => {
        fetchSpy.mockRestore();
    });

    it('renders loading state before showcase check resolves', () => {
        fetchSpy.mockReturnValue(new Promise(() => {}));
        render(<WritingAssistantPlayer />);

        expect(
            screen.getByText('Loading Writing Assistant showcase...')
        ).toBeInTheDocument();
        expect(screen.getByLabelText('Reload demo')).toBeDisabled();
    });

    it('renders iframe and tips when showcase build is ready', async () => {
        fetchSpy.mockResolvedValue({
            ok: true,
            headers: new Headers({ 'content-type': 'text/html; charset=utf-8' })
        });

        render(<WritingAssistantPlayer />);

        const iframe = await waitFor(() =>
            screen.getByTitle('Writing Assistant Interactive Showcase')
        );
        expect(iframe).toHaveAttribute(
            'src',
            './demos/writing-assistant/index.html'
        );
        expect(screen.getByText('Sample Presets')).toBeInTheDocument();
        expect(screen.getByText('Load Raw Essays Offline')).toBeInTheDocument();
    });

    it('does not block Space key for typing inside the demo', async () => {
        fetchSpy.mockResolvedValue({
            ok: true,
            headers: new Headers({ 'content-type': 'text/html' })
        });

        render(<WritingAssistantPlayer />);
        await waitFor(() =>
            screen.getByTitle('Writing Assistant Interactive Showcase')
        );

        const spaceEvent = new KeyboardEvent('keydown', {
            key: ' ',
            code: 'Space',
            cancelable: true
        });
        window.dispatchEvent(spaceEvent);
        expect(spaceEvent.defaultPrevented).toBe(false);
    });

    it('reloads the showcase iframe when Reload is clicked', async () => {
        fetchSpy.mockResolvedValue({
            ok: true,
            headers: new Headers({ 'content-type': 'text/html' })
        });

        render(<WritingAssistantPlayer />);
        const initialIframe = await waitFor(() =>
            screen.getByTitle('Writing Assistant Interactive Showcase')
        );

        const reloadButton = screen.getByLabelText('Reload demo');
        expect(reloadButton).toBeEnabled();
        fireEvent.click(reloadButton);

        const reloadedIframe = screen.getByTitle(
            'Writing Assistant Interactive Showcase'
        );
        expect(reloadedIframe).not.toBe(initialIframe);
    });

    it('shows unavailable fallback and retries on Retry click', async () => {
        fetchSpy
            .mockResolvedValueOnce({
                ok: false,
                headers: new Headers()
            })
            .mockResolvedValueOnce({
                ok: true,
                headers: new Headers({ 'content-type': 'text/html' })
            });

        render(<WritingAssistantPlayer />);

        await waitFor(() => {
            expect(
                screen.getByText('Writing Assistant Showcase Unavailable')
            ).toBeInTheDocument();
        });

        fireEvent.click(screen.getByText('Retry'));

        await waitFor(() => {
            expect(
                screen.getByTitle('Writing Assistant Interactive Showcase')
            ).toBeInTheDocument();
        });
        expect(fetchSpy).toHaveBeenCalledTimes(2);
    });
});
