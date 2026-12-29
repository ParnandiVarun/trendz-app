function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold tracking-tight">
          Trend<span className="text-rose-500">Z</span>
        </h1>

        <p className="text-gray-500 text-lg">
          Discover your style. Define your trend.
        </p>

        <p className="text-sm text-gray-400">
          Your fashion destination is coming soon.
        </p>

        <button className="mt-4 px-3 py-4 bg-black text-white rounded-lg hover:bg-gray-500">
          {" "}
          Shop Now
        </button>
      </div>
    </div>
  );
}

export default App;
