
console.log("Site Salão Ana Lua carregado com sucesso!");

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", () => {
        console.log("Menu acessado!");
    });

});
