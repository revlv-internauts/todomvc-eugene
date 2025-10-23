import { useForm, router } from '@inertiajs/react'
import { Author } from '@/types'

interface Props {
  authors: Author[]
}

export default function CreateBook({ authors }: Props) {
  const { data, setData, post, processing, errors, reset } = useForm({
    title: '',
    description: '',
    author_id: '',
  })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    post('/books', {
      onSuccess: () => {
        // Redirect after success
        router.visit('/books')
      },
      onError: () => {
        // You can show a simple alert if something goes wrong
        alert('Failed to create book. Please check your input.')
      },
    })
  }

  return (
    <main className="py-10 px-8">
      <form
        onSubmit={handleSubmit}
        className="max-w-3xl mx-auto"
      >
        <div className="space-y-12">
          <div className="border-b border-gray-900/10 pb-12">
            <h2 className="text-base font-semibold text-gray-900">
              Create New Book
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              Fill in the details below to add a new book to the library.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-12">
              {/* Title */}
              <div className="sm:col-span-6">
                <label htmlFor="title" className="block text-sm font-medium text-gray-900">
                  Title <span className="text-red-500">*</span>
                </label>
                <input
                  id="title"
                  type="text"
                  value={data.title}
                  onChange={(e) => setData('title', e.target.value)}
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-gray-900 outline outline-1 outline-gray-300 focus:outline-2 focus:outline-indigo-600 sm:text-sm"
                />
                {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}
              </div>

              {/* Description */}
              <div className="sm:col-span-12">
                <label htmlFor="description" className="block text-sm font-medium text-gray-900">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="description"
                  rows={4}
                  value={data.description}
                  onChange={(e) => setData('description', e.target.value)}
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-gray-900 outline outline-1 outline-gray-300 focus:outline-2 focus:outline-indigo-600 sm:text-sm"
                />
                {errors.description && <p className="text-red-500 text-sm">{errors.description}</p>}
              </div>

              {/* Author */}
              <div className="sm:col-span-6">
                <label htmlFor="author_id" className="block text-sm font-medium text-gray-900">
                  Author <span className="text-red-500">*</span>
                </label>
                <select
                  id="author_id"
                  value={data.author_id}
                  onChange={(e) => setData('author_id', e.target.value)}
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-gray-900 outline outline-1 outline-gray-300 focus:outline-2 focus:outline-indigo-600 sm:text-sm"
                >
                  <option value="">Select an author</option>
                  {authors?.map((author) => (
                    <option key={author.id} value={author.id}>
                      {author.name}
                    </option>
                  ))}
                </select>
                {errors.author_id && <p className="text-red-500 text-sm">{errors.author_id}</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex items-center justify-end gap-x-6">
          <button
            type="button"
            onClick={() => reset()}
            className="text-sm font-semibold text-gray-900"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={processing}
            className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
          >
            {processing ? 'Saving...' : 'Save'}
          </button>
        </div>
      </form>
    </main>
  )
}
