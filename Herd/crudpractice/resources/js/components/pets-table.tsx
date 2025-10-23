import { Pet } from '@/types'
import { Link } from '@inertiajs/react'

interface Props {
  pets: Pet[]
}

export function PetTable({ pets }: Props) {
  const isEmpty = pets.length === 0

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      {/* Header Section */}
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <p className="mt-2 text-sm text-gray-700">
            A list of all pets including their first name, last name, gender, breed, birthdate.
          </p>
        </div>
        <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
          <Link
            href="/pets/create"
            className="block rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Add Pet
          </Link>
        </div>
      </div>

      {/* Table Section */}
      <div className="mt-8 flow-root">
        <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
            <div className="overflow-hidden shadow-sm outline-1 outline-black/5 sm:rounded-lg">
              <table className="relative min-w-full divide-y divide-gray-300">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
                      Name
                    </th>
                    <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                      Gender
                    </th>
                    <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                      Breed
                    </th>
                    <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                      Birthdate
                    </th>
                    <th className="px-3 py-3.5 text-right text-sm font-semibold text-gray-900">
                      Options
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-200 bg-white">
                  {isEmpty ? (
                    <tr>
                      <td colSpan={5} className="px-3 py-4 text-center text-sm text-gray-500">
                        No pets found.
                      </td>
                    </tr>
                  ) : (
                    pets.map((pet) => (
                      <tr key={pet.id}>
                        {/* Name with circular image */}
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-700">
                          <div className="flex items-center">
                            <div className="h-10 w-10 flex-shrink-0">
                              {pet.photo_url ? (
                                <img
                                  className="h-10 w-10 rounded-full object-cover"
                                  src={pet.photo_url}
                                  alt={`${pet.first_name} ${pet.last_name}`}
                                />
                              ) : (
                                <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                                  N/A
                                </div>
                              )}
                            </div>
                            <div className="ml-3">
                              <div className="font-medium text-gray-900">
                                {pet.first_name} {pet.last_name}
                              </div>
                            </div>
                          </div>
                        </td>

                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-700">{pet.gender}</td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-700">{pet.breed}</td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-700">{pet.birthdate}</td>

                        <td className="whitespace-nowrap px-3 py-4 text-right text-sm font-medium">
                          <Link
                            href={`/pets/${pet.id}/edit`}
                            className="text-indigo-600 hover:text-indigo-900 mr-3"
                          >
                            Edit
                          </Link>
                          <Link
                            href={`/pets/${pet.id}`}
                            method="delete"
                            as="button"
                            onBefore={() => confirm('Are you sure you want to delete this pet?')}
                            className="text-red-600 hover:text-red-900"
                          >
                            Delete
                          </Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
