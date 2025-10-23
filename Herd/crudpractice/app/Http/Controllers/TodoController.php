<?php

namespace App\Http\Controllers;

use App\Models\Todo;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TodoController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $todos = Todo::all();
        return Inertia::render('todos/index', [
            'todos'=> $todos
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('todos/index');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'task'=> 'required',
        ]);

        $todo = Todo::create($validated);
        return to_route('todos.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */

    //just a route for when the user clicked the edit button
    public function edit()
    {
        return Inertia::render('todos/edit');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Todo $todo)
    {
        $todo->update([
            'task' => $request->input('task', $todo->task),
            'is_completed' => $request->boolean('is_completed'),
            'completed_at' => $request->boolean('is_completed') ? now() : null,
        ]);
    
        return to_route('todos.index');
    }


    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
