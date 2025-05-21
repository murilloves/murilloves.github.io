import React, { useState } from "react";

interface Item {
  menu: {
    name: string;
    description: string;
    price: string;
  };
}

// type ContextValue = [
//   Item[],
//   (type: string, index: number, count: number) => void
// ];
// export const Context = React.createContext<ContextValue>([[], () => {}]);

export type ContextValue = [
  Item[],
  (type: string, index: number, count: number) => void
];

export const Context = React.createContext<ContextValue>([[], () => {}]);

export const Provider = (props: any) => {
  const [items, setItems] = useState<Item[]>([]);

  const updateItem = (type: any, index: any, count: any) => {
    const key = `${type.toLowerCase()}-${index}`;
    const amount = Number.isNaN(Number(count)) ? 0 : Number(count);

    setItems({ ...items, [key]: Number(amount) });
  };

  return (
    <Context.Provider value={[items, updateItem]}>
      {props.children}
    </Context.Provider>
  );
};
