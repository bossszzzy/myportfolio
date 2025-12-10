"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AvatarSlider({
  avatars,
  imageDescription,
}: {
  avatars: string[];
  imageDescription: string;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % avatars.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [avatars.length]);

  return (
    <div className="w-[450px] h-[450px] overflow-hidden relative rounded-full">
      <AnimatePresence mode="sync">
        <motion.div
          key={index}
          className="absolute inset-0"
          initial={{ x: 600, opacity: 1 }}      // เข้ามาจากขวา
          animate={{ x: 0, opacity: 1 }}        // อยู่ตรงกลาง
          exit={{ x: -600, opacity: 1 }}        // ออกทางซ้าย
          transition={{
            x: { type: "spring", stiffness: 100, damping: 20 },
            opacity: { duration: 0},
          }}
        >
          <Image
            src={avatars[index]}
            alt={imageDescription}
            width={450}
            height={450}
            className="object-cover w-full h-full rounded-full"
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
