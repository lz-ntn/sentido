        // Header scroll effect
        window.addEventListener('scroll', () => {
            const header = document.getElementById('header');
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Mobile menu toggle
        const menuToggle = document.getElementById('menu-toggle');
        const navMenu = document.getElementById('nav-menu');

        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });

        // Smooth scroll for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Intersection Observer for fade-in animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe all fade-in elements
        document.querySelectorAll('.fade-in').forEach(el => {
            observer.observe(el);
        });

        // Quiz functionality
        const quizOptions = document.querySelectorAll('.quiz-option');
        const quizResult = document.getElementById('quiz-result');
        const resultText = document.getElementById('result-text');

        const results = {
            filosofica: {
                title: "Perspectiva Filosófica",
                description: "Você tende a acreditar que o sentido da vida é algo que criamos ativamente através de nossas escolhas, reflexões e ações. Como os existencialistas, você valoriza a liberdade individual e a responsabilidade pessoal na construção do significado. Sua jornada envolve questionamento constante, autenticidade e a criação consciente do seu próprio caminho.",
                icon: "fas fa-brain"
            },
            cientifica: {
                title: "Perspectiva Científica",
                description: "Você encontra sentido na compreensão racional do universo e na busca pelo conhecimento. Para você, o significado emerge da nossa capacidade de descobrir as leis naturais, explorar os mistérios do cosmos e contribuir para o progresso humano através da ciência. Você valoriza evidências, método científico e a beleza das descobertas.",
                icon: "fas fa-microscope"
            },
            espiritual: {
                title: "Perspectiva Espiritual",
                description: "Você sente que existe algo sagrado ou transcendente que dá propósito à existência. Pode ser através de uma religião específica, espiritualidade pessoal, ou conexão com algo maior que nós mesmos. Você valoriza práticas contemplativas, crescimento espiritual e a sensação de fazer parte de algo infinito e significativo.",
                icon: "fas fa-pray"
            },
            pessoal: {
                title: "Perspectiva Pessoal/Relacional",
                description: "Para você, o sentido da vida está nas conexões humanas profundas - amor, família, amizade, comunidade. Você encontra significado nas experiências compartilhadas, no cuidado mútuo e na capacidade de impactar positivamente a vida de outras pessoas. Seu propósito está intimamente ligado aos relacionamentos e ao bem-estar coletivo.",
                icon: "fas fa-heart"
            }
        };

        quizOptions.forEach(option => {
            option.addEventListener('click', () => {
                // Remove previous selections
                quizOptions.forEach(opt => opt.classList.remove('selected'));
                
                // Add selection to clicked option
                option.classList.add('selected');
                
                // Get result type
                const resultType = option.dataset.result;
                const result = results[resultType];
                
                // Show result
                resultText.innerHTML = `
                    <div style="text-align: center; margin-bottom: 1rem;">
                        <i class="${result.icon}" style="font-size: 3rem; color: var(--primary-color); margin-bottom: 1rem;"></i>
                        <h4 style="color: var(--secondary-color); margin-bottom: 1rem;">${result.title}</h4>
                    </div>
                    <p style="text-align: left; line-height: 1.6;">${result.description}</p>
                    <div style="margin-top: 1.5rem; padding: 1rem; background: rgba(99, 102, 241, 0.1); border-radius: 10px; border-left: 4px solid var(--primary-color);">
                        <p style="margin: 0; font-style: italic; color: var(--text-secondary);">
                            "Lembre-se: todas as perspectivas têm valor e você pode resonar com elementos de múltiplas abordagens. O importante é continuar explorando e refinando sua compreensão pessoal do sentido da vida."
                        </p>
                    </div>
                `;
                
                quizResult.style.display = 'block';
                
                // Smooth scroll to result
                setTimeout(() => {
                    quizResult.scrollIntoView({
                        behavior: 'smooth',
                        block: 'nearest'
                    });
                }, 300);
            });
        });

        // Add typing effect to hero title
        const heroTitle = document.querySelector('.hero h1');
        const originalText = heroTitle.textContent;
        heroTitle.textContent = '';

        function typeWriter(text, element, speed = 100) {
            let i = 0;
            function type() {
                if (i < text.length) {
                    element.textContent += text.charAt(i);
                    i++;
                    setTimeout(type, speed);
                }
            }
            type();
        }

        // Start typing effect after a short delay
        setTimeout(() => {
            typeWriter(originalText, heroTitle, 80);
        }, 1000);

        // Add floating animation to cards
        const cards = document.querySelectorAll('.perspective-card');
        cards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.2}s`;
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-10px) rotateY(5deg)';
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) rotateY(0)';
            });
        });

        // Add particle effect to hero section
        function createParticle() {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: rgba(99, 102, 241, 0.6);
                border-radius: 50%;
                pointer-events: none;
                animation: float 6s linear infinite;
                left: ${Math.random() * 100}%;
                top: 100%;
                z-index: 0;
            `;
            
            document.querySelector('.hero').appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 6000);
        }

        // Create particles periodically
        setInterval(createParticle, 2000);

        // Add CSS for particle animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes float {
                to {
                    transform: translateY(-100vh) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);

        // Add interactive hover effects to hero profiles
        const heroProfiles = document.querySelectorAll('.hero-profile');
        heroProfiles.forEach(profile => {
            profile.addEventListener('mouseenter', () => {
                profile.style.transform = 'translateX(10px)';
                profile.style.borderLeft = '4px solid var(--secondary-color)';
            });
            profile.addEventListener('mouseleave', () => {
                profile.style.transform = 'translateX(0)';
                profile.style.borderLeft = '4px solid var(--primary-color)';
            });
        });

        // Add progress indicator for reading
        function createProgressBar() {
            const progressBar = document.createElement('div');
            progressBar.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 0%;
                height: 3px;
                background: var(--gradient);
                z-index: 1001;
                transition: width 0.3s ease;
            `;
            document.body.appendChild(progressBar);

            window.addEventListener('scroll', () => {
                const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
                const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
                const scrolled = (winScroll / height) * 100;
                progressBar.style.width = scrolled + '%';
            });
        }

        createProgressBar();

        // Add testimonials rotation effect
        const testimonials = [
            {
                text: "A vida não é sobre encontrar você mesmo. A vida é sobre criar você mesmo.",
                author: "George Bernard Shaw"
            },
            {
                text: "O sentido da vida é dar sentido à vida.",
                author: "Viktor Frankl"
            },
            {
                text: "Não existe um caminho para a felicidade. A felicidade é o caminho.",
                author: "Buda"
            },
            {
                text: "O único modo de fazer sentido da mudança é mergulhar nela, mover-se com ela e juntar-se à dança.",
                author: "Alan Watts"
            }
        ];

        let currentTestimonial = 0;
        
        function createTestimonialSection() {
            const testimonialSection = document.createElement('div');
            testimonialSection.style.cssText = `
                text-align: center;
                padding: 3rem 2rem;
                margin: 2rem 0;
                background: rgba(99, 102, 241, 0.05);
                border-radius: 20px;
                transition: all 0.5s ease;
            `;
            
            const quote = document.createElement('p');
            quote.style.cssText = `
                font-size: 1.3rem;
                font-style: italic;
                margin-bottom: 1rem;
                color: var(--text-primary);
            `;
            
            const author = document.createElement('p');
            author.style.cssText = `
                color: var(--secondary-color);
                font-weight: 600;
            `;
            
            function updateTestimonial() {
                const testimonial = testimonials[currentTestimonial];
                quote.textContent = `"${testimonial.text}"`;
                author.textContent = `— ${testimonial.author}`;
                currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            }
            
            updateTestimonial();
            setInterval(updateTestimonial, 5000);
            
            testimonialSection.appendChild(quote);
            testimonialSection.appendChild(author);
            
            // Insert after heroes section
            const heroesSection = document.querySelector('.heroes-section');
            heroesSection.parentNode.insertBefore(testimonialSection, heroesSection.nextSibling);
        }

        createTestimonialSection();