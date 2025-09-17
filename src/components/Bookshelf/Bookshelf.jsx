import { useState } from 'react'

const BookShelf = (props) => {


const [books, setBooks] = useState([
    { title: "The Cat in the Hat", author: "Dr. Seuss"},
    { title: "Everybody Poops", author: "Tarō Gomi"}
])

const [newBook, setNewBook] = useState({ 
    title: "",
    author: "",
})

const handleInputChange = (event) => {
    console.log(event.target.name)
    setNewBook({ ...newBook, [event.target.name]: event.target.value})
    console.log(newBook)
}

const handleSubmit = (event) => {
    event.preventDefault()
    setBooks([...books, newBook])
    setNewBook({title: "", author: ""})
    console.log(books)
}


return (
    <div className="bookshelfDiv">

        <div className="formDiv">
            <h3>Add a Book</h3>

            <form onSubmit={handleSubmit}>
                <label htmlFor="title">Title:</label>
                <input
                    id="title"
                    name="title"
                    type="text"
                    value={newBook.title}
                    onChange={handleInputChange}
                />
                <label htmlFor="author">Author:</label>
                <input
                    id="author"
                    name="author"
                    type="text"
                    value={newBook.author}
                    onChange={handleInputChange}
                />
                <button type="submit">Submit Book</button>
            </form>
        </div>

         <div className="bookCardsDiv">
            {books.map((book, index) => (
            <div className="book-card" key={index}>
                <h3> {book.title} </h3>
                <p> by: {book.author}</p>
            </div>
            ))}
        </div> 
        
    </div>
)

}

export default BookShelf