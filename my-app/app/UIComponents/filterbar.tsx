export default function FilterBar({ filter }) {
    
    return (
        <nav className="border-b bg-white">
            <div className="container mx-auto px-4 overflow-hidden">
                <div className="flex items-center justify-between space-x-4 py-4 overflow-x-auto">
                <button onClick={() => filter("All")} className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors">All</button>
                    <button onClick={() => filter("Magazine")} className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors">Magazine</button>
                    <button onClick={() => filter("Golf/Tennis")} className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors">Golf/Tennis</button>
                    <button onClick={() => filter("Underwear/Swimwear")} className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors">Underwear/Swimwear</button>
                    <button onClick={() => filter("Wedding")} className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors">Wedding</button>
                    <button onClick={() => filter("Young Casual")} className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors">Young Casual</button>
                    <button onClick={() => filter("Street")} className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors">Street</button>
                </div>
            </div>
        </nav>
    );
}
