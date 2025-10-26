"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"

export default function ChatBubble({ isInline = false }: { isInline?: boolean }) {
  const [isOpen, setIsOpen] = useState(false)

  if (isInline) {
    return (
      <motion.div
        className="w-full p-8 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg border border-primary/30"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-2xl font-bold text-accent mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
          Đặt Câu Hỏi Thêm
        </h2>
        <p className="text-foreground/80 mb-6">Bạn đã hiểu sơ lược. Giờ hãy hỏi sâu hơn.</p>
        <button
          onClick={() => setIsOpen(true)}
          className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
        >
          Bắt Đầu Đối Thoại
        </button>

        <AnimatePresence>
          {isOpen && (
            <>
              <motion.div
                className="fixed inset-0 z-40 bg-black/50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpen(false)}
              />
              <motion.div
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
                onClick={(e) => e.stopPropagation()}
              >
                <motion.div
                  className="w-full max-w-2xl h-[600px] bg-card border border-border rounded-lg shadow-2xl flex flex-col overflow-hidden"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ type: "spring", damping: 20, stiffness: 300 }}
                >
                  <div className="flex items-center justify-between p-4 border-b border-border bg-gradient-to-r from-primary/10 to-accent/10">
                    <h3 className="font-semibold text-accent">Đặt câu hỏi thêm về chủ đề này?</h3>
                    <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-muted rounded transition-colors">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <iframe
                      src="https://cdn.botpress.cloud/webchat/v3.3/shareable.html?configUrl=https://files.bpcontent.cloud/2025/10/24/06/20251024060157-VU0NNAH7.json"
                      style={{
                        border: "none",
                        width: "100%",
                        height: "100%",
                      }}
                      allow="microphone"
                    />
                  </div>
                </motion.div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.div>
    )
  }

  return null
}
