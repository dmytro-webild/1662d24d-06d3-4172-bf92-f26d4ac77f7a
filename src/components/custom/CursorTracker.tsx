import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

const IMAGES = [
  "https://storage.googleapis.com/webild/users/user_3IGXlaXlioq6ONKLHi0xZQaDXvW/uploaded-1787851748746-s56qbi7x.jpg",
  "https://storage.googleapis.com/webild/users/user_3IGXlaXlioq6ONKLHi0xZQaDXvW/uploaded-1787851748748-otvm5z74.jpg",
  "https://storage.googleapis.com/webild/users/user_3IGXlaXlioq6ONKLHi0xZQaDXvW/uploaded-1787851748748-9vipbl4z.jpg",
  "https://storage.googleapis.com/webild/users/user_3IGXlaXlioq6ONKLHi0xZQaDXvW/uploaded-1787851748749-z0epzise.jpg",
  "https://storage.googleapis.com/webild/users/user_3IGXlaXlioq6ONKLHi0xZQaDXvW/uploaded-1787851748749-1qv185zg.jpg",
];

interface ImagePop {
  id: number;
  x: number;
  y: number;
  imgSrc: string;
  rotation: number;
}

export default function CursorTracker() {
  const [items, setItems] = useState<ImagePop[]>([]);
  const lastPos = useRef<{ x: number; y: number } | null>(null);
  const imgIndex = useRef(0);
  const count = useRef(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;

      if (!lastPos.current) {
        lastPos.current = { x: clientX, y: clientY };
        return;
      }

      const dist = Math.hypot(clientX - lastPos.current.x, clientY - lastPos.current.y);

      if (dist > 75) {
        lastPos.current = { x: clientX, y: clientY };
        const id = count.current++;
        const imgSrc = IMAGES[imgIndex.current % IMAGES.length];
        imgIndex.current++;
        const rotation = (Math.random() - 0.5) * 18;

        const newItem: ImagePop = { id, x: clientX, y: clientY, imgSrc, rotation };

        setItems((prev) => [...prev.slice(-6), newItem]);

        setTimeout(() => {
          setItems((prev) => prev.filter((item) => item.id !== id));
        }, 850);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      <AnimatePresence>
        {items.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.5, x: item.x - 64, y: item.y - 80, rotate: item.rotation }}
            animate={{ opacity: 1, scale: 1, x: item.x - 64, y: item.y - 80, rotate: item.rotation }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="absolute w-32 h-40 rounded-xl overflow-hidden shadow-2xl border border-white/20 bg-black/40 backdrop-blur-sm pointer-events-none"
          >
            <img
              src={item.imgSrc}
              alt=""
              className="w-full h-full object-cover pointer-events-none"
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
