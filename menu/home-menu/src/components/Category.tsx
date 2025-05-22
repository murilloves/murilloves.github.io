const Category = ({ title }: { title: string }) => {
  return (
    <div>
      <h2 className="text-2xl font-[700]">{title}</h2>
      <hr className="mt-2" />
    </div>
  );
};

export default Category;
