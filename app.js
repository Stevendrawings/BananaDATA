
fruits = {
    banane: {
        nom: "banane",
        couleur: "jaune",
        img: "img/banana.png"
    }
}

let divCreateFruit = document.createElement("div");
let bodyFruit = document.querySelector("body")
let scripTor = document.getElementsByTagName("script")[0]
divCreateFruit.classList.add("banane-div")
let divBanana = document.querySelector(".banane-div")

var myImage = new Image(100, 100);
myImage.src = "img/banana.png";

bodyFruit.appendChild(divCreateFruit)
divCreateFruit.appendChild(myImage)
document.body.insertBefore(scripTor, divBanana)


