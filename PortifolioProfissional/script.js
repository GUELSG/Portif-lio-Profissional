// Atualizar ano atual no rodapé
const currentYearSpan = document.getElementById('current-year');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

// Modo Escuro
const trocaTema = document.getElementById("troca-tema");
  if (trocaTema) {
    trocaTema.addEventListener("click", () => {
      document.body.classList.toggle("darkmode");
      if (document.body.classList.contains("darkmode")) {
        localStorage.setItem("theme", "dark");
      } else {
        localStorage.setItem("theme", "light");
      }
    });

const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.body.classList.add("darkmode");
    } else if (savedTheme === "light") {
      document.body.classList.remove("darkmode");
    }
  }

// Animação de entrada dos artigos em Projetos
const artigos = document.querySelectorAll(".projetos-grid article");
const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        obs.unobserve(entry.target); 
      }
    });
  }, { threshold: 0.2 }); 

artigos.forEach(art => observer.observe(art));

  
