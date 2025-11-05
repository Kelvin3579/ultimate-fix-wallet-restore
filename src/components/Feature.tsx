import React from "react";

const features = [
  "Buy bitcoin in under five minutes",
  "Easily earn interest on the crypto in your wallet",
  "See your collectibles, Art & NFTs in one place",
  "Exchange your crypto without leaving the app",
  "Track charts and prices within the app",
  "Keep your crypto safe from hackers & scammers",
];

const CheckIcon: React.FC = () => (
  <svg
    className="w-4 h-4 flex-shrink-0 mt-1"
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden
  >
    <circle cx="10" cy="10" r="10" fill="#E6F4FF" />
    <path
      d="M5.5 10.5l2.3 2.3 6.2-6.2"
      stroke="#0077FF"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Features: React.FC = () => (
  <section className="bg-gray-100 py-16 text-center">
    <div className="max-w-4xl mx-auto px-4">
      <h3 className="text-2xl font-bold mb-4">
        You Deserve Easy Access to Cryptocurrencies
      </h3>
      <p className="text-gray-600 mb-8">
        Trust Wallet is for you if you want to
      </p>

      {/* ✅ Feature list now comes AFTER the paragraph */}
      <div className="bg-white shadow-md rounded-2xl px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-5 gap-x-8 text-left">
          {features.map((feature) => (
            <div key={feature} className="flex items-start gap-3">
              <CheckIcon />
              <span className="text-gray-700 text-sm">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Features;
