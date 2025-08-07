import React from 'react';

function Home() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <nav className="bg-white shadow p-4">
        <div className="container mx-auto flex justify-between">
          <div className="text-lg font-bold">Recipe Q&A</div>
          <div className="space-x-4">
            <a href="/" className="text-blue-500">Home</a>
            <a href="/login" className="text-blue-500">Login</a>
            <a href="/ask" className="text-blue-500">Ask</a>
          </div>
        </div>
      </nav>

      <main className="container mx-auto p-6">
        <h1 className="text-2xl font-semibold mb-4">Public Questions</h1>
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-bold">How to make perfect biryani?</h2>
          <p className="text-gray-600">Looking for authentic hyderabadi biryani recipe</p>
          <hr className="my-2" />
          <p><strong>Admin Answer:</strong> Use basmati rice and slow cook with spices</p>
          <span className="text-sm text-gray-400">Posted 2 days ago</span>
        </div>
      </main>
    </div>
  );
}

export default Home;
