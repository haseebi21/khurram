// src/app/page.tsx
"use client";

import React from "react";

const Home = () => {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-900 flex flex-col items-center justify-center px-6 py-12">
      {/* Hero Section */}
      <section className="text-center max-w-4xl">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
          Welcome to <span className="text-blue-600">Wallets World</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8">
          Hum provide karte hain stylish aur durable{" "}
          <span className="font-semibold text-blue-500">Wallets</span> jo aapki
          personality ko enhance karte hain aur har occasion ke liye perfect
          hain.
        </p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition">
          Shop Wallets
        </button>
      </section>

      {/* Wallet Categories Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-6xl w-full">
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-blue-600 mb-3">
            Leather Wallets
          </h2>
          <p className="text-gray-600">
            Premium quality leather wallets jo long-lasting aur classy look dete hain.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-blue-600 mb-3">
            Slim Wallets
          </h2>
          <p className="text-gray-600">
            Lightweight aur modern design wallets jo easy to carry hote hain.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-blue-600 mb-3">
            Travel Wallets
          </h2>
          <p className="text-gray-600">
            Spacious aur secure wallets jo safar ke liye perfect companion hain.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 text-gray-500 text-sm">
        © {new Date().getFullYear()} Wallets World. All rights reserved.
      </footer>
    </main>
  );
};

export default Home;
