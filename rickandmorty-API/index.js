document.addEventListener("DOMContentLoaded", () => {
    init();
});

const init = () => {
    showData();
};

const consultingData = async () => {
    const respuesta = await fetch("https://rickandmortyapi.com/api/character");
    const data = await respuesta.json();
    console.log("Respuesta API:", data);
    return data.results;
};

const showData = async () => {
    const loader = document.querySelector("#loader");
    loader.classList.remove("hidden");

    const data = await consultingData();

    setTimeout(() => {
        data.forEach(element => {
            viewHTML(element.image, element.name, element.status, element.gender);
        });
        loader.classList.add("hidden");
    }, 1000);
};

const viewHTML = (srcImage, name, status, genero) => {
    const div = document.querySelector("#div");
    const divCart = document.createElement("DIV");
    const img = document.createElement("IMG");
    const h1 = document.createElement("H1");
    const p = document.createElement("P");
    const pGender = document.createElement("P");

    divCart.classList.add("cart");

    img.setAttribute("src", srcImage);
    h1.innerHTML = name;
    p.innerHTML = "Status: " + status;
    pGender.innerText = "Género: " + genero;

    ValidateAlive(p, status);

    divCart.appendChild(img);
    divCart.appendChild(h1);
    divCart.appendChild(p);
    divCart.appendChild(pGender);

    div.appendChild(divCart);
};

const ValidateAlive = (p, status) => {
    const allowed = ["Alive", "Dead", "unknown"];
    allowed.includes(status) ? p.classList.add(status) : p.classList.add("unknown");
};
