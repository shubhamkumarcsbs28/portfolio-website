/* -------------------------------------------------------------
   CREATIVE PORTFOLIO - MAIN INTERACTIVE CONTROLLER
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. NAVIGATION & RESPONSIVE MENU
       ========================================== */
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky Navbar & Shrink on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        toggleScrollTopButton();
    });

    // Mobile Menu Toggle
    menuToggle.addEventListener('click', () => {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', !isExpanded);
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when nav links are clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.setAttribute('aria-expanded', 'false');
            navMenu.classList.remove('active');
        });
    });


    /* ==========================================
       2. SCROLL SPY - ACTIVE SECTION HIGHLIGHTS
       ========================================== */
    const sections = document.querySelectorAll('section');
    
    const scrollSpyOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // Highlights trigger when section spans center viewport
        threshold: 0
    };

    const scrollSpyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, scrollSpyOptions);

    sections.forEach(section => {
        scrollSpyObserver.observe(section);
    });


    /* ==========================================
       3. REVEAL-ON-SCROLL ENTRANCE ANIMATIONS
       ========================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px',
        threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target); // Trigger only once
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });


    /* ==========================================
       4. SKILLS TAB FILTERING
       ========================================== */
    const tabButtons = document.querySelectorAll('.tab-btn');
    const skillsPanels = document.querySelectorAll('.skills-panel');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Deactivate previous buttons and panels
            tabButtons.forEach(b => b.classList.remove('active'));
            skillsPanels.forEach(p => p.classList.remove('active'));

            // Activate chosen button
            btn.classList.add('active');
            
            // Activate matches panel
            const category = btn.getAttribute('data-category');
            const targetPanel = document.querySelector(`.skills-panel[data-category="${category}"]`);
            
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });


    /* ==========================================
       5. PROJECTS DYNAMIC GRID FILTER
       ========================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Active states toggle
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardType = card.getAttribute('data-type');
                
                // CSS Opacity and Transform animations on filter change
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95) translateY(10px)';
                
                setTimeout(() => {
                    if (filterValue === 'all' || cardType === filterValue) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1) translateY(0)';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 300);
            });
        });
    });


    /* ==========================================
       6. INTERACTIVE LIVE DEMO MODAL POPUPS
       ========================================== */
    const demoButtons = document.querySelectorAll('.demo-trigger');
    const demoModal = document.getElementById('demo-modal');
    const modalClose = document.getElementById('modal-close');
    const modalBackdrop = document.getElementById('modal-backdrop');
    const modalBodyContent = document.getElementById('modal-body-content');
    let lastActiveTrigger = null;

    // Project Preview Render templates
    const projectPreviews = {
        pennypilot: {
            title: "HirePath Interview Funnel Simulator",
            category: "Full-Stack Job Application Tracker",
            html: `
                <div class="modal-widget-container">
                    <h4 class="modal-widget-title"><i class="fa-solid fa-calculator"></i> Job Search Funnel Calculator</h4>
                    <div style="display:flex; flex-direction:column; gap:16px; font-family:'Outfit';">
                        <div>
                            <label style="font-size:12px; color:hsl(var(--text-dim)); display:block; margin-bottom:6px;">Applications Submitted</label>
                            <input type="number" id="pilot-income" class="form-control" value="50" style="padding:10px 14px;">
                        </div>
                        <div>
                            <label style="font-size:12px; color:hsl(var(--text-dim)); display:block; margin-bottom:6px;">Target Interview Success Rate (%)</label>
                            <select id="pilot-goal" class="form-control" style="padding:10px 14px;">
                                <option value="5">5% (Typical)</option>
                                <option value="15" selected>15% (With HirePath Tracker)</option>
                                <option value="30">30% (Aggressive Referral)</option>
                            </select>
                        </div>
                        <button class="btn btn-primary btn-block" id="calc-pilot-btn">Analyze Funnel Rates</button>
                        
                        <div id="pilot-result-box" style="margin-top:16px; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.06); padding:16px; border-radius:8px; display:none;">
                            <span style="font-size:12px; color:#10b981; font-weight:700; text-transform:uppercase;"><i class="fa-solid fa-brain"></i> HirePath Assessment</span>
                            <p id="pilot-result-text" style="font-size:13px; color:hsl(var(--text-muted)); margin-top:8px; line-height:1.5;"></p>
                        </div>
                    </div>
                </div>
            `,
            init: () => {
                const calcBtn = document.getElementById('calc-pilot-btn');
                calcBtn.addEventListener('click', () => {
                    const apps = parseFloat(document.getElementById('pilot-income').value) || 0;
                    const successRate = parseFloat(document.getElementById('pilot-goal').value) || 0;
                    const resultBox = document.getElementById('pilot-result-box');
                    const resultText = document.getElementById('pilot-result-text');

                    const expectedInterviews = Math.round(apps * (successRate / 100));
                    const remainingApps = Math.max(1, Math.round(10 / (successRate / 100)));

                    resultText.innerHTML = `Based on submitting <strong>${apps} job applications</strong>, a target interview success rate of <strong>${successRate}%</strong> is predicted to yield <strong>${expectedInterviews} interviews</strong>. <br><br><span style="color:#6366f1;"><i class="fa-solid fa-circle-info"></i> ProTip: Using HirePath to audit company contacts daily increases expected response rates, meaning you only need to submit ${remainingApps} applications to lock down a high-quality offer!</span>`;
                    resultBox.style.display = 'block';
                });
            }
        },
        fuelbox: {
            title: "FuellBox Subway-Style Meal Builder",
            category: "React School Canteen Platform",
            html: `
                <div class="modal-widget-container">
                    <h4 class="modal-widget-title"><i class="fa-solid fa-burger"></i> Design Your Healthy Lunch Tray</h4>
                    <div style="font-family:'Outfit';">
                        <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:20px;" id="canteen-items-selectors">
                            <label style="font-size:13px; font-weight:600; display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.05); padding:10px; border-radius:8px; cursor:pointer;">
                                <span>🥗 Greek Quinoa Salad ($6.50)</span>
                                <input type="checkbox" class="lunch-ingredient" data-price="6.50" value="Greek Salad" checked>
                            </label>
                            <label style="font-size:13px; font-weight:600; display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.05); padding:10px; border-radius:8px; cursor:pointer;">
                                <span>🥑 Extra Creamy Avocado ($1.50)</span>
                                <input type="checkbox" class="lunch-ingredient" data-price="1.50" value="Avocado">
                            </label>
                            <label style="font-size:13px; font-weight:600; display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.05); padding:10px; border-radius:8px; cursor:pointer;">
                                <span>🍗 Grilled Herb Salmon ($4.00)</span>
                                <input type="checkbox" class="lunch-ingredient" data-price="4.00" value="Salmon" checked>
                            </label>
                            <label style="font-size:13px; font-weight:600; display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.05); padding:10px; border-radius:8px; cursor:pointer;">
                                <span>🥤 Organic Coldpress Beet Juice ($3.00)</span>
                                <input type="checkbox" class="lunch-ingredient" data-price="3.00" value="Beet Juice">
                            </label>
                        </div>
                        
                        <div style="border-top:1px solid rgba(255,255,255,0.08); padding-top:16px; display:flex; justify-content:space-between; align-items:center;">
                            <span style="font-weight:700;">Active Tray Total:</span>
                            <span id="lunch-tray-price" style="font-size:20px; font-weight:800; color:#10b981;">$10.50</span>
                        </div>
                        <div style="font-size:11px; color:hsl(var(--text-dim)); margin-top:8px; text-align:center;">
                            Selected: <span id="lunch-items-list" style="color:hsl(var(--text-muted)); font-weight:600;">Greek Salad, Salmon</span>
                        </div>
                    </div>
                </div>
            `,
            init: () => {
                const checkboxes = document.querySelectorAll('.lunch-ingredient');
                const priceLabel = document.getElementById('lunch-tray-price');
                const itemsLabel = document.getElementById('lunch-items-list');

                const updateLunchDetails = () => {
                    let total = 0;
                    let selectedItems = [];
                    checkboxes.forEach(box => {
                        if (box.checked) {
                            total += parseFloat(box.getAttribute('data-price'));
                            selectedItems.push(box.value);
                        }
                    });
                    priceLabel.textContent = `$${total.toFixed(2)}`;
                    itemsLabel.textContent = selectedItems.length > 0 ? selectedItems.join(', ') : 'Empty Tray';
                };

                checkboxes.forEach(box => {
                    box.addEventListener('change', updateLunchDetails);
                });
            }
        },
        festpredict: {
            title: "Pygame Flappy Bird Simulation Console",
            category: "Python Arcade Engine Simulator",
            html: `
                <div class="modal-widget-container">
                    <h4 class="modal-widget-title"><i class="fa-solid fa-gamepad"></i> Flappy Bird Engine Control</h4>
                    <div style="font-family:'Outfit';">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
                            <span>Active Jump Gravity:</span>
                            <strong style="color:#f59e0b;" id="predict-balance">9.8 m/s²</strong>
                        </div>
                        
                        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:20px;">
                            <button class="btn btn-outline modal-predict-btn" data-team="Gravity" data-odds="Jump (Velocity +8.2)" style="padding:10px;"><i class="fa-solid fa-feather-pointed"></i> Simulate Flap</button>
                            <button class="btn btn-outline modal-predict-btn" data-team="Pipe Gap" data-odds="Col. Box Checked" style="padding:10px;"><i class="fa-solid fa-arrows-up-down"></i> Adjust Pipe Gap</button>
                        </div>
                        
                        <div id="predict-log" style="background:rgba(0,0,0,0.5); border:1px solid rgba(255,255,255,0.06); border-radius:8px; padding:12px; height:100px; overflow-y:auto; font-size:12px; font-family:monospace; color:hsl(var(--text-muted));">
                            <div>[SYSTEM] Pygame loops started at 60 FPS...</div>
                        </div>
                    </div>
                </div>
            `,
            init: () => {
                const predictBtns = document.querySelectorAll('.modal-predict-btn');
                const logBox = document.getElementById('predict-log');
                const balanceLabel = document.getElementById('predict-balance');
                let score = 0;
                let isGapAdjusted = false;

                predictBtns.forEach(btn => {
                    btn.addEventListener('click', () => {
                        const action = btn.getAttribute('data-team');
                        const detail = btn.getAttribute('data-odds');
                        
                        if (action === 'Gravity') {
                            score += 1;
                            logBox.innerHTML += `<div style="color:#10b981;">[FLAP] Bird coordinate Y updated! ${detail}. Score: ${score}</div>`;
                        } else {
                            isGapAdjusted = !isGapAdjusted;
                            const gapText = isGapAdjusted ? "Narrowed (Hard Mode)" : "Standard (Normal Mode)";
                            logBox.innerHTML += `<div style="color:#f59e0b;">[ENGINE] Pipe Gap: ${gapText}. ${detail}</div>`;
                        }
                        logBox.scrollTop = logBox.scrollHeight;
                    });
                });
            }
        },
        apexfinance: {
            title: "ApexFinance Styles Visualizer",
            category: "CSS Glassmorphic design project",
            html: `
                <div class="modal-widget-container">
                    <h4 class="modal-widget-title"><i class="fa-solid fa-palette"></i> Custom-color Accent visualizer</h4>
                    <div style="font-family:'Outfit'; display:flex; flex-direction:column; gap:16px;">
                        <div>
                            <label style="font-size:12px; color:hsl(var(--text-dim)); display:block; margin-bottom:6px;">Adjust Accent Color Hue</label>
                            <input type="range" id="accent-hue-range" min="0" max="360" value="245" style="width:100%;">
                        </div>
                        
                        <div id="accent-preview-bar" style="height:25px; border-radius:6px; background:hsl(245, 82%, 67%); box-shadow:0 0 15px rgba(99,102,241,0.5); text-align:center; font-size:11px; font-weight:700; color:#fff; display:flex; align-items:center; justify-content:center;">
                            Active Hue Value: 245
                        </div>
                        
                        <button class="btn btn-outline btn-block" id="mock-csv-btn"><i class="fa-solid fa-file-excel"></i> Mock CSV Statement Export</button>
                    </div>
                </div>
            `,
            init: () => {
                const range = document.getElementById('accent-hue-range');
                const bar = document.getElementById('accent-preview-bar');
                const csvBtn = document.getElementById('mock-csv-btn');

                range.addEventListener('input', () => {
                    const hue = range.value;
                    bar.style.backgroundColor = `hsl(${hue}, 82%, 67%)`;
                    bar.style.boxShadow = `0 0 15px hsl(${hue}, 82%, 67%, 0.5)`;
                    bar.textContent = `Active Hue Value: ${hue}`;
                });

                csvBtn.addEventListener('click', () => {
                    alert('Simulated: ApexFinance monthly transaction statement exported successfully as "apex_statement_2026.csv"');
                });
            }
        }
    };

    // Open Modal Click Handlers
    demoButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const projectKey = btn.getAttribute('data-project');
            const data = projectPreviews[projectKey];

            if (data) {
                lastActiveTrigger = btn; // record opening button to restore focus later
                // Populate Modal structure
                modalBodyContent.innerHTML = `
                    <span class="modal-project-cat">${data.category}</span>
                    <h3 class="modal-project-title">${data.title}</h3>
                    
                    ${data.html}
                    
                    <div class="modal-project-footer">
                        <span class="modal-status-label">Status: <strong>Fully Operable Prototype</strong></span>
                        <a href="https://github.com" target="_blank" class="btn btn-sm btn-primary"><span>Get Code</span> <i class="fa-brands fa-github"></i></a>
                    </div>
                `;

                // Open overlay and fire inner script hooks
                demoModal.classList.add('active');
                demoModal.setAttribute('aria-hidden', 'false');
                document.body.style.overflow = 'hidden'; // block page scroll background
                data.init();
            }
        });
    });

    // Close Modal overlay Handlers
    const closeModalWindow = () => {
        demoModal.classList.remove('active');
        demoModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; // restore scroll
        if (lastActiveTrigger) {
            lastActiveTrigger.focus(); // restore focus to triggering element
        }
        setTimeout(() => {
            modalBodyContent.innerHTML = ''; // clear dynamic widgets when closed to avoid DOM & accessibility leaks
        }, 400); // match transition duration of 0.4s
    };

    modalClose.addEventListener('click', closeModalWindow);
    modalBackdrop.addEventListener('click', closeModalWindow);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && demoModal.classList.contains('active')) {
            closeModalWindow();
        }
    });


    /* ==========================================
       7. CONTACT FORM VALIDATION & SUCCESS TIMELINE
       ========================================== */
    const contactForm = document.getElementById('contact-form');
    const formSuccessCard = document.getElementById('form-success-card');
    const dismissSuccessBtn = document.getElementById('success-dismiss-btn');
    
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const messageInput = document.getElementById('contact-message');

    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');

    // Validation functions
    const validateEmail = (email) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    };

    const showInputWarning = (input, errorEl) => {
        input.classList.add('input-error');
        errorEl.classList.add('visible');
    };

    const clearInputWarning = (input, errorEl) => {
        input.classList.remove('input-error');
        errorEl.classList.remove('visible');
    };

    // Real-time input listener cleanups
    nameInput.addEventListener('input', () => {
        if (nameInput.value.trim() !== '') clearInputWarning(nameInput, nameError);
    });
    
    emailInput.addEventListener('input', () => {
        if (validateEmail(emailInput.value.trim())) clearInputWarning(emailInput, emailError);
    });

    messageInput.addEventListener('input', () => {
        if (messageInput.value.trim() !== '') clearInputWarning(messageInput, messageError);
    });

    // Submit Validation trigger
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        // Name validate
        if (nameInput.value.trim() === '') {
            showInputWarning(nameInput, nameError);
            isValid = false;
        } else {
            clearInputWarning(nameInput, nameError);
        }

        // Email validate
        if (!validateEmail(emailInput.value.trim())) {
            showInputWarning(emailInput, emailError);
            isValid = false;
        } else {
            clearInputWarning(emailInput, emailError);
        }

        // Message validate
        if (messageInput.value.trim() === '') {
            showInputWarning(messageInput, messageError);
            isValid = false;
        } else {
            clearInputWarning(messageInput, messageError);
        }

        if (isValid) {
            // Simulated form post success
            formSuccessCard.classList.add('visible');
        }
    });

    // Reset Form success overlay
    dismissSuccessBtn.addEventListener('click', () => {
        contactForm.reset();
        formSuccessCard.classList.remove('visible');
    });


    /* ==========================================
       8. SCROLL TO TOP TRIGGER
       ========================================== */
    const scrollTopBtn = document.getElementById('scroll-top-btn');

    const toggleScrollTopButton = () => {
        if (window.scrollY > 400) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    };

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

});
