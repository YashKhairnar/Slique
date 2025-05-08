import { fashionCategories } from "./modelregister/formOptions";

export default function FilterBar({ handlefilter }) {
    return (
        <nav className="border-b bg-white">
            <div className="container mx-auto px-4 overflow-hidden">
                <div className="flex items-center justify-between space-x-4 py-4 overflow-x-auto">
                <button onClick={() => 
                     handlefilter("All")} 
                     className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors">
                    All
                </button>
                {fashionCategories.map((category)=>{
                return (
                        <button key={category.value}
                        onClick={() => handlefilter(category.value)}
                        className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors">
                        {category.label}
                        </button>
                    )
                })}
                </div>
            </div>
        </nav>
    );
}
