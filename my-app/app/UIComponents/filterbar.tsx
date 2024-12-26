export default function FilterBar(){
    return(
        <nav className="border-b bg-white">
            <div className="container mx-auto px-4 overflow-hidden">
                <div className="flex items-center justify-between space-x-4 py-4 overflow-x-auto">
                    <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors">Magazine</button>
                    <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors">Golf/Tennis</button>
                    <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors">Underwear/Swimwear</button>
                    <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors">Wedding</button>
                    <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors">Young Casual</button>
                    <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors">Street</button>
                </div>
            </div>
        </nav>
    )
}