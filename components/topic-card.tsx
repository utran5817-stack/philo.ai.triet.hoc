"use client"

import { motion } from "framer-motion"

interface Topic {
  id: string
  name: string
  description: string
  color: string
  philosophers: string[]
}

export default function TopicCard({
  topic,
  isHovered,
  onExplore,
}: {
  topic: Topic
  isHovered: boolean
  onExplore: () => void
}) {
  return (
    <motion.div
      className="relative group cursor-pointer"
      whileHover={{ scale: 1.08 }}
      transition={{ duration: 0.4, type: "spring", stiffness: 300 }}
    >
      {/* Outer glow effect */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-transparent blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Main circle with enhanced gradient */}
      <div
        className={`relative w-full aspect-square rounded-full bg-gradient-to-br ${topic.color} p-1 shadow-2xl overflow-hidden`}
      >
        {/* Inner shine effect */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Content container */}
        <div className="w-full h-full rounded-full bg-gradient-to-br from-card/95 to-card/85 flex items-center justify-center backdrop-blur-sm">
          <motion.div
            className="text-center px-6 z-10"
            initial={{ opacity: 0.9 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <h3
              className="text-3xl font-bold text-accent mb-2 drop-shadow-lg"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              {topic.name}
            </h3>
          </motion.div>
        </div>
      </div>

      {/* Info card on hover */}
      <motion.div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20"
        initial={{ opacity: 0, scale: 0.8, y: 10 }}
        animate={isHovered ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.8, y: 10 }}
        transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
        pointerEvents={isHovered ? "auto" : "none"}
      >
        <div className="bg-card/95 border border-primary/50 rounded-lg p-6 w-80 shadow-2xl backdrop-blur-md">
          <h4 className="text-lg font-semibold text-accent mb-2">{topic.name}</h4>
          <p className="text-foreground/80 text-sm mb-4">{topic.description}</p>
          <button
            onClick={onExplore}
            className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            KHÁM PHÁ
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}
