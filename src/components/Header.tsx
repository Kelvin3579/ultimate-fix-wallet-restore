"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Header = () => {
  const pathname = usePathname();

  // Hide button on connect or restore pages
  const hideRestoreButton =
    pathname === "/connect" || pathname.startsWith("/restore");

  return (
    <header className="flex justify-between items-center p-6 bg-blue-600">
      <div className="flex items-center ">
        <Link href="/">
          <Image
            src="/trust.jpg"
            alt="Trust Wallet Logo"
            width={40}
            height={40}
          />
        </Link>
        <h1 className="text-white text-3xl font-bold ml-3">TRUST WALLET</h1>
      </div>

      {!hideRestoreButton && (
        <Link
          href="/connect"
          className="text-white border border-white px-4 py-2 rounded hover:bg-white hover:text-blue-600 transition"
        >
          Restore Wallet
        </Link>
      )}
    </header>
  );
};

export default Header;
