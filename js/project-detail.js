/* ============================================
   AMBLITZ DESIGN - Project detail page
   Renders one project from projects-data.json, chosen by ?id=
   ============================================ */

document.addEventListener('DOMContentLoaded', async function () {
    const page = document.querySelector('[data-project-page]');
    if (!page) { return; }

    const projectId = new URLSearchParams(window.location.search).get('id');
    if (!projectId) {
        window.location.replace('projects.html');
        return;
    }

    try {
        const response = await fetch('../js/projects-data.json');
        if (!response.ok) { throw new Error(`HTTP ${response.status}`); }
        const data = await response.json();

        const project = data.projects.find(p => p.id === projectId);
        if (!project) {
            window.location.replace('projects.html');
            return;
        }

        renderMeta(project);
        renderIntro(project);
        renderSpecs(project);
        renderDescription(project);
        renderGallery(project);
        renderRelated(data.projects, project);
    } catch (error) {
        console.error('Error loading project data:', error);
        renderError();
    }

    page.classList.remove('is-loading');
    if (window.initScrollAnimations) { window.initScrollAnimations(page); }
});

const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[ch]));

const withWidth = (url, width) => url.replace(/([?&])w=\d+/, `$1w=${width}`);

function renderMeta(project) {
    document.title = `${project.title} | Amblitz Design`;
    const summary = `${project.title} — ${project.description[0]}`;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) { desc.content = summary; }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) { ogTitle.content = `${project.title} | Amblitz Design`; }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) { ogDesc.content = summary; }
    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) { ogImage.content = withWidth(project.mainImage, 1200); }
}

function renderIntro(project) {
    document.querySelector('[data-project-tag]').textContent = `(Project) — ${project.category}`;
    document.querySelector('[data-project-title]').textContent = project.title;
    document.querySelector('[data-project-lead]').textContent = `${project.location} · ${project.completed}`;

    const img = document.querySelector('[data-project-image]');
    img.src = withWidth(project.mainImage, 2000);
    img.alt = project.title;
}

function renderSpecs(project) {
    const specs = [
        ['Location', project.location],
        ['Size', project.size],
        ['Completed', project.completed],
        ['Category', project.category]
    ].filter(([, value]) => value && value !== 'N/A');

    document.querySelector('[data-project-specs]').innerHTML = specs.map(([label, value]) => `
        <div>
            <dt>${escapeHtml(label)}</dt>
            <dd>${escapeHtml(value)}</dd>
        </div>`).join('');
}

function renderDescription(project) {
    document.querySelector('[data-project-description]').innerHTML = project.description
        .map((para, i) => `<p data-reveal${i ? ` data-delay="${i * 100}"` : ''}>${escapeHtml(para)}</p>`)
        .join('');
}

function renderGallery(project) {
    const grid = document.querySelector('[data-project-gallery]');
    const section = document.querySelector('[data-project-gallery-section]');
    const images = project.galleryImages || [];

    if (images.length === 0) {
        section.remove();
        return;
    }

    grid.innerHTML = images.map((src, i) => {
        const label = `${project.title} — ${String(i + 1).padStart(2, '0')}`;
        return `
            <button class="masonry__item" type="button" data-reveal>
                <img src="${escapeHtml(withWidth(src, 900))}" alt="${escapeHtml(label)}" loading="lazy">
                <span class="masonry__caption">${escapeHtml(label)}</span>
            </button>`;
    }).join('');

    // Drop any photo that fails to load so the gallery never shows a broken tile
    grid.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', () => {
            img.closest('.masonry__item').remove();
            if (!grid.querySelector('.masonry__item')) { section.remove(); }
        });
    });
}

function renderRelated(allProjects, current) {
    const sameCategory = allProjects.filter(p => p.category === current.category && p.id !== current.id);
    const others = allProjects.filter(p => p.category !== current.category && p.id !== current.id);
    const related = [...sameCategory, ...others].slice(0, 3);

    document.querySelector('[data-project-related]').innerHTML = related.map((p, i) => `
        <a href="project-detail.html?id=${encodeURIComponent(p.id)}" class="work-card" data-reveal${i ? ` data-delay="${i * 100}"` : ''}>
            <div class="work-card__media">
                <img src="${escapeHtml(withWidth(p.mainImage, 900))}" alt="${escapeHtml(p.title)}" loading="lazy">
            </div>
            <div class="work-card__meta">
                <h3 class="work-card__title">${escapeHtml(p.title)}</h3>
                <span class="chip">${escapeHtml(p.category)}</span>
            </div>
        </a>`).join('');
}

function renderError() {
    document.querySelector('[data-project-title]').textContent = 'Project unavailable';
    document.querySelector('[data-project-lead]').textContent =
        'We could not load this project right now. Please return to the portfolio and try again.';
    document.querySelector('.project-hero').remove();
    document.querySelector('[data-project-gallery-section]').remove();
    document.querySelector('.project-body').closest('.section').remove();
    document.querySelector('[data-project-related]').closest('.section').remove();
}
