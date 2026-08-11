
document.addEventListener("DOMContentLoaded", () => {

  /* =========================================================
     1. MENU MOBILE
     ========================================================= */

  const btnMobile = document.querySelector(".btn-mobile");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-menu a");

  if (btnMobile && navMenu) {

    btnMobile.setAttribute("aria-expanded", "false");

    btnMobile.addEventListener("click", () => {

      const menuAberto = navMenu.classList.toggle("active");

      btnMobile.setAttribute(
        "aria-expanded",
        menuAberto ? "true" : "false"
      );

      const icon = btnMobile.querySelector("i");

      if (icon) {
        icon.classList.toggle("fa-bars", !menuAberto);
        icon.classList.toggle("fa-xmark", menuAberto);
      }

    });


    /* Fecha o menu ao clicar em um link */

    navLinks.forEach((link) => {

      link.addEventListener("click", () => {

        navMenu.classList.remove("active");

        btnMobile.setAttribute("aria-expanded", "false");

        const icon = btnMobile.querySelector("i");

        if (icon) {
          icon.classList.add("fa-bars");
          icon.classList.remove("fa-xmark");
        }

      });

    });

  }


  /* =========================================================
     2. EFEITO DE DIGITAÇÃO
     ========================================================= */

  const elementoTexto = document.querySelector(".efeito-digitacao");

  const frases = [
    "Desenvolvedor Front-end",
    "Criador de Interfaces",
    "Entusiasta de Tecnologia",
    "Estudante de Desenvolvimento de Sistemas"
  ];

  let indiceFrase = 0;
  let indiceLetra = 0;
  let deletando = false;

  const velocidadeDigitar = 80;
  const velocidadeDeletar = 45;
  const pausa = 1800;


  function animarTexto() {

    if (!elementoTexto) {
      return;
    }

    const fraseAtual = frases[indiceFrase];


    /* Escrevendo */

    if (!deletando) {

      elementoTexto.textContent =
        fraseAtual.substring(0, indiceLetra + 1);

      indiceLetra++;


      /* Terminou de escrever */

      if (indiceLetra === fraseAtual.length) {

        deletando = true;

        setTimeout(animarTexto, pausa);

        return;
      }

    }


    /* Apagando */

    else {

      elementoTexto.textContent =
        fraseAtual.substring(0, indiceLetra - 1);

      indiceLetra--;


      /* Terminou de apagar */

      if (indiceLetra === 0) {

        deletando = false;

        indiceFrase =
          (indiceFrase + 1) % frases.length;

        setTimeout(animarTexto, 500);

        return;
      }

    }


    setTimeout(
      animarTexto,
      deletando
        ? velocidadeDeletar
        : velocidadeDigitar
    );

  }


  /* Inicia o efeito */

  if (elementoTexto) {
    animarTexto();
  }


  /* =========================================================
     3. FECHAR MENU COM ESC
     ========================================================= */

  document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

      if (
        navMenu &&
        navMenu.classList.contains("active")
      ) {

        navMenu.classList.remove("active");

        if (btnMobile) {

          btnMobile.setAttribute(
            "aria-expanded",
            "false"
          );

          const icon = btnMobile.querySelector("i");

          if (icon) {
            icon.classList.add("fa-bars");
            icon.classList.remove("fa-xmark");
          }

        }

      }

    }

  });


  /* =========================================================
     4. FECHA O MENU AO REDIMENSIONAR A TELA
     ========================================================= */

  window.addEventListener("resize", () => {

    if (
      window.innerWidth > 768 &&
      navMenu &&
      navMenu.classList.contains("active")
    ) {

      navMenu.classList.remove("active");

      if (btnMobile) {

        btnMobile.setAttribute(
          "aria-expanded",
          "false"
        );

        const icon = btnMobile.querySelector("i");

        if (icon) {
          icon.classList.add("fa-bars");
          icon.classList.remove("fa-xmark");
        }

      }

    }

  });

});

