// CATES INTERACTIVE COMPONENTS
// Version 1.0

document.addEventListener("DOMContentLoaded", function(){
  
  console.log('🏠 Cates Interactive Components Loading...');
  
  // ==========================================
  // INTERACTIVE PROCESS SECTION
  // ==========================================
  if ($('.cates-process-step').length > 0) {
    $('.cates-process-step').on('click', function() {
      var stepNum = $(this).data('step');
      $('.cates-process-step').removeClass('active');
      $(this).addClass('active');
      $('.cates-process-image').removeClass('active');
      $('.cates-process-image[data-step="' + stepNum + '"]').addClass('active');
    });
    console.log('✓ Process section initialized');
  }
  
  // ==========================================
  // TESTIMONIAL CAROUSEL
  // ==========================================
  if ($('.cates-testimonial-carousel').length > 0) {
    var currentSlide = 0;
    var totalSlides = $('.cates-testimonial').length;
    
    function goToSlide(index) {
      if (index < 0) index = totalSlides - 1;
      if (index >= totalSlides) index = 0;
      currentSlide = index;
      var offset = -100 * currentSlide;
      $('.cates-testimonial-track').css('transform', 'translateX(' + offset + '%)');
      $('.cates-testimonial-dot').removeClass('active');
      $('.cates-testimonial-dot').eq(currentSlide).addClass('active');
    }
    
    $('.cates-testimonial-next').on('click', function() {
      goToSlide(currentSlide + 1);
    });
    
    $('.cates-testimonial-prev').on('click', function() {
      goToSlide(currentSlide - 1);
    });
    
    $('.cates-testimonial-dot').on('click', function() {
      var index = $(this).index();
      goToSlide(index);
    });
    
    // Auto-advance every 6 seconds
    setInterval(function() {
      goToSlide(currentSlide + 1);
    }, 6000);
    
    console.log('✓ Testimonial carousel initialized');
  }
  
  // ==========================================
  // ACCORDION / FAQ
  // ==========================================
  if ($('.cates-accordion-header').length > 0) {
    $('.cates-accordion-header').on('click', function() {
      var $item = $(this).parent('.cates-accordion-item');
      var isActive = $item.hasClass('active');
      $('.cates-accordion-item').removeClass('active');
      if (!isActive) {
        $item.addClass('active');
      }
    });
    console.log('✓ Accordion initialized');
  }

  // ==========================================
// HORIZONTAL PROCESS STEPPER
// ==========================================
if ($('.cates-horizontal-step').length > 0) {
  $('.cates-horizontal-step').on('click', function() {
    var stepNum = $(this).data('step');
    
    // Update active step
    $('.cates-horizontal-step').removeClass('active');
    $(this).addClass('active');
    
    // Update active content
    $('.cates-horizontal-content').removeClass('active');
    $('.cates-horizontal-content[data-step="' + stepNum + '"]').addClass('active');
    
    // Update active image
    $('.cates-horizontal-image').removeClass('active');
    $('.cates-horizontal-image[data-step="' + stepNum + '"]').addClass('active');
  });
  console.log('✓ Horizontal process stepper initialized');
}
  
  // ==========================================
  // ANIMATED STATS COUNTER
  // ==========================================
  if ($('.counter').length > 0) {
    var hasAnimated = false;
    
    function animateCounter($element) {
      var target = parseInt($element.data('target'));
      var current = 0;
      var increment = target / 50;
      var duration = 2000;
      var stepTime = duration / 50;
      
      var timer = setInterval(function() {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        $element.text(Math.floor(current));
      }, stepTime);
    }
    
    function checkScroll() {
      if (hasAnimated) return;
      
      if ($('.cates-stats-section').length > 0) {
        var sectionTop = $('.cates-stats-section').offset().top;
        var scrollTop = $(window).scrollTop();
        var windowHeight = $(window).height();
        
        if (scrollTop + windowHeight > sectionTop + 100) {
          hasAnimated = true;
          $('.counter').each(function() {
            animateCounter($(this));
          });
        }
      }
    }
    
    $(window).on('scroll', checkScroll);
    checkScroll();
    console.log('✓ Stats counter initialized');
  }
  
  // ==========================================
  // MOBILE MENU TOGGLE
  // ==========================================
  if ($('.cates-mobile-menu-toggle').length > 0) {
    $('.cates-mobile-menu-toggle').on('click', function() {
      $('.cates-mobile-menu').toggleClass('active');
    });
    console.log('✓ Mobile menu initialized');
  }
  
  console.log('🎉 All Cates components loaded successfully!');
  
});
