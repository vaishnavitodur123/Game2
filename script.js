const imgelement = document.querySelector("#off");
const onbtn = document.querySelector("#btn");
const offbtn = document.querySelector("#btn1");

onbtn.addEventListener("click", function () {
    imgelement.src = "./images/on.png";
});

offbtn.addEventListener("click", function () {
    imgelement.src = "/images/off.png";
});
