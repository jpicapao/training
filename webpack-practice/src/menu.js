export function loadMenu() {


    const content = document.getElementById("content");

    const title = document.createElement("h1");
    const titleMenu = document.createElement("h2");

    const tacos = [
        {
            name: "Classic",
            description: "Fresh mozzarella, tomato sauce and basil.",
            price: "$1,800"
        },
        {
            name: "Pepperoni Party",
            description: "Loaded with pepperoni and melted mozzarella.",
            price: "$2,200"
        },
        {
            name: "BBQ Chicken",
            description: "Grilled chicken, smoky BBQ sauce and red onions.",
            price: "$2,500"
        },
        {
            name: "Jerk Chicken Supreme",
            description: "Spicy Jamaican jerk chicken, sweet peppers and mozzarella.",
            price: "$2,800"
        },
        {
            name: "Garden Party",
            description: "Mushrooms, olives, tomatoes, onions and sweet peppers.",
            price: "$2,000"
        },
        {
            name: "Meat Lovers",
            description: "Pepperoni, bacon, sausage and grilled chicken.",
            price: "$3,000"
        }
    ];

    title.textContent = "Viva Tacos"
    titleMenu.textContent = "Our Menu"

    const menu = document.createElement("div");
    menu.classList.add("menu-grid");

    tacos.forEach(element => {
        const card = document.createElement("div");
        card.classList.add("card");

        const titleItem = document.createElement("h2");
        const description = document.createElement("p");
        const price = document.createElement("p");
        titleItem.textContent = element.name;
        description.textContent = element.description;
        price.textContent = element.price;

        card.append(titleItem, description, price);
        menu.appendChild(card);

    });





    content.appendChild(title);
    content.appendChild(titleMenu);
    content.appendChild(menu);
}