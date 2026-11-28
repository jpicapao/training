function Book(author, title, pages, read) {
    this.id = crypto.randomUUID();
    this.author = author;
    this.title = title;
    this.pages = pages;
    this.read = read;

    this.info = function () {
        console.log(`${this.author} : ${this.title} : ${this.pages} : ${this.read}`)
    }
}
const myLibrary = [];

const form = document.getElementById("form");
const form2 = document.getElementById("form2");

form.addEventListener("submit", addBookToLibrary);
form2.addEventListener("submit", removeBookFromLibrary);


function removeBookFromLibrary(event) {
    // take params, create a book then store it in the array

    event.preventDefault();
    let id = document.getElementById("id");
    if (id.value == "") {
        alert("Ensure you input a value in both fields!");
    } else {
        // perform operation with form input
        document.getElementById("my-dialog2").close();

        const myNewlibrary = myLibrary.filter(items => items.id != id.value)
        myLibrary.splice(0, myLibrary.length, ...myNewlibrary);
        printBook(myLibrary);

        id.value = "";
    }

}

function addBookToLibrary(event) {
    // take params, create a book then store it in the array

    event.preventDefault();

    let author = document.getElementById("author");
    let title = document.getElementById("title");
    let pages = document.getElementById("pages");

    if (author.value == "" || title.value == "" || pages.value == "") {
        alert("Ensure you input a value in both fields!");
    } else {
        // perform operation with form input
        document.getElementById("my-dialog").close();
        const book = new Book(author.value, title.value, pages.value, false);

        myLibrary.push(book);
        printBook(myLibrary);
        author.value = "";
        title.value = "";
        pages.value = "";
    }
}

function printBook(myLibrary) {
    var table = document.querySelector(".myTable");


    // Clear all existing rows
    table.innerHTML = "";

    // Display every book in the library
    for (let book of myLibrary) {
        const row = table.insertRow(0);

        row.insertCell(0).textContent = book.id;
        row.insertCell(1).textContent = book.author;
        row.insertCell(2).textContent = book.title;
        row.insertCell(3).textContent = book.pages;
    }


}