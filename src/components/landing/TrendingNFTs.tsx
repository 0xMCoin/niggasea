"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";

// Watermelon seed component for decoration
const WatermelonSeed = ({
  top,
  left,
  size = "small",
  rotate = 0,
}: {
  top: string;
  left: string;
  size?: "small" | "large";
  rotate?: number;
}) => {
  const width = size === "small" ? 4 : 6;
  const height = size === "small" ? 7 : 10;

  return (
    <div
      className="absolute bg-black"
      style={{
        width: `${width}px`,
        height: `${height}px`,
        borderRadius: "40% 40% 100% 100%",
        top,
        left,
        transform: `rotate(${rotate}deg)`,
      }}
    />
  );
};

const categories = ["All", "Slices", "Seeds", "Juice", "Summer"];

const nfts = [
  {
    id: 1,
    name: "Watermelon Slice #1",
    image: "/nfts/nft_base.png",
    price: 15.88,
    creator: "MelonArtist",
    likes: 24,
    category: "Slices",
  },
  {
    id: 2,
    name: "Juicy Melon",
    image: "/nfts/nft_boy.png",
    price: 12.5,
    creator: "WatermelonDAO",
    likes: 18,
    category: "Juice",
  },
  {
    id: 3,
    name: "Summer Delight",
    image: "/nfts/nft_lula.png",
    price: 8.2,
    creator: "FruitNFT",
    likes: 32,
    category: "Summer",
  },
  {
    id: 4,
    name: "Seed Collection",
    image: "/nfts/nft_okl.png",
    price: 5.5,
    creator: "MelonSeeds",
    likes: 15,
    category: "Seeds",
  },
  {
    id: 5,
    name: "Watermelon Party",
    image: "/nfts/nft_fatnigga.jpg",
    price: 9.75,
    creator: "SummerVibes",
    likes: 27,
    category: "Summer",
  },
];

export default function TrendingNFTs() {
  const [activeCategory, setActiveCategory] = useState("All");

  // Use fixed positions for seeds to avoid hydration errors
  const fixedSeeds = [
    { top: "15%", left: "10%", size: "small", rotate: 45 },
    { top: "25%", left: "20%", size: "large", rotate: 90 },
    { top: "35%", left: "15%", size: "small", rotate: 120 },
    { top: "45%", left: "25%", size: "large", rotate: 180 },
    { top: "55%", left: "10%", size: "small", rotate: 220 },
    { top: "65%", left: "20%", size: "large", rotate: 270 },
    { top: "75%", left: "15%", size: "small", rotate: 300 },
    { top: "85%", left: "25%", size: "large", rotate: 330 },
    { top: "15%", left: "80%", size: "small", rotate: 45 },
    { top: "25%", left: "90%", size: "large", rotate: 90 },
    { top: "35%", left: "85%", size: "small", rotate: 120 },
    { top: "45%", left: "75%", size: "large", rotate: 180 },
    { top: "55%", left: "80%", size: "small", rotate: 220 },
    { top: "65%", left: "90%", size: "large", rotate: 270 },
    { top: "75%", left: "85%", size: "small", rotate: 300 },
  ];

  const filteredNFTs =
    activeCategory === "All"
      ? nfts
      : nfts.filter((nft) => nft.category === activeCategory);

  return (
    <section className="py-16 bg-primary-1 relative">
      {/* Scattered watermelon seeds decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {fixedSeeds.map((seed, i) => (
          <WatermelonSeed
            key={i}
            top={seed.top}
            left={seed.left}
            size={seed.size as "small" | "large"}
            rotate={seed.rotate}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-3xl font-bold mb-8 text-center flex items-center justify-center">
          <span className="w-8 h-8 rounded-full bg-primary-9 mr-3 relative inline-flex items-center justify-center">
            <WatermelonSeed top="30%" left="40%" rotate={30} />
            <WatermelonSeed top="60%" left="50%" rotate={-20} />
          </span>
          Trending Watermelon NFTs
        </h2>

        {/* Category Tabs */}
        <div className="flex justify-center mb-10 overflow-x-auto">
          <div className="flex space-x-2 p-1 bg-white rounded-full shadow-md">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full transition ${
                  activeCategory === category
                    ? "bg-primary-9 text-white"
                    : "bg-transparent text-gray-600 hover:bg-neutral-3"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* NFT Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredNFTs.map((nft, index) => (
            <motion.div
              key={nft.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition border-2 border-neutral-4 group"
            >
              {/* Watermelon rind style top border */}
              <div className="h-2 bg-neutral-8 relative">
                <div className="absolute inset-0 flex">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-neutral-9 mx-0.5"
                      style={{ opacity: i % 2 === 0 ? 0.7 : 0 }}
                    />
                  ))}
                </div>
              </div>

              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={nft.image}
                  alt={nft.name}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
                {/* Red transparent gradient overlay to give watermelon tone */}
                <div className="absolute inset-0 bg-gradient-to-b from-primary-9/10 to-transparent" />

                {/* Decorative seeds on the image */}
                <div className="absolute inset-0 opacity-30">
                  <WatermelonSeed
                    top="20%"
                    left="20%"
                    size="small"
                    rotate={45}
                  />
                  <WatermelonSeed
                    top="40%"
                    left="60%"
                    size="large"
                    rotate={90}
                  />
                  <WatermelonSeed
                    top="60%"
                    left="30%"
                    size="small"
                    rotate={135}
                  />
                  <WatermelonSeed
                    top="70%"
                    left="70%"
                    size="large"
                    rotate={180}
                  />
                  <WatermelonSeed
                    top="30%"
                    left="80%"
                    size="small"
                    rotate={225}
                  />
                </div>
              </div>

              <div className="p-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold text-primary-9">{nft.name}</h3>
                  <div className="flex items-center text-primary-9">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="mr-1"
                    >
                      <path
                        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                        fill="currentColor"
                      />
                    </svg>
                    {nft.likes}
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-3">by {nft.creator}</p>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-primary-9">
                    ${nft.price.toFixed(2)}
                  </span>
                  <button className="bg-primary-9 text-white px-4 py-1.5 rounded-full hover:bg-primary-8 transition flex items-center">
                    <span className="mr-1">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M3 6h18M3 12h18M3 18h12"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    Buy now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <button className="bg-transparent border-2 border-primary-9 text-primary-9 px-8 py-3 rounded-full font-semibold hover:bg-primary-9 hover:text-white transition">
            View more Watermelon NFTs
          </button>
        </div>
      </div>
    </section>
  );
}
