import Logo from "./components/Logo";
import Mains from "./components/MainCourse";
import Extras from "./components/Extras";
// import Total from "./components/Total";
import { Provider } from "./Context";
import { mains, sides, drinks } from "./json/menu-items.json";

import "./App.css";

function App() {
  return (
    <Provider>
      <div className="menu">
        <span>
          <h2>Home Menu</h2>
          <h3>(apto 902)</h3>
        </span>
        <Logo />
        <Mains meals={mains} />
        <aside className="aside">
          <Extras type="Sides" items={sides} />
          <Extras type="Drinks" items={drinks} />
        </aside>
        {/* <Total /> */}
      </div>
    </Provider>
  );
}

export default App;
