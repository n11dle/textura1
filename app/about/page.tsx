export default function Home() {
  return (
    <main className=" bg-[#f6f6f3] px-[30px] py-[80px] text-black">
      <section className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-[70px] lg:grid-cols-2">
        <div className="max-w-[600px]">
          <div className="mb-[20px] h-[2px] w-[65px] bg-black" />
          <p className="mb-[16px] text-[16px]  ">
            Молодой бренд одежды, основанный в 2024 году в Москве.
          </p>
          <p className="mb-[16px] text-[16px] ">
            Bibendum donec purus sagittis lorem suspendisse.Sagittis vulputate purus etiam ac scelerisque ac habitant maecenas. Vulputate bibendum ultrices egestas eget faucibus quis malesuada tellus tellus. Tellus diam lobortis neque velit. Sed elit laoreet adipiscing proin quis quis nunc ornare mi.
          </p>
          <p className="text-[16px] ">
            Nisi quis turpis vulputate tincidunt nisl nullam et morbi tempus. Congue lacus orci orci enim ultrices ipsum adipiscing. Donec scelerisque felis et nec ac est id. Semper blandit sit a magnis arcu eget. Ornare dui mauris diam ultricies. Ultrices eros fringilla cursus ullamcorper rhoncus in suspendisse. Duis suspendisse feugiat aliquam eget venenatis ut ut sagittis dignissim. Tortor dictum morbi gravida non. Imperdiet a odio volutpat ac. Egestas elementum malesuada ipsum lobortis eu vitae tristique. Vivamus rhoncus sit bibendum auctor tincidunt volutpat. Donec eget vitae morbi sed sit. Et tempor nibh viverra pulvinar id egestas netus.
          </p>
        </div>
          <img
            src="/images/polop.png"
            alt="Коллекция ТЕКСТУРА"
            className=" w-full"/>
      </section>
    </main>
  );
}