import { Book } from '@/types';
import { Link } from '@inertiajs/react';

interface BooksTableProps {
  books: Book[];
}

export function BooksTable({ books }: BooksTableProps) {
  const isEmpty = books.length === 0;

  return (
    <div style={{ padding: '20px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
        }}
      >
        <div>
          <h2 style={{ margin: 0 }}>Books</h2>
          <p style={{ marginTop: '5px', color: '#555' }}>
            A list of all books including their title, author, and description.
          </p>
        </div>

        {/* ✅ Add Book Button */}
        <Link
          href="/books/create"
          style={{
            backgroundColor: '#4F46E5',
            color: 'white',
            padding: '8px 14px',
            borderRadius: '4px',
            textDecoration: 'none',
          }}
        >
          Add Book
        </Link>
      </div>

      {/* If empty */}
      {isEmpty ? (
        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <h3>No books yet</h3>
          <p>Start building your library by adding your first book.</p>
          <Link
            href="/books/create"
            style={{
              backgroundColor: '#4F46E5',
              color: 'white',
              padding: '8px 14px',
              borderRadius: '4px',
              textDecoration: 'none',
            }}
          >
            Create Your First Book
          </Link>
        </div>
      ) : (
        <table
          border={1}
          style={{
            borderCollapse: 'collapse',
            width: '100%',
          }}
        >
          <thead>
            <tr style={{ backgroundColor: '#f2f2f2' }}>
              <th style={{ padding: '8px', textAlign: 'left' }}>Title</th>
              <th style={{ padding: '8px', textAlign: 'left' }}>Author</th>
              <th style={{ padding: '8px', textAlign: 'left' }}>Description</th>
              <th style={{ padding: '8px', textAlign: 'left' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book.id}>
                <td style={{ padding: '8px' }}>{book.title}</td>
                <td style={{ padding: '8px' }}>{book.author?.name ?? '—'}</td>
                <td style={{ padding: '8px' }}>{book.description ?? 'No description'}</td>
                <td style={{ padding: '8px' }}>
                  <Link href={`/books/${book.id}/edit`}>Edit</Link> |{' '}
                  <Link
                    href={`/books/${book.id}`}
                    method="delete"
                    as="button"
                    onBefore={() =>
                      confirm('Are you sure you want to delete this book?')
                    }
                  >
                    Delete
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
