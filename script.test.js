/**
 * @jest-environment jsdom
 */

const fs = require('fs');
const path = require('path');

describe('DOM Interactions in script.js', () => {
    let hamburger;
    let navMenu;

    beforeEach(() => {
        // Load the HTML content
        const html = fs.readFileSync(path.resolve(__dirname, './index.html'), 'utf8');
        document.body.innerHTML = html;

        hamburger = document.getElementById('hamburger');
        navMenu = document.getElementById('nav-menu');

        // Require the script so the event listeners are attached
        // Note: we use jest.isolateModules to ensure the script runs fresh for each test
        jest.isolateModules(() => {
            require('./script.js');
        });
    });

    afterEach(() => {
        // Clean up DOM
        document.body.innerHTML = '';
        jest.resetModules();
    });

    it('should toggle "active" class on navMenu and "open" class on hamburger when clicked', () => {
        expect(navMenu.classList.contains('active')).toBe(false);
        expect(hamburger.classList.contains('open')).toBe(false);

        // Simulate click
        hamburger.click();

        expect(navMenu.classList.contains('active')).toBe(true);
        expect(hamburger.classList.contains('open')).toBe(true);

        // Simulate another click
        hamburger.click();

        expect(navMenu.classList.contains('active')).toBe(false);
        expect(hamburger.classList.contains('open')).toBe(false);
    });
});
