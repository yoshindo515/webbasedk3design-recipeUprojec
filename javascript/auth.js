//

// Get the switch and the saved theme
const toggleSwitch = document.querySelector('.theme-switch input[type="checkbox"]');
const currentTheme = localStorage.getItem('theme');

// 1. Load the saved theme immediately
if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
    // If the switch exists on this page, set it to checked
    if (toggleSwitch && currentTheme === 'dark') {
        toggleSwitch.checked = true;
    }
}

// 2. Add the listener ONLY if the switch exists
if (toggleSwitch) {
    function switchTheme(e) {
        if (e.target.checked) {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
        }
    }
    toggleSwitch.addEventListener('change', switchTheme, false);
}

// --- Form Logic ---
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert("Login Berjaya!");
        window.location.href = "../index.html"; 
    });
}

if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert("Akaun Berjaya!");
        window.location.href = "login.html";
    });
}