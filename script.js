document.addEventListener("DOMContentLoaded", () => {

    console.log("Caça ao tesouro carregada ❤️");

});

function nextScreen(id) {

    console.log("Abrindo:", id);

    const screens = document.querySelectorAll(".screen");

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    const target = document.getElementById(id);

    if (target) {

        target.classList.add("active");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } else {

        console.error("Tela não encontrada:", id);

    }

}

window.nextScreen = nextScreen;