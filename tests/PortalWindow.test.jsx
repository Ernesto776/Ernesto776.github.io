/*
 * Unit tests for PortalWindow Frutiger Aero chrome component.
 */
import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import PortalWindow from '../src/components/PortalWindow';

describe('PortalWindow Component', () => {
    it('renders titlePath, rightLabel, and child content', () => {
        render(
            <PortalWindow titlePath="proj://demo" rightLabel="V1.0">
                <p>Window body</p>
            </PortalWindow>
        );

        expect(screen.getByText('proj://demo')).toBeInTheDocument();
        expect(screen.getByText('V1.0')).toBeInTheDocument();
        expect(screen.getByText('Window body')).toBeInTheDocument();
    });

    it('maps active prop to sky Aero bar and renders jewel orb', () => {
        const { container } = render(
            <PortalWindow titlePath="ernesto://active" active={true}>
                <span>Content</span>
            </PortalWindow>
        );

        expect(container.querySelector('.aero-bar-sky')).toBeInTheDocument();
        expect(container.querySelector('.aero-jewel')).toBeInTheDocument();
    });

    it('applies explicit Frutiger Aero tone classes', () => {
        const tones = ['sky', 'aqua', 'emerald', 'amber', 'ice'];

        tones.forEach((tone) => {
            const { container } = render(
                <PortalWindow titlePath={`dir://${tone}`} tone={tone}>
                    <span>{tone}</span>
                </PortalWindow>
            );
            expect(
                container.querySelector(`.aero-bar-${tone}`)
            ).toBeInTheDocument();
        });
    });
});
