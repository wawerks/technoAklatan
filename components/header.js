class CustomHeader extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });

        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    --primary: #003366;
                    --secondary: #D4A017;
                    --text-light: #ffffff;
                }

                header {
                    background-color: var(--primary);
                    color: var(--text-light);
                    padding: 1rem 0;
                    position: sticky;
                    top: 0;
                    z-index: 100;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.15);
                }

                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 1rem;
                }

                .header-top {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    width: 100%;
                }

                .logo {
                    font-weight: 700;
                    font-size: 1.5rem;
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    text-decoration: none;
                    color: var(--text-light);
                    flex-shrink: 0;
                }

                .logo-img {
                    width: 42px;
                    height: 42px;
                    object-fit: contain;
                }

                .navbar-toggler {
                    display: none;
                    background: transparent;
                    border: 2px solid var(--text-light);
                    border-radius: 4px;
                    padding: 0.5rem;
                    cursor: pointer;
                    color: var(--text-light);
                    flex-direction: column;
                    gap: 4px;
                    width: 40px;
                    height: 40px;
                    justify-content: center;
                    align-items: center;
                }

                .navbar-toggler span {
                    display: block;
                    width: 24px;
                    height: 2px;
                    background-color: var(--text-light);
                    transition: all 0.3s ease;
                }

                .navbar-toggler.active span:nth-child(1) {
                    transform: rotate(45deg) translate(6px, 6px);
                }

                .navbar-toggler.active span:nth-child(2) {
                    opacity: 0;
                }

                .navbar-toggler.active span:nth-child(3) {
                    transform: rotate(-45deg) translate(6px, -6px);
                }

                nav {
                    display: flex;
                    align-items: center;
                }

                nav ul {
                    display: flex;
                    gap: 1.5rem;
                    list-style: none;
                    padding: 0;
                    margin: 0;
                    align-items: center;
                }

                nav li {
                    display: flex;
                    align-items: center;
                }

                nav a {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    text-decoration: none;
                    color: var(--text-light);
                    font-weight: 500;
                    white-space: nowrap;
                }

                /* normalize icon scale */
                .feather-icon {
                    width: 20px;
                    height: 20px;
                    stroke-width: 2;
                }

                nav a:hover {
                    opacity: 0.85;
                }

                @media (min-width: 992px) {
                    .navbar-toggler {
                        display: none !important;
                    }

                    nav {
                        display: flex !important;
                        margin-top: 0;
                        order: 2;
                    }

                    .header-top {
                        flex-direction: row;
                    }
                }

                @media (max-width: 1024px) {
                    nav ul {
                        gap: 1rem;
                    }
                }

                @media (max-width: 991px) {
                    .navbar-toggler {
                        display: flex !important;
                        order: 2;
                        transition: transform 0.3s ease;
                    }

                    .header-top {
                        flex-wrap: wrap;
                    }

                    nav {
                        display: block !important;
                        width: 100%;
                        margin-top: 1rem;
                        order: 3;
                        max-height: 0;
                        overflow: hidden;
                        opacity: 0;
                        transition: max-height 0.4s ease-in-out, opacity 0.3s ease-in-out, margin-top 0.3s ease-in-out;
                    }

                    nav.active {
                        max-height: 500px;
                        opacity: 1;
                        margin-top: 1rem;
                    }

                    nav ul {
                        flex-direction: column;
                        gap: 0;
                        width: 100%;
                        transition: transform 0.3s ease;
                    }

                    nav li {
                        width: 100%;
                        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                        opacity: 0;
                        transform: translateY(-10px);
                        transition: opacity 0.3s ease, transform 0.3s ease;
                    }

                    nav.active li {
                        opacity: 1;
                        transform: translateY(0);
                    }

                    nav.active li:nth-child(1) { transition-delay: 0.05s; }
                    nav.active li:nth-child(2) { transition-delay: 0.1s; }
                    nav.active li:nth-child(3) { transition-delay: 0.15s; }
                    nav.active li:nth-child(4) { transition-delay: 0.2s; }
                    nav.active li:nth-child(5) { transition-delay: 0.25s; }

                    nav a {
                        padding: 1rem;
                        width: 100%;
                        font-size: 1rem;
                        transition: background-color 0.2s ease;
                    }

                    nav a:hover {
                        background-color: rgba(255, 255, 255, 0.1);
                    }

                    nav li:last-child {
                        border-bottom: none;
                    }
                }

                @media (max-width: 768px) {
                    header {
                        padding: 0.75rem 0;
                    }

                    .container {
                        padding: 0 1rem;
                    }

                    .logo {
                        font-size: 1.25rem;
                    }

                    .logo-img {
                        width: 36px;
                        height: 36px;
                    }

                    .feather-icon {
                        width: 18px;
                        height: 18px;
                    }
                }

                @media (max-width: 480px) {
                    .logo span {
                        font-size: 1.125rem;
                    }

                    .feather-icon {
                        width: 16px;
                        height: 16px;
                    }
                }
            </style>

            <header>
                <div class="container">
                    <div class="header-top">
                        <a href="index.html" aria-label="EduHub Nexus" class="logo">
                            <img src="assets/images/logo.png" alt="EduHub Nexus Logo" class="logo-img">
                            <span>EduHub</span>
                        </a>

                        <nav id="navbar">
                            <ul>
                                <li>
                                    <a href="index.html">
                                        <span data-feather="home"></span>
                                        Home
                                    </a>
                                </li>
                                <li>
                                    <a href="technoaklatan.html">
                                        <span data-feather="cpu"></span>
                                        TechnoAklatan
                                    </a>
                                </li>
                                <li>
                                    <a href="resources.html">
                                        <span data-feather="archive"></span>
                                        Resources
                                    </a>
                                </li>
                                <li>
                                    <a href="contact.html">
                                        <span data-feather="mail"></span>
                                        Contact
                                    </a>
                                </li>
                                <li>
                                    <a href="login.html">
                                        <span data-feather="log-in"></span>
                                        Login
                                    </a>
                                </li>
                            </ul>
                        </nav>

                        <button class="navbar-toggler" aria-label="Toggle navigation" type="button" id="navbarToggler" aria-expanded="false">
                            <span></span>
                            <span></span>
                            <span></span>
                        </button>
                    </div>
                </div>
            </header>
        `;

        /** 
         * CRITICAL FIX:
         * Render feather icons *inside the shadow root*, not document.
         */
        requestAnimationFrame(() => {
            if (window.feather) {
                // Query all feather icon elements within the shadow root
                const featherIcons = this.shadowRoot.querySelectorAll('[data-feather]');
                featherIcons.forEach(icon => {
                    const iconName = icon.getAttribute('data-feather');
                    const svg = window.feather.icons[iconName].toSvg({
                        class: "feather-icon"
                    });
                    icon.outerHTML = svg;
                });
            }

            // Toggle mobile menu - set up after DOM is ready
            setTimeout(() => {
                const toggler = this.shadowRoot.getElementById('navbarToggler');
                const navbar = this.shadowRoot.getElementById('navbar');
                
                if (toggler && navbar) {
                    // Toggle menu on button click
                    toggler.addEventListener('click', function(e) {
                        e.preventDefault();
                        e.stopPropagation();
                        
                        const isActive = navbar.classList.contains('active');
                        
                        if (isActive) {
                            navbar.classList.remove('active');
                            toggler.classList.remove('active');
                            toggler.setAttribute('aria-expanded', 'false');
                        } else {
                            navbar.classList.add('active');
                            toggler.classList.add('active');
                            toggler.setAttribute('aria-expanded', 'true');
                        }
                    });

                    // Close menu when clicking on a link
                    const navLinks = navbar.querySelectorAll('a');
                    navLinks.forEach(link => {
                        link.addEventListener('click', function() {
                            navbar.classList.remove('active');
                            toggler.classList.remove('active');
                            toggler.setAttribute('aria-expanded', 'false');
                        });
                    });

                    // Close menu when clicking outside
                    document.addEventListener('click', (e) => {
                        // Check if click is outside the header
                        const clickedInside = this.shadowRoot.contains(e.target);
                        const isMenuActive = navbar.classList.contains('active');
                        
                        // Only close if menu is active and click is outside
                        if (!clickedInside && isMenuActive) {
                            navbar.classList.remove('active');
                            toggler.classList.remove('active');
                            toggler.setAttribute('aria-expanded', 'false');
                        }
                    });
                }
            }, 100);
        });
    }
}

customElements.define('custom-header', CustomHeader);
