import { Sidebarr } from '@/components/app-sidebar'
import { DepartmentTable }  from '@/components/departments-table'
import EmployeesTable from '@/components/employees-table'

interface Props {
  departments: any[]
}

export default function DepartmentIndex({ departments }: Props) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebarr />
      <main className="flex-1 p-6 overflow-y-auto">
        <h1 className="text-2xl font-semibold mb-6 text-gray-800">
          Departments
        </h1>
        <DepartmentTable departments={departments} />
      </main>
    </div>
  )
}
