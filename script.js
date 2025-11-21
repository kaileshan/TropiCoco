const navToggle = document.querySelector(".navbar__toggle");
const navLinks = document.querySelector(".navbar__links");
const yearEl = document.getElementById("year");
const form = document.getElementById("contact-form");
const statusText = document.querySelector(".form-status");

yearEl.textContent = new Date().getFullYear();

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close mobile menu when a link is clicked and handle smooth scrolling
const navLinksList = document.querySelectorAll(".navbar__links a");
navLinksList.forEach((link) => {
  link.addEventListener("click", (e) => {
    // Close mobile menu if open
    navLinks.classList.remove("open");
    
    // Get the target section
    const href = link.getAttribute("href");
    if (href.startsWith("#")) {
      const targetId = href.substring(1);
      const targetSection = document.getElementById(targetId);
      
      if (targetSection) {
        e.preventDefault();
        
        // Calculate offset for sticky navbar
        const navbarHeight = document.querySelector(".navbar").offsetHeight;
        const targetPosition = targetSection.offsetTop - navbarHeight;
        
        // Smooth scroll to target
        window.scrollTo({
          top: targetPosition,
          behavior: "smooth"
        });
      }
    }
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  
  // Get form data
  const formData = new FormData(form);
  const company = formData.get("company");
  const name = formData.get("name");
  const email = formData.get("email");
  const phone = formData.get("phone");
  const interest = formData.get("interest");
  const message = formData.get("message");
  
  // Format the WhatsApp message
  const whatsappMessage = `*New Inquiry from TropiCoco Website*

*Company:* ${company}
*Name:* ${name}
*Email:* ${email}
*Phone:* ${phone || 'Not provided'}
*Product Interest:* ${interest}
*Message:*
${message}`;
  
  // Encode the message for URL
  const encodedMessage = encodeURIComponent(whatsappMessage);
  
  // WhatsApp number (remove spaces and + sign, keep country code)
  const whatsappNumber = "919865531552"; // +91 9865531552
  
  // Create WhatsApp URL
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
  
  // Open WhatsApp in a new window/tab
  window.open(whatsappUrl, "_blank");
  
  // Show success message
  statusText.textContent = "Opening WhatsApp... Please send the message to complete your inquiry.";
  
  // Reset form after a short delay
  setTimeout(() => {
    form.reset();
    statusText.textContent = "";
  }, 3000);
});

