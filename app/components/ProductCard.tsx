import Image from "next/image";

export type Product = {
    name: string;
    price: number;
    oldPrice?: number;
    image: string;
};

type ProductCardProps = {
    product: Product;
};

function formatPrice(price: number): string {
    return new Intl.NumberFormat("ru-RU").format(price) + " ₽";
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
    <div className="flex flex-col ">
        <div className="relative aspect-3/4 w-full overflow-hidden rounded-xl">
            <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"/>
                </div>
                <div className="mt-3">
                    <h2 className="text-xs">{product.name}</h2>
                    <div className="mt-1 flex gap-2 text-xs">
                        <p>{formatPrice(product.price)}</p>
                        {product.oldPrice !== undefined && (
                        <p className="text-gray-400 line-through">
                        {formatPrice(product.oldPrice)}
                    </p>
                )}
            </div>
        </div>
    </div>
    );
    }