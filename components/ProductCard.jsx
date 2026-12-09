import { applyDiscount } from '@/helper/help';
import Link from 'next/link';
import React from 'react';
import { FiShoppingCart } from 'react-icons/fi';
import Image from 'next/image';

function ProductCard({ data }) {
    const isDiscount = !!data.discount;

    const colors = [...new Set((data.sizes || []).map((item) => item.color).filter(Boolean))];

    const finalPrice = isDiscount ? applyDiscount(data.price, data.discount) : data.price;

    const totalStock = data.sizes?.reduce((sum, item) => sum + item.stock, 0) || 0;

    const isOutOfStock = totalStock === 0;

    return (
        <div
            className="
            group relative w-full h-full
            flex flex-col
            overflow-hidden
            rounded-2xl
            bg-white
            border border-gray-100
            shadow-sm
            transition-all duration-300
            hover:-translate-y-1 hover:shadow-lg
        "
        >
            {/* Image */}
            <div
                className="
                relative w-full aspect-square
                shrink-0 overflow-hidden
                bg-gray-50
            "
            >
                <Image
                    src={data.images?.[0]?.url || '/placeholder.png'}
                    alt={data.title}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className={`
                        object-cover
                        transition-transform duration-500
                        group-hover:scale-105
                        ${isOutOfStock ? 'opacity-50 grayscale' : ''}
                    `}
                />

                {/* Out of stock */}
                {isOutOfStock && (
                    <span
                        className="
                        absolute top-3 left-3 z-10
                        rounded-full bg-black/80
                        px-3 py-1
                        text-[10px] font-medium text-white
                    "
                    >
                        ناموجود
                    </span>
                )}

                {/* Discount */}
                {isDiscount && (
                    <span
                        className="
                        absolute top-3 right-3 z-10
                        rounded-full bg-[#6D071A]
                        px-3 py-1
                        text-[10px] font-bold text-white
                        shadow-md
                    "
                    >
                        {data.discount}% تخفیف
                    </span>
                )}
            </div>

            {/* Content */}
            <div
                className="
                flex flex-1 flex-col
                p-3 sm:p-4
            "
            >
                {/* Title */}
                <div className="min-h-10 mb-3">
                    <p
                        className="
                        text-xs sm:text-sm
                        font-semibold text-gray-800
                        leading-5
                        line-clamp-2
                    "
                    >
                        {data.brand?.name} {data.title}
                    </p>
                </div>

                {/* Price */}
                <div className="min-h-[46px] flex flex-col justify-end mb-3">
                    {isDiscount && <p className="text-[11px] text-gray-400 line-through">{data.price.toLocaleString()} ریال</p>}

                    <p
                        className={`
                        text-sm font-bold
                        ${isDiscount ? 'text-[#6D071A]' : 'text-gray-900'}
                    `}
                    >
                        {finalPrice.toLocaleString()} ریال
                    </p>
                </div>

                {/* Colors */}
                <div
                    className="
                    h-6 flex items-center justify-between
                    mb-3
                "
                >
                    <div className="flex items-center">
                        {colors.slice(0, 3).map((color, index) => (
                            <span
                                key={`${color}-${index}`}
                                className="
                                    -ml-1 first:ml-0
                                    h-4 w-4 rounded-full
                                    border-2 border-white
                                    shadow-sm
                                "
                                style={{ backgroundColor: color }}
                            />
                        ))}
                    </div>

                    {colors.length > 3 && <span className="text-[10px] text-gray-500">+{colors.length - 3}</span>}
                </div>

                {/* Button */}
                <Link
                    href={`/product/${data._id}`}
                    className="
                        mt-auto
                        flex w-full items-center justify-center gap-2
                        rounded-xl
                        bg-[#6D071A] hover:bg-[#520515]
                        py-2.5
                        text-xs sm:text-sm font-medium text-white
                        transition-all duration-200
                        active:scale-[0.98]
                    "
                >
                    <span>{isOutOfStock ? 'مشاهده محصول' : 'افزودن به سبد'}</span>

                    {!isOutOfStock && <FiShoppingCart className="h-4 w-4" />}
                </Link>
            </div>
        </div>
    );
}

export default ProductCard;
