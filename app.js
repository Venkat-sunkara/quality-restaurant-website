document.addEventListener('DOMContentLoaded', () => {

  /* ==================================================
     1. STICKY NAVBAR & MOBILE MENU
  ================================================== */
  const navbar = document.getElementById('navbar');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  const navItems = document.querySelectorAll('.nav-links a');

  // Sticky navbar on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = mobileMenuBtn.querySelector('i');
    if (navLinks.classList.contains('active')) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-xmark');
    } else {
      icon.classList.remove('fa-xmark');
      icon.classList.add('fa-bars');
    }
  });

  // Active link highlighting & close menu on click
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      navItems.forEach(l => l.classList.remove('active'));
      item.classList.add('active');
      
      // Close mobile menu
      if (window.innerWidth <= 768) {
        navLinks.classList.remove('active');
        mobileMenuBtn.querySelector('i').classList.replace('fa-xmark', 'fa-bars');
      }
    });
  });

  /* ==================================================
     2. SCROLL REVEAL ANIMATIONS (Intersection Observer)
  ================================================== */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  });

  revealElements.forEach(el => revealObserver.observe(el));


  /* ==================================================
     3. MENU FILTERING
  ================================================== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const menuItems = document.querySelectorAll('.menu-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      // Add active class to clicked button
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      menuItems.forEach(item => {
        const category = item.getAttribute('data-category');
        
        if (filterValue === 'all' || filterValue === category) {
          item.style.display = 'block';
          // Small animation hack
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'translateY(20px)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  /* ==================================================
     4. TESTIMONIAL SLIDER AUTO-SCROLL
  ================================================== */
  const reviewSlider = document.getElementById('reviewSlider');
  let isDown = false;
  let startX;
  let scrollLeft;
  let scrollInterval;

  // Auto scroll logic
  const startAutoScroll = () => {
    scrollInterval = setInterval(() => {
      if(reviewSlider) {
        reviewSlider.scrollLeft += 2;
        // Reset scroll to beginning if we hit the end
        if (reviewSlider.scrollLeft >= (reviewSlider.scrollWidth - reviewSlider.clientWidth)) {
          setTimeout(() => {
            reviewSlider.scrollLeft = 0;
          }, 1000);
        }
      }
    }, 30); // 30ms for smooth continuous movement
  };

  const stopAutoScroll = () => clearInterval(scrollInterval);

  if (window.innerWidth > 768 && reviewSlider) {
    startAutoScroll();

    reviewSlider.addEventListener('mouseenter', stopAutoScroll);
    reviewSlider.addEventListener('mouseleave', startAutoScroll);
  }

  // Touch drag simulation for desktop
  if(reviewSlider) {
    reviewSlider.addEventListener('mousedown', (e) => {
      isDown = true;
      reviewSlider.style.cursor = 'grabbing';
      startX = e.pageX - reviewSlider.offsetLeft;
      scrollLeft = reviewSlider.scrollLeft;
      stopAutoScroll();
    });
    
    reviewSlider.addEventListener('mouseleave', () => {
      isDown = false;
      reviewSlider.style.cursor = 'grab';
      startAutoScroll();
    });
    
    reviewSlider.addEventListener('mouseup', () => {
      isDown = false;
      reviewSlider.style.cursor = 'grab';
      startAutoScroll();
    });
    
    reviewSlider.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - reviewSlider.offsetLeft;
      const walk = (x - startX) * 2;
      reviewSlider.scrollLeft = scrollLeft - walk;
    });
  }

  /* ==================================================
     5. RESERVATION MODAL LOGIC
  ================================================== */
  const modal = document.getElementById('reservationModal');
  const openModalBtns = document.querySelectorAll('.open-modal-btn');
  const closeModalBtn = document.getElementById('closeModal');
  const reservationForm = document.getElementById('reservationForm');

  // Open Modal
  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.add('active');
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    });
  });

  // Close Modal function
  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  };

  // Close on 'X' click
  closeModalBtn.addEventListener('click', closeModal);

  // Close on outside click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  // Handle Form Submission Mock
  reservationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const submitBtn = reservationForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerText;
    
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';
    submitBtn.disabled = true;

    // Simulate API Call
    setTimeout(() => {
      // Create Success Message Template
      const successHTML = `
        <div style="text-align: center; padding: 2rem 0;">
          <div style="width: 80px; height: 80px; background: var(--gold); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
            <i class="fa-solid fa-check" style="font-size: 2.5rem; color: var(--charcoal);"></i>
          </div>
          <h3 class="text-gold" style="font-size: 2rem; margin-bottom: 1rem;">Table Reserved!</h3>
          <p style="color: var(--text-gray); margin-bottom: 2rem;">Thank you! We have received your booking and sent a confirmation SMS to your phone number.</p>
          <button class="btn btn-outline" id="closeSuccessBtn" style="width: 100%;">Close</button>
        </div>
      `;

      // Replace form content with success message
      const modalContent = document.querySelector('.modal-content');
      const originalHTML = modalContent.innerHTML;
      
      modalContent.innerHTML = successHTML;

      // Bind close button to reset and close
      document.getElementById('closeSuccessBtn').addEventListener('click', () => {
        closeModal();
        setTimeout(() => {
          modalContent.innerHTML = originalHTML; // Reset for next time
          // Re-bind close event since we replaced HTML
          document.getElementById('closeModal').addEventListener('click', closeModal);
        }, 500);
      });
      
    }, 1500);
  });

});
