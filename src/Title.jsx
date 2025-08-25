import "tailwindcss";
import logo from "../assets/images/logo.svg";
import iconMoon from "../assets/images/icon-moon.svg";
import iconSun from "../assets/images/icon-sun.svg";

const Title = ({ handleTheme, theme }) => {

  return (
    <section className="mx-[6%] mt-6">
      <div id="title" className="p-2  shadow-xs dark:bg-gray-700 rounded-xl bg-white">
        <div className="flex justify-between">
          <img
            id="logo"
            src={logo}
            alt="Extentions"
            className="opacity-100 cursor-pointer "
          />
          <button
            id="toggle"
            className="opacity-100 bg-gray-200 p-3 rounded-xl cursor-pointer border-2 border-transparent hover:bg-gray-400 focus:border-2 focus:border-red-400
            dark:bg-gray-600"
            onClick={handleTheme}
          >
            <img src={theme === "light" ? iconMoon : iconSun} alt="toggle dark mode" />
          </button>
        </div>

        <div className=""></div>
      </div>
    </section>
  );
};

export default Title;
