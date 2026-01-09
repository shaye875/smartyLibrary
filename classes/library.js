import { Book } from "./Book.js"

export class Library {
    constructor() {
        this.arrayBooks = []
    }

    addBook(book) {
        for (let bookArr of this.arrayBooks) {
            if (book.id === bookArr.id) {
                return "id alredy exists"
            }
        }
        const result = book.validateBook()
        if (result === true) {
            this.arrayBooks.push(book)
            return true
        }
        return result
        console.log(result);
    }

    removeBook(bookId) {
        for (let book of this.arrayBooks) {
            if (book.id === bookId) {
                this.arrayBooks.splice(this.arrayBooks.indexOf(book), 1)
                return true
            }
        }
    }

    updateCopies(bookId, delta) {
        for (let book of this.arrayBooks) {
            if (book.id === bookId) {
                for (let key in delta) {
                    if (key === "add") {
                        book.copies += delta[key]
                        return true
                    }
                    else if (key === "borrow") {
                        if (book.copies - delta[key] >= 0) {
                            book.copies -= delta[key]
                            return true
                        } else {
                            return false
                        }
                    }
                }
            }
        }
    }

    getLowCopyBooks() {
        const books = []
        for(let book of this.arrayBooks){
            if(book.minCopies > book.copies){
              books.push(book)
            }
        }
        books.sort((a,b)=>a.copies-b.copies)
        return books
    }

    searchBooks(query){
        const books = this.arrayBooks.filter((book)=>{
            if(book.title === query || book.category === query){
                return book
            }
        })
        books.sort((a,b)=>a.category-b.category)
        return books
    }

    getLibrarySummary(){
        let totalBooks = 0
        let totalCopies = 0
        let lowCopyCount = 0
        this.arrayBooks.forEach((book)=>{
            totalBooks += 1
            totalCopies += book.copies
            if(totalBooks === 1){
                lowCopyCount = book.copies
            }else{
                if(book.copies < lowCopyCount){
                    lowCopyCount = book.copies
                }
            }
        })
        return {
            totalBooks:totalBooks,
            totalCopies:totalCopies,
            lowCopyCount:lowCopyCount
        }
    }
}