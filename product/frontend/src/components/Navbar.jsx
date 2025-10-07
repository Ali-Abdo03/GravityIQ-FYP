import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-blue-500 to-indigo-600 p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-white font-bold text-2xl">⚽ Gravitiq</Link>
        <div className="space-x-6">
          <Link to="/" className="text-white hover:text-gray-200">Home</Link>
          <Link to="/leagues" className="text-white hover:text-gray-200">Leagues</Link>
          <Link to="/teams" className="text-white hover:text-gray-200">Teams</Link>
          <Link to="/matches" className="text-white hover:text-gray-200">Matches</Link>
        </div>
      </div>
    </nav>
  );
}