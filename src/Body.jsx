import data from "../data.json";

const Body = ({ handleTheme, theme }) => {
  return (
    <section>
      <div
        id="body-container"
        className="h-full mx-[6%] my-12 flex flex-col justify-center items-center md:flex-row md:justify-between"
      >
        <div id="body-title">
          <h2 className="text-4xl font-bold dark:text-white ">
            Extentions List
          </h2>
        </div>

        <div
          id="filters"
          className="mt-6 text-2xl md:mt-0 mb-6 dark:text-white "
        >
          <button
            id="all"
            className="mx-2 border-1 border-neutral-200 px-6 rounded-full py-2 bg-neutral-50 hover:bg-neutral-100 cursor-pointer focus:border-red-400 dark:bg-gray-700
            dark:hover:bg-gray-600
            dark:text-gray-200"
          >
            All
          </button>
          <button
            id="active"
            className="mx-2 border-1 border-neutral-200 px-6 rounded-full py-2 bg-neutral-50 hover:bg-neutral-100 cursor-pointer focus:border-red-400 dark:bg-gray-700
            dark:hover:bg-gray-600
            dark:text-gray-200"
          >
            Active
          </button>
          <button
            id="inactive"
            className="mx-2 border-1 border-neutral-200 px-6 rounded-full py-2 bg-neutral-50 hover:bg-neutral-100 cursor-pointer focus:border-red-400 dark:bg-gray-700
            dark:hover:bg-gray-600
            dark:text-gray-200"
          >
            Inactive
          </button>
        </div>
      </div>

      <div
        id="extentions"
        className="flex flex-col mx-[6%] md:grid md:grid-cols-2 md:gap-x-5 md:gap-y-5 lg:grid-cols-3 lg:gap-x-5 lg:gap-y-5 items-center justify-center"
      >
        {data.map((items, i) => (
          <div
            key={i}
            className="border-2 border-gray-200 h-full my-2 p-5 rounded-3xl bg-gray-50 w-full"
          >
            <div id="ico-title" className="flex">
              <img id="icon" src={items.logo} alt="" width={100} />
              <div id="title-description" className="px-6">
                <h3 id="title" className="text-xl font-bold">
                  {items.name}
                </h3>
                <p id="description">{items.description}</p>
              </div>
            </div>
            <div id="btns" className=" flex justify-between items-center mt-16">
              <button
                id="remove"
                className="border-1 border-neutral-400 px-6 rounded-full py-2 bg-neutral-50 hover:bg-neutral-100 cursor-pointer focus:border-red-400 font-semibold"
              >
                Remove
              </button>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name=""
                  id=""
                  className=" sr-only peer"
                  checked={items.isActive}
                />
                <div className="relative w-9 h-5 rounded-full bg-gray-300 peer-focus:outline-none peer-focus:ring-1 peer-hover:cursor-pointer after:content[''] after:absolute after:top-0.5 after:start-[2px] after:w-4 after:h-4 after:rounded-full after:bg-white after:transition-all peer-checked:bg-blue-600 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full"></div>
              </label>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Body;
