import React, { useState } from 'react'
import { FaHeart, FaPlus } from 'react-icons/fa'
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import ProductModal from '../Products/ProductModal';

const Cards = ({ product }) => {
  const { image, name, price, id } = product;
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const isFavorited = isInWishlist(id);

  return (
    <>
      <div className='group bg-white p-6 rounded-3xl border border-zinc-100 hover:border-orange-200 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(251,146,60,0.1)] hover:-translate-y-2'>

        {/*Card icons*/}
        <div className='flex justify-between items-center mb-4'>
          <button
            onClick={() => toggleWishlist(product)}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${isFavorited ? 'bg-red-50 text-red-500' : 'bg-zinc-50 text-zinc-300 hover:text-red-500 hover:bg-red-50'
              }`}
          >
            <FaHeart className="text-xl" />
          </button>

          <button
            onClick={() => addToCart(product)}
            className='w-10 h-10 rounded-full flex items-center justify-center bg-orange-500 text-white shadow-lg shadow-orange-500/20 hover:bg-orange-600 transition-all duration-300 transform group-hover:scale-110'
          >
            <FaPlus />
          </button>
        </div>

        {/*Card image*/}
        <div
          onClick={() => setIsModalOpen(true)}
          className='w-full h-48 mb-6 overflow-hidden cursor-pointer'
        >
          <img
            src={image}
            alt={name}
            className='w-full h-full mx-auto object-contain transition-transform duration-500 group-hover:scale-110'
          />
        </div>

        {/*card content*/}
        <div className='text-left space-y-2'>
          <span className="text-[10px] uppercase tracking-widest font-bold text-orange-500 bg-orange-50 px-2 py-1 rounded">Fresh</span>
          <h3
            onClick={() => setIsModalOpen(true)}
            className='text-xl font-bold text-zinc-900 group-hover:text-orange-500 transition-colors duration-300 truncate cursor-pointer'
          >
            {name}
          </h3>

          <div className="flex items-center justify-between pt-2">
            <p className='text-2xl font-black text-zinc-900'>
              ${price.toFixed(2)}
              <span className="text-sm font-medium text-zinc-400 ml-1">/kg</span>
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="text-orange-500 font-bold text-sm hover:underline"
            >
              View Details
            </button>
          </div>
        </div>
      </div>

      <ProductModal
        product={product}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  )
}

export default Cards
