const library = [];

function Book(title, author, pages, read){
    this.id = crypto.randomUUID()
    this.title = title
    this.author = author
    this.pages = pages
    this.read = false
}

function addBookToLibrary(book){
    library.push(book)
}

const addButton = document.querySelector("#addEntry")
const dialog = document.querySelector("#addModal")

var showing = false
addButton.addEventListener('click', ()=>{
    if (!showing){
       dialog.show()
       showing = true  
    } else {
        dialog.close()
        showing = false
    }    
})