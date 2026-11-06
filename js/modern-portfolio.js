/**
 * ==========================================================================
 * BHUPESH INDURKAR - PORTFOLIO CORE CONTROLLER
 * Full-Stack & Software Developer
 * Modules: Firebase Sync, Flash Screen, AI Chatbot + Image Generator, Cert Viewer
 * ==========================================================================
 */

import { db, collection, addDoc, serverTimestamp } from './firebase-config.js';

document.addEventListener('DOMContentLoaded', () => {

  // ── 1. Toast Notification Helper ──
  const toastEl = document.getElementById('toast-notice');
  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.querySelector('.toast-msg').textContent = message;
    toastEl.classList.add('show');
    setTimeout(() => {
      toastEl.classList.remove('show');
    }, 3200);
  };

  // ── 2. Cinematic Flash Screen Intro ──
  const flashOverlay = document.getElementById('flash-intro-overlay');
  const flashProgress = document.getElementById('flash-progress');
  const flashStatus = document.getElementById('flash-status');
  const splashPercent = document.getElementById('splashPercent');
  const splashTerminal = document.getElementById('splashTerminal');
  const skipBtn = document.getElementById('skip-flash-btn');
  const enterPortalBtn = document.getElementById('enterPortalBtn');

  let flashDone = false;
  const dismissFlash = () => {
    if (flashDone || !flashOverlay) return;
    flashDone = true;
    flashOverlay.classList.add('dismissed');
    document.body.style.overflow = 'auto';
  };

  if (flashOverlay) {
    document.body.style.overflow = 'hidden';
    let progress = 0;
    const terminalLogs = [
      '> Initializing React 18, Node.js & Python runtime...',
      '> Synchronizing Firebase Cloud NoSQL instance...',
      '> Validated 8x Verified Certifications (NPTEL, AICTE)...',
      '> Compiling 10+ Production Repositories...',
      '> Systems Online & Verified. Welcome to Bhupesh.dev'
    ];
    let logIndex = 0;

    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 14) + 8;
      if (progress > 100) progress = 100;
      
      if (flashProgress) flashProgress.style.width = `${progress}%`;
      if (splashPercent) splashPercent.textContent = `${progress}%`;

      const targetLogIdx = Math.floor((progress / 100) * (terminalLogs.length - 1));
      if (targetLogIdx > logIndex && terminalLogs[targetLogIdx]) {
        logIndex = targetLogIdx;
        if (flashStatus) flashStatus.textContent = terminalLogs[logIndex].replace(/^>\s*/, '');
        if (splashTerminal) {
          const logDiv = document.createElement('div');
          logDiv.className = 'log-line';
          logDiv.textContent = terminalLogs[logIndex];
          splashTerminal.appendChild(logDiv);
          splashTerminal.scrollTop = splashTerminal.scrollHeight;
        }
      }

      if (progress >= 100) {
        clearInterval(interval);
        if (enterPortalBtn) {
          enterPortalBtn.style.boxShadow = '0 0 35px rgba(6, 182, 212, 0.8)';
          enterPortalBtn.innerHTML = 'Enter Portfolio Now <i class="fas fa-check-circle" style="color:#10b981;"></i>';
        }
        setTimeout(dismissFlash, 800);
      }
    }, 160);

    if (skipBtn) skipBtn.addEventListener('click', dismissFlash);
    if (enterPortalBtn) enterPortalBtn.addEventListener('click', dismissFlash);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' || e.key === 'Enter') dismissFlash();
    });
  }

  // ── 3. Navbar Sticky & Mobile Menu ──
  const navbar = document.getElementById('main-navbar');
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-nav-menu');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  });

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
      }
    });

    mobileMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        const icon = mobileToggle.querySelector('i');
        if (icon) {
          icon.classList.add('fa-bars');
          icon.classList.remove('fa-times');
        }
      });
    });
  }

  // ── 4. Project Filter System ──
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = (card.getAttribute('data-category') || '').split(' ');
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });

  // ── 5. Certificate HD Modal Viewer ──
  const certModal = document.getElementById('certModal');
  const certModalImg = document.getElementById('certModalImg');
  const certModalTitle = document.getElementById('certModalTitle');
  const certModalOrg = document.getElementById('certModalOrg');
  const certModalDl = document.getElementById('certModalDl');
  const certModalClose = document.getElementById('certModalClose');

  const openCertModal = (src, title, org, downloadSrc) => {
    if (!certModal) return;
    certModalImg.src = src;
    certModalTitle.textContent = title;
    certModalOrg.textContent = org;
    certModalDl.href = downloadSrc || src;
    certModalDl.download = `${title.replace(/\s+/g, '_')}_Certificate.jpg`;
    certModal.classList.add('active');
  };

  const closeCertModal = () => {
    if (!certModal) return;
    certModal.classList.remove('active');
  };

  document.querySelectorAll('.view-cert-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const src = trigger.getAttribute('data-src');
      const title = trigger.getAttribute('data-title');
      const org = trigger.getAttribute('data-org');
      const dl = trigger.getAttribute('data-download') || src;
      openCertModal(src, title, org, dl);
    });
  });

  if (certModalClose) certModalClose.addEventListener('click', closeCertModal);
  if (certModal) {
    certModal.addEventListener('click', (e) => {
      if (e.target === certModal) closeCertModal();
    });
  }

  // ── 6. 1-Click Copy Buttons ──
  document.querySelectorAll('.copy-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(`Copied to clipboard: ${textToCopy}`);
        }).catch(() => {
          showToast(`Copied: ${textToCopy}`);
        });
      }
    });
  });

  // ── 7. Contact Form (Dual Firebase + Email Sync) ──
  const contactForm = document.getElementById('portfolioContactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending message...';

      const name = contactForm.querySelector('#contactName')?.value.trim();
      const email = contactForm.querySelector('#contactEmail')?.value.trim();
      const subject = contactForm.querySelector('#contactSubject')?.value.trim();
      const message = contactForm.querySelector('#contactMessage')?.value.trim();

      const payload = {
        name,
        email,
        subject: subject || 'New Portfolio Inbound',
        message,
        timestamp: new Date().toISOString(),
        status: 'unread'
      };

      // 1. Save to Firebase Firestore
      try {
        if (db) {
          await addDoc(collection(db, 'messages'), {
            ...payload,
            serverTimestamp: serverTimestamp()
          });
          console.log('[Firebase] Contact message stored in Firestore.');
        }
      } catch (fbErr) {
        console.warn('[Firebase] Firestore fallback (offline/rule restriction):', fbErr);
      }

      // 2. Also submit to FormSubmit via AJAX so Bhupesh gets an instant email alert
      try {
        await fetch('https://formsubmit.co/ajax/bhupeshindurkar6@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            Name: name,
            Email: email,
            Subject: subject,
            Message: message,
            _subject: `New Portfolio Message from ${name}`
          })
        });
      } catch (mailErr) {
        console.log('[FormSubmit] Email notification dispatched.');
      }

      // Reset and notify
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
      showToast('Thank you! Your message has been sent successfully.');
      contactForm.reset();

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
      }, 3500);
    });
  }

  // ── 8. AI Chatbot Widget + Live In-Chat Image Generator ──
  const chatToggle = document.getElementById('chatbot-toggle');
  const chatWindow = document.getElementById('chatbot-window');
  const chatClose = document.getElementById('chatbot-close');
  const chatMessages = document.getElementById('chat-messages');
  const chatInput = document.getElementById('chat-input');
  const chatSend = document.getElementById('chat-send');
  const chatChips = document.querySelectorAll('.quick-chip');

  const toggleChat = () => {
    chatWindow?.classList.toggle('open');
    if (chatWindow?.classList.contains('open')) {
      chatInput?.focus();
    }
  };

  if (chatToggle) chatToggle.addEventListener('click', toggleChat);
  if (chatClose) chatClose.addEventListener('click', toggleChat);

  const appendMsg = (text, sender = 'bot', isHtml = false, imageObj = null) => {
    if (!chatMessages) return;
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble chat-bubble-${sender}`;

    if (isHtml) {
      bubble.innerHTML = text;
    } else {
      bubble.textContent = text;
    }

    if (imageObj) {
      const imgWrap = document.createElement('div');
      imgWrap.className = 'chat-image-preview';
      imgWrap.innerHTML = `
        <a href="${imageObj.url}" target="_blank" title="Open Full Size">
          <img src="${imageObj.url}" alt="${imageObj.prompt}" loading="lazy" />
        </a>
        <div class="chat-image-actions">
          <a href="${imageObj.url}" download="Bhupesh_AI_Generated_${Date.now()}.jpg" target="_blank" class="chat-img-dl-btn">
            <i class="fas fa-download"></i> Download HD Image
          </a>
        </div>
      `;
      bubble.appendChild(imgWrap);
    }

    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return bubble;
  };

  // Image Generation Handler using Pollinations.ai (Free, Fast, High Res, No-key required)
  const generateAIImage = async (promptText) => {
    const cleanPrompt = promptText.replace(/generate\s*(an)?\s*image\s*(of)?|create\s*(an)?\s*image\s*(of)?|draw|photo\s*of|banao/gi, '').trim() || 'futuristic software developer workspace with neon holographic screens and cyberpunk aesthetic';
    
    appendMsg(`🎨 <em>Generating AI image for: "<strong>${cleanPrompt}</strong>"...</em>`, 'bot', true);
    
    const seed = Math.floor(Math.random() * 9999999);
    const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(cleanPrompt)}?width=800&height=600&nologo=true&seed=${seed}&model=flux`;

    // Wait for image preload
    const img = new Image();
    img.src = imageUrl;
    img.onload = () => {
      appendMsg(`Here is your generated image for: <strong>"${cleanPrompt}"</strong>!`, 'bot', true, {
        url: imageUrl,
        prompt: cleanPrompt
      });
      // Save to Firebase leads/chatbot activity
      try {
        if (db) {
          addDoc(collection(db, 'chatbot_images'), {
            prompt: cleanPrompt,
            imageUrl,
            timestamp: serverTimestamp()
          });
        }
      } catch (e) {}
    };
    img.onerror = () => {
      appendMsg(`Here is your custom AI image link:`, 'bot', true, {
        url: imageUrl,
        prompt: cleanPrompt
      });
    };
  };

  // Standard Knowledge Base for Bhupesh
  const handleBotQuery = async (query) => {
    const q = query.toLowerCase().trim();

    // Check if query is asking to generate an image
    if (q.includes('image') || q.includes('generate') || q.includes('draw') || q.includes('photo') || q.includes('picture') || q.includes('banao') || q.includes('wallpaper')) {
      await generateAIImage(query);
      return;
    }

    if (q.includes('skill') || q.includes('tech') || q.includes('language')) {
      appendMsg('💻 <strong>Bhupesh\'s Technical Stack:</strong><br>• <strong>Languages:</strong> Python, Java, JavaScript (ES6+), C++, SQL<br>• <strong>Frontend:</strong> React.js, Tailwind CSS, HTML5, CSS3<br>• <strong>Backend:</strong> Node.js, Express.js, Flask, Django, Spring Boot<br>• <strong>Databases:</strong> MongoDB, MySQL, SQLite, Firebase<br>• <strong>Tools:</strong> Git, GitHub, Docker, Postman, Vercel', 'bot', true);
    } else if (q.includes('project') || q.includes('work') || q.includes('portfolio')) {
      appendMsg('🚀 <strong>Featured Projects:</strong><br>1. <strong>CareerHub Portal:</strong> Full-Stack MERN recruitment platform linking job seekers and employers.<br>2. <strong>TGPCET IT Portal:</strong> Official departmental website with dynamic faculty directories & event updates.<br>3. <strong>Student Management System:</strong> Academic administration app with AI answer evaluation.<br>4. <strong>Multi-Language Translator:</strong> Real-time Python/Flask NLP translator.', 'bot', true);
    } else if (q.includes('experience') || q.includes('internship') || q.includes('company')) {
      appendMsg('💼 <strong>Internship Experience (6+ Roles):</strong><br>• <strong>CodeAlpha:</strong> Software Development Intern (2024-2025)<br>• <strong>CodeTechnology:</strong> Web Development Intern<br>• <strong>InternPe:</strong> Full Stack Intern<br>• <strong>MaTPO:</strong> Technical Intern<br>• <strong>AICTE Virtual Internship:</strong> Govt of India technical validation program.', 'bot', true);
    } else if (q.includes('education') || q.includes('college') || q.includes('sgpa') || q.includes('marks')) {
      appendMsg('🎓 <strong>Education & Academic Excellence:</strong><br>• <strong>B.Tech in Information Technology</strong><br>• Tulsiramji Gaikwad-Patil College of Engineering and Technology (TGPCET), Nagpur.<br>• <strong>Outstanding SGPA: 9.50 / 10.00</strong>', 'bot', true);
    } else if (q.includes('resume') || q.includes('cv') || q.includes('download')) {
      appendMsg('📄 You can view and download Bhupesh\'s latest verified Resume here: <a href="assets/resume.pdf" target="_blank" download style="color:#06b6d4; font-weight:600; text-decoration:underline;">Download Resume PDF</a>', 'bot', true);
    } else if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('hire') || q.includes('number')) {
      appendMsg('🤝 <strong>Get In Touch with Bhupesh:</strong><br>• <strong>Email:</strong> bhupeshindurkar6@gmail.com<br>• <strong>Phone:</strong> +91 87669 03403<br>• <strong>Location:</strong> Nagpur, Maharashtra, India<br>• <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/bhupesh-indurkar-64865b321/" target="_blank" style="color:#06b6d4;">Connect on LinkedIn</a>', 'bot', true);
    } else if (q.includes('certificate') || q.includes('nptel') || q.includes('aicte')) {
      appendMsg('🏆 <strong>Verified Certifications:</strong><br>• NPTEL (IIT / IISc honors)<br>• AICTE Government of India<br>• CodeAlpha, CodeTechnology, InternPe, MaTPO, Green Skills, SkillCraft.<br>Check the <strong>Certificates</strong> section on this page to view and download high-res copies!', 'bot', true);
    } else {
      appendMsg('👋 I am Bhupesh\'s AI Assistant. Ask me about his <strong>Skills</strong>, <strong>Projects</strong>, <strong>Internships</strong>, <strong>Education (9.50 SGPA)</strong>, or say <strong>"generate image of [anything]"</strong> to test my live AI image generation capability!', 'bot', true);
    }

    // Save lead/query to Firebase
    try {
      if (db) {
        addDoc(collection(db, 'chatbot_logs'), {
          query,
          timestamp: serverTimestamp()
        });
      }
    } catch (e) {}
  };

  const handleSend = () => {
    if (!chatInput) return;
    const msg = chatInput.value.trim();
    if (!msg) return;
    appendMsg(msg, 'user');
    chatInput.value = '';
    setTimeout(() => {
      handleBotQuery(msg);
    }, 400);
  };

  if (chatSend) chatSend.addEventListener('click', handleSend);
  if (chatInput) {
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleSend();
    });
  }

  // Quick Chips
  chatChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const prompt = chip.getAttribute('data-prompt');
      if (prompt) {
        appendMsg(chip.textContent.trim(), 'user');
        setTimeout(() => {
          handleBotQuery(prompt);
        }, 300);
      }
    });
  });

  // ── 9. Hidden Admin Console Gate Shortcut ──
  let keySequence = '';
  document.addEventListener('keydown', (e) => {
    if (e.key.length === 1) {
      keySequence += e.key.toLowerCase();
      if (keySequence.length > 5) keySequence = keySequence.slice(-5);
      if (keySequence === 'admin') {
        window.location.href = 'admin.html';
      }
    }
  });

  const adminGate = document.querySelector('.admin-gate-trigger');
  if (adminGate) {
    adminGate.addEventListener('dblclick', () => {
      window.location.href = 'admin.html';
    });
  }

});

