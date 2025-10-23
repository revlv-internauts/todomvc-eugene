import { useForm, Link } from '@inertiajs/react'
import { useState } from 'react'
type Pet = {
  id: number
  first_name: string
  last_name: string
  gender: string
  breed: string
  birthdate: string
}

interface fishdog {
  pets: Pet[]
}
export default function Create({ pets }: fishdog) {
  type FormData = {
    first_name: string
    last_name: string
    gender: string
    breed: string
    birthdate: string
    photo: File | null
  }

  const { data, setData, post, processing, errors } = useForm<FormData>({
    first_name: '',
    last_name: '',
    gender: '',
    breed: '',
    birthdate: '',
    photo: null,
  })

  const [preview, setPreview] = useState<string | null>(null)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // ensure files are sent as multipart/form-data so backend receives `photo`
    post('/pets', {
      forceFormData: true,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto py-10">
      <div className="space-y-12 sm:space-y-16">
        {/* Header */}
        <div>
          <h2 className="text-base font-semibold text-gray-900">Create Pet</h2>
          <p className="mt-1 max-w-2xl text-sm text-gray-600">
            Fill in the details below to add a new pet.
          </p>
        </div>
        {/* Form to be filled */}
        <div className="border-b border-gray-900/10 pb-12">
          <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-6">
            <div className="sm:col-span-3">
              <label htmlFor="first_name" className="block text-sm font-medium text-gray-900">
                Pets First Name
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
            <div className="sm:col-span-3">
              <label htmlFor="last_name" className="block text-sm font-medium text-gray-900">
                Pets Last Name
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
            <div className="sm:col-span-3">
              <label htmlFor="gender" className="block text-sm font-medium text-gray-900">
                Pets Gender
              </label>
              <input
                id="gender"
                name="gender"
                type="text"
                value={data.gender}
                onChange={(e) => setData('gender', e.target.value)}
                className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-gray-900 placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 sm:text-sm"
              />
              {errors.gender && (
                <p className="mt-1 text-sm text-red-600">{errors.gender}</p>
              )}
            </div>
            <div className="sm:col-span-3">
              <label htmlFor="breed" className="block text-sm font-medium text-gray-900">
                Pets Breed
              </label>
              <input
                id="breed"
                name="breed"
                type="text"
                value={data.breed}
                onChange={(e) => setData('breed', e.target.value)}
                className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-gray-900 placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 sm:text-sm"
              />
              {errors.breed && (
                <p className="mt-1 text-sm text-red-600">{errors.breed}</p>
              )}
            </div>
            <div className="sm:col-span-3">
              <label htmlFor="birthdate" className="block text-sm font-medium text-gray-900">
                Pets Birthdate
              </label>
              <input
                id="birthdate"
                name="birthdate"
                type="date"
                value={data.birthdate}
                onChange={(e) => setData('birthdate', e.target.value)}
                className="mt-2 block w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-gray-900 placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 sm:text-sm"
              />
              {errors.birthdate && (
                <p className="mt-1 text-sm text-red-600">{errors.birthdate}</p>
              )}
            </div>
            <div className="sm:col-span-3">
  <label htmlFor="photo" className="block text-sm font-medium text-gray-900">
    Pet Photo
  </label>

  <div className="mt-2 flex items-center gap-4">
    {/* Circular preview like people table */}
    {preview ? (
      <img
        src={preview}
        alt="Preview"
        className="h-24 w-24 rounded-full object-cover border border-gray-300"
      />
    ) : (
      <div className="h-24 w-24 rounded-full border border-gray-300 bg-gray-100 flex items-center justify-center text-gray-400">
        No Photo
      </div>
    )}

    <input
      id="photo"
      name="photo"
      type="file"
      accept="image/*"
      onChange={(e) => {
        if (e.target.files?.[0]) {
          setData("photo", e.target.files[0]); // attach file to Inertia form
          setPreview(URL.createObjectURL(e.target.files[0])); // show preview
        }
      }}
      className="block rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
    />
  </div>
</div>

          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-6 flex items-center justify-end gap-x-6">
        <Link href="/pets" className="text-sm font-semibold text-gray-900">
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
