# Krypton Hub

A professional website for Krypton Hub—delivering intelligent security, automation, electrical, and solar energy solutions for modern homes, businesses, and industries.

## Features

- **Responsive Design**: Mobile-first approach using Bootstrap 5
- **Service Showcase**: Security, power solutions, gates, internet & intercoms, and swimming pools
- **Portfolio Gallery**: Isotope-powered filterable portfolio
- **Testimonials**: Swiper-based carousel of client reviews
- **Live Chat Assistant**: Rule-based chatbot for instant customer inquiries
- **Professional UI**: Smooth animations with AOS (Animate On Scroll)

## Pages

- `index.html` - Home page with hero, about, services, portfolio, and contact sections
- `service-details.html` - Detailed service information
- `portfolio-details.html` - Individual project details
- `starter-page.html` - Template for additional pages

## Chatbot Features

The integrated chatbot can respond to inquiries about:
- Services offered
- Pricing and quotes
- Contact information
- Business hours
- Location details
- Project portfolio

Conversation history is persisted using localStorage and available across all pages.

## Project Structure

```
Krypton Hub/
├── index.html
├── service-details.html
├── portfolio-details.html
├── starter-page.html
├── forms/
│   └── contact.php
├── assets/
│   ├── css/
│   │   ├── main.css
│   │   └── chatbot.css
│   ├── js/
│   │   ├── main.js
│   │   └── chatbot.js
│   ├── img/
│   └── vendor/
│       ├── bootstrap/
│       ├── aos/
│       ├── swiper/
│       ├── glightbox/
│       └── ...
```

## Local Development

To run locally:

```bash
# Simple HTTP server with Python
python -m http.server 8000
# Or with Node.js
npx http-server
```

Then open `http://localhost:8000` in your browser.

## Libraries Used

- **Bootstrap 5** - Responsive grid and components
- **AOS** - Scroll animations
- **Swiper** - Touch-enabled carousel
- **GLightbox** - Image lightbox
- **Isotope** - Filter and sort layouts
- **Bootstrap Icons** - Icon library

## Configuration

### Chat Responses

Edit `assets/js/chatbot.js` to customize chatbot responses. The bot matches user input against regex patterns and replies accordingly.

### Colors & Branding

Update CSS variables in `assets/css/main.css`:
- `--accent-color` - Primary brand color (#e3a127)
- `--heading-color` - Heading text color
- `--background-color` - Page background

## Contact

- **Phone**: +254 710 186 277
- **Email**: info@example.com
- **Location**: Kiambu County, Thika
- **Hours**: Sun–Fri 9 AM–6 PM | Sat 9 AM–4 PM

## License

© 2026 Krypton Hub. All rights reserved.
