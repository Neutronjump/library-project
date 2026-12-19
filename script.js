const myLibrary = [];
const cardLibrary = document.querySelector(".card-container");

function Book(title, author, pages, isRead){
    this.title = title
    this.author = author
    this.pages = pages
    this.isRead = isRead
    this.id = crypto.randomUUID();
}

function addBookToLibrary(title, author, pages, isRead) {
    myLibrary.push(new Book(title,author,pages, isRead));
}

function displayLibrary() {
    for (let i = 0; i < myLibrary.length; i++) {
        const bookTitle = myLibrary[i].title;
        const bookAuthor = myLibrary[i].author;
        const bookPages = myLibrary[i].pages
        const isBookRead = myLibrary[i].isRead;
        const bookID = myLibrary[i].id;

        const newCard = document.createElement("article");
        newCard.classList.add("card");
        newCard.id = bookID;
        
        const cardTitle = document.createElement("h1");
        cardTitle.classList.add("card-title");
        cardTitle.textContent = bookTitle;

        const deleteButton = document.createElement("button");
        deleteButton.classList.add("card-delete");
        deleteButton.textContent = "✖";

        const cardAuthor = document.createElement("p");
        cardAuthor.classList.add("card-author");
        cardAuthor.textContent = bookAuthor;

        const cardPages = document.createElement("p");
        cardPages.classList.add("card-pages");
        cardPages.textContent = bookPages + " Pages";

        const cardIsRead = document.createElement("p");
        cardIsRead.textContent = "Read?";
        if (isBookRead) cardIsRead.classList.add("card-is-read");
        else cardIsRead.classList.add("card-not-read");

        newCard.append(cardTitle, deleteButton, cardAuthor, cardPages, cardIsRead);
        cardLibrary.append(newCard);
    }
}