/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { InfoModal } from "./InfoModal";
import { Hand, Scale, CircleDollarSign, TrendingUp, Home } from "lucide-react";
import Image from "next/image";

// Defining the Hotspot type
type Hotspot = {
  id: string;
  x: number; // percentage from left
  y: number; // percentage from top
  title: string;
  content: string;
  icon: React.ReactNode;
};

const hotspots: Hotspot[] = [
  {
    id: "hand",
    x: 45,
    y: 10,
    title: "Bàn tay vô hình",
    content: "Đại diện cho lực thị trường vô hình điều phối cung cầu. Theo Adam Smith, khi mỗi cá nhân theo đuổi lợi ích ích kỷ của mình, họ lại bị dẫn dắt bởi một 'bàn tay vô hình' để đóng góp vào lợi ích chung của xã hội mà không hề hay biết.",
    icon: <Hand className="w-6 h-6" />,
  },
  {
    id: "scale",
    x: 48,
    y: 45,
    title: "Sự cân bằng",
    content: "Thể hiện thị trường luôn xu hướng tìm về điểm cân bằng giữa Cung và Cầu. Sự mất cân đối chỉ mang tính tạm thời, giá cả sẽ tự điều chỉnh để đưa thị trường trở lại trạng thái ổn định.",
    icon: <Scale className="w-6 h-6" />,
  },
  {
    id: "supply",
    x: 35,
    y: 65,
    title: "Nguồn Cung",
    content: "Đại diện cho hoạt động sản xuất, tài nguyên, và doanh nghiệp. Khi giá cả cao do khan hiếm, sản xuất được kích thích, từ đó nguồn cung sẽ tăng lên.",
    icon: <Home className="w-6 h-6" />,
  },
  {
    id: "demand",
    x: 65,
    y: 60,
    title: "Nhu Cầu",
    content: "Đại diện cho người tiêu dùng và sức mua (tiền tệ). Khi sản phẩm dồi dào và giá giảm, nhu cầu tiêu dùng sẽ tăng theo tự nhiên.",
    icon: <CircleDollarSign className="w-6 h-6" />,
  },
  {
    id: "chart",
    x: 80,
    y: 20,
    title: "Biến động thị trường",
    content: "Biểu đồ dao động thể hiện cung-cầu và giá cả liên tục thay đổi theo thời gian dựa trên các yếu tố vi mô và vĩ mô của nền kinh tế tự do.",
    icon: <TrendingUp className="w-6 h-6" />,
  },
];

export function InteractiveImage() {
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);

  return (
    <section id="interactive-model" className="py-24 bg-background px-4 md:px-8">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-foreground">
            Khám Phá Mô Hình
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tương tác với các điểm nổi bật trên mô hình vật lý để hiểu rõ hơn về cách thức vận hành của &apos;Bàn tay vô hình&apos; trong nền kinh tế.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl border border-border/50 bg-card group">
          {/* Main Product Image Container */}
          {/* Using a relative div that maintains aspect ratio based on an assumed 4:3 image */}
          <div className="relative aspect-[4/3] w-full bg-muted overflow-hidden">
            {/* 
              We are using an un-optimized img or placeholder here.
              If the user provides public/product.jpg, next/image would be ideal:
              <Image src="/product.jpg" alt="Mô hình Bàn tay vô hình" fill className="object-cover" />
            */}
            <img 
              src="/product.jpg" 
              alt="Mô hình Bàn tay vô hình"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              onError={(e) => {
                // Fallback if image doesn't exist yet
                e.currentTarget.src = "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2070&auto=format&fit=crop";
                e.currentTarget.classList.add("opacity-50");
              }}
            />
            
            {/* Overlay gradient for better hotspot visibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent pointer-events-none" />

            {/* Hotspots */}
            {hotspots.map((spot) => (
              <HotspotMarker 
                key={spot.id}
                spot={spot}
                onClick={() => setActiveHotspot(spot)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Info Modal */}
      <InfoModal
        isOpen={!!activeHotspot}
        onClose={() => setActiveHotspot(null)}
        title={activeHotspot?.title || ""}
        content={activeHotspot?.content || ""}
        icon={activeHotspot?.icon}
      />
    </section>
  );
}

function HotspotMarker({ spot, onClick }: { spot: Hotspot; onClick: () => void }) {
  return (
    <motion.div
      className="absolute z-10 -ml-4 -mt-4 cursor-pointer"
      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.5, type: "spring" }}
    >
      <div 
        className="relative flex items-center justify-center w-8 h-8 group hot-spot"
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
      >
        {/* Pulsing rings */}
        <span className="absolute w-full h-full rounded-full bg-primary/40 animate-ping" style={{ animationDuration: "2s" }} />
        <span className="absolute w-12 h-12 rounded-full bg-primary/20 animate-pulse" style={{ animationDuration: "3s" }} />
        
        {/* Core dot */}
        <div className="relative w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/50 transition-transform group-hover:scale-110 border-2 border-white/20">
          <span className="w-1.5 h-1.5 rounded-full bg-white" />
        </div>

        {/* Hover Tooltip (Desktop) */}
        <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none mt-14 transform -translate-y-2 group-hover:translate-y-0 text-center w-32 bg-popover/90 backdrop-blur-sm text-popover-foreground text-xs font-medium py-1.5 px-3 rounded shadow-xl border border-border/50 z-20">
          {spot.title}
        </div>
      </div>
    </motion.div>
  );
}
