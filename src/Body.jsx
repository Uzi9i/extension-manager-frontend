import data from "../data.json";
import { useState, useRef, useEffect } from "react";

const Body = () => {
  const [isActive, setIsActive] = useState({
    all: true,
    active: false,
    inactive: false,
  });

  const [my_data, setData] = useState(data);

  const firstBtnRef = useRef([]);
  const secondBtnRef = useRef([]);
  const thirdBtnRef = useRef([]);

  const { all, active, inactive } = isActive;

  const handleIsActive = (e) => {
    if (e.target.id == "all") {
      setIsActive(() => ({
        all: true,
        active: false,
        inactive: false,
      }));
    } else if (e.target.id == "active") {
      setIsActive(() => ({
        all: false,
        active: true,
        inactive: false,
      }));
    } else {
      setIsActive(() => ({
        all: false,
        active: false,
        inactive: true,
      }));
    }
  };

  const handleExtentionRemoval = (e) => {
    console.log(e.target.id);
    setData((prev) => prev.filter((item) => item.name != e.target.id));
  };
  const handleToggle = (e) => {
    setData((prev) =>
      prev.map((item) => {
        if (item.name === e.target.id) {
          if (item.isActive == true) return { ...item, isActive: false };
          else {
            return { ...item, isActive: true };
          }
        } else {
          return item;
        }
      })
    );
  };
  console.log(my_data);

  // useEffect(() => {setData()}, [my_data]);

  return (
    <section>
      <div
        id="body-container"
        className="mx-[6%] my-12 flex flex-col justify-center items-center md:flex-row md:justify-between "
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
            className={`mx-2 border-1 border-neutral-500 px-6 rounded-full py-2 cursor-pointer focus:border-red-400 
            ${
              all
                ? "bg-red-400 dark:text-gray-900 dark:bg-red-400 dark:hover:bg-red-400 text-gray-200"
                : "bg-neutral-50 hover:opacity-70 dark:text-gray-200"
            }
            dark:bg-gray-700
            dark:hover:bg-gray-600
             transition-all`}
            onClick={handleIsActive}
            ref={firstBtnRef}
          >
            All
          </button>
          <button
            id="active"
            className={`mx-2 border-1 border-neutral-500 px-6 rounded-full py-2  ${
              !active ? "hover:bg-neutral-100" : "border-neutral-200"
            } cursor-pointer focus:border-red-400 
            ${
              active
                ? "bg-red-400 dark:text-gray-900 dark:bg-red-400 dark:hover:bg-red-400 text-gray-200"
                : "bg-neutral-50 hover:opacity-70 "
            }
            dark:bg-gray-700
            dark:hover:bg-gray-600
            dark:text-gray-200 transition-all`}
            onClick={handleIsActive}
            ref={secondBtnRef}
          >
            Active
          </button>
          <button
            id="inactive"
            className={`mx-2 border-1 border-neutral-500 px-6 rounded-full py-2 cursor-pointer focus:border-red-400 
            ${
              inactive
                ? "bg-red-400 dark:text-gray-900 dark:bg-red-400 dark:hover:bg-red-400 text-gray-200"
                : "bg-neutral-50 hover:opacity-70"
            }
            dark:bg-gray-700
            dark:hover:bg-gray-600
            dark:text-gray-200 transition-all`}
            onClick={handleIsActive}
            ref={thirdBtnRef}
          >
            Inactive
          </button>
        </div>
      </div>

      <div
        id="extentions"
        className="flex flex-col mx-[6%] md:grid md:grid-cols-2 md:gap-x-5 md:gap-y-5 lg:grid-cols-3 lg:gap-x-5 lg:gap-y-5 items-center justify-center mb-25 min-h-[57vh]"
      >
        {/* mapping */}
        {my_data.map(
          (items, i) =>
            (all || items.isActive == active) && (
              <div
                key={i}
                className="border-1 border-gray-200 h-full my-2 p-5 rounded-3xl bg-gray-50 dark:bg-gray-800 dark:text-white w-full transition-all"
              >
                <div id="ico-title" className="flex">
                  <img id="icon" src={items.logo} alt="" width={100} />
                  <div id="title-description" className="px-6">
                    <h3 id="title" className="text-xl font-bold ">
                      {items.name}
                    </h3>
                    <p id="description">{items.description}</p>
                  </div>
                </div>
                <div
                  id="btns"
                  className=" flex justify-between items-center mt-16"
                >
                  <button
                    id={items.name}
                    className="border-1 border-neutral-400 px-6 rounded-full py-2 bg-neutral-50 hover:bg-red-400 cursor-pointer focus:border-red-400 font-semibold dark:bg-gray-800 dark:hover:bg-red-400 dark:hover:text-blue-950 transition-all"
                    onClick={handleExtentionRemoval}
                  >
                    Remove
                  </button>
                  <label className="inline-flex items-center">
                    <input
                      id={items.name}
                      type="checkbox"
                      name=""
                      className="sr-only peer"
                      checked={items.isActive}
                      onChange={handleToggle}
                    />
                    <div className="relative w-9 h-5 rounded-full bg-gray-300 peer-focus:border-1 border-1 border-transparent peer-focus:border-black peer-hover:cursor-pointer after:content[''] after:absolute after:top-[1px] after:start-[1px] after:w-4 after:h-4 after:rounded-full after:bg-white after:transition-all peer-checked:bg-red-400 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full"></div>
                  </label>
                </div>
              </div>
            )
        )}
      </div>
    </section>
  );
};

export default Body;
