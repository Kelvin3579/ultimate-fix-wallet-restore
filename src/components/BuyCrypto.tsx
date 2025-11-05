"use client";
import React from "react";
import Image from "next/image";

const BuyCrypto = () => {
  return (
    <section className="py-20 bg-white text-center">
      <div className="flex justify-center">
        <div className="relative w-full max-w-md h-[300px] sm:h-[350px] md:h-[400px] lg:h-[450px]">
          <Image
            src="/buy.jpg"
            alt="Buy Crypto Illustration"
            fill
            priority
            className="object-contain rounded-2xl shadow-lg"
          />
        </div>
      </div>

      <div className="mt-10 px-4">
        <h4 className="text-2xl md:text-3xl font-bold mb-3">
          Buy Crypto With a Card
        </h4>
        <p className="text-gray-600 max-w-xl mx-auto">
          Get your first Bitcoin, Ethereum, Binance Coin and many other cryptocurrencies.
        </p>
      </div>
    </section>
  );
};

export default BuyCrypto;
