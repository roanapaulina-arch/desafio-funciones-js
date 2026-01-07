const ele = document.getElementById("ele1");

// 2.2 y 2.3
function pintar(elemento, color = 'green') {
    elemento.style.backgroundColor = color;
}

ele.addEventListener("click", function() {
    pintar(ele, 'yellow');
});
