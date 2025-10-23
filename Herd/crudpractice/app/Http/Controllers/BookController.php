<?php

namespace App\Http\Controllers;

use App\Models\Author;
use App\Models\Book;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BookController extends Controller
{
    //read
    public function index()
    {
        $books = Book::with('author')->get();
        return Inertia::render('books/index', [
            'books' => $books,
        ]);
    }

    public function create()
    {
        $author = Author::all();    
        return Inertia::render('books/create', [
            'authors' => $author,
        ]);
    }
    
    //create
    public function store(Request $request)
    {
        $validate = $request->validate([
            "title"=>['required'],
            "description"=>['required'],
            "authors_id"=>['required', 'exists:authors,id']
        ]);
        $book = Book::create($validate);
        return redirect('books.index');
    }

    //update
    public function update(Request $request, Book $book)
    {
        $validate = request()->validate([
            "title"=>['required'],
            "description"=>['required'],
            "authors_id"=>['required']
        ]);
        $validate = $book->update($validate);
    }

    //delete
    public function destroy($id)
    {
        $book = Book::findOrFail($id);
        $book->delete();
        return response()->json([
            "status"=> "success",
            "message"=> "book has been deleted!"
        ]);
    }
}
