import Title from "./Title.jsx";
import Body from "./Body.jsx";

import { useEffect,useState } from "react";

const App = () => {
  const [theme, setTheme] = useState("light");

  const handleTheme = () => {
    if (theme === "light") {
      setTheme("dark");
      document.body.style.backgroundImage = "linear-gradient(180deg, #040918 0%, #091540 100%)"
      document.documentElement.classList.remove("light");
    } else {
      setTheme("light");
      document.body.style.backgroundImage = "linear-gradient(180deg, #EBF2FC 0%, #EEF8F9 100%)"
      document.documentElement.classList.remove("dark");
    }
  };
  
  useEffect(() => {
    document.documentElement.classList.add(theme);
    console.log(theme);
  }, [theme]);

  return (
    <main>
      <Title handleTheme={handleTheme} theme={theme} />
      <Body handleTheme={handleTheme} theme={theme}/>
    </main>
  );
};

export default App;
