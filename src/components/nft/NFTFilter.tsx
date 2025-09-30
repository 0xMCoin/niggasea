"use client";

import { useState } from "react";

export default function NFTFilter() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [statusFilters, setStatusFilters] = useState({
    buyNow: true,
    onAuction: false,
    makeOffer: false
  });
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [itemQuantity, setItemQuantity] = useState("all");
  const [blockchainFilter, setBlockchainFilter] = useState("diamond");

  const handleStatusChange = (status: keyof typeof statusFilters) => {
    setStatusFilters(prev => ({
      ...prev,
      [status]: !prev[status]
    }));
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsFilterOpen(!isFilterOpen)}
        className="flex items-center bg-white px-4 py-2 rounded-md"
      >
        <svg className="mr-2" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M2.5 4H13.5M4 8H12M5.5 12H10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Filter
      </button>

      {isFilterOpen && (
        <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg p-4 z-10">
          {/* Status Filter */}
          <div className="mb-4">
            <h3 className="font-semibold mb-2">Status</h3>
            <div className="space-y-2">
              <label className="flex items-center">
                <input 
                  type="checkbox" 
                  checked={statusFilters.buyNow}
                  onChange={() => handleStatusChange('buyNow')}
                  className="mr-2"
                />
                Buy now
              </label>
              <label className="flex items-center">
                <input 
                  type="checkbox" 
                  checked={statusFilters.onAuction}
                  onChange={() => handleStatusChange('onAuction')}
                  className="mr-2"
                />
                On Auction
              </label>
              <label className="flex items-center">
                <input 
                  type="checkbox" 
                  checked={statusFilters.makeOffer}
                  onChange={() => handleStatusChange('makeOffer')}
                  className="mr-2"
                />
                Make Offer
              </label>
            </div>
          </div>

          {/* Price Range */}
          <div className="mb-4">
            <h3 className="font-semibold mb-2">
              <span className="flex items-center">
                Pricing
                <svg className="ml-1" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14Z" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M8 5V8M8 11V11.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </span>
            </h3>
            <div className="flex justify-between mb-2">
              <input 
                type="number" 
                placeholder="Min" 
                className="w-20 p-1 border rounded"
                value={priceRange[0]}
                onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
              />
              <input 
                type="number" 
                placeholder="Max" 
                className="w-20 p-1 border rounded"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
              />
            </div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={priceRange[1]} 
              onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
              className="w-full"
            />
          </div>

          {/* Item Quantity */}
          <div className="mb-4">
            <h3 className="font-semibold mb-2">Item quantity</h3>
            <div className="space-y-2">
              <label className="flex items-center">
                <input 
                  type="radio" 
                  name="quantity" 
                  value="all"
                  checked={itemQuantity === "all"}
                  onChange={() => setItemQuantity("all")}
                  className="mr-2"
                />
                All items
              </label>
              <label className="flex items-center">
                <input 
                  type="radio" 
                  name="quantity" 
                  value="single"
                  checked={itemQuantity === "single"}
                  onChange={() => setItemQuantity("single")}
                  className="mr-2"
                />
                Single items
              </label>
              <label className="flex items-center">
                <input 
                  type="radio" 
                  name="quantity" 
                  value="bundles"
                  checked={itemQuantity === "bundles"}
                  onChange={() => setItemQuantity("bundles")}
                  className="mr-2"
                />
                Bundles
              </label>
            </div>
          </div>

          {/* Blockchain */}
          <div className="mb-4">
            <h3 className="font-semibold mb-2">Blockchain</h3>
            <div className="space-y-2">
              <label className="flex items-center">
                <input 
                  type="radio" 
                  name="blockchain" 
                  value="diamond"
                  checked={blockchainFilter === "diamond"}
                  onChange={() => setBlockchainFilter("diamond")}
                  className="mr-2"
                />
                Diamond
              </label>
              <label className="flex items-center">
                <input 
                  type="radio" 
                  name="blockchain" 
                  value="triangle"
                  checked={blockchainFilter === "triangle"}
                  onChange={() => setBlockchainFilter("triangle")}
                  className="mr-2"
                />
                Triangle
              </label>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-between">
            <button 
              className="text-gray-600 hover:text-gray-800"
              onClick={() => {
                setStatusFilters({ buyNow: true, onAuction: false, makeOffer: false });
                setPriceRange([0, 100]);
                setItemQuantity("all");
                setBlockchainFilter("diamond");
              }}
            >
              Clear all
            </button>
            <button 
              className="bg-gray-800 text-white px-4 py-1 rounded-md hover:bg-gray-700"
              onClick={() => setIsFilterOpen(false)}
            >
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
