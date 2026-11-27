export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center bg-[#f6f6f3] px-[20px] pt-[170px] text-center text-[#333]">
        <h1 className="font-serif text-[36px] font-normal">
            Контакты
        </h1>
        <div className="mt-[48px] flex flex-col items-center gap-[30px] text-[16px]">
            <div>
            <p className="mb-[8px]">
                Группа в ВКонтакте
            </p>

            <a
                href="https://www.figma.com"
                target="_blank"
                className="text-blue-700 underline">
                https://www.figma.com
            </a>
            </div>

            <div>
            <p className="mb-[8px]">
                Telegram-канал с новостями
            </p>

            <a
                href="https://www.figma.com"
                target="_blank"
                className="text-blue-700 underline">
                https://www.figma.com
            </a>
            </div>

            <div>
            <p className="mb-[8px]">
                Страница в другой соцсети
            </p>

            <a
                href="https://www.figma.com"
                target="_blank"
                className="text-blue-700 underline">
                https://www.figma.com
            </a>
            </div>

            <div>
            <p className="mb-[8px]">
                Наша почта для связи
            </p>

            <a
                href="https://www.figma.com"
                target="_blank"
                className="text-blue-700 underline">
                https://www.figma.com
            </a>
            </div>

        </div>

        </main>
    );
    }