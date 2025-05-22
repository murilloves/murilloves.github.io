// import Input from "./Input";

export default function Extras({
  type,
  items,
}: {
  type: string;
  items: any[];
}) {
  return (
    <section className="extras">
      <h2 className="text-2xl font-[700] pb-2 extras-heading">{type}</h2>
      {items.map((item, index) => (
        <article className="menu-item" key={index}>
          <div className="extras-name">{item.name}</div>
          {/* <Input type={type} name={item.name} index={index} /> */}
          <strong className="extras-price">${item.price}</strong>
        </article>
      ))}
    </section>
  );
}
