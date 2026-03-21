"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content: string;
  icon?: React.ReactNode;
}

export function InfoModal({ isOpen, onClose, title, content, icon }: InfoModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm"
          />
          
          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="w-full max-w-md bg-card text-card-foreground border border-border shadow-2xl rounded-xl p-6 pointer-events-auto overflow-hidden relative"
            >
              {/* Decorative top gradient */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent" />
              
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-1 rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="flex items-start gap-4 mb-4 mt-2">
                {icon && (
                  <div className="p-3 bg-primary/10 text-primary rounded-lg shrink-0">
                    {icon}
                  </div>
                )}
                <div>
                  <h3 className="text-xl font-semibold">{title}</h3>
                </div>
              </div>
              
              <div className="text-muted-foreground leading-relaxed">
                {content}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
