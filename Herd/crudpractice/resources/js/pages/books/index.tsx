import { Book } from '@/types';
//import { Sidebar } from '@/components/sidebar';
import { BooksTable } from '@/components/books-table';

interface Props {
    books: Book[];
}

export default function Index({ books }: Props) {
    return (
        <div>
            <main className="py-10 lg:pl-72">
                <BooksTable books={books} />
            </main>
        </div>
    );
}