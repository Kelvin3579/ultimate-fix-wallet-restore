import React from "react";
import Image from "next/image";

const Dapps = () => (
  <section className="bg-white py-16 text-center">
    <h4 className="text-2xl font-bold mb-4">Browser for DApps</h4>
    <p className="text-gray-600 mb-10">
      Use your favorite decentralized apps & find new ones, without leaving your wallet.
    </p>

    {/* Just one image instead of a grid */}
    <div className="flex justify-center">
      <Image
        src="/dapps.jpg"  // replace with your single DApps image file
        alt="DApps icons"
        width={500}        // adjust as needed
        height={500}
        className="rounded-xl shadow-md"
      />
    </div>
  </section>
);

export default Dapps;
