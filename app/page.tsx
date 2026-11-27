import ProductCard, { type Product } from "./components/ProductCard";

const products: Product[] = [
  {
    name: "Футболка",
    price: 5990,
    oldPrice: 10000,
    image: "/images/polop.png",
  },
  {
    name: "Футболка",
    price: 5990,
    image: "/images/polop.png",
  },
  {
    name: "Футболка",
    price: 5990,
    image: "/images/polop.png",
  },
  {
    name: "Футболка",
    price: 5990,
    image: "/images/polop.png",
  },
  {
    name: "Футболка",
    price: 5990,
    image: "/images/polop.png",
  },
  {
    name: "Футболка",
    price: 5990,
    image: "/images/polop.png",
  },
  {
    name: "Футболка",
    price: 5990,
    image: "/images/polop.png",
  },
  {
    name: "Футболка",
    price: 5990,
    image: "/images/polop.png",
  },
];
export default function Home() {
  return (
    <main className="min-h-screen bg-white px-5 pb-20 pt-16 text-black md:px-10 md:pt-24">

      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <h1 className="text-5xl font-normal md:text-7xl md:tracking-[10.8px]">
          ТЕКСТУРА
        </h1>
        <p className="mt-3 text-[11px] ">
          MOSCOW
        </p>
        <p className="mt-8 max-w-xl text-sm">
          ТЕКСТУРА — одежда с вниманием к материалам, деталям, форме и фактуре. Простота дизайна сочетается с выразительностью используемых материалов.
        </p>
      </div>
      <div className="mx-auto mt-20 w-full max-w-[1600px] md:mt-28">
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:grid-cols-3 md:gap-x-6 md:gap-y-14">

          {products.map((product) => (
            <ProductCard
              key={product.image}
              product={product}/>
          ))}
          <div className="relative  w-full">
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 h-full w-full"
              preserveAspectRatio="none">
              <line
                x1="0"
                y1="0"
                x2="100"
                y2="100"
                stroke="black"
                strokeWidth="0.15"
              />
              <line
                x1="100"
                y1="0"
                x2="0"
                y2="100"
                stroke="black"
                strokeWidth="0.15"
              />
            </svg>
          </div>
        </div>
      </div>
    </main>
  );
}