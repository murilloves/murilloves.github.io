import { useState } from "react";
import Logo from "./components/Logo";
import Mains from "./components/MainCourse";
// import Extras from "./components/Extras";
// import Category from "./components/Category";
import CategoryMenu from "./components/CategoryMenu";
// import Total from "./components/Total";
import { Provider } from "./Context";
import { breakfast, mains, sides, drinks } from "./json/menu-items.json";

import "./App.css";

const CATEGORIES = [
  { id: 0, name: "Breakfast", items: breakfast },
  { id: 1, name: "Jantar", items: mains },
  { id: 2, name: "Comer fora", items: sides },
  { id: 3, name: "Drinks", items: drinks },
  { id: 4, name: "All", items: [...breakfast, ...mains, ...drinks] },
];

function App() {
  const [selectedCategory, setSelectedCategory] = useState(0);
  const onChangeCategory = (newCategory: number) => {
    setSelectedCategory(newCategory);
    console.log(CATEGORIES[newCategory].items);
  };

  return (
    <Provider>
      <div className="menu">
        <div className="flex justify-between text-xl font-[500]">
          <span className="text-sm">Vereda 902</span>
          <span className="text-sm">Home Menu</span>
        </div>
        <Logo />

        <CategoryMenu
          categories={CATEGORIES}
          onSelectCategory={(id: number) => onChangeCategory(id)}
        />
        {selectedCategory < 5 && (
          <Mains meals={CATEGORIES[selectedCategory].items} />
        )}

        {/* <Category title="Breakfast" />

        <Category title="Jantar" />
        <Mains meals={mains} /> */}

        {/* <aside className="aside">
          <Extras type="Comer fora" items={sides} />
          <Extras type="Drinks" items={drinks} />
        </aside> */}
        {/* <Total /> */}
      </div>
    </Provider>
  );
}

export default App;
