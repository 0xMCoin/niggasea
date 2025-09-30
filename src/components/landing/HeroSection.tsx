"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

// Watermelon seed component
const WatermelonSeed = ({
  top,
  left,
  rotate,
  delay,
}: {
  top: string;
  left: string;
  rotate: number;
  delay: number;
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5, delay }}
    className="absolute bg-black"
    style={{
      width: "10px",
      height: "18px",
      borderRadius: "40% 40% 100% 100%",
      transform: `rotate(${rotate}deg)`,
      top,
      left,
    }}
  />
);

export default function HeroSection() {
  // Fixed seeds to avoid hydration errors
  const fixedSeeds = [
    { top: "10%", left: "5%", rotate: 45, delay: 0.1 },
    { top: "20%", left: "15%", rotate: 90, delay: 0.2 },
    { top: "30%", left: "25%", rotate: 135, delay: 0.3 },
    { top: "40%", left: "10%", rotate: 180, delay: 0.1 },
    { top: "50%", left: "20%", rotate: 225, delay: 0.2 },
    { top: "60%", left: "5%", rotate: 270, delay: 0.3 },
    { top: "70%", left: "15%", rotate: 315, delay: 0.1 },
    { top: "80%", left: "25%", rotate: 360, delay: 0.2 },
    { top: "90%", left: "10%", rotate: 45, delay: 0.3 },
    { top: "10%", left: "75%", rotate: 90, delay: 0.1 },
    { top: "20%", left: "85%", rotate: 135, delay: 0.2 },
    { top: "30%", left: "95%", rotate: 180, delay: 0.3 },
    { top: "40%", left: "80%", rotate: 225, delay: 0.1 },
    { top: "50%", left: "90%", rotate: 270, delay: 0.2 },
    { top: "60%", left: "75%", rotate: 315, delay: 0.3 },
    { top: "70%", left: "85%", rotate: 360, delay: 0.1 },
    { top: "80%", left: "95%", rotate: 45, delay: 0.2 },
    { top: "90%", left: "80%", rotate: 90, delay: 0.3 },
    { top: "15%", left: "40%", rotate: 135, delay: 0.1 },
    { top: "25%", left: "50%", rotate: 180, delay: 0.2 },
    { top: "35%", left: "60%", rotate: 225, delay: 0.3 },
    { top: "45%", left: "40%", rotate: 270, delay: 0.1 },
    { top: "55%", left: "50%", rotate: 315, delay: 0.2 },
    { top: "65%", left: "60%", rotate: 360, delay: 0.3 },
    { top: "75%", left: "40%", rotate: 45, delay: 0.1 },
    { top: "85%", left: "50%", rotate: 90, delay: 0.2 },
    { top: "95%", left: "60%", rotate: 135, delay: 0.3 },
    { top: "5%", left: "30%", rotate: 180, delay: 0.1 },
    { top: "15%", left: "70%", rotate: 225, delay: 0.2 },
    { top: "25%", left: "30%", rotate: 270, delay: 0.3 }
  ];

  return (
    <div className="relative bg-gradient-to-b from-primary-9 to-primary-10 overflow-hidden">
      {/* Watermelon seeds */}
      <div className="absolute inset-0 z-0">
        {fixedSeeds.map((seed, i) => (
          <WatermelonSeed key={i} {...seed} />
        ))}
      </div>

      <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
        <div className="flex flex-col md:flex-row items-center">
          {/* Left content */}
          <div className="md:w-1/2 mb-10 md:mb-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                Discover, Collect & Sell{" "}
                <span className="text-neutral-3">Watermelon NFTs</span>
              </h1>
              <p className="text-xl text-white/90 mb-8 max-w-lg">
                NIGGASEA is the first and largest NFT marketplace for watermelon
                collectibles and juicy non-fungible tokens.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/explore"
                  className="bg-neutral-8 text-white px-8 py-3 rounded-full font-bold hover:bg-neutral-7 transition"
                >
                  Explore
                </Link>
                <Link
                  href="/create"
                  className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white/10 transition"
                >
                  Create
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Right content - Featured NFT */}
          <div className="md:w-1/2 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative"
            >
              {/* Watermelon shape */}
              <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden shadow-2xl">
                <Image
                  src="/images/logo.png"
                  alt="Featured NFT"
                  fill
                  className="object-cover w-full h-full p-12"
                  priority
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-neutral-8 p-4 rounded-xl shadow-lg text-white">
                <p className="font-bold">Current Bid</p>
                <p className="text-primary-9 font-bold text-xl">15.88 ETH</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
