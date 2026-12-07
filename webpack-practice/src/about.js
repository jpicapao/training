export function loadAbout() {


    const content = document.getElementById("content");

    const title = document.createElement("h1");
    const description = document.createElement("p");
    const location = document.createElement("p");
    const titleLocation = document.createElement("h3");
    const owner = document.createElement("p");
    const titleOwner = document.createElement("h3");
    const thanks = document.createElement("h2");


    title.textContent = "Viva Tacos";
    titleLocation.textContent = "Where to find us";
    titleOwner.textContent = "Owner";
    description.textContent = "The only place to be. Best Tacos in town !!";
    location.innerHTML = "At the Mexican Street Avenue!! <br> Ask our man Rico in case of doubt! <br> You can't miss him";
    owner.textContent = "Pablo Mexicano and Co. ";
    thanks.textContent = "We look forward to you coming to visit us."


    content.appendChild(title);
    content.appendChild(description);
    content.appendChild(titleLocation);
    content.appendChild(location);
    content.appendChild(titleOwner);
    content.appendChild(owner);
}