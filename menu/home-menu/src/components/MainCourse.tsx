// import Input from "./Input";

export default function Mains({ meals }: any) {
  return (
    <section className="mains">
      {meals.map((meal: any, index: number) => (
        <article className="menu-item" key={index}>
          <h3 className="mains-name text-lg font-bold">{meal.name}</h3>
          {/* <Input type="mains" name={meal.name} index={index} /> */}
          <strong className="mains-price">${meal.price}</strong>
          <p className="mains-description">{meal.description}</p>
        </article>
      ))}
    </section>
  );
}
