export default function Header() {
  return (
    <header className="bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-6">
        <h1 className="text-3xl font-bold">
          Ruben's <span className="text-orange-500">Garage</span>
        </h1>

        <nav className="flex gap-6">
          <a href="#" className="hover:text-orange-400">Home</a>
          <a href="#" className="hover:text-orange-400">Shop</a>
          <a href="#" className="hover:text-orange-400">About</a>
          <a href="#" className="hover:text-orange-400">Contact</a>
        </nav>
      </div>
    </header>
  );
}