import { useForm, router } from '@inertiajs/react'

interface Category {
    id: number | string
    name: string
}

interface Props {
    categories: Category[]
}

export default function CreateProducts({ categories }: Props) {
    const { data, setData, post, processing, errors, reset } = useForm({
        category_id: '',
        name: '',
        description: '',
        price: '',
        stock: '',
    })

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        post('/products', {
            onSuccess: () => {
                router.visit('/products')
            },
            onError: () => {
                alert('Failed to create product. Please check your input.')
            }
        })
    }

    return (
        <main style={{ padding: '20px' }}>
            <h2>Create New Product</h2>
            
            <form onSubmit={handleSubmit} style={{ maxWidth: '600px' }}>
                
                <div style={{ marginBottom: '15px' }}>
                    <label>Category:</label>
                    <select 
                        value={data.category_id}
                        onChange={e => setData('category_id', e.target.value)}
                        style={{ width: '100%', padding: '8px', marginTop: '5px', border: '1px solid #ccc' }}
                    >
                        <option value="">Select a category</option>
                        {categories.map(category => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                    {errors.category_id && <p style={{ color: 'red' }}>{errors.category_id}</p>}
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label>Name:</label>
                    <input 
                        type="text"
                        value={data.name}
                        onChange={e => setData('name', e.target.value)}
                        style={{ width: '100%', padding: '8px', marginTop: '5px', border: '1px solid #ccc' }}
                    />
                    {errors.name && <p style={{ color: 'red' }}>{errors.name}</p>}
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label>Description:</label>
                    <textarea 
                        value={data.description}
                        onChange={e => setData('description', e.target.value)}
                        rows={4}
                        style={{ width: '100%', padding: '8px', marginTop: '5px', border: '1px solid #ccc' }}
                    />
                    {errors.description && <p style={{ color: 'red' }}>{errors.description}</p>}
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label>Price:</label>
                    <input 
                        type="number"
                        step="0.01"
                        value={data.price}
                        onChange={e => setData('price', e.target.value)}
                        style={{ width: '100%', padding: '8px', marginTop: '5px', border: '1px solid #ccc' }}
                    />
                    {errors.price && <p style={{ color: 'red' }}>{errors.price}</p>}
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label>Stock:</label>
                    <input 
                        type="number"
                        value={data.stock}
                        onChange={e => setData('stock', e.target.value)}
                        style={{ width: '100%', padding: '8px', marginTop: '5px', border: '1px solid #ccc' }}
                    />
                    {errors.stock && <p style={{ color: 'red' }}>{errors.stock}</p>}
                </div>

                <button 
                    type="submit" 
                    disabled={processing}
                    style={{ 
                        padding: '10px 20px', 
                        backgroundColor: '#4F46E5', 
                        color: 'white',
                        border: 'none',
                        cursor: processing ? 'not-allowed' : 'pointer'
                    }}
                >
                    {processing ? 'Creating...' : 'Create Product'}
                </button>
            </form>
        </main>
    )
}