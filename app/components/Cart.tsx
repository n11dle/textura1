"use client";

import { useState } from "react";

export default function Cart() {
    const [isOpen, setIsOpen] = useState(true);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50">
            <div
                className="absolute inset-0 bg-white/30 backdrop-blur"
                onClick={() => setIsOpen(false)}/>
            <div className="absolute right-0 top-0 flex h-full w-full flex-col bg-[#f6f6f3] sm:w-[480px]">
                <div className="flex justify-between p-6">
                    <h2 className="text-xl">Корзина</h2>
                    <button onClick={() => setIsOpen(false)}>×</button>
                </div>
                <div className="flex-1 overflow-y-auto px-6">
                    <h3 className="mb-6 text-xl">Ваш заказ</h3>
                    <div className="flex items-center gap-4 border-y py-4">
                        <img
                            src="/images/polop.png"
                            alt="Лонгслив"
                            className="h-16 w-16 rounded object-cover"/>
                        <div className="flex-1">
                            <p>Лонгслив Heavy Green</p>
                            <p className="text-sm text-gray-500">Размер: M</p>
                        </div>
                        <p>5 000 ₽</p>
                    </div>
                    <div className="flex justify-between py-6">
                        <p>Сумма:</p>
                        <p>5 000 ₽</p>
                    </div>
                    <div className="space-y-4">
                        <div>
                            <p className="mb-1 text-xs">Ваше имя</p>
                            <input type="text" className="w-full rounded-lg border border-black p-3" />
                        </div>
                        <div>
                            <p className="mb-1 text-xs">Ваш email</p>
                            <input type="email" className="w-full rounded-lg border border-black p-3" />
                        </div>
                        <div>
                            <p className="mb-1 text-xs">Телефон</p>
                            <input type="tel" className="w-full rounded-lg border border-black p-3" />
                        </div>
                    </div>
                    <div className="mt-10">
                    <h3 className="mb-6 text-xl">Доставка</h3>
                    <div className="space-y-4">
                        <div>
                            <p className="mb-1 text-xs">Город</p>
                            <input type="text" className="w-full rounded-lg border border-black p-3" />
                        </div>
                        <div>
                            <p className="mb-1 text-xs">Получатель (ФИО полностью)</p>
                            <input type="text" className="w-full rounded-lg border border-black p-3" />
                        </div>
                        <div>
                            <p className="mb-1 text-xs">Комментарий к заказу</p>
                            <input type="text" className="w-full rounded-lg border border-black p-3" />
                        </div>
                        <div>
                            <p className="mb-1 text-xs">Введите промокод</p>
                            <input type="text" className="w-full rounded-lg border border-black p-3" />
                        </div>
                    </div>
                    </div>
                </div>
                <div className="border-t p-5">
                    <div className="flex justify-between">
                        <p>Сумма:</p>
                        <p>5 000 ₽</p>
                    </div>
                    <div className="mt-2 flex justify-between">
                        <p>Доставка СДЭК до пункта выдачи:</p>
                        <p>400 ₽</p>
                    </div>
                </div>
            </div>
        </div>
    );
}