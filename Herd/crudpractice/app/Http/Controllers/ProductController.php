<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function index()
    {
        $products = Product::with('category')->latest()->get();
        return Inertia::render('products/index', [
            'products' => $products,
        ]);
    }

    //inertia route for creation of user
    public function create()
    {
        $categories =  Category::all();
        return Inertia::render('products/create', [
            'categories'=> $categories,
        ]);
    }

    public function store(Request $request)
    {
        $validate = $request->validate([
            "category_id" => "required",
            "name"=> "required",
            "description"=> "required",
            "price"=> "required",
            "stock"=> "required"
        ]);

        $product = Product::create($request->all());

        return to_route('products.index');
    }

    public function edit(Product $product)
    {
        $categories = Category::all();
        return Inertia::render('products/edit', [
            'product' => $product,
            'categories' => $categories,
        ]);
    }

    public function update(Request $request, Product $product)
    {
        $validate = $request->validate([
            "category_id" => "required|exists:categories,id",
            "name"=> "required",
            "description"=> "required",
            "price"=> "required",
            "stock"=> "required"
        ]);

        $product->update($validate);
        return to_route('products.index');
    }

    public function destroy(Product $product)
    {
        $product->delete();
        return to_route('products.index');
    }
}
