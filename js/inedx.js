// Simple pagination active state
document.querySelectorAll('.pagination a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelectorAll('.pagination a').forEach(l => l.classList.remove('active'));
    this.classList.add('active');
  });
});


//contact 
    document.getElementById('contactForm').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Form submitted successfully!');
    });

//login

    function togglePassword() {
      const password = document.getElementById("password");
      if (password.type === "password") {
        password.type = "text";
      } else {
        password.type = "password";
      }
    }

 //booking
  const images = [
      "../Images/Frame 427319099.png",
      "../Images/Frame 427319107.png",
      "../Images/Frame 427319100.png"
    ];

    let index = 0;
    const mainImg = document.getElementById("mainImg");
    const dots = document.querySelectorAll(".dot");

    function updateSlide() {
      mainImg.src = images[index];
      dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
      });
    }

    function nextSlide() {
      index = (index + 1) % images.length;
      updateSlide();
    }

    function prevSlide() {
      index = (index - 1 + images.length) % images.length;
      updateSlide();
    }

    function goToSlide(n) {
      index = n;
      updateSlide();
    }

    // Auto-play every 4 seconds
    setInterval(nextSlide, 4000);   

    // Simple JS Validation for Payment
    document.querySelector(".confirm-btn").addEventListener("click", () => {
      const card = document.querySelector('input[placeholder="Enter Card Number*"]').value;
      const cvv = document.querySelector('input[placeholder="CVV*"]').value;

      if (card.length < 12 || cvv.length < 3) {
        alert("Please enter valid payment details.");
      } else {
        alert("Booking Confirmed ✅");
      }
    });

    
