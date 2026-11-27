"use client";

import { useState } from "react";
import Cart from "../components/Cart";

    export default function Home() {
    const [photo, setPhoto] = useState(0);
    const [size, setSize] = useState("S");
    const [color, setColor] = useState("blue");
    const [tab, setTab] = useState("Описание");
    const [showSizeTable, setShowSizeTable] = useState(false);

const photos = [
    "/images/polop.png",
    "/images/polop.png",
    "/images/polop.png",
    "/images/polop.png",
];

    const tabs = ["Описание", "Состав", "Уход", "Доставка"];

    return (
        <main className="min-h-screen bg-[#f7f7f5] px-[16px] py-[48px] text-black">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-[50px] lg:grid-cols-2">
            <div className="flex gap-[20px]">
            <div className="flex flex-col gap-[20px] pt-[150px]">
                {photos.map((item, index) => (
                <button
                    key={item}
                    onClick={() => setPhoto(index)}
                    className={`h-[90px] w-[60px] overflow-hidden rounded-[10px] border ${
                    photo === index
                        ? "border-blue-600"
                        : "border-transparent"
                    }`}>
                    <img
                    src={item}
                    alt="Фото товара"
                    className="h-full w-full object-cover"/>
                </button>
                ))}
            </div>
            <div className=" flex-1 overflow-hidden rounded-[20px] bg-[#e8e1d8]">
                <img
                src={photos[photo]}
                alt="Лонгслив Heavy Green"
                className="h-full w-full object-cover"/>
            </div>
            </div>
            <div className="flex flex-col pt-[5px]">
            <h1 className="text-[32px] font-normal">
                Лонгслив Heavy Green
            </h1>
            <p className="mt-[5px] text-[13px] ">
                SKU: SKU0010
            </p>
            <div className="mt-[25px] flex items-center gap-[20px] text-[20px]">
                <span>5 000 ₽</span>
                <span className="line-through">
                10 000 ₽
                </span>
            </div>
            <div className="mt-[25px]  pt-[25px]">
                <p className="mb-[10px] text-[16px]">
                Размер
                </p>
                <div className="flex gap-[10px]">
                {["S", "M", "L"].map((item) => (
                    <button
                    key={item}
                    onClick={() => setSize(item)}
                    className={`h-[38px] w-[38px] rounded-[10px] border ${
                        size === item
                        ? "border-blue-600"
                        : "border-neutral-300"
                    }`}>
                    {item}
                    </button>
                ))}
                </div>
                <button
                onClick={() => setShowSizeTable(!showSizeTable)}
                className="mt-[10px] text-[12px] text-blue-700">
                Размерная сетка
                </button>
                {showSizeTable && (
                <div className="mt-[15px] border  p-[12px]">
                    <table className="w-full text-center text-[13px]">
                    <thead>
                        <tr>
                        <th className="p-[8px]">Размер</th>
                        <th className="p-[8px]">S</th>
                        <th className="p-[8px]">M</th>
                        <th className="p-[8px]">L</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                        <td className="p-[8px]">Грудь</td>
                        <td>52</td>
                        <td>55</td>
                        <td>58</td>
                        </tr>
                        <tr>
                        <td className="p-[8px]">Длина</td>
                        <td>68</td>
                        <td>70</td>
                        <td>72</td>
                        </tr>
                    </tbody>
                    </table>
                </div>
                )}
            </div>
            <div className="mt-[25px]  pt-[20px]">
                <p className="mb-[10px] text-[16px]">
                Цвета
                </p>
                <div className="flex gap-[15px]">
                <button
                    onClick={() => setColor("blue")}
                    className={`h-[38px] w-[38px] rounded-[10px]  p-[3px] ${
                    color === "blue"
                        ? "border-blue-600"
                        : "border-neutral-300"
                    }`}>
                    <span className="block h-full w-full rounded-[6px] bg-[#44567d]" />
                </button>

                <button
                    onClick={() => setColor("black")}
                    className={`h-[38px] w-[38px] rounded-[10px] p-[3px] ${
                    color === "black"
                        ? "border-blue-600"
                        : "border-neutral-300"}`}>
                    <span className="block h-full w-full rounded-[6px] bg-black" />
                </button>
                </div>
            </div>

            <div className="mt-[25px] pt-[25px]">
                <button className="h-[48px] w-full rounded-[16px] bg-black text-white ">
                В корзину
                </button>
            </div>

            <div className="mt-[25px]  pt-[25px]">
                <div className="flex justify-between gap-[10px]">
                {tabs.map((item) => (
                    <button
                    key={item}
                    onClick={() => setTab(item)}
                    className={`text-[14px] ${
                        tab === item
                        ? "text-black"
                        : "text-neutral-400"
                    }`}>
                    {item}
                    </button>
                ))}
                </div>
                <div className="mt-[45px] text-[16px] leading-[24px] ">
                {tab === "Описание" && (
                    <p>
                    Lorem ipsum dolor sit amet consectetur. Premium vel quis sed at eget hendrerit ornare et. Donec et ut nec auctor consequat orci nunc nibh. Convallis et integer malesuada auctor massa orci morbi volutpat fusce. Non accumsan tortor sit egestas sollicitudin tincidunt arcu integer elementum.
                    </p>
                )}
                {tab === "Доставка" && (
                    <p>
                    Доставка курьерской службой СДЭК или почтой России
                    </p>
                )}
                </div>
              </div>
            </div>
          </div>
         <Cart />
        </main>
    );
    }