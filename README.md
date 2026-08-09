# Week 1 Day 4 Assignment: Portfolio Enhancement

A personal portfolio built with plain HTML, CSS, and a tiny bit of JavaScript. It includes an About section, animated Skills progress bars, Projects, Contact form, smooth-scrolling navigation, fully responsive layouts, and a CSS-only dark/light theme toggle.

## Live Demo

- **GitHub Repository:** https://github.com/YOUR_USERNAME/week-1-day-4-assignment
- **GitHub Pages URL:** https://YOUR_USERNAME.github.io/week-1-day-4-assignment

> Replace `YOUR_USERNAME` with your actual GitHub username after publishing.

## Screenshots

### Desktop (1024px+)

![Desktop screenshot](screenshots/desktop.png)

### Tablet (768px – 1023px)

![Tablet screenshot](screenshots/tablet.png)

### Mobile (below 768px)

![Mobile screenshot](screenshots/mobile.png)

## Features

- **Skills section** with 8 animated CSS progress bars (4 technical, 4 soft skills).
- **Smooth scrolling** navigation with anchor links (`#about`, `#skills`, `#projects`, `#contact`) and `scroll-padding-top` to avoid the sticky navbar.
- **Fully responsive** design tested at mobile (< 768px), tablet (768px – 1023px), and desktop (1024px+) sizes.
- **CSS-only mobile hamburger menu** using a hidden checkbox and the `:checked` sibling selector.
- **CSS-only dark/light theme toggle** using CSS custom properties and a hidden checkbox.
- Touch-friendly buttons and links (minimum 44px height).
- Accessible progress bars with `role="progressbar"` and ARIA attributes.

## Project Structure

```
week-1-day-4-assignment/
├── index.html       # Main page structure and content
├── styles.css       # All styles, animations, and responsive breakpoints
├── script.js        # Small form handler for the contact form
└── README.md        # This file
```

## How to Run Locally

1. Open the project folder in your code editor.
2. Double-click `index.html` or open it with a live server extension (e.g., VS Code Live Server).
3. Open Chrome DevTools and test the responsive layouts at 320px, 768px, and 1024px.

## Submission Checklist

- [ ] Repository pushed to GitHub as `week-1-day-4-assignment`.
- [ ] Live site deployed to GitHub Pages.
- [ ] Repository link shared on Discord `#assignments`.
- [ ] Live URL shared on Discord `#assignments`.
- [ ] README includes desktop, tablet, and mobile screenshots.

## Notes

- AI-generated comments are included above key sections of HTML, CSS, and JavaScript to explain what each part does, as required by the assignment.
- The contact form does not send data to a real server; it shows a local thank-you message and resets the fields.
