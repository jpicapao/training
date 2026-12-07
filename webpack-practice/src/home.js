import restaurantImage from "./restauImage.jpg";
export function loadHome() {


    const content = document.getElementById("content");

    const image = document.createElement("img");
    const title = document.createElement("h1");
    const description = document.createElement("p");
    const schedule = document.createElement("p");
    const titleSchedule = document.createElement("h3");

    title.textContent = "Viva Tacos"
    titleSchedule.textContent = "Opening Hours"
    image.src = restaurantImage;
    description.textContent = "The only place to be. Best Tacos in town !!"

    schedule.textContent = "Monday – Friday: 11 AM – 10 PM"
    schedule.innerHTML += '<br><br>Saturday – Sunday: 12 PM – 11 PM';

    content.appendChild(title);
    content.appendChild(image);
    content.appendChild(description);
    content.appendChild(titleSchedule);
    content.appendChild(schedule);
}