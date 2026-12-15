const botao = document.querySelector(".menu-toggle");
const menu = document.querySelector("#menu-principal");

botao.addEventListener("click", () => {
    const aberto = menu.classList.toggle("ativo");

    botao.setAttribute("aria-expanded", aberto);
    botao.setAttribute(
        "aria-label",
        aberto ? "Fechar menu" : "Abrir menu"
    );
});

menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        menu.classList.remove("ativo");
        botao.setAttribute("aria-expanded", "false");
        botao.setAttribute("aria-label", "Abrir menu");
    });
});
