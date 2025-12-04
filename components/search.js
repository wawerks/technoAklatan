class CustomSearch extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.render();
        this.attachEventListeners();
        this.initializeIcons();
    }

    initializeIcons() {
        requestAnimationFrame(() => {
            if (window.feather) {
                const featherIcons = this.shadowRoot.querySelectorAll('[data-feather]');
                featherIcons.forEach(icon => {
                    const iconName = icon.getAttribute('data-feather');
                    if (window.feather.icons[iconName]) {
                        const svg = window.feather.icons[iconName].toSvg({
                            class: "feather-icon",
                            width: "20",
                            height: "20"
                        });
                        icon.outerHTML = svg;
                    }
                });
            }
        });
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    --primary: #003366;
                    --accent: #1A3DA8;
                }

                .search-container {
                    position: relative;
                    width: 100%;
                }

                .search-input {
                    width: 100%;
                    padding: 1rem 3.75rem 1rem 1.5rem;
                    border-radius: 0.5rem;
                    border: 1px solid #d1d5db;
                    font-size: 1rem;
                    transition: all 0.2s;
                    box-sizing: border-box;
                }

                .search-input:focus {
                    outline: none;
                    border-color: var(--primary);
                    box-shadow: 0 0 0 2px rgba(0, 51, 102, 0.1);
                }

                .search-button {
                    position: absolute;
                    right: 0.25rem;
                    top: 50%;
                    transform: translateY(-50%);
                    background-color: var(--primary);
                    color: white;
                    padding: 0.625rem;
                    border-radius: 0.375rem;
                    border: none;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: background-color 0.2s;
                    min-width: 44px;
                    min-height: 44px;
                    z-index: 10;
                }

                .search-button:hover {
                    background-color: var(--accent);
                }

                .search-button svg {
                    width: 20px;
                    height: 20px;
                    stroke: currentColor;
                    fill: none;
                    display: block;
                }

                .search-results {
                    position: absolute;
                    top: 100%;
                    left: 0;
                    right: 0;
                    background: white;
                    border: 1px solid #e5e7eb;
                    border-radius: 0.5rem;
                    margin-top: 0.5rem;
                    max-height: 400px;
                    overflow-y: auto;
                    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
                    z-index: 1000;
                    display: none;
                }

                .search-results.active {
                    display: block;
                }

                .result-item {
                    padding: 1rem;
                    border-bottom: 1px solid #f3f4f6;
                    cursor: pointer;
                    transition: background-color 0.2s;
                }

                .result-item:hover {
                    background-color: #f9fafb;
                }

                .result-item:last-child {
                    border-bottom: none;
                }

                .result-title {
                    font-weight: 600;
                    color: var(--primary);
                    margin-bottom: 0.25rem;
                }

                .result-description {
                    font-size: 0.875rem;
                    color: #6b7280;
                }

                .external-search-link {
                    padding: 1rem;
                    text-align: center;
                    background-color: #f9fafb;
                    border-top: 1px solid #e5e7eb;
                }

                .external-search-link a {
                    color: var(--primary);
                    text-decoration: none;
                    font-weight: 600;
                    display: inline-flex;
                    align-items: center;
                    gap: 0.5rem;
                }

                .external-search-link a:hover {
                    text-decoration: underline;
                }

                .no-results {
                    padding: 2rem;
                    text-align: center;
                    color: #6b7280;
                }

                @media (max-width: 768px) {
                    .search-input {
                        padding: 0.875rem 3.25rem 0.875rem 1.25rem;
                        font-size: 0.9375rem;
                    }

                    .search-button {
                        padding: 0.5rem;
                        min-width: 40px;
                        min-height: 40px;
                        right: 0.25rem;
                    }

                    .search-button svg {
                        width: 18px;
                        height: 18px;
                    }

                    .search-results {
                        max-height: 300px;
                    }

                    .result-item {
                        padding: 0.875rem;
                    }

                    .result-title {
                        font-size: 0.9375rem;
                    }

                    .result-description {
                        font-size: 0.8125rem;
                    }
                }

                @media (max-width: 480px) {
                    .search-input {
                        padding: 0.75rem 3rem 0.75rem 1rem;
                        font-size: 0.875rem;
                    }

                    .search-button {
                        padding: 0.5rem;
                        min-width: 36px;
                        min-height: 36px;
                    }

                    .search-button svg {
                        width: 16px;
                        height: 16px;
                    }

                    .search-results {
                        max-height: 250px;
                    }
                }
            </style>

            <div class="search-container">
                <input 
                    type="text" 
                    id="searchInput" 
                    class="search-input" 
                    placeholder="Search resources..."
                    autocomplete="off">
                <button class="search-button" id="searchButton" aria-label="Search" type="button">
                    <i data-feather="search"></i>
                </button>
                <div class="search-results" id="searchResults"></div>
            </div>
        `;
    }

    attachEventListeners() {
        const input = this.shadowRoot.getElementById('searchInput');
        const button = this.shadowRoot.getElementById('searchButton');
        const results = this.shadowRoot.getElementById('searchResults');

        // Sample resource data (can be expanded)
        const resources = [
            {
                title: "Philippine History Module",
                category: "E-Learning Module",
                description: "Comprehensive module covering Philippine history from pre-colonial times to modern era",
                type: "module",
                url: "#"
            },
            {
                title: "Science Experiments",
                category: "Video Series",
                description: "Educational video series demonstrating various science experiments and concepts",
                type: "video",
                url: "#"
            },
            {
                title: "Filipino Literature",
                category: "E-Book Collection",
                description: "Collection of Filipino literary works including novels, poems, and short stories",
                type: "ebook",
                url: "#"
            },
            {
                title: "Mathematics Fundamentals",
                category: "E-Learning Module",
                description: "Basic to advanced mathematics concepts and problem-solving techniques",
                type: "module",
                url: "#"
            },
            {
                title: "Filipino Culture and Arts",
                category: "E-Book Collection",
                description: "Explore the rich cultural heritage and artistic traditions of the Philippines",
                type: "ebook",
                url: "#"
            },
            {
                title: "Language Learning Series",
                category: "Video Series",
                description: "Learn Filipino and other Philippine languages through interactive video lessons",
                type: "video",
                url: "#"
            }
        ];

        const performSearch = (query) => {
            if (!query.trim()) {
                results.classList.remove('active');
                return;
            }

            const searchTerm = query.toLowerCase();
            const filtered = resources.filter(resource => 
                resource.title.toLowerCase().includes(searchTerm) ||
                resource.category.toLowerCase().includes(searchTerm) ||
                resource.description.toLowerCase().includes(searchTerm)
            );

            displayResults(filtered, query);
        };

        const displayResults = (items, query) => {
            results.innerHTML = '';

            if (items.length === 0) {
                results.innerHTML = `
                    <div class="no-results">
                        <p>No local results found for "${query}"</p>
                    </div>
                    <div class="external-search-link">
                        <a href="https://nlpdl.nlp.gov.ph/TechnoAklatan.htm#gsc.tab=0&gsc.q=${encodeURIComponent(query)}" target="_blank">
                            Search on TechnoAklatan <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                        </a>
                    </div>
                `;
            } else {
                items.forEach(item => {
                    const resultItem = document.createElement('div');
                    resultItem.className = 'result-item';
                    resultItem.innerHTML = `
                        <div class="result-title">${item.title}</div>
                        <div class="result-description">${item.category} - ${item.description}</div>
                    `;
                    resultItem.addEventListener('click', () => {
                        window.location.href = item.url || '#';
                    });
                    results.appendChild(resultItem);
                });

                results.innerHTML += `
                    <div class="external-search-link">
                        <a href="https://nlpdl.nlp.gov.ph/TechnoAklatan.htm#gsc.tab=0&gsc.q=${encodeURIComponent(query)}" target="_blank">
                            Search more on TechnoAklatan <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                        </a>
                    </div>
                `;
            }

            results.classList.add('active');
        };

        // Search on input
        let searchTimeout;
        input.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                performSearch(e.target.value);
            }, 300);
        });

        // Search on button click
        button.addEventListener('click', () => {
            performSearch(input.value);
        });

        // Search on Enter key
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                performSearch(input.value);
            }
        });

        // Close results when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.shadowRoot.contains(e.target)) {
                results.classList.remove('active');
            }
        });

        // Handle escape key
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                results.classList.remove('active');
            }
        });
    }
}

customElements.define('custom-search', CustomSearch);

