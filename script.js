document.addEventListener("DOMContentLoaded", function () {
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");

    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
});
// Function to switch content based on the button clicked
function changeContent(contentType) {
    // Hide all content blocks
    const contentBlocks = document.querySelectorAll('.content');
    contentBlocks.forEach(function(content) {
        content.classList.remove('active'); // Hide all content blocks
    });

    // Remove the 'active' class from all buttons
    const buttons = document.querySelectorAll('.tab-button');
    buttons.forEach(function(button) {
        button.classList.remove('active');
    });

    // Show the selected content
    const selectedContent = document.getElementById(contentType + '-content');
    if (selectedContent) {
        selectedContent.classList.add('active'); // Show the selected content
    }

    // Add the 'active' class to the clicked button
    const activeButton = document.querySelector('.tab-button.' + contentType);
    if (activeButton) {
        activeButton.classList.add('active');
    }
}

// Ensure that the IT content is shown by default on page load
document.addEventListener('DOMContentLoaded', function() {
    changeContent('it'); // Default content is IT
});
