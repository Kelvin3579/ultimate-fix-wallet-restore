import React from "react";
import Image from "next/image";

const Exchange = () => (
  <section className="bg-gray-50 py-16 text-center">
    <Image src="/twt.jpg" alt="Exchange" width={300} height={400} className="mx-auto mb-8" />
    <h4 className="text-2xl font-bold mb-2">Exchange Instantly</h4>
    <p className="max-w-md mx-auto text-gray-600">
      No forms, no selfies. Trade crypto anytime with ease.
    </p>
  </section>
);

export default Exchange;
