# Amblitz Design - Luxury Interior Design Website

A modern, minimal luxury website for Amblitz Design: white-led layouts with black and gold accents.

## 🌐 Pages

1. **Home** (`index.html`) - Hero section, services, featured projects, about preview, testimonials, CTA
2. **About** (`pages/about.html`) - Company story, design philosophy, team members, process
3. **Projects** (`pages/projects.html`) - Portfolio with filterable project categories
   - **Project detail** (`pages/project-detail.html?id=...`) - Rendered from `js/projects-data.json`: story, specs, gallery with lightbox, related projects
4. **Gallery** (`pages/gallery.html`) - Image gallery with lightbox functionality
5. **Contact** (`pages/contact.html`) - Contact form with EmailJS integration, FAQ

## 🎨 Design Features

- **Color Scheme**: White (#FFFFFF) and soft off-white (#F5F3EF), Black (#0C0C0C), Gold (#C4A46C, or #8E6E3B for small text on white)
- **Typography**: Outfit (headings) + Inter (body)
- **Style**: Split-screen hero, rounded photo cards, pill buttons with a gold arrow, scrolling services band, dark rounded panels
- **Fully Responsive**: Full-screen mobile menu; layouts collapse cleanly to one column
- **Animations**: Gentle scroll reveals and hover effects; respects reduced-motion settings
- **Lightbox**: Gallery viewer with captions, counter and keyboard navigation

## 📁 Project Structure

```
amblitz/
├── index.html              # Home page
├── css/
│   └── styles.css          # Main stylesheet
├── js/
│   ├── main.js             # Main JavaScript (navigation, animations, lightbox)
│   ├── contact.js          # Contact form with EmailJS
│   ├── project-detail.js   # Renders a project page from projects-data.json
│   ├── projects-data.json  # Project content (title, specs, description, images)
│   └── components.js       # Component loader for header/footer
├── components/
│   ├── header.html         # Reusable header component
│   └── footer.html         # Reusable footer component
├── pages/
│   ├── about.html          # About page
│   ├── projects.html       # Projects/Portfolio page
│   ├── project-detail.html # Single project page (?id=project-id)
│   ├── gallery.html        # Gallery page
│   └── contact.html        # Contact page
└── images/                 # Local photography
```

## 🧩 Component System

The header and footer are maintained as separate reusable components:

- **`components/header.html`** - Navigation header (edit once, updates everywhere)
- **`components/footer.html`** - Site footer with links and contact info

Components are loaded dynamically via `js/components.js`. This ensures:
- **DRY principle**: No repeated code across pages
- **Easy maintenance**: Update header/footer in one place
- **Automatic active states**: Each page sets `<body data-page="...">` and the matching nav link is highlighted
- **Works at any URL**: Component links use `{{base}}`, which `components.js` replaces with a relative path, so the site works on localhost, a domain root, or a GitHub Pages sub-folder

## 📧 EmailJS Setup (Contact Form)

To enable the contact form to send emails to your inbox:

1. **Create EmailJS Account**: Go to [emailjs.com](https://www.emailjs.com/) and sign up (free tier: 200 emails/month)

2. **Add Email Service**:
   - Dashboard → Email Services → Add New Service
   - Connect your Gmail/Outlook/other email

3. **Create Email Template**:
   - Dashboard → Email Templates → Create New Template
   - Use these template variables:
     ```
     From: {{first_name}} {{last_name}}
     Email: {{email}}
     Message: {{message}}
     ```

4. **Update Configuration**:
   - Open `js/contact.js`
   - Replace these values with your actual IDs:
     ```javascript
     const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
     const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
     const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
     ```

## 🚀 Deployment on Hostinger

1. **Prepare Files**: Ensure all files are ready in your local project folder

2. **Upload to Hostinger**:
   - Log in to Hostinger → File Manager
   - Navigate to `public_html`
   - Upload all files maintaining the folder structure

3. **Verify**: Visit your domain to confirm the site is live

## 🛠️ Local Development

The header and footer are loaded with `fetch()`, so run a local server (opening `index.html` directly will not load them):

```bash
# Using Python
python -m http.server 8000

# Using Node.js (npx)
npx serve

# Using PHP
php -S localhost:8000
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🔧 Customization

### Changing Colors
Edit CSS variables in `css/styles.css`:
```css
:root {
    --black: #0C0C0C;         /* Primary black */
    --paper: #F5F3EF;         /* Soft off-white surfaces */
    --gold: #C4A46C;          /* Gold accents and large type */
    --gold-deep: #8E6E3B;     /* Gold for small text on white */
}
```

### Changing Fonts
Update Google Fonts link in HTML files and CSS:
```css
:root {
    --font-head: 'Outfit', sans-serif;
    --font-body: 'Inter', sans-serif;
}
```

### Adding Real Images
Replace Unsplash URLs with your own images. Recommended sizes:
- Hero images: 2000px wide
- Project cards: 800px wide
- Gallery images: 800px wide
- Team photos: 600px wide

## 📄 License

© 2026 Amblitz Design. All rights reserved.
