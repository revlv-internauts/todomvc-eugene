<?php

namespace App\Http\Controllers;

use App\Models\Department;
use App\Models\Employee;
use Illuminate\Http\Request;
use Inertia\Inertia;

class EmployeeController extends Controller
{
    public function index()
    {
        $employees = Employee::with("department")->latest()->get();
        return Inertia::render('employees/index', [
            'employees'=> $employees,
        ]);
    }

    public function create()
    {
        $departments = Department::all();
        return Inertia::render('employees/create', [
            'departments'=> $departments,
        ]);
    }

    

    public function store(Request $request)
    {
        $validate = $request->validate([
            'department_id' => 'required',
            'first_name' => 'required',
            'last_name' => 'required',
            'role' => 'required',
            'salary' => 'required',
        ]);
        $employee = Employee::create($request->all());
        return to_route('employees.index');
    }

    public function edit(Employee $employee)
    {
        $departments = Department::all();

        return Inertia::render('employees/edit', [
            'employee' => $employee->load('department'),       
            'departments' => $departments, 
        ]);
    }



    public function update(Request $request, Employee $employee)
    {
        $validate = $request->validate([
            'department_id' => 'required|exists:departments,id',
            'first_name' => 'required',
            'last_name' => 'required',
            'role' => 'required',
            'salary' => 'required',
        ]);

        $employee->update($request->all());
        return to_route('employees.index');
    }

    public function destroy(Employee $employee)
    {
        $employee->delete();
        return to_route('employees.index');
    }
}
