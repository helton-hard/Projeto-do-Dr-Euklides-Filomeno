import { useState } from "react";
import CategoryFilter from "../CategoryFilter";

export default function CategoryFilterExample() {
  const [selectedCategory, setSelectedCategory] = useState("todos");

  return (
    <div className="p-8">
      <CategoryFilter
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />
    </div>
  );
}
