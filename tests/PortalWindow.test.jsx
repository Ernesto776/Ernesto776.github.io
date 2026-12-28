/*
 * Unit tests for PortalWindow chrome component.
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

    it('applies active titlebar class when active is true', () => {
        const { container } = render(
            <PortalWindow titlePath="ernesto://active" active={true}>
                <span>Content</span>
            </PortalWindow>
        );

        expect(
            container.querySelector('.portal-titlebar-active')
        ).toBeInTheDocument();
    });

    it('hides decorative controls when showControls is false', () => {
        const { container } = render(
            <PortalWindow titlePath="dir://stack" showControls={false}>
                <span>Stack</span>
            </PortalWindow>
        );

        expect(
            container.querySelector('.portal-chrome-pip')
        ).not.toBeInTheDocument();
    });
});
