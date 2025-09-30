"use client";

import Image from "next/image";
import { useState } from "react";
import NFTCard from "@/components/nft/NFTCard";
import NFTFilter from "@/components/nft/NFTFilter";

interface NFT {
  id: string;
  title: string;
  image: string;
  price: number;
  assetId: string;
}

export default function NFTCollection() {
  const [activeTab, setActiveTab] = useState<"activity" | "sale">("activity");
  const [sortBy, setSortBy] = useState<string>("Price: Low to High");

  // Sample NFT data
  const nfts: NFT[] = [
    { id: "1", title: "Beach NFT", image: "/images/itens/camisa1.webp", price: 15.88, assetId: "#62983" },
    { id: "2", title: "Pan Character", image: "/images/itens/camisa2.webp", price: 15.88, assetId: "#62983" },
    { id: "3", title: "India Character", image: "/images/itens/camisa3.webp", price: 15.88, assetId: "#62983" },
    { id: "4", title: "Beard Man", image: "/images/itens/camisa4.webp", price: 15.88, assetId: "#62983" },
    { id: "5", title: "Grinning Character", image: "/images/itens/chuteira.webp", price: 15.88, assetId: "#62983" },
    { id: "6", title: "Green Pepe", image: "/images/itens/shorts.webp", price: 25.99, assetId: "#62983" },
    { id: "7", title: "Girls Group", image: "/images/itens/joelheira.webp", price: 15.88, assetId: "#62983" },
    { id: "8", title: "Green Pepe Sitting", image: "/images/itens/luvas.webp", price: 15.88, assetId: "#62983" },
    { id: "9", title: "White Character", image: "/images/itens/ball.png", price: 15.88, assetId: "#62983" },
  ];

  return (
    <div className="bg-green-500 py-8 px-4 min-h-screen">
      <div className="container mx-auto">
        {/* Collection Header */}
        <div className="flex items-center mb-8">
          <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center overflow-hidden">
            <Image 
              src="/images/logo_loot.png" 
              alt="Collection Logo" 
              width={60} 
              height={60}
              className="object-cover"
            />
          </div>
          <div className="ml-4">
            <h1 className="text-2xl font-bold text-white">NFT - Nigga Fungible Tokens</h1>
            <p className="text-white opacity-80">by <span className="font-medium">NIGGASEA</span></p>
          </div>
        </div>

        {/* Collection Stats */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="bg-transparent">
            <p className="text-white text-sm">Items</p>
            <p className="text-white text-xl font-bold">237</p>
          </div>
          <div className="bg-transparent">
            <p className="text-white text-sm">Owners</p>
            <p className="text-white text-xl font-bold">212</p>
          </div>
          <div className="bg-transparent">
            <p className="text-white text-sm">Floor price</p>
            <p className="text-white text-xl font-bold">$1.99</p>
          </div>
          <div className="bg-transparent">
            <p className="text-white text-sm">Total volume</p>
            <p className="text-white text-xl font-bold">$2.9k</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-green-600 mb-4">
          <div className="flex">
            <button
              className={`px-4 py-2 ${
                activeTab === "activity" ? "border-b-2 border-white text-white" : "text-white/70"
              }`}
              onClick={() => setActiveTab("activity")}
            >
              Activity
            </button>
            <button
              className={`px-4 py-2 ${
                activeTab === "sale" ? "border-b-2 border-white text-white" : "text-white/70"
              }`}
              onClick={() => setActiveTab("sale")}
            >
              Sale
            </button>
          </div>
        </div>

        {/* Filter and Sort Section */}
        <div className="flex justify-between items-center mb-6">
          <NFTFilter />
          
          <div className="flex items-center">
            <span className="text-white mr-2">Sort by:</span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-white rounded-md px-3 py-1 pr-8 appearance-none"
              >
                <option value="Price: Low to High">Price: Low to High</option>
                <option value="Price: High to Low">Price: High to Low</option>
                <option value="Recently Listed">Recently Listed</option>
                <option value="Most Viewed">Most Viewed</option>
              </select>
              <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
                <svg width="12" height="6" viewBox="0 0 12 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 1L6 5L11 1" stroke="#333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            
            <button className="ml-2 bg-white p-2 rounded-md">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 4H14M4 8H12M6 12H10" stroke="#333" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
            
            <button className="ml-2 bg-white p-2 rounded-md">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1H7V7H1V1ZM9 1H15V7H9V1ZM1 9H7V15H1V9ZM9 9H15V15H9V9Z" stroke="#333" strokeWidth="1.5"/>
              </svg>
            </button>
          </div>
        </div>

        {/* NFT Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {nfts.map((nft) => (
            <NFTCard key={nft.id} nft={nft} />
          ))}
        </div>

        {/* Load More Button */}
        <div className="mt-8 text-center">
          <button className="bg-white text-green-600 px-6 py-2 rounded-md hover:bg-gray-100 transition">
            Load more (27)
          </button>
        </div>

        {/* Recommended Section */}
        <div className="mt-16">
          <h2 className="text-white text-2xl font-bold mb-6">Recommended for you</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {/* Recommended NFT Cards */}
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-lg overflow-hidden">
                <div className="h-48 bg-gray-200 relative">
                  {/* Random image placeholder */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500"></div>
                </div>
                <div className="p-4">
                  <div className="flex items-center mb-2">
                    <div className="w-8 h-8 rounded-full bg-gray-300 mr-2"></div>
                    <div>
                      <h3 className="font-bold">Collection Name</h3>
                      <p className="text-sm text-gray-600">by User</p>
                    </div>
                    <button className="ml-auto">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10 17.5L8.5 16.1C4.83333 12.7667 2.5 10.3 2.5 7.5C2.5 5.16667 4.25 3.33333 6.5 3.33333C7.83333 3.33333 9.16667 4 10 5C10.8333 4 12.1667 3.33333 13.5 3.33333C15.75 3.33333 17.5 5.16667 17.5 7.5C17.5 10.3 15.1667 12.7667 11.5 16.1L10 17.5Z" stroke="#888" strokeWidth="1.5"/>
                      </svg>
                    </button>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
                  <p className="text-sm text-gray-600">Floor: <span className="font-bold">0.5 ETH</span></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
