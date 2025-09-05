let nameInput = document.getElementById("name");
let urlInput = document.getElementById("url");
let addBtn = document.getElementById("addBtn");
let tableBody = document.getElementById("tableBody");
let searchInput = document.getElementById("searchInput");
let upDataBtn = document.getElementById("upDataBtn");
let bookMarks = [];
let indexUpdate = 0;


if (localStorage.getItem("BookMarks") != null){
    bookMarks = JSON.parse(localStorage.getItem("BookMarks"));
    displayBook()
}


addBtn.addEventListener('click' , function(){
    let bookMark = {
        name : nameInput.value,
        url: urlInput.value
    }
    bookMarks.push(bookMark)
    displayBook ()
    localStorage.setItem("BookMarks" , JSON.stringify(bookMarks));
    clearForm()
})

function displayBook () {
    let marks = ``;
    for (let i = 0; i< bookMarks.length; i++) {
        marks += `
        <tr>
            <td>${i}</td>
            <td>${bookMarks[i].name}</td>
            <td><button class="btn btn-primary"><a target="_blank" href="https://${bookMarks[i].url}">Visit</a></button></td>
            <td><button onclick = "upDate(${i})" class="btn btn-info">Updata</button></td>
            <td><button onclick = "deleteBook(${i})" class="btn btn-danger">Delete</button></td>
        </tr>`
    }
    tableBody.innerHTML = marks;
}

function clearForm(){
    nameInput.value = "";
    urlInput.value = "";
}

function deleteBook(index){
    bookMarks.splice(index ,1);
    localStorage.setItem("BookMarks" , JSON.stringify(bookMarks));
    displayBook()
}

function search() {
    let term = searchInput.value;
    let marks = ``;
    for (let i = 0; i< bookMarks.length; i++) {
        if(bookMarks[i].name.toLowerCase().includes(term.toLowerCase())) {
            marks += `
        <tr>
            <td>${i}</td>
            <td>${bookMarks[i].name}</td>
            <td><button class="btn btn-primary"><a target="_blank" href="https://${bookMarks[i].url}">Visit</a></button></td>
            <td><button onclick = "updata(${i})" class="btn btn-info">Updata</button></td>
            <td><button onclick = "deleteBook(${i})" class="btn btn-danger">Delete</button></td>
        </tr>`
        }
        
    }
    tableBody.innerHTML = marks;
}

function upDate(index) {
    indexUpdate = index; 
 let curentBook = bookMarks[index];
   nameInput.value = curentBook.name;
   urlInput.value = curentBook.url;

   upDataBtn.classList.remove("d-none");
   addBtn.classList.add("d-none");
}

function updateBook() {
    let bookMark = {
        name : nameInput.value,
        url: urlInput.value
    } ;

    bookMarks.splice(indexUpdate ,1 , bookMark);
    displayBook();
    localStorage.setItem("BookMarks" , JSON.stringify(bookMarks));
    clearForm()
    upDataBtn.classList.add("d-none");
    addBtn.classList.remove("d-none");
    
}