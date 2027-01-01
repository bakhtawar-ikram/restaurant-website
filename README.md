# The Golden Spoon – Restaurant Website

## Project Overview
The Golden Spoon is a fictional restaurant website developed as part of the LogicFast Front-End Web Development Internship.

The project demonstrates responsive web design and interactive functionality using HTML5, CSS3, CSS Grid, CSS Flexbox, and JavaScript.

## Features
- Responsive navigation
- Restaurant introduction section
- Six menu items with prices
- Interactive menu category filters
- Active filter button highlighting
- Table booking form
- JavaScript form validation
- Field-specific error messages
- Booking confirmation message
- Opening hours section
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
- **CSS Grid:** Arranges menu cards into rows and columns.
- **CSS Flexbox:** Arranges content inside individual menu cards vertically and keeps prices aligned.

Grid manages the overall layout, while Flexbox manages the internal arrangement of each card.

## JavaScript Interactivity

### Menu Category Filters
- Added category filter buttons: All, Starters, Mains, and Desserts.
- Used JavaScript to filter menu items without reloading the page.
- Added an active state to highlight the selected filter button.
- Used the `hidden` property to show and hide menu cards.
- Updated the `aria-pressed` attribute for accessibility.

### Table Booking Form
- Added fields for customer name, phone number, booking date, number of guests, and optional special note.
- Used JavaScript to validate the form inputs.
- Prevented past booking dates.
- Restricted guest count to 1–12.
- Displayed friendly, field-specific validation messages.
- Displayed a booking confirmation message after successful submission.
- No booking data is sent to a server.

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
├── css/
│   └── style.css
├── js/
│   └── main.js
├── screenshots/
│   ├── task-6-mobile-screenshot.png
│   ├── task-6-desktop-screenshot.png
│   ├── day-7-error-state.png
│   └── day-7-success-state.png
└── README.md
```

## Screenshots

### Day 6 – Responsive Website
- Mobile: `screenshots/task-6-mobile-screenshot.png`
- Desktop: `screenshots/task-6-desktop-screenshot.png`

### Day 7 – Booking Form Validation
- Error State: `screenshots/day-7-error-state.png` – Shows a field-specific validation error.
- Success State: `screenshots/day-7-success-state.png` – Shows the booking confirmation after valid submission.

## Future Improvements
- Add food images with descriptive alt text.
- Add an online reservation system connected to a backend.
- Add online food ordering functionality.
- Connect real contact details and restaurant information.

## Live Website
https://bakhtawar-ikram.github.io/restaurant-website/

## GitHub Repository
https://github.com/bakhtawar-ikram/restaurant-website
