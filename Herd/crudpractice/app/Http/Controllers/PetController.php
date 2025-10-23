<?php

namespace App\Http\Controllers;

use App\Models\Pet;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PetController extends Controller
{
    public function index()
    {
        $pets = Pet::all();
        return Inertia::render('pets/index', [
            'pets'=> $pets,
        ]);
    }
    public function create()
    {
        return Inertia::render('pets/create');
    }

    public function store(Request $request)
    {
        //validate the user input from the frontend
        $validated = $request->validate([
            'first_name'=> 'required',
            'last_name'=> 'required',
            'gender'=> 'required',  
            'breed'=> 'required',
            'birthdate'=> 'required'
        ]);

        //handle image upload
        if ($request->hasFile('photo')) {
            $validated['photo'] = $request->file('photo')->store('pets', 'public');
        }
        //logic for inputting new datas in the table from the frontend
        $pets = Pet::create($validated);
        return to_route('pets.index');
    }

    public function edit (Pet $pet)
    {
        return Inertia::render('pets/edit', [
            'pet'=> $pet,
        ]);
    }

    public function update (Request $request, Pet $pet)
    {
        $validated = $request->validate([
            'first_name'=> 'required',
            'last_name'=> 'required',
            'gender'=> 'required',
            'breed'=> 'required',
            'birthdate'=> 'required'
        ]);
        //handle image upload
        if ($request->hasFile('photo')) {
            $validated['photo'] = $request->file('photo')->store('pets', 'public');
        }

        $pet->update($validated);
        return to_route('pets.index');
    }

    public function destroy (Pet $pet)
    {
        $pet->delete();
        return to_route('pets.index');
    }
}
