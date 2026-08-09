/*
  AI-generated small script
  Purpose: Prevents the contact form from actually submitting to a server and shows
  a local "thank you" message instead. This is a safe placeholder for a real contact form.
*/

document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');

  if (form && feedback) {
    form.addEventListener('submit', function (event) {
      // Stop the browser from navigating to a new page or sending real data
      event.preventDefault();

      // Display a friendly confirmation message to the user
      feedback.textContent = 'Thanks for your message! I will get back to you soon.';

      // Clear the form fields so the user can send another message
      form.reset();
    });
  }
});
