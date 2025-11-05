import React from "react";
import Image from "next/image";
import SecureImg from "../public/images/secure.png";

const Secure = () => (
  <section className="bg-gray-50 py-16 text-center">
    <Image src="/key.jpg" alt="Private and Secure" width={300} height={400} className="mx-auto mb-8" />
    <h4 className="text-2xl font-bold mb-2">Private & Secure</h4>
    <p className="text-gray-600 max-w-md mx-auto">
      Only you can access your wallet. We don’t collect any personal data.
    </p>
  </section>
);

export default Secure;
