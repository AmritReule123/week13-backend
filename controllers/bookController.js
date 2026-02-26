const { books } = require("../database/connection");

// Fetch all books
exports.fetchBooks = async function (req, res) {
    
        const datas = await books.findAll();  // fetch all books
        res.json({
            message: "Books fetched successfully",
            datas
        })
}


// Add book
exports.addBook = async function (req, res) {
  
        const { bookName, bookPrice, bookAuthor, bookGenre } = req.body;
        // Validate required fields
        await books.create({
            bookName,
            bookPrice,
            bookAuthor,
            bookGenre
        });
        res.json({
            message: "Book added successfully"
        });
    } 

// Delete book
exports.deleteBook = async function (req,res) {
    /// first ma hami kun book delete garna aateko tesko id lim 
    const id = req.params.id; 
    // id payisakeypaxi tyo id ko book chai books table bata udaidim
    await books.destroy({
        where : {
            id
        }
    })
      res.json({
            message: "Book deleted successfully"
     
        })
    }

    //EDIT THIS BOOK
exports.editBook = async function (req, res) {
try {
    const id = req.params.id
//k k update garnee tw
const {bookName,price,bookAuthor,bookGenre} = req.body
await books.update({bookName,price,bookAuthor,bookGenre},{
    where : {
        id : id
    }
    })

        res.json({
            message: "Book updated successfully"
        })

} catch (error) {
    res,json({
        message : "something went wrong"
    })
}

    
}


// Fetch single book
exports.singleFetchBook = async function (req, res) {
    
        const id = req.params.id;
        const datas = await books.findByPk(id);
        res.json({
            message: "Single book fetched successfully",
            datas
        })
}