import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export const LayoutGrid = ({
  cards,
  onCardClick
}) => {
  return (
    <div
      className="w-full min-h-[400px] py-10 grid grid-cols-1 md:grid-cols-3 max-w-7xl mx-auto gap-4">
      {cards.map((card, i) => (
        <div key={i} className={cn(card.className, "min-h-[300px] md:min-h-[400px]")}>
          <motion.div
            onClick={() => onCardClick?.(card)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="relative overflow-hidden bg-white dark:bg-neutral-900 rounded-xl h-full w-full min-h-[300px] md:min-h-[400px] cursor-pointer group"
          >
            {/* Image */}
            <img
              src={card.thumbnail}
              alt={card.title || "Gallery image"}
              className="object-cover object-center absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-110"
            />

            {/* Gradient Overlay on Hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Category Badge */}
            {card.category && (
              <div className="absolute top-3 left-3 bg-white/90 dark:bg-black/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-semibold text-primary z-20">
                {card.category}
              </div>
            )}

            {/* Hover Content */}
            <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20">
              {card.hoverContent}
            </div>
          </motion.div>
        </div>
      ))}
    </div>
  );
};
