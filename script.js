const library = [];

function Book(title, author, pages){
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = false;
};

function displayRead(status){
    if (status){
        return 'not read yet'
    } else {
        return 'already read'
    }
}

function displayBook(){
    const container = document.querySelector('.shelf')
    while (container.firstChild){
        container.removeChild(container.firstChild)
    }
    for (const book of library){
        const divCard = document.createElement('div')
        divCard.classList.add("card")
        const infoText = document.createElement('div')
        infoText.classList.add('info-box')
        const titleText = document.createElement('h3')
        titleText.textContent = book.title
        const authorText = document.createElement('p')
        authorText.textContent = 'by ' + book.author
        
        const dataText = document.createElement('div')
        dataText.classList.add('data-box')

        const pagesText = document.createElement('p')
        pages.textContent = book.pages.toString() + 'pages';

        const readText = document.createElement('p')
        readText.textContent = 'Status: ' + displayRead(book.read);

        infoText.append(titleText)
        infoText.append(authorText)

        dataText.append(pagesText)
        dataText.append(readText)

        divCard.append(infoText)
        divCard.append(dataText)
        
        container.append(divCard)
    }
}

function addBookToLibrary(book){
    library.push(book);
    displayBook();
};

const addButton = document.querySelector("#addEntry");
const dialog = document.querySelector("#addModal");

var showing = false;
addButton.addEventListener('click', ()=>{
    if (!showing){
       dialog.show();
       showing = true;  
    } else {
        dialog.close();
        showing = false;
    }; 
});

document.getElementById('modal-entry').addEventListener("submit", (event)=>{
    event.preventDefault();
    console.log("Submitted");
    const title_input = document.getElementById('title').value;
    const author_input = document.getElementById('author').value;
    const pages_input = document.getElementById('pages').value;

    const bookAdded = new Book(title_input, author_input, pages_input)
    addBookToLibrary(bookAdded);
    dialog.close();
    showing = false;
});