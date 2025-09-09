// ===== DARK MODE TOGGLE =====
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// Check saved theme on page load
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-mode");
  themeToggle.textContent = "☀️"; 
}

// Toggle theme on click
themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
    themeToggle.textContent = "☀️"; 
  } else {
    localStorage.setItem("theme", "light");
    themeToggle.textContent = "🌓"; 
  }
});

// ===== Hamburger Toggle =====
const hamburger = document.getElementById('hamburger');
const menu = document.querySelector('.menu');
hamburger.addEventListener('click', () => {
  menu.classList.toggle('show');
});

// ===== Dropdown Toggle inside Hamburger Menu =====
const dropdownParents = document.querySelectorAll('.menu li > a'); 

dropdownParents.forEach(parent => {
  const dropdown = parent.nextElementSibling; 
  if (dropdown && dropdown.classList.contains('dropdown')) {
    parent.addEventListener('click', (e) => {
      if (window.innerWidth <= 991) { 
        e.preventDefault(); 
        parent.parentElement.classList.toggle('show'); 
      }
    });
  }
});


const form = document.querySelector('.appointment-form');
const messageDiv = document.getElementById('confirmation-message');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const department = document.getElementById('department').value;
    const doctor = document.getElementById('doctor').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;

    if (!name) { 
    showMessage('Please enter your full name.', 'error'); 
    return; 
}

if (!email) { 
    showMessage('Please enter your email address.', 'error'); 
    return; 
}

if (!phone) { 
    showMessage('Please enter your phone number.', 'error'); 
    return; 
}

// Check phone number length
if (!/^\d{11}$/.test(phone)) { 
    showMessage('Phone number must be exactly 11 digits.', 'error'); 
    return; 
}

if (!department) { 
    showMessage('Please select a department.', 'error'); 
    return; 
}

if (!doctor) { 
    showMessage('Please select a doctor.', 'error'); 
    return; 
}

if (!date) { 
    showMessage('Please select a date.', 'error'); 
    return; 
}

if (!time) { 
    showMessage('Please select a time slot.', 'error'); 
    return; 
}

// Success
showMessage(`✅ Thank you <strong>${name}</strong>! Your appointment has been booked successfully.`, 'success');

// Reset form
form.reset();

});

function showMessage(msg, type) {
    // Remove old type classes
    messageDiv.classList.remove('error', 'success');

    // Add new type class
    messageDiv.classList.add(type, 'show');
    messageDiv.innerHTML = msg;
    messageDiv.style.display = 'block';

    // Hide success message after 4 seconds
    if(type === 'success'){
        setTimeout(() => {
            messageDiv.classList.remove('show');
            messageDiv.style.display = 'none';
        }, 4000);
    }
}


