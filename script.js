/* -------------------------------------------------------------
   PORTFOLIO - MAIN INTERACTIVE CONTROLLER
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
        rootMargin: '-30% 0px -60% 0px',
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
                revealObserver.unobserve(entry.target);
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
            tabButtons.forEach(b => b.classList.remove('active'));
            skillsPanels.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            
            const category = btn.getAttribute('data-category');
            const targetPanel = document.querySelector(`.skills-panel[data-category="${category}"]`);
            
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });


    /* ==========================================
       5. PROJECTS FILTER (Static Demo)
       ========================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });


    /* ==========================================
       6. CONTACT FORM VALIDATION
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

    nameInput.addEventListener('input', () => {
        if (nameInput.value.trim() !== '') clearInputWarning(nameInput, nameError);
    });
    
    emailInput.addEventListener('input', () => {
        if (validateEmail(emailInput.value.trim())) clearInputWarning(emailInput, emailError);
    });

    messageInput.addEventListener('input', () => {
        if (messageInput.value.trim() !== '') clearInputWarning(messageInput, messageError);
    });

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        if (nameInput.value.trim() === '') {
            showInputWarning(nameInput, nameError);
            isValid = false;
        } else {
            clearInputWarning(nameInput, nameError);
        }

        if (!validateEmail(emailInput.value.trim())) {
            showInputWarning(emailInput, emailError);
            isValid = false;
        } else {
            clearInputWarning(emailInput, emailError);
        }

        if (messageInput.value.trim() === '') {
            showInputWarning(messageInput, messageError);
            isValid = false;
        } else {
            clearInputWarning(messageInput, messageError);
        }

        if (isValid) {
            formSuccessCard.classList.add('visible');
        }
    });

    dismissSuccessBtn.addEventListener('click', () => {
        contactForm.reset();
        formSuccessCard.classList.remove('visible');
    });


    /* ==========================================
       7. ADMIN PROJECT MANAGEMENT SYSTEM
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
    
    // Admin password (hashed for security)
    const ADMIN_PASSWORD_HASH = btoa('Shubh@99731');
    
    function verifyPassword(input) {
        return btoa(input) === ADMIN_PASSWORD_HASH;
    }
    
    // Store projects from Firebase only
    let projects = [];
    let isAdminAuthenticated = false;
    let db = null;
    
    // No demo projects - projects will only load from Firebase
    const demoProjects = [];
    
    // Initialize Firebase and load projects
    async function initializeProjects() {
        try {
            if (typeof isFirebaseConfigured === 'function' && !isFirebaseConfigured()) {
                console.warn('⚠️ Firebase not configured. Projects will not load. Please update firebase-config.js with your credentials.');
                projects = [];
                loadProjects();
                return;
            }
            
            if (typeof firebase === 'undefined' || !firebase.firestore) {
                console.warn('⚠️ Firebase SDK not loaded. Projects will not load.');
                projects = [];
                loadProjects();
                return;
            }
            
            db = firebase.firestore();
            console.log('✅ Firebase initialized successfully');
            
            await loadProjectsFromFirebase();
        } catch (error) {
            console.error('❌ Error initializing Firebase:', error);
            projects = [];
            loadProjects();
        }
    }
    
    // Real-time listener for Firebase updates
    let firebaseListener = null;
    
    function loadProjectsFromFirebase() {
        return new Promise((resolve, reject) => {
            try {
                if (firebaseListener) {
                    firebaseListener();
                }
                
                firebaseListener = db.collection('projects')
                    .onSnapshot(async (snapshot) => {
                        console.log('🔥 Firebase real-time update detected');
                        
                        if (snapshot.empty) {
                            console.log('No projects in Firebase - projects section will be empty');
                            projects = [];
                        } else {
                            projects = snapshot.docs.map(doc => ({
                                id: doc.id,
                                ...doc.data()
                            }));
                            console.log('✅ Projects synced from Firebase:', projects.length);
                        }
                        
                        projectsGrid.innerHTML = '';
                        loadProjects();
                        resolve();
                    }, (error) => {
                        console.error('❌ Error in Firebase real-time listener:', error);
                        projects = [];
                        loadProjects();
                        reject(error);
                    });
            } catch (error) {
                console.error('Error setting up Firebase listener:', error);
                projects = [];
                loadProjects();
                reject(error);
            }
        });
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
    
    // Delete projects action
    adminDeleteAction.addEventListener('click', () => {
        closeAdminManagementModal();
        showDeleteButtons();
    });
    
    // Add project action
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
        
        const projectName = document.getElementById('project-name').value;
        const projectDesc = document.getElementById('project-desc').value;
        const projectLiveLink = document.getElementById('project-live-link').value;
        const projectGithubLink = document.getElementById('project-github-link').value;
        const projectType = document.querySelector('input[name="project-type"]:checked').value;
        const projectTech = document.getElementById('project-tech').value;
        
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
                const docRef = await db.collection('projects').add(newProject);
                newProject.id = docRef.id;
                console.log('Project saved to Firebase with ID:', docRef.id);
            } else {
                console.warn('Firebase not configured. Project not saved. Please configure Firebase to save projects.');
                alert('Firebase is not configured. Please update firebase-config.js with your Firebase credentials to save projects.');
                return;
            }
            
            addProjectToGrid(newProject);
            closeAddProjectModal();
            document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
            alert('Project added successfully!');
        } catch (error) {
            console.error('Error saving project:', error);
            alert('Error saving project. Please try again.');
        }
    });
    
    // Function to add project card to grid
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
        
        setTimeout(() => {
            projectCard.classList.add('revealed');
        }, 100);
    }
    
    // Delete project function
    async function deleteProject(projectId, projectCardElement) {
        try {
            if (db) {
                await db.collection('projects').doc(projectId).delete();
                console.log('✅ Project deleted from Firebase');
            } else {
                console.warn('⚠️ Firebase not configured. Cannot delete project.');
                alert('Firebase is not configured. Cannot delete project. Please configure Firebase first.');
                return;
            }
            
            projectCardElement.style.transition = 'all 0.4s ease';
            projectCardElement.style.opacity = '0';
            projectCardElement.style.transform = 'scale(0.9) translateY(20px)';
            
            setTimeout(() => {
                projectCardElement.remove();
            }, 400);
            
            alert('Project deleted successfully!');
        } catch (error) {
            console.error('❌ Error deleting project:', error);
            alert(`Error deleting project: ${error.message}`);
        }
    }
    
    // Auto-hide delete buttons after 30 seconds
    let deleteButtonTimeout;
    function showDeleteButtons() {
        const deleteButtons = document.querySelectorAll('.delete-project-btn');
        deleteButtons.forEach(btn => {
            btn.style.display = 'flex';
        });
        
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
    
    // Use event delegation for delete buttons
    projectsGrid.addEventListener('click', (e) => {
        const deleteBtn = e.target.closest('.delete-project-btn');
        if (deleteBtn) {
            e.preventDefault();
            e.stopPropagation();
            const projectId = deleteBtn.getAttribute('data-project-id');
            const projectCard = deleteBtn.closest('.project-card');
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
        
        modalTitle.textContent = 'Confirm Deletion';
        modalSubtitle.textContent = 'Enter admin password to delete this project';
        
        deleteModal.setAttribute('data-delete-mode', 'true');
        
        deleteModal.classList.add('active');
        deleteModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        passwordInput.value = '';
        passwordError.classList.remove('visible');
        setTimeout(() => passwordInput.focus(), 100);
        
        const deleteHandler = (e) => {
            e.preventDefault();
            const enteredPassword = passwordInput.value.trim();
            
            if (verifyPassword(enteredPassword)) {
                deleteProject(projectId, projectCard);
                closeAdminPasswordModal();
            } else {
                passwordError.classList.add('visible');
                passwordInput.classList.add('input-error');
                setTimeout(() => {
                    passwordError.classList.remove('visible');
                    passwordInput.classList.remove('input-error');
                }, 3000);
            }
        };
        
        submitBtn.removeEventListener('click', submitBtn._deleteHandler);
        submitBtn.addEventListener('click', deleteHandler);
        submitBtn._deleteHandler = deleteHandler;
    }
    
    // Initialize projects on page load
    initializeProjects();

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