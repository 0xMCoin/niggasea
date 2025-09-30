"use client";

import { motion } from "framer-motion";

export default function NewsletterSection() {
  return (
    <section className="py-16 bg-primary-9 text-white relative overflow-hidden">
      {/* Watermelon seeds decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-black opacity-20" style={{ width: '8px', height: '16px', borderRadius: '40% 40% 100% 100%', transform: 'rotate(45deg)', top: '15%', left: '10%' }} />
        <div className="absolute bg-black opacity-20" style={{ width: '8px', height: '16px', borderRadius: '40% 40% 100% 100%', transform: 'rotate(90deg)', top: '35%', left: '25%' }} />
        <div className="absolute bg-black opacity-20" style={{ width: '8px', height: '16px', borderRadius: '40% 40% 100% 100%', transform: 'rotate(135deg)', top: '65%', left: '15%' }} />
        <div className="absolute bg-black opacity-20" style={{ width: '8px', height: '16px', borderRadius: '40% 40% 100% 100%', transform: 'rotate(180deg)', top: '80%', left: '30%' }} />
        <div className="absolute bg-black opacity-20" style={{ width: '8px', height: '16px', borderRadius: '40% 40% 100% 100%', transform: 'rotate(225deg)', top: '20%', left: '70%' }} />
        <div className="absolute bg-black opacity-20" style={{ width: '8px', height: '16px', borderRadius: '40% 40% 100% 100%', transform: 'rotate(270deg)', top: '50%', left: '85%' }} />
        <div className="absolute bg-black opacity-20" style={{ width: '8px', height: '16px', borderRadius: '40% 40% 100% 100%', transform: 'rotate(315deg)', top: '75%', left: '75%' }} />
        <div className="absolute bg-black opacity-20" style={{ width: '8px', height: '16px', borderRadius: '40% 40% 100% 100%', transform: 'rotate(360deg)', top: '40%', left: '60%' }} />
      </div>
      
      {/* Watermelon rind pattern at the top */}
      <div className="absolute top-0 left-0 right-0 h-4 bg-neutral-8">
        <div className="absolute inset-0 flex">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="flex-1 bg-neutral-9 mx-0.5"
              style={{ opacity: i % 2 === 0 ? 0.7 : 0 }}
            />
          ))}
        </div>
      </div>
      
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center relative z-10"
        >
          <h2 className="text-3xl font-bold mb-4">Stay in the Loop</h2>
          <p className="text-lg mb-8 text-white/90">
            Join our mailing list to stay in the loop with our newest feature releases, NFT drops, and tips and tricks
            for navigating NIGGASEA.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="Your email address"
              className="px-6 py-3 rounded-full text-gray-800 focus:outline-none flex-grow max-w-md"
            />
            <button className="bg-neutral-8 text-white px-8 py-3 rounded-full font-bold hover:bg-neutral-7 transition">
              Sign Up
            </button>
          </div>
          
          <p className="mt-4 text-sm text-white/70">
            By signing up, you agree to our Terms of Service and Privacy Policy
          </p>
        </motion.div>
      </div>
    </section>
  );
}
