const categories = [
  "All",
  "React",
  "JavaScript",
  "CSS",
];

const CategoryFilter = ({ category, setCategory }) => {
  return (
    <div className="flex justify-center gap-4 flex-wrap mb-10">
      {categories.map((item) => (
        <button
          key={item}
          onClick={() => setCategory(item)}
          className={`px-5 py-2 rounded-full ${
            category === item
              ? "bg-blue-600 text-white"
              : "bg-gray-200"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;