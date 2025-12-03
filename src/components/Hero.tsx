import { Button } from "@/components/ui/button";
import heroImg from "../assets/hero.jpg";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="w-full pt-36 pb-20 bg-gray-50">
      <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center gap-10 px-4">
        {/* ---------------- Text Section ---------------- */}
        <motion.div
          className="flex-1 text-center md:text-left mt-6 md:mt-0"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <motion.h1
            className="text-4xl md:text-6xl font-bold leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            Build Modern Web Experiences Faster.
          </motion.h1>

          <motion.p
            className="text-gray-600 mt-4 text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            AI-powered development to help you create clean, responsive UIs.
          </motion.p>

          {/* Button Animation */}
          <motion.div
            className="mt-6 flex justify-center md:justify-center pt-3"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
          >
            <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.96 }}>
              <Button
                className="cursor-pointer bg-[#1E3A8A] hover:bg-[#1B2E70] 
                           text-white px-8 py-6 rounded-xl shadow-lg"
                size="lg"
              >
                Get Started
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* ---------------- Image Section ---------------- */}
        <motion.div
          className="flex-1"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <motion.img
            src={heroImg}
            alt="Hero"
            className="rounded-xl w-full object-cover"
            whileHover={{
              scale: 1.03,
              y: -6,
              transition: { duration: 0.3 },
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
