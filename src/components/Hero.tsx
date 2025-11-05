// components/Hero.tsx
"use client";

import React from "react";
import Image from "next/image";

const Hero: React.FC = () => {
  return (
    <section className="bg-blue-600 text-white text-center py-12 md:py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
          The most trusted & secure crypto wallet
        </h2>

        <p className="mb-8 text-sm sm:text-base max-w-2xl mx-auto">
          Buy, store, collect NFTs, exchange & earn crypto. Join 60 million+ people using Trust
          Wallet.
        </p>

        {/* Responsive image container: controls width & aspect ratio */}
        <div className="mx-auto w-full max-w-[260px] sm:max-w-[360px] md:max-w-[520px] lg:max-w-[720px]">
        
          <Image
            src="/wallet.jpg"
            alt="Wallet App"
            width={1200}   
            height={1600}
            className="rounded-2xl shadow-2xl object-contain"
            sizes="(max-width: 640px) 80vw, (max-width: 1024px) 60vw, 520px"
            priority={false}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
