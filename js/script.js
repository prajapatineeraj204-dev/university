// JavaScript for Unique Open University

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Image hover animation
document.querySelectorAll('.student-life-section .card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Form validation (for contact forms if added later)
function validateForm(form) {
    const inputs = form.querySelectorAll('input, textarea');
    let isValid = true;
    
    inputs.forEach(input => {
        if (input.hasAttribute('required') && !input.value.trim()) {
            input.classList.add('is-invalid');
            isValid = false;
        } else {
            input.classList.remove('is-invalid');
        }
    });
    
    return isValid;
}

// Dummy result search (for result page if created)
function searchResult() {
    const rollNumber = document.getElementById('rollNumber').value;
    const resultDiv = document.getElementById('result');
    
    if (rollNumber) {
        // Dummy data
        const results = {
            '12345': 'Passed with 85%',
            '67890': 'Passed with 92%'
        };
        
        const result = results[rollNumber] || 'Result not found';
        resultDiv.innerHTML = `<p>Result for Roll Number ${rollNumber}: ${result}</p>`;
    } else {
        resultDiv.innerHTML = '<p>Please enter a roll number.</p>';
    }
}

// Tabs switching (for courses page if created)
function switchTab(tabName) {
    const tabs = document.querySelectorAll('.tab-content');
    const tabButtons = document.querySelectorAll('.tab-button');
    
    tabs.forEach(tab => tab.classList.remove('active'));
    tabButtons.forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');
}