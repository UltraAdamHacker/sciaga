let search = document.getElementById("search");
let tiles = document.querySelectorAll(".tile");
let intros = document.querySelectorAll(".intro");

search.addEventListener("input", function () {
    let text = search.value.toLowerCase();
    for (let j = 0; j < intros.length; j++) {
        if (text.length == 0) {
            intros[j].classList.remove("hide");
        }
        else {
            intros[j].classList.add("hide");
        }
    }
    for (let i = 0; i < tiles.length; i++) {
        if (tiles[i].textContent.toLowerCase().includes(text)) {
            tiles[i].classList.remove("hide");
        }
        else {
            tiles[i].classList.add("hide");
        }
    }
});
