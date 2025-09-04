// ArbEx Capital Pitch Presentation JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initProgressBar();
    initAnimatedCounters();
    initCharts();
    initContactForm();
    initScrollAnimations();
    initCTAButtons();
});

// Navigation functionality
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section, .hero-section');
    
    // Handle navigation clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
    
    // Update active navigation on scroll
    window.addEventListener('scroll', function() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

// Initialize CTA buttons
function initCTAButtons() {
    const ctaButtons = document.querySelectorAll('.cta-button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            scrollToSection('contact');
        });
    });
    
    // Handle other action buttons
    const scheduleButtons = document.querySelectorAll('button[onclick*="contact"]');
    scheduleButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            scrollToSection('contact');
        });
    });
}

// Progress bar functionality
function initProgressBar() {
    const progressBar = document.getElementById('progressBar');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.transform = `scaleX(${scrollPercent / 100})`;
    });
}

// Animated counters for hero section
function initAnimatedCounters() {
    const counters = document.querySelectorAll('.stat-number');
    let hasAnimated = false;
    
    function animateCounters() {
        if (hasAnimated) return;
        hasAnimated = true;
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            let current = 0;
            const increment = target / 100;
            const originalText = counter.textContent;
            const isPercent = originalText.includes('%');
            const isDollar = originalText.includes('$');
            const isMillions = originalText.includes('M');
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                
                let displayValue = Math.floor(current);
                if (isDollar && isMillions) {
                    displayValue = '$' + displayValue + 'M';
                } else if (isDollar && target > 1000) {
                    displayValue = '$' + (displayValue / 1000).toFixed(0) + 'K';
                } else if (isDollar) {
                    displayValue = '$' + displayValue.toLocaleString();
                } else if (isPercent) {
                    displayValue = displayValue + '%';
                } else {
                    displayValue = displayValue.toLocaleString();
                }
                
                counter.textContent = displayValue;
            }, 20);
        });
    }
    
    // Trigger animation when hero section is in view
    const heroSection = document.getElementById('hero');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(heroSection);
}

// Chart.js initialization
function initCharts() {
    // Chart colors matching the theme
    const chartColors = ['#FFD700', '#C0C0C0', '#FFA500', '#B8860B', '#DAA520'];
    
    // Expected Monthly Returns Chart
    const returnsCtx = document.getElementById('returnsChart');
    if (returnsCtx) {
        new Chart(returnsCtx, {
            type: 'bar',
            data: {
                labels: ['Comex Gold Options', 'Gold Flex vs Futures', 'Silver Flex vs Futures'],
                datasets: [{
                    label: 'Expected Return (%)',
                    data: [4.0, 1.25, 1.0],
                    backgroundColor: chartColors.slice(0, 3),
                    borderColor: chartColors.slice(0, 3),
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: '#C0C0C0'
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: '#C0C0C0',
                            callback: function(value) {
                                return value + '%';
                            }
                        },
                        grid: {
                            color: 'rgba(192, 192, 192, 0.1)'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#C0C0C0'
                        },
                        grid: {
                            color: 'rgba(192, 192, 192, 0.1)'
                        }
                    }
                }
            }
        });
    }
    
    // Monthly Gross Profit Chart
    const profitCtx = document.getElementById('profitChart');
    if (profitCtx) {
        new Chart(profitCtx, {
            type: 'bar',
            data: {
                labels: ['Comex Gold Options', 'Gold Flex vs Futures', 'Silver Flex vs Futures'],
                datasets: [{
                    label: 'Monthly Profit ($)',
                    data: [60000, 18750, 15000],
                    backgroundColor: chartColors.slice(0, 3),
                    borderColor: chartColors.slice(0, 3),
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: '#C0C0C0'
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: '#C0C0C0',
                            callback: function(value) {
                                return '$' + (value / 1000).toFixed(0) + 'K';
                            }
                        },
                        grid: {
                            color: 'rgba(192, 192, 192, 0.1)'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#C0C0C0'
                        },
                        grid: {
                            color: 'rgba(192, 192, 192, 0.1)'
                        }
                    }
                }
            }
        });
    }
    
    // Fund Allocation Pie Chart
    const allocationCtx = document.getElementById('allocationChart');
    if (allocationCtx) {
        new Chart(allocationCtx, {
            type: 'pie',
            data: {
                labels: ['Margin Requirements', 'Mark-to-Market Buffer'],
                datasets: [{
                    data: [10, 5],
                    backgroundColor: ['#FFD700', '#C0C0C0'],
                    borderColor: ['#FFD700', '#C0C0C0'],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#C0C0C0',
                            padding: 20
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.label + ': $' + context.parsed + 'M';
                            }
                        }
                    }
                }
            }
        });
    }
    
    // 5-Year Growth Projection Chart
    const growthCtx = document.getElementById('growthChart');
    if (growthCtx) {
        new Chart(growthCtx, {
            type: 'line',
            data: {
                labels: ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
                datasets: [
                    {
                        label: 'AUM ($M)',
                        data: [15, 30, 60, 100, 150],
                        borderColor: '#FFD700',
                        backgroundColor: 'rgba(255, 215, 0, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    },
                    {
                        label: 'Revenue ($M)',
                        data: [1.125, 2.25, 4.5, 7.5, 11.25],
                        borderColor: '#C0C0C0',
                        backgroundColor: 'rgba(192, 192, 192, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: '#C0C0C0'
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: '#C0C0C0'
                        },
                        grid: {
                            color: 'rgba(192, 192, 192, 0.1)'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#C0C0C0'
                        },
                        grid: {
                            color: 'rgba(192, 192, 192, 0.1)'
                        }
                    }
                }
            }
        });
    }
}

// Contact form handling
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show success message
            showNotification('Thank you for your interest! We will contact you within 24 hours with the investment deck.', 'success');
            
            // Reset form
            this.reset();
        });
    }
}

// Scroll animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in', 'visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(element => {
        element.classList.add('fade-in');
        observer.observe(element);
    });
}

// Utility functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80; // Account for fixed navbar
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

function showNotification(message, type = 'info') {
    // Remove any existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => {
        notification.remove();
    });
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : '#007bff'};
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        max-width: 400px;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        font-family: var(--font-family-base);
        font-size: 14px;
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
    `;
    
    notification.querySelector('.notification-close').style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 18px;
        cursor: pointer;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}

// Make scrollToSection globally available for inline onclick handlers
window.scrollToSection = scrollToSection;

// Handle smooth scrolling for anchor links
document.addEventListener('click', function(e) {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        scrollToSection(targetId);
    }
});

// Add loading animation for charts
window.addEventListener('load', function() {
    const chartContainers = document.querySelectorAll('.chart-container');
    chartContainers.forEach(container => {
        container.style.opacity = '0';
        container.style.transform = 'translateY(20px)';
        container.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            container.style.opacity = '1';
            container.style.transform = 'translateY(0)';
        }, 300);
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero-section');
    
    if (heroSection && scrolled < window.innerHeight) {
        heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Preload animations
function preloadAnimations() {
    const elements = document.querySelectorAll('.strategy-card, .team-member, .metric-card');
    
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = `all 0.6s ease ${index * 0.1}s`;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.2 });
        
        observer.observe(element);
    });
}

// Initialize preload animations
document.addEventListener('DOMContentLoaded', preloadAnimations);