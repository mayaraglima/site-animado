document.addEventListener("DOMContentLoaded", () => {

    const button = document.querySelector("#entrar");


    /* =========================
       ENTRADA DOS ELEMENTOS
       GSAP
    ========================= */

    gsap.to("form input, #entrar", {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out"
    });


    /* =========================
       CARREGAMENTO DO BOTÃO
    ========================= */

    button.onclick = function (event) {

        event.preventDefault();

        button.textContent = "Carregando...";

        button.classList.add("loading");


        setTimeout(() => {

            button.textContent = "Entrar";

            button.classList.remove("loading");

        }, 3000);

    };


    /* =========================
       PULSAÇÃO NO HOVER
       GSAP
    ========================= */

    button.onmouseover = () => {

        gsap.to(button, {
            scale: 1.05,
            duration: 0.2,
            ease: "power1.inOut",
            repeat: -1,
            yoyo: true
        });

    };


    button.onmouseout = () => {

        gsap.killTweensOf(button);

        gsap.to(button, {
            scale: 1,
            duration: 0.2
        });

    };

});