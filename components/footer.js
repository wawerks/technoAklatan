class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                footer {
                    background-color: #003366;
                    color: white;
                    padding: 2rem 0;
                    margin-top: 4rem;
                }
                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 1rem;
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 2rem;
                    align-items: start;
                }
                .footer-about,
                .footer-links {
                    display: flex;
                    flex-direction: column;
                }
                .footer-logo-wrapper {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    margin-bottom: 1rem;
                }
                .footer-logo-img {
                    width: 42px;
                    height: 42px;
                    object-fit: contain;
                    flex-shrink: 0;
                }
                .footer-about h3,
                .footer-links h3 {
                    font-weight: 600;
                    margin-bottom: 1rem;
                    font-size: 1.1rem;
                    margin-top: 0;
                    line-height: 1.4;
                    min-height: 1.54rem;
                    display: flex;
                    align-items: baseline;
                    gap: 0.5rem;
                }
                .footer-about h3 {
                    margin-bottom: 0;
                }
                .footer-links h3 {
                    margin-bottom: 1rem;
                }
                .footer-about h3 svg,
                .footer-about h3 i {
                    flex-shrink: 0;
                    align-self: center;
                }
                .footer-about p {
                    color: rgba(255, 255, 255, 0.8);
                    margin: 0;
                    line-height: 1.6;
                }
                .footer-links ul {
                    list-style: none;
                    padding: 0;
                }
                .footer-links li {
                    margin-bottom: 0.5rem;
                }
                .footer-links a {
                    color: rgba(255, 255, 255, 0.8);
                    text-decoration: none;
                }
                .footer-links a:hover {
                    color: white;
                    text-decoration: underline;
                }
                .copyright {
                    text-align: center;
                    padding-top: 2rem;
                    margin-top: 2rem;
                    border-top: 1px solid rgba(255, 255, 255, 0.1);
                }
                @media (max-width: 1024px) {
                    .container {
                        grid-template-columns: repeat(2, 1fr);
                        gap: 2rem;
                    }
                }

                @media (max-width: 768px) {
                    footer {
                        padding: 1.5rem 0;
                        margin-top: 2rem;
                    }

                    .container {
                        grid-template-columns: 1fr;
                        gap: 1.5rem;
                        padding: 0 1rem;
                    }

                    .footer-about h3,
                    .footer-links h3 {
                        font-size: 1rem;
                        margin-bottom: 0.75rem;
                    }

                    .footer-about p {
                        font-size: 0.875rem;
                    }

                    .footer-links li {
                        margin-bottom: 0.375rem;
                    }

                    .footer-links a {
                        font-size: 0.875rem;
                    }

                    .copyright {
                        padding-top: 1.5rem;
                        margin-top: 1.5rem;
                    }

                    .copyright p {
                        font-size: 0.875rem;
                    }
                }

                @media (max-width: 480px) {
                    footer {
                        padding: 1rem 0;
                    }

                    .container {
                        gap: 1.25rem;
                    }
                }
            </style>
            <footer>
                <div class="container">
                    <div class="footer-about">
                        <div class="footer-logo-wrapper">
                            <img src="assets/images/logo.png" alt="EduHub Logo" class="footer-logo-img">
                            <h3>
                                EduHub
                            </h3>
                        </div>
                        <p>A digital learning platform by the National Library of the Philippines</p>
                    </div>
                    <div class="footer-links">
                        <h3>Resources</h3>
                        <ul>
                            <li><a href="technoaklatan.html">TechnoAklatan</a></li>
                            <li><a href="#">E-Learning Modules</a></li>
                            <li><a href="#">E-Books</a></li>
                            <li><a href="#">Video Series</a></li>
</ul>
                    </div>
                    <div class="footer-links">
                        <h3>Accessibility</h3>
                        <ul>
                            <li><a href="#">Screen Reader Guide</a></li>
                            <li><a href="#">Keyboard Navigation</a></li>
                            <li><a href="#">High Contrast Mode</a></li>
                            <li><a href="#">Text Size Options</a></li>
                        </ul>
                    </div>
                    <div class="footer-links">
                        <h3>Contact</h3>
                        <ul>
                            <li><a href="#">Help Center</a></li>
                            <li><a href="#">Feedback</a></li>
                            <li><a href="#">Report Issue</a></li>
                            <li><a href="#">Social Media</a></li>
                        </ul>
                    </div>
                </div>
                <div class="copyright">
                    <p>&copy; ${new Date().getFullYear()} National Library of the Philippines. All rights reserved.</p>
                </div>
            </footer>
        `;

        // Initialize feather icons in shadow root
        requestAnimationFrame(() => {
            if (window.feather) {
                const featherIcons = this.shadowRoot.querySelectorAll('[data-feather]');
                featherIcons.forEach(icon => {
                    const iconName = icon.getAttribute('data-feather');
                    const svg = window.feather.icons[iconName].toSvg({
                        class: "feather-icon",
                        width: "20",
                        height: "20"
                    });
                    icon.outerHTML = svg;
                });
            }
        });
    }
}
customElements.define('custom-footer', CustomFooter);