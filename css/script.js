// Automatically updates the copyright year in the footer
const yearElement = document.getElementById('year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
// Handles Contact Form Submission
const contactForm = document.querySelector('form');

if (contactForm) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault(); // Prevents the page from reloading
    
    alert('Thank you for reaching out! Your message has been sent successfully.');
    
    contactForm.reset(); // Clears the input fields
  });
}
const buttons = document.querySelectorAll('button, .btn, a[href]');

buttons.forEach(button => {
  button.addEventListener('click', function () {
    console.log('Navigating or clicking: ${this.textContent.trim()}');
  });
});
