class CustomCarousel extends HTMLElement {
    constructor() {
        super();
        this.currentSlide = 0;
        this.slides = [];
        this.autoPlayInterval = null;
    }

    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.render();
        this.initializeCarousel();
    }

    static get observedAttributes() {
        return ['autoplay', 'interval'];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (name === 'autoplay' && oldValue !== newValue) {
            if (newValue === 'true') {
                this.startAutoPlay();
            } else {
                this.stopAutoPlay();
            }
        }
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    --primary: #003366;
                    --secondary: #D4A017;
                    --accent: #1A3DA8;
                    --text-light: #ffffff;
                    display: block;
                    width: 100%;
                    margin: 0 auto;
                    padding: 0;
                }

                .carousel-container {
                    position: relative;
                    width: 100%;
                    max-width: 1200px;
                    margin: 0 auto;
                    overflow: hidden;
                    border-radius: 12px;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.1);
                    background: transparent;
                }

                .carousel-track {
                    display: flex;
                    transition: transform 0.5s ease-in-out;
                    height: 400px;
                    width: 100%;
                    margin: 0;
                    padding: 0;
                    background: transparent;
                }

                .carousel-slide {
                    min-width: 100%;
                    width: 100%;
                    height: 100%;
                    position: relative;
                    display: block;
                    overflow: hidden;
                    margin: 0;
                    padding: 0;
                    background: transparent;
                }

                .carousel-slide img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    object-position: center;
                    display: block;
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    margin: 0;
                    padding: 0;
                    min-width: 100%;
                    min-height: 100%;
                }

                .slide-content {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    text-align: center;
                    padding: 2rem;
                    z-index: 2;
                    background: linear-gradient(to bottom, rgba(0, 51, 102, 0.3), rgba(0, 51, 102, 0.5));
                    margin: 0;
                    box-sizing: border-box;
                }

                .slide-content h2 {
                    font-size: 2.5rem;
                    font-weight: 700;
                    margin-bottom: 1rem;
                    color: var(--text-light);
                    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
                }

                .slide-content p {
                    font-size: 1.25rem;
                    margin-bottom: 1.5rem;
                    color: var(--text-light);
                    opacity: 0.95;
                    text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.5);
                }

                .slide-content .btn {
                    display: inline-block;
                    padding: 0.75rem 2rem;
                    background-color: var(--secondary);
                    color: var(--text-light);
                    text-decoration: none;
                    border-radius: 6px;
                    font-weight: 600;
                    transition: transform 0.2s, box-shadow 0.2s;
                }

                .slide-content .btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(212, 160, 23, 0.4);
                }

                .carousel-nav {
                    position: absolute;
                    top: 50%;
                    transform: translateY(-50%);
                    background-color: rgba(255, 255, 255, 0.2);
                    border: none;
                    color: var(--text-light);
                    width: 48px;
                    height: 48px;
                    border-radius: 50%;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: background-color 0.3s;
                    z-index: 10;
                }

                .carousel-nav:hover {
                    background-color: rgba(255, 255, 255, 0.3);
                }

                .carousel-nav.prev {
                    left: 1rem;
                }

                .carousel-nav.next {
                    right: 1rem;
                }

                .carousel-indicators {
                    position: absolute;
                    bottom: 1.5rem;
                    left: 50%;
                    transform: translateX(-50%);
                    display: flex;
                    gap: 0.5rem;
                    z-index: 10;
                }

                .indicator {
                    width: 12px;
                    height: 12px;
                    border-radius: 50%;
                    background-color: rgba(255, 255, 255, 0.5);
                    border: none;
                    cursor: pointer;
                    transition: background-color 0.3s, transform 0.3s;
                    padding: 0;
                }

                .indicator.active {
                    background-color: var(--text-light);
                    transform: scale(1.2);
                }

                @media (max-width: 1024px) {
                    .carousel-container {
                        max-width: 100%;
                        margin-left: auto;
                        margin-right: auto;
                    }

                    .carousel-slide {
                        height: 350px;
                    }
                }

                @media (max-width: 768px) {
                    :host {
                        display: block;
                        width: 100%;
                        max-width: 100%;
                        margin: 0 auto;
                        padding: 0 15px;
                        background: transparent;
                    }

                    .carousel-container {
                        width: 100%;
                        max-width: 100%;
                        margin: 0 auto;
                        border-radius: 12px;
                        background: transparent;
                        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                        overflow: hidden;
                    }

                    .carousel-track {
                        width: 100%;
                        height: 100%;
                        background: transparent;
                    }

                    .carousel-slide {
                        width: 100%;
                        min-width: 100%;
                        background: transparent;
                    }

                    .carousel-slide img {
                        width: 100%;
                        height: 100%;
                        min-width: 100%;
                        min-height: 100%;
                        object-fit: cover;
                        object-position: center;
                        border-radius: 12px;
                    }

                    .carousel-slide {
                        height: 300px;
                    }

                    .slide-content {
                        padding: 1.5rem;
                    }

                    .slide-content h2 {
                        font-size: 1.75rem;
                    }

                    .slide-content p {
                        font-size: 1rem;
                    }

                    .carousel-nav {
                        width: 40px;
                        height: 40px;
                    }

                    .carousel-nav.prev {
                        left: 0.5rem;
                    }

                    .carousel-nav.next {
                        right: 0.5rem;
                    }
                }

                @media (max-width: 480px) {
                    .carousel-slide {
                        height: 250px;
                    }

                    .slide-content {
                        padding: 1rem;
                    }

                    .slide-content h2 {
                        font-size: 1.5rem;
                        margin-bottom: 0.75rem;
                    }

                    .slide-content p {
                        font-size: 0.875rem;
                        margin-bottom: 1rem;
                    }

                    .slide-content .btn {
                        padding: 0.625rem 1.5rem;
                        font-size: 0.875rem;
                    }

                    .carousel-nav {
                        width: 36px;
                        height: 36px;
                    }

                    .carousel-indicators {
                        bottom: 1rem;
                    }

                    .indicator {
                        width: 10px;
                        height: 10px;
                    }
                }
            </style>

            <div class="carousel-container">
                <div class="carousel-track" id="track">
                    <!-- Slides will be inserted here -->
                </div>
                <button class="carousel-nav prev" id="prevBtn" aria-label="Previous slide">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="15 18 9 12 15 6"></polyline>
                    </svg>
                </button>
                <button class="carousel-nav next" id="nextBtn" aria-label="Next slide">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                </button>
                <div class="carousel-indicators" id="indicators">
                    <!-- Indicators will be inserted here -->
                </div>
            </div>
        `;
    }

    initializeCarousel() {
        // Image slides with text content
        const imageSlides = [
            {
                image: 'assets/images/c1.png',
                alt: 'Carousel image 1',
                title: 'Welcome to EduHub',
                description: 'Your gateway to digital learning resources from the National Library of the Philippines',
                buttonText: 'Explore Resources',
                buttonLink: '#resources'
            },
            {
                image: 'assets/images/c2.png',
                alt: 'Carousel image 2',
                title: 'E-Learning Modules',
                description: 'Access comprehensive educational modules covering Philippine history, culture, and more',
                buttonText: 'Browse Modules',
                buttonLink: '#resources'
            },
            {
                image: 'assets/images/c3.png',
                alt: 'Carousel image 3',
                title: 'Multimedia Content',
                description: 'Discover video series, eBooks, and interactive learning materials',
                buttonText: 'View Content',
                buttonLink: '#resources'
            }
        ];

        const track = this.shadowRoot.getElementById('track');
        const indicators = this.shadowRoot.getElementById('indicators');

        // Create slides
        imageSlides.forEach((slide, index) => {
            const slideElement = document.createElement('div');
            slideElement.className = 'carousel-slide';
            
            // Add image
            const img = document.createElement('img');
            img.src = slide.image;
            img.alt = slide.alt;
            slideElement.appendChild(img);
            
            // Add text overlay
            const slideContent = document.createElement('div');
            slideContent.className = 'slide-content';
            slideContent.innerHTML = `
                <div>
                    <h2>${slide.title}</h2>
                    <p>${slide.description}</p>
                    <a href="${slide.buttonLink}" class="btn">${slide.buttonText}</a>
                </div>
            `;
            slideElement.appendChild(slideContent);
            
            track.appendChild(slideElement);
            this.slides.push(slideElement);

            // Create indicator
            const indicator = document.createElement('button');
            indicator.className = 'indicator';
            if (index === 0) indicator.classList.add('active');
            indicator.setAttribute('aria-label', `Go to slide ${index + 1}`);
            indicator.addEventListener('click', () => this.goToSlide(index));
            indicators.appendChild(indicator);
        });

        // Navigation buttons
        this.shadowRoot.getElementById('prevBtn').addEventListener('click', () => this.prevSlide());
        this.shadowRoot.getElementById('nextBtn').addEventListener('click', () => this.nextSlide());

        // Initialize
        this.updateCarousel();

        // Auto-play if enabled
        if (this.getAttribute('autoplay') === 'true') {
            this.startAutoPlay();
        }
    }

    goToSlide(index) {
        this.currentSlide = index;
        this.updateCarousel();
        this.stopAutoPlay();
        if (this.getAttribute('autoplay') === 'true') {
            setTimeout(() => this.startAutoPlay(), 5000);
        }
    }

    nextSlide() {
        this.currentSlide = (this.currentSlide + 1) % this.slides.length;
        this.updateCarousel();
    }

    prevSlide() {
        this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
        this.updateCarousel();
    }

    updateCarousel() {
        const track = this.shadowRoot.getElementById('track');
        track.style.transform = `translateX(-${this.currentSlide * 100}%)`;

        // Update indicators
        const indicators = this.shadowRoot.querySelectorAll('.indicator');
        indicators.forEach((indicator, index) => {
            if (index === this.currentSlide) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
    }

    startAutoPlay() {
        const interval = parseInt(this.getAttribute('interval')) || 5000;
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, interval);
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }

    disconnectedCallback() {
        this.stopAutoPlay();
    }
}

customElements.define('custom-carousel', CustomCarousel);

