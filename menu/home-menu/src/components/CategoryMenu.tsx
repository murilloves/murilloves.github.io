import { useState } from "react";

const TW_SCROLLABLE_PADDING_WIDTH = 4;
const TW_SCROLLABLE_CONTAINER_WIDTH = `max-w-[calc(100vw-${0}rem)]`;

const CategoryMenu = ({
  categories,
  onSelectCategory,
}: {
  categories: any;
  onSelectCategory: any;
}) => {
  const [activeCategoryId, setActiveCategoryId] = useState(0); // '1' is 'All' by default

  const handleCategoryClick = (categoryId: number) => {
    setActiveCategoryId(categoryId);
    // You would typically pass the selected category's ID or name up to a parent component
    // that then filters the displayed menu items.
    if (onSelectCategory) {
      // const selectedCategory = categories.find(
      //   (cat: any) => cat.id === categoryId
      // );
      onSelectCategory(categoryId);
    }
  };

  return (
    <div className="sticky top-0 left-0 w-full z-40">
      <div
        style={{ margin: "0 -1rem" }}
        className={`
          scrollbar-hide
          flex overflow-x-auto py-2 gap-x-3 bg-gray-100 rounded-lg shadow-md
          ${TW_SCROLLABLE_CONTAINER_WIDTH} px-${TW_SCROLLABLE_PADDING_WIDTH}
        `}
      >
        {categories.map((category: any) => (
          <span
            key={category.id}
            onClick={() => handleCategoryClick(category.id)}
            className={`
              flex-shrink-0
              px-4 py-2
              text-sm font-medium
              rounded-full
              cursor-pointer
              transition-colors duration-200 ease-in-out
              ${
                activeCategoryId === category.id
                  ? "dark:bg-indigo-800 dark:text-gray-100 bg-indigo-800 text-gray-100 shadow-md"
                  : "bg-white text-gray-700 dark:bg-gray-100 dark:text-gray-800" // Inactive button: Adjust for dark mode
              }
            `}
          >
            {category.name}
          </span>
        ))}
      </div>
    </div>
  );
};

export default CategoryMenu;
