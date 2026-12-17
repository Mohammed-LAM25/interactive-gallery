
function upDate(previewPic) {
    console.log("onmouseover or onfocus event triggered");

    let image = document.querySelector("#image");

    image.style.backgroundImage = "url('" + previewPic.src + "')";
    image.innerHTML = previewPic.alt;
}

function undo() {
    console.log("onmouseleave or onblur event triggered");

    let image = document.querySelector("#image");

    image.style.backgroundImage = "none";
    image.innerHTML = "Hover or focus on an image to preview it here";
}

function addTabIndex() {
    console.log("Page loaded - Adding tabindex to figures");

    let figures = document.querySelectorAll("figure");

    for (let i = 0; i < figures.length; i++) {
        figures[i].setAttribute("tabindex", "0");
    }
}

window.onload = addTabIndex;
