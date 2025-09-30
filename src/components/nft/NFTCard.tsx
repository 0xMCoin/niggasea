"use client";

import Image from "next/image";

interface NFTProps {
  nft: {
    id: string;
    title: string;
    image: string;
    price: number;
    assetId: string;
  };
}

export default function NFTCard({ nft }: NFTProps) {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm">
      <div className="relative aspect-square">
        <Image
          src={nft.image}
          alt={nft.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-3">
        <div className="flex justify-between items-center text-xs text-gray-500 mb-1">
          <span>Created by me</span>
          <span>Asset title {nft.assetId}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-bold text-blue-500">${nft.price.toFixed(2)}</span>
          <button className="text-blue-500">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 14L6.9 12.9C3.8 10.1 2 8.5 2 6.5C2 4.9 3.2 3.7 4.8 3.7C5.8 3.7 6.8 4.2 7.3 5C7.8 4.2 8.8 3.7 9.8 3.7C11.4 3.7 12.6 4.9 12.6 6.5C12.6 8.5 10.8 10.1 7.7 12.9L8 14Z" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
