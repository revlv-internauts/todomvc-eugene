import { useForm, Link } from '@inertiajs/react'
import { Department, Employee } from '@/types'
import { ChevronDownIcon } from '@heroicons/react/24/solid'
import employee from '@/routes/employees'

interface Props {
  departments: Department[]
}

export default function Edit({ departments, employee }: Props) {
  const { data, setData, put, processing, errors } = useForm({
    department_id: employee.department?.id?? '',
    first_name: employee.first_name ?? '',
    last_name: employee.last_name ?? '',
    role: employee.role ?? '',
    salary: employee.salary?.toString() ?? ''
  })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    put(`/employees/${employee.id}`)
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto py-10">
      <div className="space-y-12 sm:space-y-16">
        {/* Header */}
        <div>
          <h2 className="text-base font-semibold text-gray-900">Create Employee</h2>
          <p className="mt-1 max-w-2xl text-sm text-gray-600">
            Fill in the details below to add a new employee.
          </p>
        </div>

        {/* Employee Information */}
        <div className="border-b border-gray-900/10 pb-12">
          <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-6">
            {/* Department */}
            <div className="sm:col-span-3">
              <label htmlFor="department" className="block text-sm font-medium text-gray-900">
                Department
              </label>
              <div className="relative mt-2">
                <select
                  id="department"
                  name="department"
                  value={data.department_id}
                  onChange={(e) => setData('department_id', e.target.value)}
                  className="block w-full appearance-none rounded-md border border-gray-300 bg-white py-1.5 pl-3 pr-10 text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm"
                >
                  <option value="">Select Department</option>
                  {departments.map((dept) => (
                    <option key={dept.id} value={dept.id}>
                      {dept.name}
                    </option>
                  ))}
                </select>
                <ChevronDownIcon className="absolute right-2 top-2 h-5 w-5 text-gray-400 pointer-events-none" />
              </div>
              {errors.department_id && (
                <p className="mt-1 text-sm text-red-600">{errors.department_id}</p>
              )}
            </div>

            {/* First Name */}
            <div className="sm:col-span-3">
              <label htmlFor="first_name" className="block text-sm font-medium text-gray-900">
                First Name
              </label>
              <input
                id="first_name"
                name="first_name"
                type="text"
                value={data.first_name}
                onChange={(e) => setData('first_name', e.target.value)}
                className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-gray-900 placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 sm:text-sm"
              />
              {errors.first_name && (
                <p className="mt-1 text-sm text-red-600">{errors.first_name}</p>
              )}
            </div>

            {/* Last Name */}
            <div className="sm:col-span-3">
              <label htmlFor="last_name" className="block text-sm font-medium text-gray-900">
                Last Name
              </label>
              <input
                id="last_name"
                name="last_name"
                type="text"
                value={data.last_name}
                onChange={(e) => setData('last_name', e.target.value)}
                className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-gray-900 placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 sm:text-sm"
              />
              {errors.last_name && (
                <p className="mt-1 text-sm text-red-600">{errors.last_name}</p>
              )}
            </div>

            {/* Role */}
            <div className="sm:col-span-3">
                <label htmlFor="role" className="block text-sm font-medium text-gray-900">
                  Role
                </label>
                <select
                  id="role"
                  name="role"
                  value={data.role}
                  onChange={(e) => setData('role', e.target.value)}
                  className="mt-2 block w-full rounded-md border border-gray-300 bg-white py-1.5 pl-3 pr-10 text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm"
                >
                  <option value="">select role</option>
                  <option value="probation">Probation</option>
                  <option value="permanent">Permanent</option>
                </select>
                {errors.role && <p className="mt-1 text-sm text-red-600">{errors.role}</p>}
            </div>

            {/* Salary */}
            <div className="sm:col-span-3">
              <label htmlFor="salary" className="block text-sm font-medium text-gray-900">
                Salary
              </label>
              <input
                id="salary"
                name="salary"
                type="number"
                value={data.salary}
                onChange={(e) => setData('salary', e.target.value)}
                className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-gray-900 placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 sm:text-sm"
              />
              {errors.salary && <p className="mt-1 text-sm text-red-600">{errors.salary}</p>}
            </div>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-6 flex items-center justify-end gap-x-6">
        <Link href="/employees" className="text-sm font-semibold text-gray-900">
          Cancel
        </Link>
        <button
          type="submit"
          disabled={processing}
          className="inline-flex justify-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          {processing ? 'Saving...' : 'Save'}
        </button>
      </div>
    </form>
  )
}
