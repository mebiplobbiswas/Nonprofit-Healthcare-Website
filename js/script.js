const $ = window.$ // Declare the $ variable

$(document).ready(() => {
  // Mobile Navigation Toggle
  $("#hamburger").click(function () {
    $(this).toggleClass("active")
    $("#nav-menu").toggleClass("active")
  })

  // Close mobile menu when clicking on a link
  $(".nav-link").click(() => {
    $("#hamburger").removeClass("active")
    $("#nav-menu").removeClass("active")
  })

  // Smooth scrolling for anchor links
  $('a[href^="#"]').on("click", function (event) {
    var target = $(this.getAttribute("href"))
    if (target.length) {
      event.preventDefault()
      $("html, body")
        .stop()
        .animate(
          {
            scrollTop: target.offset().top - 80,
          },
          1000,
        )
    }
  })

  // Animated Counter for Statistics
  function animateCounter() {
    $(".stat-number, .impact-number").each(function () {
      var $this = $(this)
      var target = Number.parseInt($this.data("target"))
      var current = 0
      var increment = target / 100
      var timer = setInterval(() => {
        current += increment
        if (current >= target) {
          current = target
          clearInterval(timer)
        }

        // Format large numbers
        var displayValue = Math.floor(current)
        if (displayValue >= 1000000) {
          displayValue = (displayValue / 1000000).toFixed(1) + "M"
        } else if (displayValue >= 1000) {
          displayValue = (displayValue / 1000).toFixed(0) + "K"
        }

        $this.text(displayValue)
      }, 20)
    })
  }

  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible")

        // Trigger counter animation for stats sections
        if (entry.target.classList.contains("stats") || entry.target.classList.contains("impact-numbers")) {
          animateCounter()
        }
      }
    })
  }, observerOptions)

  // Observe elements for animation
  $(".fade-in, .stats, .impact-numbers").each(function () {
    observer.observe(this)
  })

  // Donation Form Functionality
  $(".donation-type-btn").click(function () {
    $(".donation-type-btn").removeClass("active")
    $(this).addClass("active")
  })

  $(".amount-btn").click(function () {
    $(".amount-btn").removeClass("active")
    $(this).addClass("active")

    if ($(this).data("amount") === "custom") {
      $("#custom-amount-wrapper").show()
      $("#custom-amount").focus()
    } else {
      $("#custom-amount-wrapper").hide()
    }
  })

  // Contact Form Submission
  $("#contact-form").submit(function (e) {
    e.preventDefault()

    // Add loading state
    var $submitBtn = $(this).find('button[type="submit"]')
    var originalText = $submitBtn.html()
    $submitBtn.html('<i class="fas fa-spinner fa-spin"></i> Sending...').prop("disabled", true)

    // Simulate form submission
    setTimeout(() => {
      alert("Thank you for your message! We will get back to you within 1-2 business days.")
      $("#contact-form")[0].reset()
      $submitBtn.html(originalText).prop("disabled", false)
    }, 2000)
  })

  // Donation Form Submission
  $("#donation-form").submit(function (e) {
    e.preventDefault()

    // Get donation amount
    var amount = $(".amount-btn.active").data("amount")
    if (amount === "custom") {
      amount = $("#custom-amount").val()
    }

    if (!amount || amount <= 0) {
      alert("Please select or enter a valid donation amount.")
      return
    }

    // Add loading state
    var $submitBtn = $(this).find('button[type="submit"]')
    var originalText = $submitBtn.html()
    $submitBtn.html('<i class="fas fa-spinner fa-spin"></i> Processing...').prop("disabled", true)

    // Simulate payment processing
    setTimeout(() => {
      alert("Thank you for your generous donation of $" + amount + "! You will receive a confirmation email shortly.")
      $("#donation-form")[0].reset()
      $(".donation-type-btn, .amount-btn").removeClass("active")
      $(".donation-type-btn").first().addClass("active")
      $("#custom-amount-wrapper").hide()
      $submitBtn.html(originalText).prop("disabled", false)
    }, 3000)
  })

  // Survey Button Functionality
  $("#survey-btn, #survey-launch-btn").click(() => {
    // Simulate survey launch
    alert(
      "Survey feature coming soon! We will notify you when our comprehensive healthcare professional survey is available.",
    )
  })

  // Download Resource Functionality
  $(".download-btn").click(function () {
    var resource = $(this).data("resource")
    var $btn = $(this)
    var originalText = $btn.html()

    $btn.html('<i class="fas fa-spinner fa-spin"></i> Downloading...').prop("disabled", true)

    // Simulate download
    setTimeout(() => {
      alert("Download started! The " + resource + " resource is being downloaded to your device.")
      $btn.html(originalText).prop("disabled", false)
    }, 1500)
  })

  // Tool Demo Request Functionality
  $(".tool-demo").click(function () {
    var tool = $(this).data("tool")
    alert(
      "Demo request submitted! Our team will contact you within 24 hours to schedule a personalized demo of our " +
        tool +
        " solution.",
    )
  })

  // FAQ Accordion
  $(".faq-question").click(function () {
    var $faqItem = $(this).parent()
    var $faqAnswer = $faqItem.find(".faq-answer")

    // Close other FAQ items
    $(".faq-item").not($faqItem).removeClass("active")
    $(".faq-answer").not($faqAnswer).slideUp()

    // Toggle current FAQ item
    $faqItem.toggleClass("active")
    $faqAnswer.slideToggle()
  })

  // Form Validation Enhancement
  $("input[required], select[required], textarea[required]").on("blur", function () {
    var $field = $(this)
    var value = $field.val().trim()

    if (!value) {
      $field.addClass("error")
    } else {
      $field.removeClass("error")
    }
  })

  // Email Validation
  $('input[type="email"]').on("blur", function () {
    var $field = $(this)
    var email = $field.val().trim()
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (email && !emailRegex.test(email)) {
      $field.addClass("error")
    } else {
      $field.removeClass("error")
    }
  })

  // Phone Number Formatting
  $('input[type="tel"]').on("input", function () {
    var value = $(this).val().replace(/\D/g, "")
    var formattedValue = value.replace(/(\d{3})(\d{3})(\d{4})/, "($1) $2-$3")
    if (value.length >= 10) {
      $(this).val(formattedValue)
    }
  })

  // Card Number Formatting
  $("#card-number").on("input", function () {
    var value = $(this).val().replace(/\D/g, "")
    var formattedValue = value.replace(/(\d{4})(?=\d)/g, "$1 ")
    $(this).val(formattedValue)
  })

  // Expiry Date Formatting
  $("#expiry").on("input", function () {
    var value = $(this).val().replace(/\D/g, "")
    if (value.length >= 2) {
      value = value.substring(0, 2) + "/" + value.substring(2, 4)
    }
    $(this).val(value)
  })

  // CVV Validation
  $("#cvv").on("input", function () {
    var value = $(this).val().replace(/\D/g, "")
    $(this).val(value.substring(0, 4))
  })

  // Navbar Background on Scroll
  $(window).scroll(function () {
    if ($(this).scrollTop() > 50) {
      $(".navbar").addClass("scrolled")
    } else {
      $(".navbar").removeClass("scrolled")
    }
  })

  // Back to Top Button (if needed)
  var $backToTop = $('<button class="back-to-top" title="Back to Top"><i class="fas fa-chevron-up"></i></button>')
  $("body").append($backToTop)

  $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
      $backToTop.fadeIn()
    } else {
      $backToTop.fadeOut()
    }
  })

  $backToTop.click(() => {
    $("html, body").animate({ scrollTop: 0 }, 600)
  })

  // Initialize fade-in animations
  $(
    ".initiative-card, .service-category, .story-card, .team-member, .award-item, .way-card, .partnership-card",
  ).addClass("fade-in")

  // Newsletter Subscription (if implemented)
  $(".newsletter-form").submit(function (e) {
    e.preventDefault()
    var email = $(this).find('input[type="email"]').val()
    if (email) {
      alert("Thank you for subscribing to our newsletter!")
      $(this)[0].reset()
    }
  })

  // Accessibility: Skip to main content
  $("body").prepend('<a href="#main-content" class="skip-link sr-only">Skip to main content</a>')

  // Add main content ID to first main section
  $("main, .hero, .page-header").first().attr("id", "main-content")

  // Focus management for mobile menu
  $("#hamburger").on("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      $(this).click()
    }
  })

  // Escape key to close mobile menu
  $(document).on("keydown", (e) => {
    if (e.key === "Escape" && $("#nav-menu").hasClass("active")) {
      $("#hamburger").removeClass("active")
      $("#nav-menu").removeClass("active")
    }
  })

  console.log("Better Way Passage website initialized successfully!")
})

// Additional CSS for enhanced functionality
$("<style>")
  .prop("type", "text/css")
  .html(`
        .navbar.scrolled {
            background: rgba(255, 255, 255, 0.98);
            box-shadow: 0 2px 20px rgba(0, 0, 0, 0.15);
        }
        
        .error {
            border-color: #e74c3c !important;
            box-shadow: 0 0 5px rgba(231, 76, 60, 0.3);
        }
        
        .back-to-top {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: #e67e22;
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            display: none;
            z-index: 1000;
            transition: all 0.3s ease;
        }
        
        .back-to-top:hover {
            background: #d35400;
            transform: translateY(-2px);
        }
        
        .skip-link:focus {
            position: absolute;
            top: 10px;
            left: 10px;
            background: #e67e22;
            color: white;
            padding: 0.5rem 1rem;
            text-decoration: none;
            border-radius: 5px;
            z-index: 10000;
        }
        
        @media (max-width: 768px) {
            .back-to-top {
                bottom: 20px;
                right: 20px;
                width: 45px;
                height: 45px;
            }
        }
    `)
  .appendTo("head")
