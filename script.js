// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// Scroll reveal animation
const sections = document.querySelectorAll(".fade-section");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.2 });

sections.forEach(section => observer.observe(section));

// script.js

// Fungsi untuk cek apakah elemen terlihat di viewport
function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top <= (window.innerHeight - 100) && // 100px buffer
    rect.bottom >= 0
  );
}

// Fungsi untuk menambahkan class "visible"
function revealOnScroll() {
  const sections = document.querySelectorAll(".fade-section");
  sections.forEach((section) => {
    if (isInViewport(section)) {
      section.classList.add("visible");
    }
  });
}

// Jalankan saat scroll & load pertama
window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);


// === GLOBAL TETRIS PARTICLE BACKGROUND (Optimized) ===
const canvasParticles = document.getElementById("tetrisParticles");
if (canvasParticles) {
  const ctx = canvasParticles.getContext("2d");

  function resizeCanvas() {
    canvasParticles.width = window.innerWidth;
    canvasParticles.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  const colors = ["#FF00CC", "#00FFFF", "#FF8E0D", "#00FF72", "#F538FF"];

  // Jumlah partikel sesuai device
  let particleCount = 50;
  if (window.innerWidth < 768) particleCount = 25;   // Mobile → lebih sedikit
  if (window.innerWidth > 1600) particleCount = 70;  // Monitor besar → lebih banyak

  function randomBlock() {
    const size = 20 + Math.random() * 30;
    return {
      x: Math.random() * canvasParticles.width,
      y: Math.random() * canvasParticles.height,
      size,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: 0.5 + Math.random() * 1.2,
      angle: Math.random() * Math.PI * 2,
      rotation: (Math.random() - 0.5) * 0.02,
    };
  }

  const blocks = Array.from({ length: particleCount }, randomBlock);

  function drawBlocks() {
    ctx.clearRect(0, 0, canvasParticles.width, canvasParticles.height);

    blocks.forEach((b) => {
      ctx.save();
      ctx.translate(b.x + b.size / 2, b.y + b.size / 2);
      ctx.rotate(b.angle);
      ctx.fillStyle = b.color;
      ctx.fillRect(-b.size / 2, -b.size / 2, b.size, b.size);
      ctx.restore();

      // Update posisi
      b.y += b.speed;
      b.angle += b.rotation;

      if (b.y > canvasParticles.height + b.size) {
        b.y = -b.size;
        b.x = Math.random() * canvasParticles.width;
      }
    });

    requestAnimationFrame(drawBlocks);
  }

  drawBlocks();
}


document.addEventListener("DOMContentLoaded", () => {
  const faders = document.querySelectorAll(".fade-section");

  const appearOptions = {
    threshold: 0.2 // 20% elemen harus terlihat
  };

  const appearOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); // hanya muncul sekali
      }
    });
  }, appearOptions);

  faders.forEach(fader => {
    appearOnScroll.observe(fader);
  });
});


/* -----------------------
   Global small helpers
   ----------------------- */
(function(){
  // Lazyload images: add 'loaded' class when loaded
  if ('loading' in HTMLImageElement.prototype) {
    document.addEventListener('DOMContentLoaded', () => {
      const imgs = document.querySelectorAll('img[loading="lazy"]');
      imgs.forEach(img => {
        if (img.complete) img.classList.add('loaded');
        else img.addEventListener('load', () => img.classList.add('loaded'));
      });
    });
  } else {
    // fallback: simple intersection observer
    const onDOM = () => {
      const io = new IntersectionObserver((entries, obs) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            const img = e.target;
            if (img.dataset.src) img.src = img.dataset.src;
            img.classList.add('loaded');
            obs.unobserve(img);
          }
        });
      }, {rootMargin: "200px"});
      document.querySelectorAll('img[data-src]').forEach(img => io.observe(img));
    };
    document.addEventListener('DOMContentLoaded', onDOM);
  }
})();

/* -----------------------
   Contact page functions (guarded)
   ----------------------- */
(function(){
  // only attach handlers if contact form exists
  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    if (!form) return; // nothing to do on pages without form

    // Toast element
    const toast = document.getElementById('successToast');

    function showSuccess(){
      if (!toast) return;
      toast.classList.add('show');
      setTimeout(()=> toast.classList.remove('show'), 2000);
    }

    // grab buttons
    const btnWA = document.getElementById('btnWhatsapp');
    const btnEM = document.getElementById('btnEmail');

    // Safe value getter
    function getValues(){
      return {
        name: (document.getElementById('name') || {}).value || '',
        email: (document.getElementById('email') || {}).value || '',
        message: (document.getElementById('message') || {}).value || ''
      };
    }

    // Validation helper
    function valid(v){
      return v.name.trim() && v.email.trim() && v.message.trim();
    }

    // WhatsApp action
    function sendWhatsApp(){
      const v = getValues();
      if (!valid(v)){ alert('Mohon lengkapi semua field!'); return; }
      showSuccess();
      const text = `Halo, saya ${v.name} (${v.email}) ingin bertanya: ${v.message}`;
      const url = `https://wa.me/6281234567890?text=${encodeURIComponent(text)}`;
      setTimeout(()=> { window.location.href = url; }, 1200);
    }

    // Email action (mailto) - encoded, fallback alert
    function sendEmail(){
      const v = getValues();
      if (!valid(v)){ alert('Mohon lengkapi semua field!'); return; }
      showSuccess();
      const subject = encodeURIComponent(`Project Inquiry - ${v.name}`);
      const body = encodeURIComponent(`Halo,\n\nNama: ${v.name}\nEmail: ${v.email}\nPesan:\n${v.message}\n\nTerima kasih.`);
      const mailto = `mailto:minebusinessss@gmail.com?subject=${subject}&body=${body}`;
      setTimeout(()=> {
        try { window.location.href = mailto; }
        catch(e){ alert('Tidak dapat membuka email client. Silakan hubungi: minebusinessss@gmail.com'); }
      }, 1200);
    }

    // attach event listeners
    if (btnWA) btnWA.addEventListener('click', sendWhatsApp);
    if (btnEM) btnEM.addEventListener('click', sendEmail);

    // optional: allow Enter to submit using WhatsApp (but keep safe)
    form.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        sendWhatsApp();
      }
    });
  });
})();

(function () {
  emailjs.init("dA8HAYiqqLfpMPpg-");
})();

function sendEmail() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  if (!name || !email || !message) {
    alert("Mohon lengkapi semua field!");
    return;
  }

  emailjs.send("service_64kt592", "template_8j23ssr", {
    name: name,
    email: email,
    message: message,
  }).then(() => {
    showToast();
    document.getElementById("contactForm").reset();
  }).catch((err) => {
    console.error("Error:", err);
    alert("Gagal mengirim pesan ⚠️");
  });
}

function showToast() {
  const toast = document.getElementById("toast");
  toast.style.display = "block";
  setTimeout(() => {
    toast.style.display = "none";
  }, 3000);
}
