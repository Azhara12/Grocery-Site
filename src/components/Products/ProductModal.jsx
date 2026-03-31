import React from 'react';
import { IoClose } from 'react-icons/io5';
import Button from '../Button/Button';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { FaHeart } from 'react-icons/fa';

const ProductModal = ({ product, isOpen, onClose }) => {
    if (!isOpen || !product) return null;

    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();
    const isFavorited = isInWishlist(product.id);

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            {/* Overlay */}
            <div
                className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>

            {/* Modal Content */}
            <div className="relative bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden animate-slide-up flex flex-col md:flex-row max-h-[90vh] overflow-y-auto md:overflow-hidden">

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur-md rounded-full text-zinc-900 hover:bg-orange-500 hover:text-white transition-all shadow-sm"
                >
                    <IoClose size={24} />
                </button>

                {/* Left: Product Image */}
                <div className="w-full md:w-1/2 bg-zinc-50 p-8 flex items-center justify-center min-h-[300px]">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-auto max-h-[400px] object-contain drop-shadow-2xl"
                    />
                </div>

                {/* Right: Product Info */}
                <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                    <div className="space-y-6">
                        <div>
                            <span className="text-orange-500 font-bold uppercase tracking-widest text-xs bg-orange-50 px-3 py-1 rounded-full mb-4 inline-block">
                                {product.category}
                            </span>
                            <h2 className="text-3xl md:text-4xl font-black text-zinc-900 leading-tight">
                                {product.name}
                            </h2>
                        </div>

                        <p className="text-zinc-500 leading-relaxed text-lg">
                            Fresh and organic {product.name.toLowerCase()} sourced directly from local farms.
                            Our products are 100% natural, pesticide-free, and delivered with care for your health.
                        </p>

                        <div className="flex items-end gap-2">
                            <span className="text-4xl font-black text-zinc-900">${product.price.toFixed(2)}</span>
                            <span className="text-zinc-400 font-bold mb-1">/ per kg</span>
                        </div>

                        <div className="flex flex-wrap gap-4 pt-4">
                            <Button
                                onClick={() => {
                                    addToCart(product);
                                    onClose();
                                }}
                                size="lg"
                                className="flex-1 min-w-[200px]"
                            >
                                Add to Cart
                            </Button>
                            <button
                                onClick={() => toggleWishlist(product)}
                                className={`p-4 rounded-xl transition-all duration-300 border-2 ${isFavorited
                                        ? 'bg-red-50 border-red-100 text-red-500'
                                        : 'bg-zinc-50 border-zinc-100 text-zinc-300 hover:border-red-100 hover:text-red-500 hover:bg-red-50'
                                    }`}
                            >
                                <FaHeart size={24} />
                            </button>
                        </div>

                        {/* Micro-info */}
                        <div className="grid grid-cols-2 gap-4 pt-8 border-t border-zinc-100">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600 text-xl">
                                    🚚
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-zinc-900">Free Delivery</p>
                                    <p className="text-[10px] text-zinc-400 font-bold uppercase">Orders over $50</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 text-xl">
                                    🥬
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-zinc-900">100% Organic</p>
                                    <p className="text-[10px] text-zinc-400 font-bold uppercase">Farm Certified</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductModal;
