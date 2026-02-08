AOS.init({ duration: 800, once: true, offset: 100 });

const themeToggle = document.getElementById('themeToggle');
const themeToggleMobile = document.getElementById('themeToggleMobile');
const html = document.documentElement;

const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);
updateIcons(savedTheme);

themeToggle.addEventListener('click', () => toggleTheme());
themeToggleMobile.addEventListener('click', () => toggleTheme());

function toggleTheme() {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateIcons(newTheme);
}

function updateIcons(theme) {
    const iconClass = theme === 'dark' ? 'bi bi-moon-fill' : 'bi bi-sun-fill';
    themeToggle.querySelector('i').className = iconClass;
    themeToggleMobile.querySelector('i').className = iconClass;
}

const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (scrollY >= sectionTop) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
});

emailjs.init("GyxyEZbbNToMV9sRc");

document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    emailjs.sendForm('service_gt1tyaa', 'template_q8i9yyu', this)
        .then(() => {
            alert('Message sent successfully!');
            this.reset();
        }, (error) => {
            alert('Failed to send message. Please try again.');
            console.error(error);
        });
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse.classList.contains('show')) {
            new bootstrap.Collapse(navbarCollapse).toggle();
        }
    });
});



// ===== TEAM PORTFOLIO FUNCTIONALITY =====

// Configuration - Replace with your JSONBin details
const JSONBIN_CONFIG = {
    BIN_ID: "69875c37ae596e708f189580",
    READ_KEY: "$2a$10$8qxMIxVHUogWmvrVSvTc3Otpz5T01/ZoNpNgYajpgvyQ2Wh577Yue"
};

// Global variables
let teamMembers = [];

// Initialize Team Portfolio
function initTeamPortfolio() {
    if (document.getElementById('team')) {
        loadTeam();
        setupTeamAutoRefresh();
    }
}

// Load Team Data
async function loadTeam() {
    // Show loading, hide others
    showElement('teamLoading');
    hideElement('teamError');
    hideElement('teamEmpty');
    hideElement('teamContainer');

    try {
        // Fetch data from JSONBin
        const response = await fetch(
            `https://api.jsonbin.io/v3/b/${JSONBIN_CONFIG.BIN_ID}/latest`,
            {
                headers: {
                    'X-Access-Key': JSONBIN_CONFIG.READ_KEY
                }
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        teamMembers = data.record.team_members || [];

        // Hide loading
        hideElement('teamLoading');

        if (teamMembers.length === 0) {
            // Show empty state
            showElement('teamEmpty');
            updateTeamStats(0, null);
        } else {
            // Display team members
            showElement('teamContainer');
            displayTeamMembers();
            updateTeamStats(teamMembers.length, data.record.last_updated);
        }

    } catch (error) {
        console.error('Error loading team:', error);

        // Hide loading, show error
        hideElement('teamLoading');
        showElement('teamError');

        // Update stats
        updateTeamStats(0, null);
    }
}

// Display Team Members
function displayTeamMembers() {
    const container = document.getElementById('teamContainer');

    let html = '';
    teamMembers.forEach(member => {
        // Safe defaults with your portfolio design style
        const name = member.name || 'Team Member';
        const role = member.role || 'Developer';
        const portfolio = member.portfolio || '#';
        const image = member.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=3498db&color=fff&size=200`;

        html += `
        <div class="col-12 col-md-4 col-lg-5-custom">
            <div class="team-card">
                <div class="card-image-container">
                    <img src="${image}" 
                         class="card-image"
                         alt="${name}"
                         onerror="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=3498db&color=fff&size=200'">
                </div>
                <div class="card-content">
                    <h3 class="member-name">${name}</h3>
                    <p class="member-role">${role}</p>
                    <a href="${portfolio}" 
                       target="_blank" 
                       rel="noopener noreferrer"
                       class="member-portfolio-btn">
                        <i class="fas fa-external-link-alt"></i>
                        <span>View Portfolio</span>
                    </a>
                </div>
            </div>
        </div>
        `;
    });

    container.innerHTML = html;
}

// Update Team Statistics
function updateTeamStats(total, lastUpdated) {
    const totalElement = document.getElementById('totalMembers');
    const updatedElement = document.getElementById('lastUpdated');

    if (totalElement) {
        totalElement.textContent = total;

        // Animate number count
        if (total > 0) {
            animateNumber(totalElement, 0, total, 1000);
        }
    }

    if (updatedElement) {
        if (lastUpdated) {
            try {
                const date = new Date(lastUpdated);
                const options = {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                };
                updatedElement.textContent = date.toLocaleDateString('en-US', options);
            } catch {
                updatedElement.textContent = 'Recently';
            }
        } else {
            updatedElement.textContent = 'Not available';
        }
    }
}

// Animate Number Counting
function animateNumber(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Setup Auto Refresh
function setupTeamAutoRefresh() {
    // Refresh every 5 minutes (300000 ms)
    setInterval(loadTeam, 300000);

    // Refresh when page becomes visible again
    document.addEventListener('visibilitychange', function () {
        if (!document.hidden) {
            loadTeam();
        }
    });
}

// Helper Functions
function showElement(elementId) {
    const element = typeof elementId === 'string' ? document.getElementById(elementId) : elementId;
    if (element) element.style.display = 'block';
}

function hideElement(elementId) {
    const element = typeof elementId === 'string' ? document.getElementById(elementId) : elementId;
    if (element) element.style.display = 'none';
}

// Add Font Awesome for icons
function loadFontAwesome() {
    if (!document.querySelector('link[href*="font-awesome"]')) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
        document.head.appendChild(link);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
    // Load Font Awesome
    loadFontAwesome();

    // Initialize team portfolio
    initTeamPortfolio();

    // Make functions available globally
    window.loadTeam = loadTeam;
    window.refreshTeam = loadTeam;
});