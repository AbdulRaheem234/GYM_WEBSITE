// Mobile Menu Toggle
document.addEventListener("DOMContentLoaded", function () {
  const mobileMenu = document.querySelector(".mobile-menu");
  const nav = document.querySelector("nav");

  if (mobileMenu) {
    mobileMenu.addEventListener("click", function () {
      nav.classList.toggle("active");
    });
  }

  // Membership Plan Selection
  const planOptions = document.querySelectorAll(".plan-option");
  const selectedPlanInput = document.getElementById("selectedPlan");

  if (planOptions.length > 0) {
    planOptions.forEach((option) => {
      option.addEventListener("click", function () {
        // Remove active class from all options
        planOptions.forEach((opt) => opt.classList.remove("active"));

        // Add active class to clicked option
        this.classList.add("active");

        // Set the value of hidden input
        selectedPlanInput.value = this.getAttribute("data-plan");
      });
    });
  }

  // Membership Form Submission
  const membershipForm = document.getElementById("membershipForm");
  const confirmationModal = document.getElementById("confirmationModal");

  if (membershipForm) {
    membershipForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Basic form validation
      const selectedPlan = selectedPlanInput.value;
      if (!selectedPlan) {
        alert("Please select a membership plan");
        return;
      }

      // Show confirmation modal
      if (confirmationModal) {
        confirmationModal.classList.add("show");
      }

      // In a real application, you would submit the form data to a server here
      console.log("Form submitted successfully");
    });
  }

  // Close modal when clicking outside
  if (confirmationModal) {
    confirmationModal.addEventListener("click", function (e) {
      if (e.target === this) {
        this.classList.remove("show");
      }
    });
  }

  // Add fade-in animation to sections on scroll
  const fadeElements = document.querySelectorAll(
    ".about, .services, .trainers, .testimonials, .benefits-section"
  );

  const fadeInOnScroll = function () {
    fadeElements.forEach((element) => {
      const elementTop = element.getBoundingClientRect().top;
      const elementVisible = 150;

      if (elementTop < window.innerHeight - elementVisible) {
        element.classList.add("fade-in");
      }
    });
  };

  // Initial check
  fadeInOnScroll();

  // Check on scroll
  window.addEventListener("scroll", fadeInOnScroll);
});
