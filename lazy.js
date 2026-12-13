/* -- =====================================================================
       VANILLA ES6 JAVASCRIPT: PORTFOLIO DATA CONFIG & LAZY ENGINE
  ====================================================================== */
  
    /**
     * =========================================================================
     * CAROLINA'S PORTFOLIO CONTENT CONFIGURATION (PASTE YOUR MEDIA LINKS HERE)
     * =========================================================================
     * mediaType options:
     *   - 'video' -> Direct MP4/WebM link (replace 'INSERT_VIDEO_URL_HERE')
     *   - 'embed' -> YouTube or Vimeo embed URL (e.g. 'https://www.youtube.com/embed/ID')
     *   - 'audio' -> Direct MP3/WAV track + visual cover (replace 'INSERT_AUDIO_URL_HERE')
     *   - 'image' -> High-resolution image or multi-slide gallery array
     */
    const PORTFOLIO_PROJECTS = [
      {
        id: 'kinetic-showreel-2026',
        title: 'Kinetic Showreel 2026 — Motion & 3D Compilation',
        category: 'Motion & Video',
        role: 'Motion Designer & Art Director',
        client: 'Caroplane Studio (AU / MX)',
        badge: 'MP4 / 1080p',
        badgeClass: 'badge-purple',
        thumbnail: 'https://placehold.co/800x500/26085e/eb9a71?text=Kinetic+Showreel+2026',
        mediaType: 'video',
        mediaUrl: 'INSERT_VIDEO_URL_HERE',
        tools: ['After Effects', 'Cinema 4D', 'Premiere Pro', 'Illustrator'],
        waysOfWorking: ['Storyboarding', 'Deadline-Driven'],
        challenge: 'Synthesize 8+ years of 2D animation, Cinema 4D renders, and commercial edits into a fast-paced 45-second showreel built for Australian creative directors and studios.',
        process: 'Storyboarding rhythmic cuts synced to percussive audio, blending Cinema 4D camera moves with bespoke After Effects kinetic typography and color grading.',
        outcome: 'Delivers an immediate visual proof of range and motion sensibility within the opening 10 seconds for studio and client pitches.'
      },
      {
        id: 'mambo-au-campaign',
        title: 'Mambo AU — Summer Social & Retail Motion Campaign',
        category: 'Motion & Video',
        role: 'Multimedia & Motion Designer',
        client: 'Mambo Australia',
        badge: 'REEL / 9:16',
        badgeClass: 'badge-peach',
        thumbnail: 'https://placehold.co/800x500/8b62cc/f4f4f4?text=Mambo+AU+Social+%26+Motion',
        mediaType: 'video',
        mediaUrl: 'INSERT_VIDEO_URL_HERE',
        tools: ['After Effects', 'Premiere Pro', 'Photoshop', 'Illustrator'],
        waysOfWorking: ['Cross-Team Collaboration', 'Multi-Project Coordination'],
        challenge: 'Adapt Mambo’s bold surf-streetwear artwork into energetic motion assets for paid social ads, Instagram Reels, and in-store retail screens.',
        process: 'Prepared layered vector artwork in Illustrator, rigged graphic elements in After Effects, and delivered multi-aspect ratios (16:9, 9:16, 1:1).',
        outcome: 'Launched a unified suite of animated retail loops and social teasers that drove strong seasonal campaign engagement.'
      },
      {
        id: 'naturally-cos-organics',
        title: 'Naturally COS Organics — Launch Reel & IG Carousel',
        category: 'Digital & Campaign',
        role: 'Content Creator & Video Editor',
        client: 'Naturally COS Organics (Australia)',
        badge: 'SOCIAL / VIDEO',
        badgeClass: 'badge-purple',
        thumbnail: 'https://placehold.co/800x500/eb9a71/26085e?text=Naturally+COS+Launch+Reel',
        mediaType: 'video',
        mediaUrl: 'INSERT_VIDEO_URL_HERE',
        tools: ['CapCut', 'Premiere Pro', 'Canva', 'Photoshop'],
        waysOfWorking: ['Detail-Oriented', 'Deadline-Driven'],
        challenge: 'Highlight clean botanical skincare textures and product benefits in a mobile-first 90-second launch reel paired with an educational carousel.',
        process: 'Edited macro product clips with crisp kinetic callouts and warm organic grading, supported by modular Canva carousel templates for the brand team.',
        outcome: 'Boosted organic saves and profile engagement through clear ingredient storytelling and thumb-stopping motion hooks.'
      },
      {
        id: 'presso-brunch-identity',
        title: 'Presso Brunch Café — Brand Identity & LED Signage',
        category: 'Design & Print',
        role: 'Lead Brand & Visual Designer',
        client: 'Presso Brunch Café',
        badge: 'BRAND / PRINT',
        badgeClass: 'badge-olive',
        thumbnail: 'https://placehold.co/800x500/97a11c/f4f4f4?text=Presso+Brunch+Identity+%26+LED',
        mediaType: 'image',
        mediaUrl: 'INSERT_IMAGE_URL_HERE',
        gallery: [
          'https://placehold.co/1100x650/97a11c/f4f4f4?text=Presso+Brunch+Logo+System+%26+Palette',
          'https://placehold.co/1100x650/26085e/eb9a71?text=Custom+LED+Neon+Signage+Vector+Spec',
          'https://placehold.co/1100x650/f4f4f4/26085e?text=Menus,+Takeaway+Cups+%26+Print+Collateral'
        ],
        tools: ['Illustrator', 'InDesign', 'Photoshop'],
        waysOfWorking: ['Supplier & Printer Liaison', 'Detail-Oriented'],
        challenge: 'Build an inviting hospitality identity from the ground up that scaled from tactile print menus and cups to custom illuminated LED neon signage.',
        process: 'Crafted custom logotype geometry, print-ready InDesign menu layouts, and scaled technical vector fabrication files for sign manufacturers.',
        outcome: 'Delivered a cohesive physical and digital brand launch with direct supplier liaison ensuring colour and fabrication accuracy.'
      },
      {
        id: 'cbd-store-digital-packaging',
        title: 'The CBD Store — Digital Suite, Packaging & Audio Spot',
        category: 'Design & Print',
        role: 'Multimedia & Packaging Designer',
        client: 'The CBD Store',
        badge: 'AUDIO / PACK',
        badgeClass: 'badge-olive',
        thumbnail: 'https://placehold.co/800x500/26085e/97a11c?text=The+CBD+Store+Suite+%26+Audio',
        mediaType: 'audio',
        mediaUrl: 'https://placehold.co/1100x540/26085e/f4f4f4?text=The+CBD+Store+Brand+%26+Sound+Bed',
        audioUrl: 'INSERT_AUDIO_URL_HERE',
        tools: ['Illustrator', 'Photoshop', 'After Effects', 'Figma'],
        waysOfWorking: ['Supplier & Printer Liaison', 'Cross-Team Collaboration'],
        challenge: 'Establish compliant, trustworthy wellness packaging paired with digital banners and short-form audio-visual social explainers.',
        process: 'Designed die-line packaging artwork with Pantone/CMYK specs alongside clean Figma web banners and ambient-scored motion teasers.',
        outcome: 'Unified shelf appeal and online product education across retail and e-commerce touchpoints.'
      },
      {
        id: 'hidrisage-motion-infographics',
        title: 'Hidrisage — 3D & 2D Dermocosmetic Motion Infographics',
        category: 'Motion & Video',
        role: 'Motion Graphics Designer',
        client: 'Hidrisage Dermocosmetics',
        badge: 'INFOGRAPHIC / 3D',
        badgeClass: 'badge-purple',
        thumbnail: 'https://placehold.co/800x500/8b62cc/26085e?text=Hidrisage+Motion+Infographics',
        mediaType: 'embed',
        mediaUrl: 'INSERT_VIDEO_URL_HERE',
        tools: ['After Effects', 'Cinema 4D', 'Illustrator', 'Photoshop'],
        waysOfWorking: ['Storyboarding', 'Bilingual (English/Spanish)'],
        challenge: 'Visualize active skincare ingredients and clinical hydration benefits in clear, engaging motion infographics for bilingual audiences.',
        process: 'Translated scientific product briefs into clean 3D/2.5D visual metaphors using Cinema 4D and After Effects.',
        outcome: 'Elevated digital product launches with accessible visual explainers across social and point-of-sale displays.'
      },
      {
        id: 'unifin-hubspot-edm',
        title: 'Unifin Leasing — HubSpot CMS & EDM Campaign System',
        category: 'Digital & Campaign',
        role: 'Senior Digital & Campaign Designer',
        client: 'Unifin Financial',
        badge: 'HUBSPOT / EDM',
        badgeClass: 'badge-peach',
        thumbnail: 'https://placehold.co/800x500/eb9a71/26085e?text=Unifin+HubSpot+%26+EDM+System',
        mediaType: 'image',
        mediaUrl: 'INSERT_IMAGE_URL_HERE',
        gallery: [
          'https://placehold.co/1100x650/8b62cc/f4f4f4?text=Responsive+HubSpot+EDM+Templates',
          'https://placehold.co/1100x650/26085e/eb9a71?text=Web+Landing+Page+%26+Banner+System'
        ],
        tools: ['Figma', 'HubSpot CMS', 'Illustrator', 'Photoshop'],
        waysOfWorking: ['Multi-Project Coordination', 'Bilingual (English/Spanish)'],
        challenge: 'Standardize B2B lead-generation emails and landing page layouts across multiple financial product lines.',
        process: 'Architected modular Figma components and responsive EDM templates built for rapid deployment inside HubSpot CMS.',
        outcome: 'Cut campaign production turnaround time while improving mobile email legibility and brand consistency.'
      },
      {
        id: 'art-of-coming-back-books',
        title: 'The Art of Coming Back — 6-Book Series Print & Covers',
        category: 'Design & Print',
        role: 'Editorial & Print Designer',
        client: 'Philip J. Bradbury (Author)',
        badge: 'PRINT / 5x8"',
        badgeClass: 'badge-olive',
        thumbnail: 'https://placehold.co/800x500/97a11c/26085e?text=6-Book+Series+Covers+%26+Print',
        mediaType: 'image',
        mediaUrl: 'INSERT_IMAGE_URL_HERE',
        gallery: [
          'https://placehold.co/1100x650/26085e/f4f4f4?text=6-Book+Series+Front,+Back+%26+Spine+System',
          'https://placehold.co/1100x650/f4f4f4/26085e?text=5x8+Inch+Interior+Typesetting+%26+Pre-Press'
        ],
        tools: ['InDesign', 'Photoshop', 'Illustrator'],
        waysOfWorking: ['Detail-Oriented', 'Supplier & Printer Liaison'],
        challenge: 'Design a cohesive 6-book series covering front/back covers, spine alignment, and full interior typesetting formatted to strict 5x8" print specs.',
        process: 'Built master typographic grids in InDesign, crafted symbolic cover artwork for each volume, and prepared CMYK press-ready PDFs.',
        outcome: 'Delivered six publication-ready volumes with zero pre-press errors and strong series cohesion.'
      }
    ];

    let selectedCategory = 'all';
    let selectedTool = 'all';

    const projectsGrid = document.getElementById('projectsGrid');
    const emptyState = document.getElementById('emptyState');
    const caseModal = document.getElementById('caseModal');
    const mMediaStage = document.getElementById('mMediaStage');

    /**
     * IntersectionObserver for lazy-loading project thumbnail images
     */
    const imgObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.removeAttribute('data-src');
            }
            observer.unobserve(img);
          }
        });
      },
      { rootMargin: '120px 0px' }
    );

    /**
     * Render filtered project cards
     */
    function renderGallery() {
      document.getElementById('totalCount').textContent = PORTFOLIO_PROJECTS.length;

      const filtered = PORTFOLIO_PROJECTS.filter((item) => {
        const catMatch = selectedCategory === 'all' || item.category === selectedCategory;
        const toolMatch =
          selectedTool === 'all' ||
          item.tools.some((t) => t.toLowerCase().includes(selectedTool.toLowerCase()));
        return catMatch && toolMatch;
      });

      if (filtered.length === 0) {
        projectsGrid.innerHTML = '';
        emptyState.classList.add('is-visible');
        return;
      }

      emptyState.classList.remove('is-visible');

      projectsGrid.innerHTML = filtered
        .map(
          (p) => `
          <article
            class="project-card"
            role="button"
            tabindex="0"
            onclick="openCaseStudy('${p.id}')"
            onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openCaseStudy('${p.id}');}"
          >
            <div class="card-thumb-box">
              <!-- Lazy-loaded thumbnail via IntersectionObserver -->
              <img
                data-src="${p.thumbnail}"
                src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 10'%3E%3Crect width='16' height='10' fill='%2326085e'/%3E%3C/svg%3E"
                alt="${p.title}"
                loading="lazy"
                decoding="async"
                class="lazy-thumb"
              />
              <span class="card-format-badge ${p.badgeClass}">${p.badge}</span>
              <span class="card-star-corner" aria-hidden="true">
                <svg width="16" height="16"><use href="#motif-8-concave" fill="#26085e" /></svg>
              </span>
            </div>

            <div class="card-body">
              <div>
                <div class="card-meta-row">
                  <span class="card-cat-text">${p.category}</span>
                  <span class="card-cta-hint">Case Study →</span>
                </div>
                <h3 class="card-title">${p.title}</h3>
                <p class="card-role">Role: ${p.role}</p>
              </div>

              <div class="card-tags">
                ${p.tools.map((tool) => `<span class="card-tag">${tool}</span>`).join('')}
              </div>
            </div>
          </article>
        `
        )
        .join('');

      document.querySelectorAll('.lazy-thumb').forEach((img) => imgObserver.observe(img));
    }

    // Category Filter Listeners
    document.querySelectorAll('.cat-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedCategory = btn.dataset.category;
        document.querySelectorAll('.cat-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        renderGallery();
      });
    });

    // Tool Filter Listeners
    document.querySelectorAll('.tool-pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedTool = btn.dataset.tool;
        document.querySelectorAll('.tool-pill-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        renderGallery();
      });
    });

    function resetFilters() {
      selectedCategory = 'all';
      selectedTool = 'all';
      document.querySelector('.cat-btn[data-category="all"]').click();
      document.querySelector('.tool-pill-btn[data-tool="all"]').click();
    }

    /**
     * Open Case Study Modal & Inject Multimedia Asset On-Demand
     */
    function openCaseStudy(id) {
      const p = PORTFOLIO_PROJECTS.find((item) => item.id === id);
      if (!p) return;

      document.getElementById('mCatBadge').textContent = p.category;
      document.getElementById('mFormatBadge').textContent = p.badge;
      document.getElementById('mTitle').textContent = p.title;
      document.getElementById('mRoleClient').textContent = `${p.role} // ${p.client}`;
      document.getElementById('mChallenge').textContent = p.challenge;
      document.getElementById('mProcess').textContent = p.process;
      document.getElementById('mOutcome').textContent = p.outcome;

      const allTags = [...p.tools, ...(p.waysOfWorking || [])];
      document.getElementById('mTagsRow').innerHTML = allTags
        .map((tag) => `<span class="card-tag" style="background:#fff;border-color:var(--color-indigo);">${tag}</span>`)
        .join('');

      const isPlaceholder = !p.mediaUrl || p.mediaUrl.startsWith('INSERT_');

      if (p.mediaType === 'video') {
        if (isPlaceholder) {
          mMediaStage.innerHTML = `
            <div style="position:relative;aspect-ratio:16/9;display:grid;place-items:center;padding:1.5rem;text-align:center;color:#f4f4f4;">
              <img src="${p.thumbnail}" alt="${p.title}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.28;" />
              <div style="position:relative;z-index:2;max-width:440px;">
                <span style="display:inline-block;background:var(--color-purple);color:#fff;font-family:var(--font-code);font-size:0.72rem;font-weight:700;padding:0.28rem 0.75rem;border-radius:999px;margin-bottom:0.65rem;">
                  LAZY VIDEO PLAYER READY
                </span>
                <p style="font-family:var(--font-code);font-weight:700;font-size:1rem;margin-bottom:0.4rem;">
                  Paste your MP4 or Vimeo/YouTube link in <code>PORTFOLIO_PROJECTS</code>
                </p>
                <p style="font-family:var(--font-code);font-size:0.75rem;color:var(--color-peach);">
                  Placeholder: ${p.mediaUrl}
                </p>
              </div>
            </div>
          `;
        } else {
          mMediaStage.innerHTML = `
            <video controls autoplay playsinline preload="metadata" poster="${p.thumbnail}" style="width:100%;aspect-ratio:16/9;background:#000;">
              <source src="${p.mediaUrl}" type="video/mp4" />
              Your browser does not support HTML5 video.
            </video>
          `;
        }
      } else if (p.mediaType === 'embed') {
        if (isPlaceholder) {
          mMediaStage.innerHTML = `
            <div style="position:relative;aspect-ratio:16/9;display:grid;place-items:center;padding:1.5rem;text-align:center;color:#f4f4f4;">
              <img src="${p.thumbnail}" alt="${p.title}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.28;" />
              <div style="position:relative;z-index:2;max-width:440px;">
                <span style="display:inline-block;background:var(--color-peach);color:var(--color-indigo);font-family:var(--font-code);font-size:0.72rem;font-weight:800;padding:0.28rem 0.75rem;border-radius:999px;margin-bottom:0.65rem;">
                  EMBEDDED PLAYER READY
                </span>
                <p style="font-family:var(--font-code);font-weight:700;font-size:1rem;margin-bottom:0.4rem;">
                  Insert your YouTube or Vimeo Embed URL
                </p>
                <p style="font-family:var(--font-code);font-size:0.75rem;color:var(--color-peach);">
                  Placeholder: ${p.mediaUrl}
                </p>
              </div>
            </div>
          `;
        } else {
          mMediaStage.innerHTML = `
            <div style="aspect-ratio:16/9;width:100%;">
              <iframe src="${p.mediaUrl}" title="${p.title}" style="width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
            </div>
          `;
        }
      } else if (p.mediaType === 'audio') {
        const audioMissing = !p.audioUrl || p.audioUrl.startsWith('INSERT_');
        mMediaStage.innerHTML = `
          <div style="padding:1.25rem;display:flex;flex-direction:column;gap:1rem;color:#f4f4f4;">
            <img src="${p.mediaUrl}" alt="${p.title}" style="width:100%;max-height:280px;object-fit:cover;border-radius:10px;border:1.5px solid rgba(255,255,255,0.2);" />
            <div style="background:rgba(255,255,255,0.08);padding:0.95rem;border-radius:10px;border:1px solid rgba(255,255,255,0.18);">
              <div style="font-family:var(--font-code);font-size:0.72rem;color:var(--color-peach);font-weight:700;margin-bottom:0.4rem;">
                AUDIO / SOUND DESIGN PREVIEW
              </div>
              ${
                audioMissing
                  ? `<p style="font-family:var(--font-code);font-size:0.76rem;">Replace <code>${p.audioUrl}</code> in <code>PORTFOLIO_PROJECTS</code> to load your MP3/WAV player.</p>`
                  : `<audio controls style="width:100%;"><source src="${p.audioUrl}" type="audio/mpeg" />Your browser does not support audio.</audio>`
              }
            </div>
          </div>
        `;
      } else {
        const slides = p.gallery && p.gallery.length ? p.gallery : [isPlaceholder ? p.thumbnail : p.mediaUrl];
        mMediaStage.innerHTML = `
          <div style="background:var(--color-white);padding:0.85rem;">
            <img id="activeModalImg" src="${slides[0]}" alt="${p.title}" style="width:100%;max-height:440px;object-fit:contain;border-radius:10px;background:var(--color-offwhite);" />
            ${
              slides.length > 1
                ? `<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.5rem;margin-top:0.75rem;">
                    ${slides
                      .map(
                        (s, idx) => `
                        <button type="button" onclick="document.getElementById('activeModalImg').src='${s}'" class="tool-pill-btn" style="border-color:var(--color-indigo);">
                          Slide 0${idx + 1}
                        </button>`
                      )
                      .join('')}
                  </div>`
                : ''
            }
          </div>
        `;
      }

      caseModal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }

    /**
     * Close Modal & Destroy Media Elements to Free Bandwidth/Memory
     */
    function closeCaseStudy() {
      caseModal.classList.remove('is-open');
      mMediaStage.innerHTML = '';
      document.body.style.overflow = '';
    }

    caseModal.addEventListener('click', (e) => {
      if (e.target === caseModal) closeCaseStudy();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && caseModal.classList.contains('is-open')) {
        closeCaseStudy();
      }
    });

    /**
     * Mobile Navigation Drawer Toggle
     */
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const burgerIcon = document.getElementById('burgerIcon');
    const closeIcon = document.getElementById('closeIcon');

    mobileMenuBtn.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
      burgerIcon.style.display = open ? 'none' : 'block';
      closeIcon.style.display = open ? 'block' : 'none';
    });

    document.querySelectorAll('.mobile-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        burgerIcon.style.display = 'block';
        closeIcon.style.display = 'none';
      });
    });

    /**
     * One-Click Email Copy (iFrame-safe)
     */
    function copyEmail() {
      const temp = document.createElement('input');
      temp.value = 'caro.arana44@gmail.com';
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand('copy');
        const toast = document.getElementById('copyToast');
        toast.style.display = 'block';
        setTimeout(() => { toast.style.display = 'none'; }, 3000);
      } catch (err) {
        console.error(err);
      }
      document.body.removeChild(temp);
    }

    /**
     * Direct Contact Form Validation + Mailto Fallback
     */
    document.getElementById('contactForm').addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('fName').value.trim();
      const email = document.getElementById('fEmail').value.trim();
      const type = document.getElementById('fType').value;
      const msg = document.getElementById('fMessage').value.trim();
      const feedback = document.getElementById('formFeedback');

      if (!name || !email || !email.includes('@') || !msg) {
        feedback.className = 'form-feedback is-visible';
        feedback.style.backgroundColor = 'rgba(235, 154, 113, 0.28)';
        feedback.innerHTML = '<strong>Please complete all required fields</strong> with a valid email address.';
        return;
      }

      const subject = encodeURIComponent(`[Caroplane Portfolio] ${type} — ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nProject Type: ${type}\n\nMessage:\n${msg}`);
      const mailto = `mailto:caro.arana44@gmail.com?subject=${subject}&body=${body}`;

      feedback.className = 'form-feedback is-visible';
      feedback.style.backgroundColor = 'rgba(151, 161, 28, 0.2)';
      feedback.innerHTML = `
        <div style="font-family:var(--font-code);font-weight:700;margin-bottom:0.35rem;">
          ✦ Thanks, ${name}! Your project brief is ready to send.
        </div>
        <p style="margin-bottom:0.65rem;">Launch your email app below or send directly to <strong>caro.arana44@gmail.com</strong>.</p>
        <a href="${mailto}" class="btn btn-indigo" style="padding:0.5rem 1rem;font-size:0.78rem;">
          Open Email Client ↗
        </a>
      `;
    });

    /**
     * Scroll Reveal Observer & Initial Render
     */
    document.addEventListener('DOMContentLoaded', () => {
      renderGallery();

      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );

      document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
    });
  












