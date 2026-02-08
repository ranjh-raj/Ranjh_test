/* 
    Bright Future School Interaction Scripts
    - Relative Link Architecture
    - Mobile-First Performance
*/

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Hero Slider Logic
    const slides = document.querySelectorAll('.slide');
    const nextBtn = document.getElementById('nextSlide');
    const prevBtn = document.getElementById('prevSlide');
    let slideIndex = 0;

    function updateSlider(index) {
        slides.forEach(s => s.classList.remove('active'));
        slides[index].classList.add('active');
    }

    if(nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            slideIndex = (slideIndex + 1) % slides.length;
            updateSlider(slideIndex);
        });

        prevBtn.addEventListener('click', () => {
            slideIndex = (slideIndex - 1 + slides.length) % slides.length;
            updateSlider(slideIndex);
        });

        // Auto-Slide
        setInterval(() => {
            slideIndex = (slideIndex + 1) % slides.length;
            updateSlider(slideIndex);
        }, 5000);
    }

    // 2. Mobile Menu Logic
    const toggle = document.getElementById('mobileToggle');
    const nav = document.getElementById('navLinks');

    if(toggle) {
        toggle.addEventListener('click', () => {
            nav.classList.toggle('active-mobile');
            // Toggle Visuals
            if(nav.classList.contains('active-mobile')) {
                nav.style.display = 'flex';
                nav.style.flexDirection = 'column';
                nav.style.position = 'absolute';
                nav.style.top = '70px';
                nav.style.left = '0';
                nav.style.width = '100%';
                nav.style.background = '#FFF';
                nav.style.padding = '20px';
            } else {
                nav.style.display = 'none';
            }
        });
    }

    // 3. Form Submission Meta-Data Validation
    const form = document.getElementById('admissionForm');
    if(form) {
        form.addEventListener('submit', (e) => {
            const tracking = form.querySelector('input[name="tracking_code"]').value;
            console.log("Submitting with Tracking ID:", tracking);
            // Formspree handles the POST; this is for internal log verification
        });
    }

    // 4. Smooth Scrolling for Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

});

