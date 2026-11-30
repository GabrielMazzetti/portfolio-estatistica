// Rolagem suave com verificação segura de âncoras na mesma página
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        const href = this.getAttribute("href");
        if (!href || href === "#") return;
        const destino = document.querySelector(href);
        if (destino) {
            e.preventDefault();
            destino.scrollIntoView({ behavior: "smooth" });
            history.pushState(null, "", href);
        }
    });
});

// Alternador de telas reais no card principal da Embrapa
const stageTabs = document.querySelectorAll(".stage-tab");
const flagImg = document.getElementById("flag-img");
const flagWurl = document.getElementById("flag-wurl");

if (stageTabs.length && flagImg && flagWurl) {
    stageTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            stageTabs.forEach(t => {
                t.classList.remove("ativo");
                t.setAttribute("aria-selected", "false");
            });
            tab.classList.add("ativo");
            tab.setAttribute("aria-selected", "true");
            flagImg.src = tab.getAttribute("data-src");
            flagImg.alt = tab.getAttribute("data-alt") || "";
            flagWurl.textContent = tab.getAttribute("data-url") || "";
        });
    });
}

// Cópia rápida do endereço de e-mail ao clicar
const copyEmailBtn = document.getElementById("copy-email");
if (copyEmailBtn && navigator.clipboard) {
    copyEmailBtn.addEventListener("click", () => {
        const email = copyEmailBtn.getAttribute("data-email");
        const label = copyEmailBtn.querySelector("span");
        if (!email || !label) return;
        navigator.clipboard.writeText(email).then(() => {
            const original = label.textContent;
            label.textContent = email + " ✓";
            setTimeout(() => {
                label.textContent = original;
            }, 2000);
        });
    });
}
