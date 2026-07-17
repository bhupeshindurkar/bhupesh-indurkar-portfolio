/**
 * Portfolio Dynamic Content Loader & Scraper
 * Automatically compiles static HTML content on first run, saves it to database,
 * and renders sections dynamically on subsequent loads across all portfolio subpages.
 */

(function () {
    const LOCAL_CONTENT_KEY = 'portfolio_content_data';

    // ── HELPERS ──
    function getCleanText(selector, parent = document) {
        const el = parent.querySelector(selector);
        return el ? el.textContent.trim() : '';
    }

    function getAttr(selector, attr, parent = document) {
        const el = parent.querySelector(selector);
        return el ? el.getAttribute(attr) : '';
    }

    // ── SCRAPER: COMPILE CURRENT STATIC HTML CONTENT ──
    function scrapeStaticContent() {
        console.log('[PortfolioLoader] Compiling initial static HTML content...');
        const data = {
            profile: {
                name: getCleanText('.hero-left .name') || 'Bhupesh Indurkar',
                specialty: getCleanText('.hero-left .title-badge span') || 'Full Stack Development',
                heroDesc: document.querySelector('.hero-left .desc') ? document.querySelector('.hero-left .desc').innerHTML.trim() : 'Passionate software developer.',
                sidebarLogoIcon: getCleanText('.sidebar-logo-icon') || 'B',
                sidebarLogoText: getCleanText('.sidebar-logo-text') || 'Bhupesh I.',
                sidebarSubtitle: getCleanText('.sidebar-subtitle') || 'Full Stack Developer',
                availability: getCleanText('.availability-card p') || 'Open for Roles',
                resumeUrl: getAttr('.cv-container .btn-cv', 'href') || 'assets/Bhupesh_Indurkar_Resume.pdf',
                socials: {
                    github: getAttr('.social-links a[title="GitHub"]', 'href') || 'https://github.com/bhupeshindurkar',
                    linkedin: getAttr('.social-links a[title="LinkedIn"]', 'href') || 'https://www.linkedin.com',
                    youtube: getAttr('.social-links a[title="YouTube"]', 'href') || 'https://www.youtube.com',
                    instagram: getAttr('.social-links a[title="Instagram"]', 'href') || 'https://www.instagram.com'
                }
            },
            skills: [],
            projects: [],
            certifications: [],
            internships: [],
            education: {
                college: 'TGPCET, Nagpur',
                degree: 'B.Tech in Information Technology',
                currentCgpa: '9.50',
                semesters: '6/8',
                averageSgpa: '8.59',
                semestersList: {
                    sem1: '7.75',
                    sem2: '8.19',
                    sem3: '7.75',
                    sem4: '9.25',
                    sem5: '9.14',
                    sem6: '9.50',
                    sem7: 'Pending',
                    sem8: 'Pending'
                }
            }
        };

        // 1. Scrape Skills
        const skillsCatCards = document.querySelectorAll('.skills-cat-card');
        skillsCatCards.forEach((card, cardIdx) => {
            const catTitle = card.querySelector('h3').childNodes[1] ? card.querySelector('h3').childNodes[1].textContent.trim() : card.querySelector('h3').textContent.trim();
            const skillItems = card.querySelectorAll('.skill-bar-item');
            skillItems.forEach((item, itemIdx) => {
                const name = getCleanText('.skill-name-text', item);
                const percent = getCleanText('.skill-percent-text', item);
                data.skills.push({
                    id: `skill_${cardIdx}_${itemIdx}_${Date.now()}`,
                    name: name,
                    percentage: percent,
                    category: catTitle
                });
            });
        });

        // 2. Scrape Projects
        const projectCards = document.querySelectorAll('.project-card-modern');
        projectCards.forEach((card, idx) => {
            const category = card.getAttribute('data-category') || 'web';
            const github = card.getAttribute('data-github') || '#';
            const demo = card.getAttribute('data-demo') || '#';
            const fullDesc = card.getAttribute('data-full-desc') || '';
            const img = getAttr('.project-thumb-wrapper img', 'src', card);
            const catTag = getCleanText('.project-cat-tag', card);
            const title = getCleanText('.project-title-modern', card);
            const shortDesc = getCleanText('.project-desc-modern', card);
            
            const badges = [];
            const badgeSpans = card.querySelectorAll('.project-badges .badge-tech');
            badgeSpans.forEach(span => badges.push(span.textContent.trim()));

            data.projects.push({
                id: `proj_${idx}_${Date.now()}`,
                title: title,
                category: category,
                catTag: catTag,
                shortDesc: shortDesc,
                fullDesc: fullDesc,
                image: img,
                github: github,
                demo: demo,
                badges: badges
            });
        });

        // 3. Scrape Certifications
        const certCards = document.querySelectorAll('.certs-column .cert-card-interactive');
        certCards.forEach((card, idx) => {
            const title = getCleanText('.cert-card-title', card);
            const org = getCleanText('.cert-card-org', card);
            const desc = getCleanText('.cert-card-desc', card);
            const fileUrl = getAttr('.preview-certificate', 'data-src', card);
            data.certifications.push({
                id: `cert_${idx}_${Date.now()}`,
                title: title,
                organization: org,
                desc: desc,
                fileUrl: fileUrl
            });
        });

        // 4. Scrape Internships
        const internCards = document.querySelectorAll('.interns-column .intern-card-interactive');
        internCards.forEach((card, idx) => {
            const title = getCleanText('.intern-card-title', card);
            const org = getCleanText('.intern-card-org', card);
            const desc = getCleanText('.intern-card-desc', card);
            const fileUrl = getAttr('.preview-certificate', 'data-src', card);
            data.internships.push({
                id: `intern_${idx}_${Date.now()}`,
                title: title,
                organization: org,
                desc: desc,
                fileUrl: fileUrl
            });
        });

        // Save scraped configurations into localStorage database
        localStorage.setItem(LOCAL_CONTENT_KEY, JSON.stringify(data));
        if (window.portfolioDB && window.portfolioDB.isFirebaseEnabled()) {
            window.portfolioDB.savePortfolioData(data);
        }
        return data;
    }

    // ── RENDERER: INJECT DYNAMIC CONTENT INTO DOM ──
    function renderPortfolioContent(data) {
        if (!data) return;

        // 1. Profile & Hero Section
        const profile = data.profile;
        if (profile) {
            const nameEl = document.querySelector('.hero-left .name');
            if (nameEl) nameEl.textContent = profile.name;

            const specialtyEl = document.querySelector('.hero-left .title-badge span');
            if (specialtyEl) specialtyEl.textContent = profile.specialty;

            const descEl = document.querySelector('.hero-left .desc');
            if (descEl) descEl.innerHTML = profile.heroDesc;

            const sideIconEl = document.querySelector('.sidebar-logo-icon');
            if (sideIconEl) sideIconEl.textContent = profile.sidebarLogoIcon;

            const sideLogoEl = document.querySelector('.sidebar-logo-text');
            if (sideLogoEl) sideLogoEl.textContent = profile.sidebarLogoText;

            const sideSubEl = document.querySelector('.sidebar-subtitle');
            if (sideSubEl) sideSubEl.textContent = profile.sidebarSubtitle;

            const availEl = document.querySelector('.availability-card p');
            if (availEl) availEl.textContent = profile.availability;

            const cvBtn = document.querySelector('.cv-container .btn-cv');
            if (cvBtn) cvBtn.setAttribute('href', profile.resumeUrl);

            // Social links mapping
            if (profile.socials) {
                const ghLinks = document.querySelectorAll('.social-links a[title="GitHub"], .contact-social-btn.github');
                ghLinks.forEach(link => link.setAttribute('href', profile.socials.github));

                const liLinks = document.querySelectorAll('.social-links a[title="LinkedIn"], .contact-social-btn.linkedin');
                liLinks.forEach(link => link.setAttribute('href', profile.socials.linkedin));

                const ytLinks = document.querySelectorAll('.social-links a[title="YouTube"]');
                ytLinks.forEach(link => link.setAttribute('href', profile.socials.youtube));

                const igLinks = document.querySelectorAll('.social-links a[title="Instagram"], .contact-social-btn.instagram');
                igLinks.forEach(link => link.setAttribute('href', profile.socials.instagram));
            }
        }

        // 2. Render Skills List
        const skillsContainer = document.querySelector('.skills-layout');
        if (skillsContainer && data.skills && data.skills.length > 0) {
            skillsContainer.innerHTML = '';

            // Group skills by category
            const categories = {};
            data.skills.forEach(skill => {
                if (!categories[skill.category]) {
                    categories[skill.category] = [];
                }
                categories[skill.category].push(skill);
            });

            // Icons dictionary for categories
            const catIcons = {
                'Languages': 'fa-terminal',
                'Frameworks': 'fa-cubes',
                'Tools & DBs': 'fa-tools',
                'Databases': 'fa-database',
                'Backend': 'fa-server',
                'Frontend': 'fa-laptop-code'
            };

            for (const [catName, list] of Object.entries(categories)) {
                const catCard = document.createElement('div');
                catCard.className = 'skills-cat-card';

                const icon = catIcons[catName] || 'fa-code-branch';
                catCard.innerHTML = `<h3><i class="fas ${icon}"></i> ${catName}</h3>`;

                list.forEach(skill => {
                    const barItem = document.createElement('div');
                    barItem.className = 'skill-bar-item';
                    barItem.innerHTML = `
                        <div class="skill-info">
                            <span class="skill-name-text">${skill.name}</span>
                            <span class="skill-percent-text">${skill.percentage}</span>
                        </div>
                        <div class="skill-progress-bg">
                            <div class="skill-progress-fill" data-width="${skill.percentage}"></div>
                        </div>
                    `;
                    catCard.appendChild(barItem);
                });

                skillsContainer.appendChild(catCard);
            }
        }

        // 3. Render Projects Grid
        const projectsContainer = document.querySelector('.projects-grid-modern');
        if (projectsContainer && data.projects && data.projects.length > 0) {
            projectsContainer.innerHTML = '';
            data.projects.forEach(proj => {
                const card = document.createElement('div');
                card.className = 'project-card-modern';
                card.setAttribute('data-category', proj.category);
                card.setAttribute('data-github', proj.github);
                card.setAttribute('data-demo', proj.demo);
                card.setAttribute('data-full-desc', proj.fullDesc);

                const badgeHtml = proj.badges.map(b => `<span class="badge-tech">${b}</span>`).join('');
                
                card.innerHTML = `
                    <div class="project-thumb-wrapper">
                        <img src="${proj.image}" alt="${proj.title}">
                        <div class="project-card-overlay">
                            <span class="overlay-btn view-project-details" title="View Details"><i class="fas fa-info-circle"></i></span>
                            <a href="${proj.demo !== '#' ? proj.demo : proj.github}" target="_blank" class="overlay-btn" title="Live Demo"><i class="fas fa-external-link-alt"></i></a>
                        </div>
                    </div>
                    <div class="project-info-modern">
                        <div>
                            <span class="project-cat-tag">${proj.catTag}</span>
                            <h3 class="project-title-modern">${proj.title}</h3>
                            <p class="project-desc-modern">${proj.shortDesc}</p>
                        </div>
                        <div class="project-badges">${badgeHtml}</div>
                    </div>
                `;
                projectsContainer.appendChild(card);
            });

            // Re-trigger projects modal detail triggers
            rebindProjectModalTriggers();
        }

        // 4. Render Certifications
        const certsContainer = document.querySelector('.certs-cards-grid');
        if (certsContainer && data.certifications && data.certifications.length > 0) {
            certsContainer.innerHTML = '';
            data.certifications.forEach(cert => {
                const card = document.createElement('div');
                card.className = 'cert-card-interactive';
                const fileExt = cert.fileUrl.split('.').pop().toLowerCase();
                const downloadName = cert.title.replace(/\s+/g, '_') + '.' + fileExt;

                card.innerHTML = `
                    <div class="cert-card-icon"><i class="fas fa-graduation-cap"></i></div>
                    <div class="cert-card-details">
                        <h4 class="cert-card-title">${cert.title}</h4>
                        <div class="cert-card-org"><i class="fas fa-university"></i> ${cert.organization}</div>
                        <p class="cert-card-desc">${cert.desc}</p>
                        <div class="cert-card-actions">
                            <span class="btn-cert-action preview-certificate" data-src="${cert.fileUrl}" data-title="${cert.title}"><i class="fas fa-eye"></i> View</span>
                            <a href="${cert.fileUrl}" download="${downloadName}" class="btn-cert-action download"><i class="fas fa-download"></i> Download</a>
                        </div>
                    </div>
                `;
                certsContainer.appendChild(card);
            });
        }

        // 5. Render Internships
        const internsContainer = document.querySelector('.interns-cards-grid');
        if (internsContainer && data.internships && data.internships.length > 0) {
            internsContainer.innerHTML = '';
            data.internships.forEach(intern => {
                const card = document.createElement('div');
                card.className = 'intern-card-interactive';
                const fileExt = intern.fileUrl.split('.').pop().toLowerCase();
                const downloadName = intern.title.replace(/\s+/g, '_') + '.' + fileExt;

                card.innerHTML = `
                    <div class="intern-card-icon"><i class="fas fa-code"></i></div>
                    <div class="intern-card-details">
                        <h4 class="intern-card-title">${intern.title}</h4>
                        <div class="intern-card-org"><i class="fas fa-building"></i> ${intern.organization}</div>
                        <p class="intern-card-desc">${intern.desc}</p>
                        <div class="intern-card-actions">
                            <span class="btn-cert-action preview-certificate" data-src="${intern.fileUrl}" data-title="${intern.title}"><i class="fas fa-eye"></i> View</span>
                            <a href="${intern.fileUrl}" download="${downloadName}" class="btn-cert-action download"><i class="fas fa-download"></i> Download</a>
                        </div>
                    </div>
                `;
                internsContainer.appendChild(card);
            });
        }

        // 6. Render Stats Band & Academic Education dynamically
        const statProj = document.getElementById('stat-projects-count');
        if (statProj && data.projects) {
            statProj.textContent = data.projects.length + '+';
        }
        const statIntern = document.getElementById('stat-internships-count');
        if (statIntern && data.internships) {
            statIntern.textContent = data.internships.length + '+';
        }
        const edu = data.education;
        if (edu) {
            const statCgpa = document.getElementById('stat-current-sgpa');
            if (statCgpa) statCgpa.textContent = edu.currentCgpa || '9.50';

            const statSems = document.getElementById('stat-semesters-completed');
            if (statSems) statSems.textContent = edu.semesters || '6/8';

            // Render Academic Profile Info
            const displayDegree = document.getElementById('edu-display-degree');
            if (displayDegree) displayDegree.textContent = edu.degree || 'B.Tech in Information Technology';

            const displayCollege = document.getElementById('edu-display-college');
            if (displayCollege) displayCollege.textContent = edu.college || 'TGPCET, Nagpur';

            const displayCgpa = document.getElementById('edu-display-cgpa');
            if (displayCgpa) displayCgpa.textContent = edu.currentCgpa || '9.50';

            const displayAverage = document.getElementById('edu-display-average');
            if (displayAverage) displayAverage.textContent = edu.averageSgpa || '8.59';

            // Render Semester-wise SGPA Table Body
            const tableBody = document.getElementById('semester-table-body');
            if (tableBody && edu.semestersList) {
                tableBody.innerHTML = '';
                const semKeys = ['sem1', 'sem2', 'sem3', 'sem4', 'sem5', 'sem6', 'sem7', 'sem8'];
                const semNames = ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6', 'Semester 7', 'Semester 8'];

                semKeys.forEach((key, idx) => {
                    const sgpaRaw = edu.semestersList[key] || 'Pending';
                    const sgpaNum = parseFloat(sgpaRaw);
                    const isPending = isNaN(sgpaNum);

                    const sgpaText = isPending ? 'Pending' : sgpaNum.toFixed(2);
                    const fillPercent = isPending ? 0 : Math.min(Math.max(sgpaNum * 10, 0), 100);

                    const tr = document.createElement('tr');
                    tr.style.borderBottom = '1px solid rgba(255, 255, 255, 0.03)';
                    tr.style.transition = 'background 0.3s ease';

                    // Hover background effect
                    tr.addEventListener('mouseenter', () => { tr.style.background = 'rgba(255, 255, 255, 0.01)'; });
                    tr.addEventListener('mouseleave', () => { tr.style.background = 'transparent'; });

                    tr.innerHTML = `
                        <td style="padding: 1rem 1.5rem;"><span style="background: rgba(139, 92, 246, 0.1); border: 1px solid rgba(139, 92, 246, 0.2); padding: 0.3rem 0.8rem; border-radius: 6px; font-size: 0.85rem; font-weight: 600; color: #a5b4fc; display: inline-block;">${semNames[idx]}</span></td>
                        <td style="padding: 1rem 1.5rem;"><span style="font-weight: 700; font-family: var(--font-heading); color: ${isPending ? 'var(--text-muted)' : (sgpaNum >= 9.0 ? 'var(--neon-pink)' : 'var(--text-primary)')}; font-size: 1rem;">${sgpaText}</span></td>
                        <td style="padding: 1rem 1.5rem; min-width: 150px;">
                            <div style="background: rgba(255, 255, 255, 0.05); height: 8px; border-radius: 4px; overflow: hidden; max-width: 200px; box-shadow: inset 0 1px 3px rgba(0,0,0,0.2);">
                                <div style="width: ${fillPercent}%; height: 100%; background: linear-gradient(90deg, var(--neon-purple), var(--neon-blue)); border-radius: 4px; transition: width 1s cubic-bezier(0.1, 1, 0.1, 1);"></div>
                            </div>
                        </td>
                        <td style="padding: 1rem 1.5rem;"><span style="padding: 0.25rem 0.6rem; border-radius: 20px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; background: ${isPending ? 'rgba(98, 98, 132, 0.12)' : 'rgba(16, 185, 129, 0.12)'}; color: ${isPending ? 'var(--text-secondary)' : '#34d399'}; border: 1px solid ${isPending ? 'rgba(98, 98, 132, 0.2)' : 'rgba(52, 211, 153, 0.2)'};">${isPending ? 'Upcoming' : 'Completed'}</span></td>
                    `;
                    tableBody.appendChild(tr);
                });
            }
        }

        // Rebind certificate preview event listeners
        rebindCertificatePreviewTriggers();
    }

    // Helper: Rebind project preview details
    function rebindProjectModalTriggers() {
        const backdrop = document.getElementById('modalBackdrop');
        const content = document.getElementById('modalContent');
        const triggers = document.querySelectorAll('.view-project-details');

        if (!backdrop || !content) return;

        triggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                const card = trigger.closest('.project-card-modern');
                if (!card) return;

                const title = card.querySelector('.project-title-modern').textContent;
                const fullDesc = card.getAttribute('data-full-desc');
                const imgSrc = card.querySelector('.project-thumb-wrapper img').getAttribute('src');
                const badges = card.querySelector('.project-badges').innerHTML;
                const githubLink = card.getAttribute('data-github') || '#';
                const demoLink = card.getAttribute('data-demo') || '#';

                content.innerHTML = `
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
                backdrop.classList.add('active');
            });
        });
    }

    // Helper: Rebind certificate lightbox preview details
    function rebindCertificatePreviewTriggers() {
        const backdrop = document.getElementById('modalBackdrop');
        const content = document.getElementById('modalContent');
        const triggers = document.querySelectorAll('.preview-certificate');

        if (!backdrop || !content) return;

        triggers.forEach(trigger => {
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

                content.innerHTML = `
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
                backdrop.classList.add('active');
            });
        });
    }

    // ── MAIN EXECUTION CONTROLLER ──
    async function loadPortfolio() {
        let contentData = null;

        // 1. Try to read from central portfolioDB helper (supports Firestore/Local fallback)
        if (window.portfolioDB) {
            contentData = await window.portfolioDB.getPortfolioData();
        }

        // 2. If null, try to read from direct localStorage
        if (!contentData) {
            try {
                const cached = localStorage.getItem(LOCAL_CONTENT_KEY);
                if (cached) contentData = JSON.parse(cached);
            } catch (e) {
                console.error(e);
            }
        }

        // 3. If STILL null, scrape the current static HTML and save it
        if (!contentData) {
            contentData = scrapeStaticContent();
        }

        // 4. Render the data into the DOM!
        renderPortfolioContent(contentData);
    }

    // Execute immediately on DOMContentLoaded
    document.addEventListener('DOMContentLoaded', loadPortfolio);

})();
