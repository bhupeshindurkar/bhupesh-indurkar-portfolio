/**
 * Portfolio Redesign JavaScript
 * Interactive functionalities: scroll spy, project filters, certificate/project modals, skill progress animation
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Sidebar Toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const sidebar = document.getElementById('sidebar');

    if (mobileToggle && sidebar) {
        mobileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            sidebar.classList.toggle('mobile-active');
            
            // Toggle hamburger icon between bars and times
            const icon = mobileToggle.querySelector('i');
            if (icon) {
                if (sidebar.classList.contains('mobile-active')) {
                    icon.className = 'fas fa-times';
                } else {
                    icon.className = 'fas fa-bars';
                }
            }
        });

        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', (e) => {
            if (sidebar.classList.contains('mobile-active') && !sidebar.contains(e.target) && e.target !== mobileToggle) {
                sidebar.classList.remove('mobile-active');
                const icon = mobileToggle.querySelector('i');
                if (icon) icon.className = 'fas fa-bars';
            }
        });
        
        // Close sidebar when clicking menu items
        const navLinks = sidebar.querySelectorAll('.nav-item');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                sidebar.classList.remove('mobile-active');
                const icon = mobileToggle.querySelector('i');
                if (icon) icon.className = 'fas fa-bars';
            });
        });
    }

    // 2. Active Scroll Spy (Intersection Observer)
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.sidebar-nav .nav-item');

    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // Trigger when section occupies the middle part of viewport
        threshold: 0
    };

    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                navItems.forEach(item => {
                    item.classList.remove('active');
                    if (item.getAttribute('href') === `#${sectionId}`) {
                        item.classList.add('active');
                    }
                });
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach(section => observer.observe(section));

    // 3. Project Filter Logic
    const filterButtons = document.querySelectorAll('.filter-btn-modern');
    const projectCards = document.querySelectorAll('.project-card-modern');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const categories = card.getAttribute('data-category').split(' ');
                
                if (filterValue === 'all' || categories.includes(filterValue)) {
                    card.style.display = 'flex';
                    // Retrigger fade-in animation
                    card.style.animation = 'none';
                    card.offsetHeight; // Trigger reflow
                    card.style.animation = null;
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 4. Skills Bar Animation
    const skillsSection = document.getElementById('skills');
    const progressFills = document.querySelectorAll('.skill-progress-fill');

    if (skillsSection && progressFills.length > 0) {
        const skillsObserverOptions = {
            root: null,
            threshold: 0.15
        };

        const skillsObserverCallback = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    progressFills.forEach(fill => {
                        const targetWidth = fill.getAttribute('data-width');
                        fill.style.width = targetWidth;
                    });
                    // Once animated, stop observing
                    observer.unobserve(entry.target);
                }
            });
        };

        const skillsObserver = new IntersectionObserver(skillsObserverCallback, skillsObserverOptions);
        skillsObserver.observe(skillsSection);
    }

    // 5. Modal Windows (Project details & Certificate Lightbox)
    const modalBackdrop = document.getElementById('modalBackdrop');
    const modalClose = document.getElementById('modalClose');
    const modalContent = document.getElementById('modalContent');

    if (modalBackdrop && modalClose && modalContent) {
        // Close modal helper
        const closeModal = () => {
            modalBackdrop.classList.remove('active');
            // Clean content to stop video or clear images
            setTimeout(() => {
                modalContent.innerHTML = '';
            }, 300);
        };

        modalClose.addEventListener('click', closeModal);
        modalBackdrop.addEventListener('click', (e) => {
            if (e.target === modalBackdrop) closeModal();
        });

        // ESC key close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modalBackdrop.classList.contains('active')) {
                closeModal();
            }
        });

        // Project detail trigger
        const projectDetailTriggers = document.querySelectorAll('.view-project-details');
        projectDetailTriggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                const card = trigger.closest('.project-card-modern');
                if (!card) return;

                const title = card.querySelector('.project-title-modern').textContent;
                const fullDesc = card.getAttribute('data-full-desc') || card.querySelector('.project-desc-modern').textContent;
                const imgSrc = card.querySelector('.project-thumb-wrapper img').getAttribute('src');
                const badges = card.querySelector('.project-badges').innerHTML;
                
                const githubLink = card.getAttribute('data-github') || 'https://github.com/bhupeshindurkar';
                const demoLink = card.getAttribute('data-demo') || '#';

                modalContent.innerHTML = `
                    <div class="modal-project">
                        <img class="modal-project-img" src="${imgSrc}" alt="${title}">
                        <div class="modal-project-header">
                            <span class="project-cat-tag">Project Details</span>
                            <h2 class="section-title-text" style="margin-bottom: 0.5rem; font-size: 1.8rem;">${title}</h2>
                            <div class="project-badges" style="margin-top: 0.8rem; margin-bottom: 1.5rem;">${badges}</div>
                        </div>
                        <p class="modal-project-desc">${fullDesc}</p>
                        <div class="hero-buttons" style="margin-bottom: 0;">
                            <a href="${demoLink}" target="_blank" class="btn-primary" style="padding: 0.7rem 1.5rem; font-size: 0.85rem;">Live Demo</a>
                            <a href="${githubLink}" target="_blank" class="btn-secondary" style="padding: 0.7rem 1.5rem; font-size: 0.85rem;">
                                <i class="fab fa-github"></i> View Code
                            </a>
                        </div>
                    </div>
                `;

                modalBackdrop.classList.add('active');
            });
        });

        // Certificate preview trigger
        const certPreviewTriggers = document.querySelectorAll('.preview-certificate');
        certPreviewTriggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                const imgSrc = trigger.getAttribute('data-src');
                const title = trigger.getAttribute('data-title') || 'Certificate Preview';

                let mediaHtml = '';
                if (imgSrc.toLowerCase().endsWith('.pdf')) {
                    mediaHtml = `<iframe class="modal-cert-pdf" src="${imgSrc}" style="width: 100%; height: 60vh; border: none; border-radius: 8px; margin-bottom: 1.5rem; background-color: rgba(255,255,255,0.03);"></iframe>`;
                } else {
                    mediaHtml = `<img class="modal-cert-img" src="${imgSrc}" alt="${title}" style="max-width: 100%; max-height: 60vh; object-fit: contain; border-radius: 8px; margin-bottom: 1.5rem;">`;
                }

                modalContent.innerHTML = `
                    <div class="modal-cert-preview" style="text-align: center;">
                        <h2 class="section-title-text" style="font-size: 1.5rem; margin-bottom: 1.5rem; justify-content: center;">${title}</h2>
                        ${mediaHtml}
                        <div>
                            <a href="${imgSrc}" download class="btn-primary" style="display: inline-block; padding: 0.7rem 1.5rem; font-size: 0.85rem; text-decoration: none;">
                                <i class="fas fa-download"></i> Download Certificate
                            </a>
                        </div>
                    </div>
                `;

                modalBackdrop.classList.add('active');
            });
        });
    }

    // 6. Handle homepage contact form submission and save to database
    const homeContactForm = document.querySelector('.contact-form');
    if (homeContactForm) {
        homeContactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = homeContactForm.querySelector('#submitBtn');
            const originalBtnContent = submitBtn.innerHTML;
            
            // Show loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            
            const name = document.getElementById('contactName').value.trim();
            const email = document.getElementById('contactEmail').value.trim();
            const subject = document.getElementById('contactSubject').value.trim();
            const message = document.getElementById('contactMessage').value.trim();
            
            // Save to database
            if (window.portfolioDB) {
                await window.portfolioDB.saveMessage(name, email, subject, message);
            }
            
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnContent;
                
                // Show success notification alert
                const successDiv = document.createElement('div');
                successDiv.style.position = 'fixed';
                successDiv.style.bottom = '30px';
                successDiv.style.left = '50%';
                successDiv.style.transform = 'translateX(-50%)';
                successDiv.style.background = 'rgba(46, 213, 115, 0.95)';
                successDiv.style.color = 'white';
                successDiv.style.padding = '12px 24px';
                successDiv.style.borderRadius = '30px';
                successDiv.style.zIndex = '99999';
                successDiv.style.fontWeight = '600';
                successDiv.style.boxShadow = '0 10px 25px rgba(0,0,0,0.3)';
                successDiv.innerHTML = '<i class="fas fa-check-circle"></i> Message compiled & transmitted successfully!';
                document.body.appendChild(successDiv);
                
                homeContactForm.reset();
                
                setTimeout(() => {
                    successDiv.style.transition = 'opacity 0.5s';
                    successDiv.style.opacity = '0';
                    setTimeout(() => successDiv.remove(), 500);
                }, 3000);
            }, 1200);
        });
    }
});
