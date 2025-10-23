import { Product } from '@/types';
import { Link } from '@inertiajs/react';

interface Props {
    products: Product[];
}

export default function Index({ products }: Props) {
    const isEmpty = products.length === 0;
    
    return (
        <div style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                <div>
                    <h2>Products</h2>
                    <p>List of Products</p>
                </div>
                <Link href="/products/create" style={{ padding: '8px 14px', backgroundColor: '#4F46E5', color: 'white' }}>
                    Add Product
                </Link>
            </div>

            {isEmpty ? (
                <div style={{ textAlign: 'center', marginTop: '30px' }}>
                    <h3>No Products Yet</h3>
                    <Link href="/products/create">Create Your First Product</Link>
                </div>
            ) : (
                <table border={1} style={{ borderCollapse: 'collapse', width: '100%' }}>
                    <thead>
                        <tr style={{ backgroundColor: '#f2f2f2' }}>
                            <th style={{ padding: '8px' }}>Name</th>
                            <th style={{ padding: '8px' }}>Description</th>
                            <th style={{ padding: '8px' }}>Category</th>
                            <th style={{ padding: '8px' }}>Price</th>
                            <th style={{ padding: '8px' }}>Stock</th>
                            <th style={{ padding: '8px' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => (
                            <tr key={product.id}>
                                <td style={{ padding: '8px' }}>{product.name}</td>
                                <td style={{ padding: '8px' }}>{product.description}</td>
                                <td style={{ padding: '8px' }}>{product.category?.name ?? '—'}</td>
                                <td style={{ padding: '8px' }}>${product.price}</td>
                                <td style={{ padding: '8px' }}>{product.stock}</td>
                                <td style={{ padding: '8px' }}>
                                    <Link href={`/products/${product.id}/edit`}>Edit</Link> | 
                                    <Link href={`/products/${product.id}`} method="delete" as="button" 
                                    onBefore={() => confirm('Are you sure you want to delete this product?')
                                    }>Delete</Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}