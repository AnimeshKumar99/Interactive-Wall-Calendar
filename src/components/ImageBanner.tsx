"use client";

import { motion } from "framer-motion";

export function ImageBanner({ currentMonth }: { currentMonth: Date }) {
  const imageId = currentMonth.getMonth() % 12;
  const images = [
    "https://images.unsplash.com/photo-1542224566-6e85f2e6772f?q=80&w=2500&auto=format&fit=crop", // Jan
    "https://images.unsplash.com/photo-1469521669194-bce0f421f103?q=80&w=2500&auto=format&fit=crop", // Feb
    "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?q=80&w=2500&auto=format&fit=crop", // Mar
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2500&auto=format&fit=crop", // Apr
    "https://images.unsplash.com/photo-1433086966358-54859d0ed716?q=80&w=2500&auto=format&fit=crop", // May
    "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=2500&auto=format&fit=crop", // Jun
    "https://images.unsplash.com/photo-1506744012022-811c7da8aa8d?q=80&w=2500&auto=format&fit=crop", // Jul
    "https://images.unsplash.com/photo-1444464666168-49b626f8fc6a?q=80&w=2500&auto=format&fit=crop", // Aug
    "https://images.unsplash.com/photo-1476820865390-c52aeafa985d?q=80&w=2500&auto=format&fit=crop", // Sep
    "https://images.unsplash.com/photo-1517700877992-cc08f4cbab73?q=80&w=2500&auto=format&fit=crop", // Oct
    "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?q=80&w=2500&auto=format&fit=crop", // Nov
    "https://images.unsplash.com/photo-1477322524744-0eece9e79f40?q=80&w=2500&auto=format&fit=crop", // Dec
  ];

  return (
    <div className="relative w-full h-full min-h-[250px] sm:min-h-[300px] overflow-hidden rounded-t-[2.5rem] md:rounded-l-[2.5rem] md:rounded-tr-none shadow-inner">
      <motion.img
        key={imageId}
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        src={images[imageId]}
        alt="Calendar hero"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-stone-900/10 to-transparent md:bg-gradient-to-r" />
      
      {/* Visual wire/binding effect */}
      <div className="absolute top-0 left-0 right-0 h-4 flex justify-around px-10 md:hidden">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="w-2 h-6 bg-stone-300 rounded-full shadow-sm -mt-2 border border-stone-400" />
        ))}
      </div>
    </div>
  );
}
