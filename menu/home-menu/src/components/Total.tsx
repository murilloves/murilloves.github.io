import { useContext } from "react";
import { Context } from "../Context";
import rawData from "../json/menu-items.json";

// Import or define these interfaces
interface MenuItemBase {
  name: string;
  price: string;
}

interface MainItem extends MenuItemBase {
  description: string;
}

interface SideItem extends MenuItemBase {}

interface DrinkItem extends MenuItemBase {
  category: string;
}

interface Menu {
  mains: MainItem[];
  sides: SideItem[];
  drinks: DrinkItem[];
}

// Cast imported data to Menu type
const data = rawData as Menu;

export default function Total() {
  const [items] = useContext(Context);

  const totalPrice = Object.keys(items).reduce((acc, curr: any) => {
    const [group, indexStr] = curr.split("-");
    const index = Number(indexStr);

    const groupData = data[group as keyof Menu] as MenuItemBase[];

    if (!groupData || isNaN(index) || !groupData[index]) return acc;

    const itemPrice = Number(groupData[index].price);
    const itemCount: any = items[curr];

    return acc + itemCount * (isNaN(itemPrice) ? 0 : itemPrice);
  }, 0);

  return (
    <div className="total">
      <span className="total-title">Total:</span>
      <span className="total-price">${totalPrice.toFixed(2)}</span>
    </div>
  );
}
