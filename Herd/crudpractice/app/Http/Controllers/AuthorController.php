<?php

namespace App\Http\Controllers;

use App\Models\Author;
use Illuminate\Http\Request;
use Illuminate\Validation\Rules\Date;

class AuthorController extends Controller
{

    //read
    public function index()
    {
        $author = Author::all();
        return response()->json([
            "status"=> "success",
            "message"=> "author fetched successfully",
            "data"=> $author
        ]);
    }

    //create
    public function store (Request $request)
    {
        $validate = $request->validate([
            "name" => "required",
            "birthdate" => ['required' , (new Date)->format('Y-m-d')],
            "nationality" => "required"
        ]);

        $author = Author::create($validate);
        return response()->json([
            "status"=> 'success',
            "message"=> 'Author Added Successfully!',
            "author"=> $author
        ]);
    }

    //update
    public function update (Request $request, Author $author)
    {
        $validate = $request->validate([
            "name"=> "required",
            "birthdate"=> ["required" , (new Date)->format("Y-m-d")],
            "nationality"=> "required"
        ]);
        $author->update($validate);
        return response()->json([
            "status"=> "success",
            "message"=> "author has been updated!",
            "author"=> $author
        ]);
    }

    public function destroy (Request $request, Author $author)
    {
        $author->delete();
        return response()->json([
            "status"=> "success",
            "message"=> "author has been deleted!",
        ]);
    }
}
