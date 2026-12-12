let search = document.getElementById("search");
let tiles = document.querySelectorAll(".tile");

search.addEventListener("input", function () {
    let text = search.value.toLowerCase();
    for (let i = 0; i < tiles.length; i++) {
        if (text != "" && tiles[i].textContent.toLowerCase().includes(text)) {
            tiles[i].classList.add("match");
        }
        else {
            tiles[i].classList.remove("match");
        }
    }
});