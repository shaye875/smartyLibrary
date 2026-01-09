import test from 'node:test'
import assert from 'node:assert'
import { Book } from './classes/Book.js'
import { Library } from './classes/library.js'

test('Valid and invalid books',()=>{
    const booktrue = new Book("ttt","ddd","jj",1,3,String(new Date()))
    const bookFalse = new Book("ttt","ddd","jj","1",3,String(new Date()))
    assert.equal(booktrue.validateBook(),true)
    assert.equal(bookFalse.validateBook(),"one or more fields empty or not the type")
})

test('Add / remove / update edge cases',()=>{
    const booktrue = new Book("ttt","ddd","jj",1,3,String(new Date()))
    const bookFalse = new Book("ttt","ddd","jj","1",3,String(new Date()))
    const library = new Library()
    assert.equal(library.addBook(booktrue),true)
    assert.equal(library.removeBook(booktrue.id),true)
    library.addBook(booktrue)
    assert.equal(library.updateCopies(booktrue.id,{"add":9}),true)
})

test('Low copy sorting',()=>{
    const book1 = new Book("tt","ddd","jj",3,6,String(new Date()))
    const book2 = new Book("ttt","ddd","a",1,7,String(new Date()))
    const library = new Library()
    library.addBook(book1)
    library.addBook(book2)
    assert.deepEqual(library.getLowCopyBooks(),[book2,book1])
})

test(' Purchase list logic',()=>{
    const book1 = new Book("tt","ddd","jj",3,6,String(new Date()))
    const book2 = new Book("ttt","ddd","a",1,7,String(new Date()))
    const library = new Library()
    library.addBook(book1)
    library.addBook(book2)
    assert.deepEqual(library.searchBooks("a"),[book2])
})

test('Sorting rules',()=>{
    const book1 = new Book("tt","ddd","jj",3,6,String(new Date()))
    const book2 = new Book("ttt","ddd","a",1,7,String(new Date()))
    const library = new Library()
    library.addBook(book1)
    library.addBook(book2)
    assert.deepEqual(library.getLibrarySummary(),{
        totalBooks:2,
        totalCopies:4,
        lowCopyCount:1
    })
})