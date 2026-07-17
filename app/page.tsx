import Header from "./Header";
export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">
      <div className="bg-slate-900 text-white p-10">
        <h1 className="text-5xl font-bold">
          Ruben's <span className="text-orange-500">Garage</span>
        </h1>

        <p className="mt-4 text-xl">
          Hidden Treasures. Great Prices.
        </p>

        <button className="mt-8 bg-orange-500 px-6 py-3 rounded-lg">
          Shop Items
        </button>
      </div>

      <section className="p-10">
        <h2 className="text-3xl font-bold mb-6">Shop Categories</h2>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-lg shadow">Furniture</div>
          <div className="bg-white p-6 rounded-lg shadow">Electronics</div>
          <div className="bg-white p-6 rounded-lg shadow">Tools</div>
          <div className="bg-white p-6 rounded-lg shadow">Home Decor</div>
        </div>
      </section>
    </main>
  );
}