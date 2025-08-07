import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-indigo-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-xl font-bold">RecipeQ&A</Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4">
              <Link to="/" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-700">Home</Link>
              <Link to="/my-questions" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-700">My Questions</Link>
              <Link to="/ask" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-700">Ask Question</Link>
              <Link to="/login" className="px-3 py-2 rounded-md text-sm font-medium bg-emerald-500 hover:bg-emerald-600">Login</Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}