const favoriteAnimals = ["Frogs","Cats","Crows","Ravens","Rat"];
const fearedAnimals = ["Goliath Birdeater","Giant Squids","Shoebills","Tarantulas","Polar Bears"];

const divFavs = document.getElementById("divFavs");
const divFear = document.getElementById("divFear");

const favList = document.createElement("ul");
favoriteAnimals.forEach((animal) => {
    const li = document.createElement("li");
    li.textContent = animal;
    favList.appendChild(li);
});
divFavs.appendChild(favList);

const fearList = document.createElement("ul");
fearedAnimals.forEach((animal) => {
    const li = document.createElement("li");
    li.textContent = animal;
    fearList.appendChild(li);
});
divFear.appendChild(fearList);

