
function upDate(element) {
    console.log("Event triggered");

    let img = element.querySelector("img");

    document.getElementById("image").innerHTML = img.alt;

    document.getElementById("image").style.backgroundImage =
        "url('" + img.src + "')";
}

function undo() {
    document.getElementById("image").innerHTML =
        "Hover or focus on an image";

    document.getElementById("image").style.backgroundImage = "";
}

function addTabindex() {
    console.log("Page loaded");

    let figures = document.querySelectorAll("figure");

    for (let i = 0; i < figures.length; i++) {
        figures[i].setAttribute("tabindex", "0");
    }
}

window.onload = addTabindex;
