// import Input from "./Input";

export default function Mains({ meals }: any) {
  return (
    <section className="mains">
      {meals.map((meal: any, index: number) => (
        <article className="menu-item" key={index}>
          <div className="flex justify-between items-center">
            <h3 className="mains-name text-lg font-bold">{meal.name}</h3>
            {/* <Input type="mains" name={meal.name} index={index} /> */}
            <strong className="mains-price">${meal.price}</strong>
          </div>
          <div className="flex gap-4 pt-4 md:gap-48">
            <p className="text-sm mains-description">{meal.description}</p>
            {meal.image && (
              <img
                className="rounded-xl max-w-20 max-h-20 w-100 h-100 object-cover bg-gray-300"
                src={meal.image}
              />
            )}
          </div>
          <hr
            style={{
              width: "100%",
              margin: "1.5rem 0 0",
              color: "#d1d3dd",
            }}
          />
        </article>
      ))}
    </section>
  );
}
