<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Department;
use Inertia\Inertia;

class DepartmentController extends Controller
{
    public function index()
    {
        $departments = Department::withCount('employees')->get();

        return Inertia::render('departments/index', [
            'departments' => $departments,
        ]);
    }

    public function create()
    {
        return Inertia::render('departments/create');
    }

    public function store(Request $request)
    {
        try {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'location' => 'nullable|string|max:255',
        ]);

        Department::create($validated);
        } catch (\Exception $e) {}

        // Add flash success message
        return to_route('departments.index')->with('success', 'Department created successfully!');
    }

    public function destroy(Department $department)
    {
        try {
            $department->delete();

            return to_route('departments.index')->with('success', 'Department deleted successfully.');
        } catch (\Illuminate\Database\QueryException $e) {
            if ($e->getCode() === '23000') {
                return redirect()->back()->with('error', 'Action not allowed — remove all employees under this department first.');
            }

            return redirect()->back()->with('error', 'Something went wrong while deleting the department.');
        }
    }
}
