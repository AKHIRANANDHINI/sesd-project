// Function to navigate and display the correct section
function navigateTo(sectionId) {
  console.log(`Navigating to section: ${sectionId}`); // Debug log

  // Hide all sections first
  const sections = document.querySelectorAll('.section');
  sections.forEach(section => {
    section.style.display = 'none';
  });

  // Show the selected section
  const selectedSection = document.getElementById(sectionId);
  if (selectedSection) {
    selectedSection.style.display = 'block';
    console.log(`Section '${sectionId}' displayed.`);
  } else {
    console.error(`Section with ID '${sectionId}' not found.`);
  }
}

// Initialize by displaying the 'home' section by default
navigateTo('home');

// Get Started Alert Function
function getStarted() {
  alert("Welcome! Let's get started!");
}

// Function to show event details with blurred background
function showDetails(id) {
  document.getElementById(id).style.display = "flex";
  document.body.classList.add("blurred-background");
}

// Function to hide event details and remove the blur effect
function hideDetails(id) {
  document.getElementById(id).style.display = "none";
  document.body.classList.remove("blurred-background");
}
