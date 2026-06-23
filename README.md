# AGS Labs Portfolio

This is a responsive, modern HTML/CSS/JS web portfolio for AGS Labs. It includes information about services, an about page, experience, and contact forms.

## Features
- **Responsive Design**: Designed to work gracefully on mobile, tablet, and desktop.
- **Modern UI**: Dark theme, styled cards, and engaging animations.
- **Hamburger Menu**: Mobile-friendly navigation toggle.

## Project Structure
- `index.html`: The main landing page outlining services and featured projects.
- `about.html`: Information about AGS Labs.
- `experience.html`: Detailed list of projects and experience.
- `contact.html`: Contact form for user inquiries.
- `style.css`: The central stylesheet for all pages using CSS Variables for theming.
- `script.js`: Handles interactivity, specifically the mobile navigation menu.

## Running Locally

To run the project, simply open the `index.html` file in any modern web browser. 

Alternatively, if you have Node.js installed, you can use `npx serve` to launch a local development server:
```bash
npx serve .
```

## Testing
This project includes automated testing for DOM interactions using Jest and jsdom.
To run tests:
1. `npm install`
2. `npm test`
