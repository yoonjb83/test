document.addEventListener('DOMContentLoaded', () => {
    // 1. Animate metric bars on scroll
    const animateBars = () => {
      const bars = document.querySelectorAll('.metric-bar-fill');
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const bar = entry.target;
            const fill = bar.getAttribute('data-fill') || 0;
            bar.style.width = `${fill}%`;
            observer.unobserve(bar);
          }
        });
      }, { threshold: 0.2 });
  
      bars.forEach(bar => observer.observe(bar));
    };
  
    // 2. Staggered card entrance
    const animateCards = () => {
      const cards = document.querySelectorAll('.card');
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            // Check if card wide or normal to adjust timing if needed
            const delay = i * 100;
            setTimeout(() => {
              entry.target.style.opacity = '1';
              entry.target.style.transform = 'translateY(0)';
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
  
      cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)';
        observer.observe(card);
      });
    };
  
    // 3. Simple hover parallax effect for cards (Subtle)
    const setupCardParallax = () => {
      const cards = document.querySelectorAll('.card');
      cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          
          const rotateX = (y - centerY) / 30;
          const rotateY = (centerX - x) / 30;
          
          card.style.transform = `translateY(-8px) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        card.addEventListener('mouseleave', () => {
          card.style.transform = 'translateY(0) perspective(1000px) rotateX(0deg) rotateY(0deg)';
        });
      });
    };
  
    // Initialize
    animateBars();
    animateCards();
    // setupCardParallax(); // Optional: kept disabled for a more "stable" feel unless requested
  });
