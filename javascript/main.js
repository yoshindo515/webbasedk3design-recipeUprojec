document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. GLOBAL: Page Load & Exit Animations
    // ==========================================
    
    // Add 'loaded' class to body after a split second to trigger CSS fade-in
    setTimeout(() => {
        document.body.classList.add("loaded");
    }, 50);

    // Handle Smooth Exit Transitions
    const allLinks = document.querySelectorAll("a");
    
    allLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            const href = this.getAttribute("href");
            const target = this.href; // Resolved absolute URL

            // Check if the link is internal (same site), not a hash link (#), and not opening in new tab
            if (this.hostname === window.location.hostname && 
                !href.startsWith("#") && 
                this.target !== "_blank") {
                
                e.preventDefault();
                
                // Remove class to trigger fade-out in CSS
                document.body.classList.remove("loaded");

                // Wait for CSS transition (0.6s) then navigate
                setTimeout(() => {
                    window.location.href = target;
                }, 600); 
            }
        });
    });

    // ==========================================
    // 2. GLOBAL: Auto-Highlight Active Menu Link
    // ==========================================
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll(".nav-list a");

    navLinks.forEach(link => {
        // Get the href value (e.g., "about.html" or "../pages/about.html")
        const linkHref = link.getAttribute("href");
        
        // Remove any previous active classes
        link.classList.remove("active");

        // If the href matches the end of the current URL, mark it active
        // (This handles cases like "../about.html" matching "/about.html")
        if (currentPath.endsWith(linkHref.replace(/^(\.\.\/)+/, ""))) {
            link.classList.add("active");
        }
    });

    // ==========================================
    // 3. RECIPE PAGE: Search Functionality
    // ==========================================
    const searchInput = document.getElementById("searchInput");
    
    if (searchInput) {
        const recipeCards = document.querySelectorAll(".recipe-card");

        searchInput.addEventListener("input", function (e) {
            const searchTerm = e.target.value.toLowerCase().trim();

            recipeCards.forEach(card => {
                const title = card.querySelector("h2").textContent.toLowerCase();
                // Optional: Search description text too if it exists
                const desc = card.querySelector("p") ? card.querySelector("p").textContent.toLowerCase() : "";

                if (title.includes(searchTerm) || desc.includes(searchTerm)) {
                    card.classList.remove("hidden");
                    // Ensure display property is reset if it was hidden via inline style
                    card.style.display = ""; 
                } else {
                    card.classList.add("hidden");
                    // Force hide if class alone doesn't work (safety net)
                    card.style.display = "none"; 
                }
            });
        });
    }

    // ==========================================
    // 4. CONTACT PAGE: Form Validation
    // ==========================================
    const contactForm = document.querySelector(".contact-form");

    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();

            // Get field values
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const message = document.getElementById("message").value.trim();

            // Validate Phone (Must be numbers, + or - and at least 9 chars)
            const phoneRegex = /^[0-9+\-\s]{9,15}$/;
            
            if (!name || !email || !message) {
                alert("Sila isi semua maklumat yang diperlukan.");
                return;
            }

            if (!phoneRegex.test(phone)) {
                alert("Sila masukkan nombor telefon yang sah (Contoh: 012-3456789).");
                return;
            }

            // If all good:
            alert(`Terima kasih ${name}! Mesej anda telah berjaya dihantar.\nKami akan menghubungi anda di ${email} secepat mungkin.`);
            
            // Reset the form
            contactForm.reset();
        });
    }

    // ==========================================
    // 5. FOOTER: Auto-Update Copyright Year
    // ==========================================
    const footerText = document.querySelector("footer p");
    if (footerText) {
        const currentYear = new Date().getFullYear();
        // Replace "2025" or any year in the text with the current year
        footerText.innerHTML = footerText.innerHTML.replace(/\d{4}/, currentYear);
    }

});