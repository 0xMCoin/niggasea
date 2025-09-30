"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <header className="bg-neutral-8 px-4 py-3 flex items-center justify-between relative">
      {/* Watermelon rind stripe pattern */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="absolute bg-neutral-9"
            style={{
              width: "20px",
              height: "100%",
              left: `${i * 10}%`,
              opacity: 0.5,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/" className="flex items-center">
            <Image
              src="/images/logo.png"
              alt="NIGGASEA Logo"
              width={42}
              height={42}
            />
            <span className="text-white font-bold text-xl ml-2">NIGGASEA</span>
          </Link>
        </div>

        {/* Search Bar */}
        <div className="flex-1 mx-4 max-w-xl">
          <div className="relative">
            <input
              type="text"
              placeholder="Search Watermelon NFTs..."
              className="w-full py-2 px-4 rounded-full bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z"
                  stroke="#888"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex items-center">
          <Link
            href="/explore"
            className="text-white mx-3 hover:text-primary-9 transition"
          >
            Explore
          </Link>
          <Link
            href="/stats"
            className="text-white mx-3 hover:text-primary-9 transition"
          >
            Stats
          </Link>
          <Link
            href="/resource"
            className="text-white mx-3 hover:text-primary-9 transition"
          >
            Resource
          </Link>
          <Link
            href="/create"
            className="text-white mx-3 hover:text-primary-9 transition"
          >
            Create
          </Link>

          {/* Wallet Button */}
          <button className="ml-4 bg-primary-9 text-white px-4 py-2 rounded-full flex items-center hover:bg-primary-8 transition">
            <span className="mr-2">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M13.3334 4H2.66671C1.93033 4 1.33337 4.59695 1.33337 5.33333V10.6667C1.33337 11.403 1.93033 12 2.66671 12H13.3334C14.0698 12 14.6667 11.403 14.6667 10.6667V5.33333C14.6667 4.59695 14.0698 4 13.3334 4Z"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10.6667 9.33333C11.0349 9.33333 11.3334 9.03486 11.3334 8.66667C11.3334 8.29848 11.0349 8 10.6667 8C10.2985 8 10 8.29848 10 8.66667C10 9.03486 10.2985 9.33333 10.6667 9.33333Z"
                  fill="white"
                />
              </svg>
            </span>
            Connect wallet
          </button>
        </nav>
      </div>
    </header>
  );
}
