const myLibrary = [];
const cardLibrary = document.querySelector(".card-container");
const form = document.querySelector(".book-form");
const cardContainer = document.querySelector(".card-container");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    addBookToLibrary(getFormInputs(form));
    displayLibrary();
})

cardContainer.addEventListener("click", (e) => {
    const cardIsReadButton = e.target.closest(".card-is-read, .card-not-read")
    if (!cardIsReadButton) return;
    const bookID = e.target.parentElement.id;
    const bookIndex = myLibrary.findIndex(myLibrary => myLibrary.id === bookID);
    if (cardIsReadButton.matches(".card-is-read")) {
        cardIsReadButton.classList.replace("card-is-read", "card-not-read");
        myLibrary[bookIndex].isRead = false;
    }
    else if (cardIsReadButton.matches(".card-not-read")) {
        cardIsReadButton.classList.replace("card-not-read", "card-is-read");
        myLibrary[bookIndex].isRead = true;
    }
})

cardContainer.addEventListener("click", (e) => {
    const deleteButton = e.target.closest("button");
    if (!deleteButton) return;
    deleteBook(e);
})

function Book(title, author, pages, isRead){
    this.title = title
    this.author = author
    this.pages = pages
    this.isRead = isRead
    this.id = "b" + crypto.randomUUID();
}

function addBookToLibrary(formInputs) {
    myLibrary.push(new Book(formInputs[0], formInputs[1], formInputs[2], false));
}

function displayLibrary() {
    for (let i = cardLibrary.children.length; i < myLibrary.length; i++) {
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
        cardIsRead.classList.add("card-not-read");

        newCard.append(cardTitle, deleteButton, cardAuthor, cardPages, cardIsRead);
        cardLibrary.append(newCard);
    }
}

function getFormInputs(form) {
    const formData = new FormData(form);

    const bookTitle = formData.get("book_title");
    const bookAuthor = formData.get("book_author");
    const bookPages = formData.get("page_count");

    return [bookTitle,bookAuthor,bookPages];
}

function deleteBook(e) {
    const bookID = e.target.parentElement.id;
    const bookIndex = myLibrary.findIndex(myLibrary => myLibrary.id === bookID)
    const book = cardContainer.querySelector("#"+ bookID);
    book.remove();
    myLibrary.splice(bookIndex, 1);
}