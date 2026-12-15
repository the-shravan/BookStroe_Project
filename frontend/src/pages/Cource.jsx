import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Cource = () => {
    const [book, setBook] = useState([])
    const [selectedBook, setSelectedBook] = useState(null)
    const [qty, setQty] = useState(1)
    const [addedMsg, setAddedMsg] = useState(false)

    useEffect(() => {
        const getBook = async () => {
            try {
                const res = await axios.get('http://localhost:8000/book');
                setBook(res.data.data || [])
            } catch (error) {
                console.log(error)
            }
        }
        getBook()
    }, [])

    const handleOpenPopup = (item) => {
        setSelectedBook(item)
        setQty(1)
        setAddedMsg(false)
    }

    const priceNum = Number(selectedBook?.price)
    const oldPriceNum = Number(selectedBook?.oldPrice)
    const discountPercent =
        oldPriceNum > priceNum && priceNum > 0
            ? Math.round(((oldPriceNum - priceNum) / oldPriceNum) * 100)
            : null

    return (
        <div className='w-full min-h-screen mx-auto mt-16 py-8 px-4 md:px-8 bg-white dark:bg-slate-900 text-black dark:text-white transition-colors duration-300'>
            <div className='grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'>
                {book.map((items) => (
                    <CardItems
                        key={items._id || items.id}
                        item={items}
                        onSelect={handleOpenPopup}
                    />
                ))}
            </div>

            {selectedBook && (
                <div
                    className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4'
                    onClick={() => setSelectedBook(null)}
                >
                    <div
                        className='bg-white dark:bg-slate-800 text-black dark:text-white w-full max-w-2xl rounded-2xl shadow-2xl border border-gray-200 dark:border-slate-700 overflow-hidden relative'
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type='button'
                            onClick={() => setSelectedBook(null)}
                            aria-label='Close popup'
                            className='btn btn-sm btn-circle btn-ghost absolute right-3 top-3 z-10'
                        >
                            ✕
                        </button>

                        <div className='grid md:grid-cols-5'>
                            <div className='md:col-span-2 bg-gray-100 dark:bg-slate-700/50 flex items-center justify-center p-6'>
                                <img
                                    src={selectedBook.image}
                                    alt={selectedBook.title}
                                    className='h-60 w-auto object-contain rounded-lg shadow-md'
                                />
                            </div>

                            <div className='md:col-span-3 p-6 flex flex-col justify-between gap-4'>
                                <div>
                                    <div className='flex flex-wrap items-center gap-2 mb-2 pr-8'>
                                        {selectedBook.category && (
                                            <span className='badge badge-primary badge-sm'>
                                                {selectedBook.category}
                                            </span>
                                        )}
                                        {selectedBook.rating && (
                                            <span className='badge badge-warning badge-sm font-semibold'>
                                                ★ {selectedBook.rating}
                                            </span>
                                        )}
                                        <span className='badge badge-success badge-outline badge-sm'>
                                            In Stock
                                        </span>
                                    </div>

                                    <h2 className='text-2xl font-bold font-serif'>
                                        {selectedBook.title}
                                    </h2>
                                    {selectedBook.author && (
                                        <p className='text-sm text-gray-500 dark:text-gray-400 mt-1'>
                                            Author: <span className='font-medium text-black dark:text-white'>{selectedBook.author}</span>
                                        </p>
                                    )}

                                    <p className='text-sm text-gray-600 dark:text-gray-300 mt-3 leading-relaxed'>
                                        {selectedBook.description}
                                    </p>

                                    <div className='mt-4 flex flex-wrap items-baseline gap-3'>
                                        {selectedBook.price && (
                                            <span className='text-2xl font-bold text-primary'>
                                                ₹{selectedBook.price}
                                            </span>
                                        )}
                                        {selectedBook.oldPrice && (
                                            <span className='text-sm line-through text-gray-400'>
                                                ₹{selectedBook.oldPrice}
                                            </span>
                                        )}
                                        {discountPercent && (
                                            <span className='badge badge-secondary badge-sm'>
                                                {discountPercent}% OFF
                                            </span>
                                        )}
                                    </div>

                                    <div className='grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-gray-200 dark:border-slate-700 text-xs text-gray-600 dark:text-gray-300'>
                                        <div>
                                            <span className='font-semibold'>Format:</span> Paperback
                                        </div>
                                        <div>
                                            <span className='font-semibold'>Language:</span> English
                                        </div>
                                        <div>
                                            <span className='font-semibold'>Delivery:</span> Free (3–5 Days)
                                        </div>
                                        <div>
                                            <span className='font-semibold'>Return:</span> 7 Days Replacement
                                        </div>
                                    </div>
                                </div>

                                <div className='flex flex-wrap items-center justify-between gap-3 pt-2'>
                                    <div className='flex items-center gap-2'>
                                        <span className='text-sm font-medium'>Qty:</span>
                                        <div className='join border border-gray-300 dark:border-slate-600 rounded-lg'>
                                            <button
                                                type='button'
                                                onClick={() => setQty((q) => Math.max(1, q - 1))}
                                                className='btn btn-xs join-item'
                                            >
                                                -
                                            </button>
                                            <span className='px-3 text-sm flex items-center'>{qty}</span>
                                            <button
                                                type='button'
                                                onClick={() => setQty((q) => q + 1)}
                                                className='btn btn-xs join-item'
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>

                                    <div className='flex gap-2'>
                                        <button
                                            type='button'
                                            onClick={() => setAddedMsg(true)}
                                            className={`btn btn-sm ${addedMsg ? 'btn-success text-white' : 'btn-primary'}`}
                                        >
                                            {addedMsg ? 'Added to Cart ✓' : 'Buy Now'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

function CardItems({ item, onSelect }) {
    return (
        <div
            onClick={() => onSelect(item)}
            className="card bg-white dark:bg-slate-800 text-black dark:text-white w-full rounded-2xl border border-gray-200 dark:border-slate-700 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden"
        >
            <figure className="relative bg-gray-100 dark:bg-slate-700/50 h-44 pt-3">
                <img
                    src={item.image}
                    alt={item.title}
                    className='h-36 w-auto object-contain rounded'
                />
                {item.category && (
                    <span className="badge badge-primary badge-xs absolute top-3 left-3">
                        {item.category}
                    </span>
                )}
            </figure>
            <div className="card-body p-4">
                <div className="flex items-start justify-between gap-2">
                    <h2 className="card-title text-base line-clamp-1">{item.title}</h2>
                    {item.rating && (
                        <span className="badge badge-warning badge-xs font-semibold shrink-0">
                            ★ {item.rating}
                        </span>
                    )}
                </div>
                {item.author && (
                    <p className='text-xs text-gray-500 dark:text-gray-400 line-clamp-1'>
                        by {item.author}
                    </p>
                )}
                <p className='text-sm text-gray-600 dark:text-gray-300 line-clamp-2'>
                    {item.description}
                </p>
                <div className="card-actions items-center justify-between pt-2">
                    <div className="flex items-baseline gap-2">
                        {item.price && <span className="font-bold text-primary">₹{item.price}</span>}
                        {item.oldPrice && (
                            <span className="text-xs line-through text-gray-400">₹{item.oldPrice}</span>
                        )}
                    </div>
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            onSelect(item);
                        }}
                        className="btn btn-sm btn-primary"
                    >
                        Details
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Cource