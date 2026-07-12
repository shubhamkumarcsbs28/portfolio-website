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
        7.5. ADMIN PROJECT MANAGEMENT SYSTEM
        ========================================== */
    const adminAddBtn = document.getElementById('admin-add-btn');
    const adminPasswordModal = document.getElementById('admin-password-modal');
    const adminModalBackdrop = document.getElementById('admin-modal-backdrop');
    const adminModalClose = document.getElementById('admin-modal-close');
    const adminPasswordInput = document.getElementById('admin-password-input');
    const adminPasswordSubmit = document.getElementById('admin-password-submit');
    const passwordError = document.getElementById('password-error');
    
    const addProjectModal = document.getElementById('add-project-modal');
    const addProjectBackdrop = document.getElementById('add-project-backdrop');
    const addProjectClose = document.getElementById('add-project-close');
    const addProjectForm = document.getElementById('add-project-form');
    
    const projectsGrid = document.getElementById('projects-grid');
    
    // Admin password (hashed for security - change 'Shubh@99731' to your password)
    // To generate a new hash, use: btoa('your-password-here')
    const ADMIN_PASSWORD_HASH = btoa('Shubh@99731'); // Base64 encoded password
    
    // Helper function to verify password
    function verifyPassword(input) {
        return btoa(input) === ADMIN_PASSWORD_HASH;
    }
    
    // Store projects in Firebase
    let projects = [];
    let isAdminAuthenticated = false;
    let db = null;
    
    // Demo projects for initial load
    const demoProjects = [
        {
            id: 1,
            name: 'HirePath - Placement Tracker',
            description: 'A high-end project description goes here. Share what business problems your application solves, and what impressive code features or databases you deployed.',
            type: 'development',
            tech: ['React.js', 'Node.js', 'MySQL', 'Tailwind'],
            liveLink: '#',
            githubLink: '#',
            screenshot: 'assets/pennypilot_mockup.png',
            demoKey: 'pennypilot'
        },
        {
            id: 2,
            name: 'FuellBox - Smart Canteen',
            description: 'A high-end project description goes here. Share what business problems your application solves, and what impressive code features or databases you deployed.',
            type: 'development',
            tech: ['JavaScript', 'CSS3', 'Express', 'MongoDB'],
            liveLink: '#',
            githubLink: '#'
        },
        {
            id: 3,
            name: 'Flappy Bird Game (Pygame)',
            description: 'A high-end project description goes here. Share what business problems your application solves, and what impressive code features or databases you deployed.',
            type: 'design',
            tech: ['Figma', 'UI/UX', 'Branding', 'HTML5'],
            liveLink: '#',
            githubLink: '#',
            demoKey: 'festpredict'
        }
    ];
    
    // Initialize Firebase and load projects
    async function initializeProjects() {
        try {
            // Check if Firebase is properly configured
            if (typeof isFirebaseConfigured === 'function' && !isFirebaseConfigured()) {
                console.warn('Firebase not configured, using localStorage');
                loadFromLocalStorage();
                return;
            }
            
            // Check if Firebase is available
            if (typeof firebase === 'undefined' || !firebase.firestore) {
                console.warn('Firebase SDK not loaded, falling back to localStorage');
                loadFromLocalStorage();
                return;
            }
            
            db = firebase.firestore();
            console.log('Firebase initialized successfully');
            
            // Try to load projects from Firebase
            await loadProjectsFromFirebase();
        } catch (error) {
            console.error('Error initializing Firebase:', error);
            console.warn('Falling back to localStorage');
            loadFromLocalStorage();
        }
    }
    
    // Real-time listener for Firebase updates
    let firebaseListener = null;
    
    function loadProjectsFromFirebase() {
        return new Promise((resolve, reject) => {
            try {
                // Remove existing listener if any
                if (firebaseListener) {
                    firebaseListener();
                }
                
                // Real-time listener for projects collection
                firebaseListener = db.collection('projects')
                    .onSnapshot(async (snapshot) => {
                        console.log('🔥 Firebase real-time update detected');
                        
                        if (snapshot.empty) {
                            console.log('No projects in Firebase, loading demo projects');
                            // Load demo projects into Firebase
                            const addPromises = demoProjects.map(project => 
                                db.collection('projects').add(project)
                            );
                            await Promise.all(addPromises);
                            projects = demoProjects;
                        } else {
                            projects = snapshot.docs.map(doc => ({
                                id: doc.id,
                                ...doc.data()
                            }));
                            console.log('✅ Projects synced from Firebase:', projects.length);
                        }
                        
                        // Clear grid and reload
                        projectsGrid.innerHTML = '';
                        loadProjects();
                        resolve();
                    }, (error) => {
                        console.error('❌ Error in Firebase real-time listener:', error);
                        loadFromLocalStorage();
                        reject(error);
                    });
            } catch (error) {
                console.error('Error setting up Firebase listener:', error);
                loadFromLocalStorage();
                reject(error);
            }
        });
    }
    
    // Fallback to localStorage
    function loadFromLocalStorage() {
        const stored = localStorage.getItem('portfolioProjects');
        if (stored) {
            projects = JSON.parse(stored);
        } else {
            projects = demoProjects;
            localStorage.setItem('portfolioProjects', JSON.stringify(projects));
        }
        loadProjects();
    }
    
    // Load existing projects on page load
    function loadProjects() {
        projects.forEach(project => {
            addProjectToGrid(project);
        });
    }
    
    // Open admin password modal
    adminAddBtn.addEventListener('click', () => {
        adminPasswordModal.classList.add('active');
        adminPasswordModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        setTimeout(() => adminPasswordInput.focus(), 100);
    });
    
    // Close admin password modal
    const closeAdminPasswordModal = () => {
        adminPasswordModal.classList.remove('active');
        adminPasswordModal.setAttribute('aria-hidden', 'true');
        adminPasswordModal.removeAttribute('data-delete-mode');
        document.body.style.overflow = '';
        adminPasswordInput.value = '';
        passwordError.classList.remove('visible');
    };
    
    adminModalClose.addEventListener('click', closeAdminPasswordModal);
    adminModalBackdrop.addEventListener('click', closeAdminPasswordModal);
    
    // Verify admin password
    adminPasswordSubmit.addEventListener('click', (e) => {
        // Skip if this is a delete operation (deleteHandler will handle it)
        if (adminPasswordModal.getAttribute('data-delete-mode') === 'true') {
            return;
        }
        
        const enteredPassword = adminPasswordInput.value;
        
        if (verifyPassword(enteredPassword)) {
            isAdminAuthenticated = true;
            closeAdminPasswordModal();
            showAdminManagementModal();
        } else {
            passwordError.classList.add('visible');
            adminPasswordInput.classList.add('input-error');
            setTimeout(() => {
                passwordError.classList.remove('visible');
                adminPasswordInput.classList.remove('input-error');
            }, 3000);
        }
    });
    
    // Show admin management modal
    const showAdminManagementModal = () => {
        const managementModal = document.getElementById('admin-management-modal');
        managementModal.classList.add('active');
        managementModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };
    
    // Close admin management modal
    const closeAdminManagementModal = () => {
        const managementModal = document.getElementById('admin-management-modal');
        managementModal.classList.remove('active');
        managementModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        isAdminAuthenticated = false;
    };
    
    // Close add project modal
    const closeAddProjectModal = () => {
        addProjectModal.classList.remove('active');
        addProjectModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        addProjectForm.reset();
        document.getElementById('file-preview').style.display = 'none';
    };
    
    // Admin management modal event listeners
    const managementModalClose = document.getElementById('management-modal-close');
    const managementModalBackdrop = document.getElementById('management-modal-backdrop');
    const adminDeleteAction = document.getElementById('admin-delete-action');
    const adminAddAction = document.getElementById('admin-add-action');
    
    managementModalClose.addEventListener('click', closeAdminManagementModal);
    managementModalBackdrop.addEventListener('click', closeAdminManagementModal);
    
    // Delete projects action - close management modal and show delete buttons
    adminDeleteAction.addEventListener('click', () => {
        closeAdminManagementModal();
        showDeleteButtons();
    });
    
    // Add project action - close management modal and open add project modal
    adminAddAction.addEventListener('click', () => {
        closeAdminManagementModal();
        addProjectModal.classList.add('active');
        addProjectModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    });
    
    addProjectClose.addEventListener('click', closeAddProjectModal);
    addProjectBackdrop.addEventListener('click', closeAddProjectModal);
    
    // File upload preview
    const projectScreenshot = document.getElementById('project-screenshot');
    const filePreview = document.getElementById('file-preview');
    
    projectScreenshot.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                filePreview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
                filePreview.style.display = 'block';
            };
            reader.readAsDataURL(file);
        }
    });
    
    // Helper function to convert file to base64
    function fileToBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = error => reject(error);
        });
    }
    
    // Handle add project form submission
    addProjectForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form values
        const projectName = document.getElementById('project-name').value;
        const projectDesc = document.getElementById('project-desc').value;
        const projectLiveLink = document.getElementById('project-live-link').value;
        const projectGithubLink = document.getElementById('project-github-link').value;
        const projectType = document.querySelector('input[name="project-type"]:checked').value;
        const projectTech = document.getElementById('project-tech').value;
        
        // Get screenshot and convert to base64 for persistent storage
        const screenshotFile = projectScreenshot.files[0];
        let screenshotBase64 = null;
        
        if (screenshotFile) {
            try {
                screenshotBase64 = await fileToBase64(screenshotFile);
            } catch (error) {
                console.error('Error converting image:', error);
                alert('Error processing image. Please try again.');
                return;
            }
        }
        
        // Create project object
        const newProject = {
            name: projectName,
            description: projectDesc,
            liveLink: projectLiveLink,
            githubLink: projectGithubLink,
            type: projectType,
            tech: projectTech.split(',').map(t => t.trim()).filter(t => t),
            screenshot: screenshotBase64,
            date: new Date().toISOString()
        };
        
        try {
            if (db) {
                // Save to Firebase
                const docRef = await db.collection('projects').add(newProject);
                newProject.id = docRef.id;
                console.log('Project saved to Firebase with ID:', docRef.id);
            } else {
                // Fallback to localStorage
                newProject.id = Date.now();
                projects.push(newProject);
                localStorage.setItem('portfolioProjects', JSON.stringify(projects));
                console.log('Project saved to localStorage');
            }
            
            // Add to grid
            addProjectToGrid(newProject);
            
            // Close modal and reset form
            closeAddProjectModal();
            
            // Scroll to projects section
            document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
            
            // Show success message
            alert('Project added successfully!');
        } catch (error) {
            console.error('Error saving project:', error);
            alert('Error saving project. Please try again.');
        }
    });
    
    // Function to add project card to grid (for dynamically added projects only)
    function addProjectToGrid(project) {
        const projectCard = document.createElement('article');
        projectCard.className = 'project-card glass-card scroll-trigger';
        projectCard.setAttribute('data-type', project.type);
        projectCard.setAttribute('data-project-id', project.id);
        
        const techTags = project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('');
        
        const screenshotHTML = project.screenshot 
            ? `<img src="${project.screenshot}" alt="${project.name}" class="project-img" loading="lazy">`
            : `<div class="custom-card-visual"><div style="display:flex;align-items:center;justify-content:center;height:100%;color:hsl(var(--text-muted));"><i class="fa-solid fa-image" style="font-size:48px;opacity:0.3;"></i></div></div>`;
        
        projectCard.innerHTML = `
            <div class="project-image-wrap">
                ${screenshotHTML}
                <button class="delete-project-btn" data-project-id="${project.id}" title="Delete Project" style="display: none;">
                    <i class="fa-solid fa-trash"></i>
                </button>
                <div class="project-type-tag"><i class="fa-solid fa-${project.type === 'development' ? 'code' : 'palette'}"></i> ${project.type === 'development' ? 'Development' : 'Design'}</div>
            </div>
            <div class="project-content">
                <h3 class="project-name">${project.name}</h3>
                <p class="project-desc">${project.description}</p>
                
                <div class="tech-tag-list">
                    ${techTags}
                </div>
                
                <div class="project-links">
                    <a href="${project.liveLink}" target="_blank" class="btn btn-sm btn-primary">
                        <i class="fa-solid fa-play"></i> Live Preview
                    </a>
                    <a href="${project.githubLink}" target="_blank" class="btn btn-sm btn-outline">
                        <i class="fa-brands fa-github"></i> GitHub Code
                    </a>
                </div>
            </div>
        `;
        
        projectsGrid.appendChild(projectCard);
        
        // Trigger scroll animation
        setTimeout(() => {
            projectCard.classList.add('revealed');
        }, 100);
    }
    
    // Delete project function
    async function deleteProject(projectId, projectCardElement) {
        console.log('Deleting project:', projectId);
        console.log('Project ID type:', typeof projectId);
        
        try {
            if (db) {
                // Delete from Firebase
                console.log('Attempting to delete from Firebase...');
                await db.collection('projects').doc(projectId).delete();
                console.log('✅ Project deleted from Firebase');
            } else {
                // Fallback to localStorage
                console.log('Using localStorage fallback');
                const projectIndex = projects.findIndex(p => p.id === projectId);
                if (projectIndex > -1) {
                    projects.splice(projectIndex, 1);
                    localStorage.setItem('portfolioProjects', JSON.stringify(projects));
                    console.log('Project removed from localStorage');
                }
            }
            
            // Force reflow to ensure transition works
            projectCardElement.style.transition = 'all 0.4s ease';
            projectCardElement.style.opacity = '0';
            projectCardElement.style.transform = 'scale(0.9) translateY(20px)';
            
            // Remove from DOM after animation completes
            setTimeout(() => {
                console.log('Removing element from DOM');
                projectCardElement.remove();
            }, 400);
            
            // Show success message
            alert('Project deleted successfully!');
        } catch (error) {
            console.error('❌ Error deleting project:', error);
            console.error('Error code:', error.code);
            console.error('Error message:', error.message);
            alert(`Error deleting project: ${error.message}\n\nCheck console for details.`);
        }
    }
    
    // Auto-hide delete buttons after 30 seconds
    let deleteButtonTimeout;
    function showDeleteButtons() {
        const deleteButtons = document.querySelectorAll('.delete-project-btn');
        deleteButtons.forEach(btn => {
            btn.style.display = 'flex';
        });
        
        // Auto-hide after 30 seconds
        clearTimeout(deleteButtonTimeout);
        deleteButtonTimeout = setTimeout(() => {
            hideDeleteButtons();
        }, 30000);
    }
    
    function hideDeleteButtons() {
        const deleteButtons = document.querySelectorAll('.delete-project-btn');
        deleteButtons.forEach(btn => {
            btn.style.display = 'none';
        });
        clearTimeout(deleteButtonTimeout);
    }
    
    // Initialize projects on page load
    initializeProjects();

    /* ==========================================
       8. INTERACTIVE AVATAR TOOLTIP SYSTEM
       ========================================== */
    const avatarContainer = document.getElementById('avatar-container');
    const avatarTooltip = document.getElementById('avatar-tooltip');
    
    // Array of cool introduction messages
    const avatarMessages = [
        {
            header: "Hey there! 👋",
            text: "I'm Shubham Kumar, a passionate developer who loves building cool stuff with code!",
            icon: "fa-hand-wave",
            type: "intro"
        },
        {
            header: "💻 Full-Stack Wizard",
            text: "I craft high-performance web apps with React, Node.js, and modern databases. Always learning, always building!",
            icon: "fa-wand-magic-sparkles",
            type: "skills"
        },
        {
            header: "🚀 Let's Collaborate!",
            text: "Open to internships, projects, and exciting opportunities. Drop me a message in the contact section!",
            icon: "fa-rocket",
            type: "contact"
        },
        {
            header: "🎨 Design + Code",
            text: "I blend clean code with stunning UI/UX. Because great software needs both logic and beauty!",
            icon: "fa-palette",
            type: "skills"
        },
        {
            header: "☕ Coffee Powered",
            text: "Fueled by coffee and curiosity. Currently building awesome things in Kolkata, India!",
            icon: "fa-mug-hot",
            type: "intro"
        }
    ];
    
    let currentMessageIndex = 0;
    let messageInterval;
    let isHovering = false;
    
    // Update tooltip content
    function updateTooltipMessage(message) {
        const tooltipHeader = avatarTooltip.querySelector('.tooltip-header');
        const tooltipText = avatarTooltip.querySelector('.tooltip-text');
        
        tooltipHeader.innerHTML = `
            <i class="fa-solid ${message.icon}"></i>
            <span>${message.header}</span>
        `;
        
        tooltipText.textContent = message.text;
        
        // Update tooltip type class for color variations
        avatarTooltip.className = `avatar-tooltip message-${message.type}`;
    }
    
    // Rotate to next message
    function rotateMessage() {
        if (!isHovering) return;
        
        currentMessageIndex = (currentMessageIndex + 1) % avatarMessages.length;
        updateTooltipMessage(avatarMessages[currentMessageIndex]);
    }
    
    // Start message rotation
    function startMessageRotation() {
        isHovering = true;
        currentMessageIndex = 0;
        updateTooltipMessage(avatarMessages[0]);
        
        // Change message every 3 seconds
        messageInterval = setInterval(rotateMessage, 3000);
    }
    
    // Stop message rotation
    function stopMessageRotation() {
        isHovering = false;
        clearInterval(messageInterval);
    }
    
    // Add event listeners to avatar
    if (avatarContainer) {
        avatarContainer.addEventListener('mouseenter', startMessageRotation);
        avatarContainer.addEventListener('mouseleave', stopMessageRotation);
        
        // Touch support for mobile
        avatarContainer.addEventListener('touchstart', (e) => {
            e.preventDefault();
            if (isHovering) {
                stopMessageRotation();
            } else {
                startMessageRotation();
            }
        });
        
        // Click to copy contact info (optional cool feature)
        avatarContainer.addEventListener('click', () => {
            const currentMessage = avatarMessages[currentMessageIndex];
            
            if (currentMessage.type === 'contact') {
                // Create a temporary notification
                const notification = document.createElement('div');
                notification.style.cssText = `
                    position: fixed;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    background: hsla(var(--bg-glass) / 0.95);
                    backdrop-filter: blur(20px);
                    border: 1px solid hsla(var(--border-glass) / 0.15);
                    border-radius: var(--border-radius-md);
                    padding: 24px 32px;
                    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
                    z-index: 10000;
                    font-family: 'Outfit', sans-serif;
                    text-align: center;
                    animation: fadeInOut 2s ease-in-out;
                `;
                notification.innerHTML = `
                    <div style="font-size: 32px; margin-bottom: 12px;">📧</div>
                    <div style="font-size: 14px; color: hsl(var(--text-muted)); margin-bottom: 8px;">Email me at:</div>
                    <div style="font-size: 16px; font-weight: 700; color: hsl(var(--primary));">shubhamatwork8@gmail.com</div>
                `;
                
                document.body.appendChild(notification);
                
                // Remove after animation
                setTimeout(() => {
                    notification.style.opacity = '0';
                    setTimeout(() => notification.remove(), 300);
                }, 1700);
            }
        });
    }
    
    // Add fadeInOut animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInOut {
            0% { opacity: 0; transform: translate(-50%, -50%) scale(0.9); }
            15% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
            85% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
            100% { opacity: 0; transform: translate(-50%, -50%) scale(0.9); }
        }
    `;
    document.head.appendChild(style);
    
    // Use event delegation for delete buttons
    projectsGrid.addEventListener('click', (e) => {
        const deleteBtn = e.target.closest('.delete-project-btn');
        if (deleteBtn) {
            e.preventDefault();
            e.stopPropagation();
            const projectId = deleteBtn.getAttribute('data-project-id');
            const projectCard = deleteBtn.closest('.project-card');
            
            // Use admin password modal for delete confirmation
            showDeletePasswordModal(projectId, projectCard);
        }
    });
    
    // Show delete password modal
    function showDeletePasswordModal(projectId, projectCard) {
        const deleteModal = document.getElementById('admin-password-modal');
        const passwordInput = document.getElementById('admin-password-input');
        const submitBtn = document.getElementById('admin-password-submit');
        const modalTitle = document.querySelector('.admin-modal-header .modal-project-title');
        const modalSubtitle = document.querySelector('.admin-modal-subtitle');
        
        console.log('Showing delete modal for project:', projectId);
        console.log('Project card element:', projectCard);
        
        // Update modal text for delete action
        modalTitle.textContent = 'Confirm Deletion';
        modalSubtitle.textContent = 'Enter admin password to delete this project';
        
        // Enable delete mode to prevent original handler from firing
        deleteModal.setAttribute('data-delete-mode', 'true');
        
        // Show modal
        deleteModal.classList.add('active');
        deleteModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        passwordInput.value = '';
        passwordError.classList.remove('visible');
        setTimeout(() => passwordInput.focus(), 100);
        
        // Create a one-time click handler for delete confirmation
        const deleteHandler = (e) => {
            e.preventDefault();
            const enteredPassword = passwordInput.value.trim();
            console.log('Password entered:', enteredPassword);
            console.log('Password match:', verifyPassword(enteredPassword));
            
            if (verifyPassword(enteredPassword)) {
                console.log('Password correct, deleting project');
                deleteProject(projectId, projectCard);
                closeAdminPasswordModal();
            } else {
                console.log('Password incorrect');
                passwordError.classList.add('visible');
                passwordInput.classList.add('input-error');
                setTimeout(() => {
                    passwordError.classList.remove('visible');
                    passwordInput.classList.remove('input-error');
                }, 3000);
            }
        };
        
        // Remove any existing handlers and add new one
        submitBtn.removeEventListener('click', submitBtn._deleteHandler);
        submitBtn.addEventListener('click', deleteHandler);
        submitBtn._deleteHandler = deleteHandler;
    }
    
    // Escape key to close modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (addProjectModal.classList.contains('active')) {
                closeAddProjectModal();
            }
            if (adminManagementModal.classList.contains('active')) {
                closeAdminManagementModal();
            }
            if (adminPasswordModal.classList.contains('active')) {
                closeAdminPasswordModal();
            }
        }
    });
    
    // Close modals on backdrop click
    adminModalBackdrop.addEventListener('click', closeAdminPasswordModal);
    managementModalBackdrop.addEventListener('click', closeAdminManagementModal);
    addProjectBackdrop.addEventListener('click', closeAddProjectModal);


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
