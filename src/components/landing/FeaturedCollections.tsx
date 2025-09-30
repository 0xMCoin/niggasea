"use client";

import Image from "next/image";
import Link from "next/link";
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

const collections = [
  {
    id: 1,
    name: "Watermelon Slices",
    creator: "NIGGASEA",
    image: "/nfts/nft_base.png",
    items: 237,
    floorPrice: 1.99,
  },
  {
    id: 2,
    name: "Juicy Collection",
    creator: "MelonArtist ",
    image: "/nfts/nft_boy.png",
    items: 156,
    floorPrice: 2.5,
  },
  {
    id: 3,
    name: "Summer Fruits",
    creator: "FruitFan",
    image: "/nfts/nft_lula.png",
    items: 89,
    floorPrice: 0.8,
  },
];

export default function FeaturedCollections() {
  return (
    <section className="py-16 bg-neutral-1 relative">
      {/* Decorative seeds */}
      <WatermelonSeed top="10%" left="5%" size="large" rotate={30} />
      <WatermelonSeed top="15%" left="20%" size="small" rotate={-15} />
      <WatermelonSeed top="80%" left="8%" size="small" rotate={45} />
      <WatermelonSeed top="70%" left="95%" size="large" rotate={-30} />
      <WatermelonSeed top="20%" left="90%" size="small" rotate={15} />
      <WatermelonSeed top="50%" left="95%" size="small" rotate={60} />

      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-bold text-neutral-12 flex items-center">
            <span className="w-6 h-6 rounded-full bg-primary-9 mr-3 relative">
              <WatermelonSeed top="30%" left="30%" rotate={30} />
              <WatermelonSeed top="60%" left="50%" rotate={-20} />
            </span>
            Featured Collections
          </h2>
          <Link
            href="/collections"
            className="text-primary-9 font-semibold hover:text-primary-8 transition"
          >
            View all
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition border-2 border-neutral-4"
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

              <div className="relative h-48">
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  className="object-cover"
                />
                {/* Red transparent gradient overlay to give watermelon tone */}
                <div className="absolute inset-0 bg-primary-9/10" />
              </div>

              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-primary-9 rounded-full flex items-center justify-center text-white font-bold relative">
                    {collection.name.charAt(0)}
                    {/* Seeds inside the circle */}
                    <WatermelonSeed top="30%" left="30%" rotate={30} />
                    <WatermelonSeed top="60%" left="60%" rotate={-20} />
                  </div>
                  <div className="ml-3">
                    <h3 className="font-bold text-primary-9">{collection.name}</h3>
                    <p className="text-sm text-gray-600">
                      by {collection.creator}
                    </p>
                  </div>
                </div>

                <div className="flex justify-between text-sm">
                  <div>
                    <p className="text-gray-600">Items</p>
                    <p className="font-bold text-primary-9">{collection.items}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Floor Price</p>
                    <p className="font-bold text-primary-9">${collection.floorPrice}</p>
                  </div>
                  <Link
                    href={`/collection/${collection.id}`}
                    className="bg-primary-9 text-white px-4 py-2 rounded-full hover:bg-primary-8 transition"
                  >
                    View
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
