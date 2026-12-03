/* ============================================
   AMBLITZ DESIGN - Component Loader
   Loads the shared header and footer into every page.
   Links inside components use {{base}}, which is replaced
   with a relative path so the site works at any URL
   (localhost, a domain root, or a GitHub Pages sub-folder).
   ============================================ */

function getBasePath() {
    return window.location.pathname.includes('/pages/') ? '..' : '.';
}

/**
 * Fetches a component, fills in {{base}} and injects it into a placeholder.
 * @param {string} componentPath - Path to the component HTML file
 * @param {string} placeholderId - ID of the placeholder element
 */
async function loadComponent(componentPath, placeholderId) {
    const placeholder = document.getElementById(placeholderId);
    if (!placeholder) { return false; }

    try {
        const response = await fetch(componentPath);
        if (!response.ok) {
            throw new Error(`Failed to load component: ${componentPath}`);
        }

        const html = await response.text();
        placeholder.innerHTML = html.replaceAll('{{base}}', getBasePath());
        placeholder.classList.add('component-loaded');
        return true;
    } catch (error) {
        console.error('Component loading error:', error);
        return false;
    }
}

/**
 * Highlights navigation links matching the page's <body data-page="...">.
 */
function setActiveNavLink() {
    const page = document.body.dataset.page;
    if (!page) { return; }

    document.querySelectorAll('[data-page]').forEach(link => {
        if (link === document.body) { return; }
        const isActive = link.dataset.page === page;
        link.classList.toggle('active', isActive);
        if (isActive) {
            link.setAttribute('aria-current', 'page');
        }
    });
}

function initFooter() {
    const year = document.querySelector('[data-year]');
    if (year) { year.textContent = new Date().getFullYear(); }

    const backTop = document.querySelector('[data-back-top]');
    if (backTop) {
        backTop.addEventListener('click', e => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

async function initComponents() {
    const base = getBasePath();

    const [headerLoaded, footerLoaded] = await Promise.all([
        loadComponent(`${base}/components/header.html`, 'header-placeholder'),
        loadComponent(`${base}/components/footer.html`, 'footer-placeholder')
    ]);

    if (headerLoaded) {
        setActiveNavLink();
        window.initHeader();
        window.initMobileMenu();
    }

    if (footerLoaded) {
        initFooter();
    }
}

document.addEventListener('DOMContentLoaded', initComponents);
