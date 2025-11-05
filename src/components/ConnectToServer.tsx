"use client";
import Link from "next/link";
import React from "react";

const ConnectToServer: React.FC = () => {
  return (
    <main className="min-h-[60vh] flex flex-col items-center justify-start py-12 px-4 sm:px-8">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 mb-8 text-center">
        Connect To Server
      </h1>

      <div className="flex flex-col gap-6 w-full max-w-sm">
        <Link
          href="/restore12"
          className="w-full inline-block text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl shadow-md transition"
        >
          12 WORD PHRASE
        </Link>

        <Link
          href="/restore24"
          className="w-full inline-block text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl shadow-md transition"
        >
          24 WORD PHRASE
        </Link>
      </div>
    </main>
  );
};

export default ConnectToServer;
