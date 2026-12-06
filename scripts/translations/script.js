// script.js
document.addEventListener("DOMContentLoaded", () => {
    const root = document.getElementById("sections");

    for (const section of sections) {
        const h2 = document.createElement("h2");
        h2.textContent = section.title;
        root.appendChild(h2);

        const ul = document.createElement("ul");
        for (const file of section.files) {
            const li = document.createElement("li");
            const a = document.createElement("a");
            a.href = file;          // filename used once as href
            a.textContent = file;   // and reused as link text
            li.appendChild(a);
            ul.appendChild(li);
        }
        root.appendChild(ul);
    }
});