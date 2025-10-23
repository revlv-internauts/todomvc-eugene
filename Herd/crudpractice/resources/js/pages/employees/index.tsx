import { Sidebarr } from '@/components/app-sidebar'
import EmployeesTable from '@/components/employees-table'

interface Props {
  employees: any[]
}

export default function EmployeesIndex({ employees }: Props) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebarr />
      <main className="flex-1 p-6 overflow-y-auto">
        <h1 className="text-2xl font-semibold mb-6 text-gray-800">
          Employees
        </h1>
        <EmployeesTable employees={employees} />
      </main>
    </div>
  )
}
