import Logo from "./components/Logo";
import Mains from "./components/MainCourse";
import Extras from "./components/Extras";
import Category from "./components/Category";
// import Total from "./components/Total";
import { Provider } from "./Context";
import { breakfast, mains, sides, drinks } from "./json/menu-items.json";

import "./App.css";

function App() {
  return (
    <Provider>
      <div className="menu">
        <div className="flex justify-between text-xl font-[500]">
          <span>Home Menu </span>
          <span> (apto 902)</span>
        </div>
        <Logo />

        <Category title="Breakfast" />
        <Mains meals={breakfast} />

        <Category title="Jantar" />
        <Mains meals={mains} />

        <aside className="aside">
          <Extras type="Comer fora" items={sides} />
          <Extras type="Drinks" items={drinks} />
        </aside>
        {/* <Total /> */}
      </div>
    </Provider>
  );
}

export default App;
