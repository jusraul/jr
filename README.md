# JR Foundation – Non-Profit Website

A clean, modern, fully responsive static website for the JR Foundation non-profit organization.

## Features

- **Responsive design** – works on mobile, tablet, and desktop
- **Hero section** with animated call-to-action
- **Animated statistics banner** with count-up animation
- **About section** – mission, vision, and values
- **Programs section** – six program areas with cards
- **Impact section** – testimonials from community members
- **Donation section** – preset and custom amounts with form validation
- **Contact section** – contact information and contact form
- **Footer** – navigation, social links, and newsletter sign-up
- **Accessible** – semantic HTML, ARIA labels, keyboard-navigable, focus management
- **No build step required** – pure HTML, CSS, and vanilla JavaScript

## Getting Started

No build tools or dependencies are required. Simply open `index.html` in a browser, or serve the files with any static file server:

```bash
# Python (Python 3)
python -m http.server 8080

# Node.js (npx)
npx serve .
```

Then visit `http://localhost:8080` in your browser.

## File Structure

```
jr/
├── index.html   – Main HTML page (all sections)
├── styles.css   – CSS styles (custom properties, responsive layout)
├── script.js    – JavaScript (nav, count-up animation, form handling)
└── README.md    – This file
```

## Customisation

| What to change | Where |
|---|---|
| Organisation name & copy | `index.html` |
| Colour palette & fonts | `styles.css` — `:root` CSS custom properties |
| Contact details | `index.html` contact section |
| Payment integration | `script.js` — donation form submit handler |
| Social media links | `index.html` footer |

## License

This project is open source. See [LICENSE](LICENSE) for details.
