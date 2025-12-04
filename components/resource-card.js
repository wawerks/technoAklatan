
class CustomResourceCard extends HTMLElement {
    connectedCallback() {
        const title = this.getAttribute('title') || 'Resource Title';
        const category = this.getAttribute('category') || 'Category';
        const image = this.getAttribute('image') || 'http://static.photos/education/640x360/4';
        const alt = this.getAttribute('alt') || 'Educational resource thumbnail';
        const description = this.getAttribute('description') || '';

        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    margin-bottom: 1rem;
                }
                .card {
                    background: #FFFFFF;
                    border-radius: 12px;
                    overflow: hidden;
                    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
                    transition: transform 0.2s ease;
                }
                .card-image {
                    width: 100%;
                    height: 180px;
                    object-fit: cover;
                }
                .card-content {
                    padding: 1.5rem;
                }
                .card-category {
                    display: inline-block;
                    background-color: #D4A017;
                    color: #1A1A1A;
                    font-size: 0.875rem;
                    font-weight: 600;
                    padding: 0.375rem 1rem;
                    border-radius: 9999px;
                    margin-bottom: 1rem;
                }
                .card-title {
                    font-size: 1.25rem;
                    font-weight: 700;
                    color: #003366;
                    margin-bottom: 0.75rem;
                    line-height: 1.3;
                }
                .card-description {
                    font-size: 0.9375rem;
                    color: #6b7280;
                    line-height: 1.6;
                    margin-bottom: 1.25rem;
                }
                .card-button {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 0.5rem;
                    background-color: #003366;
                    color: white;
                    padding: 0.625rem 1.25rem;
                    border-radius: 8px;
                    font-weight: 600;
                    text-decoration: none;
                    font-size: 0.9375rem;
                    min-height: 40px;
                    box-sizing: border-box;
                }
                .card-button:hover, .card-button:focus {
                    background-color: #1A3DA8;
                    outline: 2px solid #D4A017;
                    outline-offset: 2px;
                }
                @media (max-width: 1024px) {
                    .card-image {
                        height: 160px;
                    }
                }

                @media (max-width: 768px) {
                    .card-image {
                        height: 200px;
                    }

                    .card-content {
                        padding: 1.25rem;
                    }

                    .card-title {
                        font-size: 1.125rem;
                        margin-bottom: 0.625rem;
                    }

                    .card-description {
                        font-size: 0.875rem;
                        margin-bottom: 1rem;
                    }

                    .card-button {
                        padding: 0.625rem 1.25rem;
                        font-size: 0.875rem;
                        width: 100%;
                        display: flex;
                    }
                }

                @media (max-width: 480px) {
                    .card-image {
                        height: 180px;
                    }

                    .card-content {
                        padding: 1rem;
                    }

                    .card-category {
                        font-size: 0.8125rem;
                        padding: 0.25rem 0.75rem;
                        margin-bottom: 0.75rem;
                    }

                    .card-title {
                        font-size: 1rem;
                        margin-bottom: 0.5rem;
                    }

                    .card-description {
                        font-size: 0.8125rem;
                        margin-bottom: 0.875rem;
                        line-height: 1.5;
                    }

                    .card-button {
                        padding: 0.5rem 1rem;
                        font-size: 0.8125rem;
                        min-height: 36px;
                        width: 100%;
                        display: flex;
                        justify-content: center;
                    }
                }
            </style>
<article class="card">
                <img src="${image}" alt="${alt}" class="card-image">
                <div class="card-content">
                    <span class="card-category">${category}</span>
                    <h3 class="card-title">${title}</h3>
                    ${description ? `<p class="card-description">${description}</p>` : ''}
                    <a href="login.html?redirect=resource&title=${encodeURIComponent(title)}" class="card-button" aria-label="Open ${title}">
                        Open Resource
                        <i data-feather="arrow-right"></i>
                    </a>
                </div>
            </article>
        `;

        // Initialize feather icons in shadow root
        requestAnimationFrame(() => {
            if (window.feather) {
                const featherIcons = this.shadowRoot.querySelectorAll('[data-feather]');
                featherIcons.forEach(icon => {
                    const iconName = icon.getAttribute('data-feather');
                    if (window.feather.icons[iconName]) {
                        const svg = window.feather.icons[iconName].toSvg({
                            class: "feather-icon",
                            width: "16",
                            height: "16"
                        });
                        icon.outerHTML = svg;
                    }
                });
            }
        });
    }
}
customElements.define('custom-resource-card', CustomResourceCard);