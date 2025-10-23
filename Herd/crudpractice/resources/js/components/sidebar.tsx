import { Link, usePage } from '@inertiajs/react'

export function Sidebar() {
  const { url } = usePage()

  const links = [
    { name: 'Employees', href: '/employees' },
    { name: 'Departments', href: '/departments' },
    { name: 'Todos', href: '/todos' },
  ]

  return (
    <aside className="h-screen w-64 bg-gray-900 text-white flex flex-col">
      <div className="p-6 text-lg font-semibold border-b border-gray-700">
        Sidebar
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`block rounded-md px-3 py-2 text-sm font-medium transition ${
              url.startsWith(link.href)
                ? 'bg-indigo-600 text-white'
                : 'text-gray-300 hover:bg-gray-800 hover:text-white'
            }`}
          >
            {link.name}
          </Link>
        ))}
      </nav>
    </aside>
  )
}
