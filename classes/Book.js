export class Book{
    constructor(id,title,category,copies,minCopies,expiresAt){
        this.id = id
        this.title = title
        this.category = category
        this.copies = copies
        this.minCopies = minCopies
        this.expiresAt = expiresAt
    }

    validateBook(){
        // if(new Date(this.expiresAt).getTime() < new Date().getTime()){
        //     console.log(new Date(this.expiresAt).getTime(),new Date().getTime());
        //     return "time the book is done"
        // }
        if(typeof this.id !== 'string' || typeof this.title !== 'string' || typeof this.category !== 'string' || typeof this.copies !== 'number' || this.copies < 0 ||  typeof this.minCopies !== 'number' || this.minCopies < 0 || new Date(this.expiresAt) === undefined){
            return "one or more fields empty or not the type"
        }
        return true
    }

   
}