var btn1 = document.querySelector("#btn1");
var btn2 = document.querySelector("#btn2");
var btn3 = document.querySelector("#btn3");

var text1 = document.querySelector("#text1");
var text2 = document.querySelector("#text2");
var text3 = document.querySelector("#text3");

btn1.addEventListener("click", function () {
    text1.textContent = "JavaScript is interesting";
});

btn2.addEventListener("click", function () {
    text2.textContent = "Knowledge is power";
});

btn3.addEventListener("click", function () {
    text3.textContent = "Learning JavaScript is easy";
});