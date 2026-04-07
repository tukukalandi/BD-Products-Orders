/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { 
  Presentation, 
  Users, 
  Send, 
  CreditCard, 
  Mail, 
  BookOpen, 
  Volume2, 
  ShoppingBag, 
  LayoutGrid,
  FileText
} from "lucide-react";

interface ProductCardProps {
  title: string;
  href: string;
  icon: React.ElementType;
  gradient: string;
  index: number;
  key?: string;
}

const ProductCard = ({ title, href, icon: Icon, gradient, index }: ProductCardProps) => {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
      whileHover={{ 
        rotateY: 15, 
        scale: 1.03,
        z: 50,
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.2)"
      }}
      className={`relative flex items-center p-6 rounded-xl text-white shadow-lg transition-all duration-300 overflow-hidden group perspective-1000 ${gradient}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="flex items-center gap-5" style={{ transform: "translateZ(30px)" }}>
        <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm group-hover:bg-white/30 transition-colors">
          <Icon size={32} strokeWidth={2} />
        </div>
        <span className="text-lg font-semibold leading-tight text-left">
          {title}
        </span>
      </div>
      
      {/* Subtle background pattern */}
      <div className="absolute top-0 right-0 -mr-4 -mt-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Icon size={120} />
      </div>
    </motion.a>
  );
};

export default function App() {
  const products = [
    {
      title: "BD Products: PO Orders PPT",
      href: "https://bdordersppt.edgeone.app/",
      icon: Presentation,
      gradient: "bg-gradient-to-br from-[#FF6F61] to-[#DE4B3B]",
    },
    {
      title: "Citizen Centric Services",
      href: "https://drive.google.com/file/d/1DVElOPPVR7zp2ozmQLCmcOA-fyOubPIE/view?usp=sharing",
      icon: Users,
      gradient: "bg-gradient-to-br from-[#8BC34A] to-[#689F38]",
    },
    {
      title: "Direct Post",
      href: "https://drive.google.com/file/d/1B1icWf0K50kTgaK47RNdrz1zc8i5sKlT/view?usp=sharing",
      icon: Send,
      gradient: "bg-gradient-to-br from-[#FFD54F] to-[#FFC107]",
    },
    {
      title: "ePayment",
      href: "https://drive.google.com/file/d/1q09ZTEXMc9wxUxvd5ywgYLjVqwyO28d8/view?usp=sharing",
      icon: CreditCard,
      gradient: "bg-gradient-to-br from-[#7E57C2] to-[#5E35B1]",
    },
    {
      title: "ePost",
      href: "https://drive.google.com/file/d/1cr0h-aU_h-czFnaejTedPtZUqJ0HW1-W/view?usp=sharing",
      icon: Mail,
      gradient: "bg-gradient-to-br from-[#00ACC1] to-[#00838F]",
    },
    {
      title: "Magazine Post",
      href: "https://drive.google.com/file/d/1SxjOhAeIG845KTboqUVV5JlfgglaeQb1/view?usp=sharing",
      icon: BookOpen,
      gradient: "bg-gradient-to-br from-[#D4E157] to-[#C0CA33]",
    },
    {
      title: "Media Post",
      href: "https://drive.google.com/file/d/14BhCH3I_QVahGLYHNMkHHBPX1DslRXJD/view?usp=sharing",
      icon: Volume2,
      gradient: "bg-gradient-to-br from-[#EF9A9A] to-[#E57373]",
    },
    {
      title: "Retail Post",
      href: "https://drive.google.com/file/d/1PWYMwhNrmojFmGoCm-GbDE9rrxpa82pL/view?usp=sharing",
      icon: ShoppingBag,
      gradient: "bg-gradient-to-br from-[#FF8A65] to-[#FF7043]",
    },
    {
      title: "All BD Products",
      href: "https://drive.google.com/file/d/1BMLEY5_QVVkJQ22rNUzfJyK36_MhRUjD/view",
      icon: LayoutGrid,
      gradient: "bg-gradient-to-br from-[#42a5f5] to-[#1e88e5]",
    },
    {
      title: "PO Order BD/01/2024",
      href: "https://drive.google.com/file/d/17Ii0KFxbcuHeXSj5wEFsehAiS2V6erkw/view",
      icon: FileText,
      gradient: "bg-gradient-to-br from-[#a1887f] to-[#795548]",
    },
  ];

  return (
    <div className="min-h-screen bg-[#fefae0] flex flex-col font-sans selection:bg-orange-200">
      {/* Top Banner */}
      <header className="w-full bg-[#343a40] text-white py-12 px-4 text-center shadow-xl relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-3">
            Business Development Products
          </h1>
          <p className="text-xl md:text-2xl font-light opacity-80">
            Dhenkanal Postal Division • PO Orders : PPT
          </p>
        </motion.div>
        
        {/* Decorative Orange Line */}
        <div className="absolute bottom-0 left-0 w-full h-2 bg-[#fd7e14]" />
        
        {/* Subtle background texture/pattern */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]" />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.map((product, index) => (
            <ProductCard
              key={product.title}
              title={product.title}
              href={product.href}
              icon={product.icon}
              gradient={product.gradient}
              index={index}
            />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-8 px-4 text-center text-[#343a40]/60 text-sm border-t border-[#faedcd]">
        <p>© {new Date().getFullYear()} Dhenkanal Postal Division. All rights reserved.</p>
      </footer>
    </div>
  );
}
