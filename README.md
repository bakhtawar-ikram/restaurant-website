
# The Golden Spoon – Restaurant Website

## Project Overview
The Golden Spoon is a fictional restaurant website developed as part of the LogicFast Front-End Web Development Internship.

The project demonstrates responsive web design using HTML, CSS, CSS Grid, CSS Flexbox, and JavaScript.

## Features
- Responsive navigation
- Restaurant introduction section
- Six menu items with prices
- Interactive menu category filters
- Active filter button highlighting
- Opening hours section
- Footer with fictional contact details and opening hours
- Mobile-friendly layout

## Responsive Design
The website follows a mobile-first approach.

- **Mobile:** Below 600px – one menu column and compact navigation.
- **Tablet:** 600px and above – two menu columns.
- **Desktop:** 900px and above – three menu columns with horizontal navigation.

Tested screen widths:
- 360px – Mobile
- 768px – Tablet
- 1440px – Desktop

## Grid vs Flexbox
- **CSS Grid:** Arranges menu cards into rows and columns. It is suitable for managing the overall two-dimensional menu layout.
- **CSS Flexbox:** Arranges content inside individual menu cards vertically and keeps prices aligned at the bottom.

Grid manages the overall layout, while Flexbox manages the internal arrangement of each card.

## JavaScript Interactivity
- Added category filter buttons: All, Starters, Mains, and Desserts.
- Used JavaScript to filter menu items without reloading the page.
- Added an active state to highlight the selected filter button.
- Used the `hidden` property to show and hide menu cards.
- Updated the `aria-pressed` attribute for accessibility.
- Kept JavaScript in a separate `js/main.js` file.
- Tested all category filters on desktop and mobile screens.

## Technologies Used
- HTML5
- CSS3
- JavaScript
- CSS Grid
- CSS Flexbox
- Media Queries

## Project Structure
```text
restaurant-website/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── main.js
│
└── screenshots/
    ├── mobile-360px.png
    └── desktop-final.png
```

## Screenshots
- Mobile: `screenshots/task-6-mobile-screenshot.png`
- Desktop: `screenshots/task-6-desktop-screenshot.png`

## Future Improvements
- Add food images with descriptive alt text.
- Add an online reservation system.
- Add online food ordering functionality.
- Connect real contact details and restaurant information.

## Live Website
https://bakhtawar-ikram.github.io/restaurant-website/

## GitHub Repository
https://github.com/bakhtawar-ikram/restaurant-website
