"use client"
import React from "react";
import Image from "next/image";


const Footer = () => (
  <footer className="bg-gray-100 py-10 text-center text-gray-600">
    <div className="flex flex-col items-center space-y-4">
      <Image src="/trust.jpg" alt="Trust Wallet Logo" width={40} height={40} />
      <div className="flex gap-8 text-sm">
        <div>
          <h5 className="font-bold mb-2">TRUST WALLET</h5>
          <ul className="space-y-1">
            <li>Features</li>
            <li>Pricing</li>
            <li>Builds</li>
          </ul>
        </div>
        <div>
          <h5 className="font-bold mb-2">ABOUT</h5>
          <ul className="space-y-1">
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
      </div>
      <p className="text-xs">Copyright © 2025 Trust Wallet</p>
    </div>
  </footer>
);

export default Footer;
