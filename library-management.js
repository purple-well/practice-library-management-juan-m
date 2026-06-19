/*
=========================
LIBRARY MANAGEMENT SYSTEM
=========================
*/

class LibraryItem {
    constructor(title, id, isAvailable) {

        this.title = title;
        this.id = id;
        this.isAvailable = isAvailable;

    }
    
    checkOut() {

        this.isAvailable = false;
        console.log(`You have checked out ${this.title}.` );

        } 
        
    
    returnItem() {

        this.isAvailable = true;
        console.log(`Thanks for returning ${this.title}.`);

    }

    
}

class book extends LibraryItem {
    constructor(title, id, isAvailable, author, genre){
        super(title, id, isAvailable);
        this.author = author;
        this.genre = genre;
    }
}

class dvd extends LibraryItem {
    constructor(title, id, isAvailable, director, duration){
        super(title, id, isAvailable);
        this.director = director;
        this.duration = duration;
    }
}


class magazine extends LibraryItem {
    constructor(title, id, isAvailable, issueNumber, publisher){
        super(title, id, isAvailable);
        this.issueNumber = issueNumber;
        this.publisher = publisher;
    }
}

let interstellar = new dvd("Interstellar","98139804",true,"Christopher Nolan",169);
let returnOfTheKing = new dvd("The Return of the King","56516861",true,"Peter Jackson",201);


let vogue = new magazine("Vogue Magazine", "3458953", true, 99999, "Condé Nast");
let elle = new magazine("Elle", "344394", false, 3244, "Lagarde");
let theNewYorker = new magazine("The New Yorker", "324444", true, 10000, "Condé Nast");

let aCourtOfThornsandRoses = new book ("A Court of Thorns and Roses",9781635575569, true, "Sarah J. Maas", "Romance");
let everythingIKnowAboutLove = new book ("Everything I Know About Love", 9780062968791, false, "Dolly Alderton", "Romance");

vogue.checkOut();
console.log(vogue);

vogue.returnItem();
console.log(vogue);