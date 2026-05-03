$(document).ready(function() {
    // Smooth scrolling for navigation links
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        const target = $(this.getAttribute('href'));
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 50
            }, 800);
        }
    });

    // Fade in animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                $(entry.target).addClass('visible');
                
                // Animate skill bars when skills section is visible
                if (entry.target.id === 'skills') {
                    animateSkillBars();
                }
            }
        });
    }, observerOptions);

    // Observe all sections
    $('.section').each(function() {
        $(this).addClass('fade-in');
        observer.observe(this);
    });

    // Animate skill bars
    function animateSkillBars() {
        $('.skill-progress').each(function() {
            const skill = $(this);
            const percentage = skill.data('skill');
            
            setTimeout(function() {
                skill.css('width', percentage + '%');
            }, 200);
        });
    }

    // Add hover effect to skill tags
    $('.skill-tag').hover(
        function() {
            $(this).css('transform', 'translateY(-3px) scale(1.05)');
        },
        function() {
            $(this).css('transform', 'translateY(0) scale(1)');
        }
    );

    // Timeline accordion effect
    $('.timeline-item').click(function() {
        const content = $(this).find('.timeline-content');
        const allContents = $('.timeline-content');
        
        // Close all other timeline items
        allContents.not(content).css('max-height', '200px').css('overflow', 'hidden');
        
        // Toggle current item
        if (content.css('max-height') === '200px') {
            content.css('max-height', 'none').css('overflow', 'visible');
        } else {
            content.css('max-height', '200px').css('overflow', 'hidden');
        }
    });

    // Parallax effect for header
    $(window).scroll(function() {
        const scrolled = $(window).scrollTop();
        $('.header').css('transform', 'translateY(' + (scrolled * 0.3) + 'px)');
    });

    // Add active state to navigation
    $(window).scroll(function() {
        const scrollPos = $(window).scrollTop();
        
        $('.section').each(function() {
            const top = $(this).offset().top - 100;
            const bottom = top + $(this).outerHeight();
            const id = $(this).attr('id');
            
            if (scrollPos >= top && scrollPos <= bottom) {
                $('a[href="#' + id + '"]').addClass('active');
            } else {
                $('a[href="#' + id + '"]').removeClass('active');
            }
        });
    });

    // Form validation (for React form integration)
    window.validateForm = function(formData) {
        const errors = {};
        
        if (!formData.name || formData.name.trim().length < 2) {
            errors.name = 'Le nom doit contenir au moins 2 caractères';
        }
        
        if (!formData.email || !isValidEmail(formData.email)) {
            errors.email = 'Veuillez entrer une adresse email valide';
        }
        
        if (!formData.message || formData.message.trim().length < 10) {
            errors.message = 'Le message doit contenir au moins 10 caractères';
        }
        
        return {
            isValid: Object.keys(errors).length === 0,
            errors: errors
        };
    };

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Initialize tooltips
    $('[title]').each(function() {
        $(this).hover(
            function() {
                const title = $(this).attr('title');
                $(this).data('title', title).removeAttr('title');
                $('<div class="tooltip">' + title + '</div>')
                    .appendTo('body')
                    .fadeIn(200);
            },
            function() {
                $('.tooltip').fadeOut(200, function() {
                    $(this).remove();
                });
                $(this).attr('title', $(this).data('title'));
            }
        );
    });

    // Add loading animation for images
    $('img').each(function() {
        $(this).on('load', function() {
            $(this).addClass('loaded');
        });
    });

    console.log('CV Website loaded successfully!');
});
