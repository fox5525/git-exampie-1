/* ==========================================================================
   AROMA & BLOOM - PREMIUM BOTANICAL CAFE & FLORIST
   Interactive JavaScript Functionality
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Dynamic Header Scroll Effect
    const header = document.querySelector('header');
    const scrollThreshold = 50;

    const handleScroll = () => {
        if (window.scrollY > scrollThreshold) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check in case of page refresh mid-scroll

    // 2. Mobile Menu Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close mobile menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // 3. Auto-set Active Menu Link based on current URL
    const currentPath = window.location.pathname;
    const pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1);
    
    document.querySelectorAll('.nav-links a').forEach(link => {
        const linkPath = link.getAttribute('href');
        if (pageName === linkPath || (pageName === '' && linkPath === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // 4. Scroll Reveal Animation using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Unobserve after showing to keep performance clean and simple
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1, // Trigger when 10% of element is visible
        rootMargin: '0px 0px -50px 0px' // Trigger slightly before it fully rolls into view
    });

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // 5. Contact Form Interactive Submission
    const contactForm = document.getElementById('shopContactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent default page refresh
            
            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            // Simple client-side validation check
            if (!name || !email || !message) {
                showToast('กรุณากรอกข้อมูลให้ครบถ้วนก่อนส่งข้อความ', 'error');
                return;
            }

            // Simulate sending message (Delay)
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'กำลังส่งข้อความ... <i class="fas fa-spinner fa-spin"></i>';

            setTimeout(() => {
                // Success feedback
                showToast('ส่งข้อความสำเร็จ! ขอบคุณที่ติดต่อ Aroma & Bloom', 'success');
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            }, 1500);
        });
    }

    // Helper: Toast Notification Builder
    function showToast(message, type = 'success') {
        // Remove existing toast if visible
        const existingToast = document.querySelector('.toast');
        if (existingToast) {
            existingToast.remove();
        }

        // Create new toast container
        const toast = document.createElement('div');
        toast.className = 'toast';
        
        // Define icons based on success/error
        const iconClass = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
        
        toast.innerHTML = `
            <i class="fas ${iconClass} toast-icon"></i>
            <span class="toast-message">${message}</span>
        `;
        
        document.body.appendChild(toast);

        // Micro-timeout to trigger slide-in CSS transition
        setTimeout(() => {
            toast.classList.add('show');
        }, 10);

        // Auto destroy toast after 4.5 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.remove();
            }, 400);
        }, 4500);
    }
});
