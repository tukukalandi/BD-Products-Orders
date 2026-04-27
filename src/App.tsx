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
  FileText,
  Home,
  ChevronDown,
  Maximize2,
  Wifi,
  Bell
} from "lucide-react";

interface ProductCardProps {
  title: string;
  description: string;
  href: string;
  icon: React.ElementType;
  className: string;
  index: number;
  key?: string;
}

const ProductCard = ({ title, description, href, icon: Icon, className, index }: ProductCardProps) => {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{ y: -2, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.2)" }}
      className={`flex items-center p-4 rounded-lg text-white shadow-md transition-all h-[110px] ${className}`}
    >
      <div className="bg-white rounded-full p-4 mr-4 flex-shrink-0 shadow-inner">
        <Icon className="text-slate-700" size={32} />
      </div>
      <div className="flex flex-col text-left overflow-hidden">
        <h3 className="text-xl font-bold leading-tight truncate">{title}</h3>
        <p className="text-sm opacity-90 line-clamp-2 mt-1">{description}</p>
      </div>
    </motion.a>
  );
};

export default function App() {
  const navItems = ["Home"];

  const products = [
    {
      title: "BD Products: PPT",
      description: "Business Development Products & PO Orders Presentation",
      href: "https://bdordersppt.edgeone.app/",
      icon: Presentation,
      className: "bg-[#d32f2f]", // Red
    },
    {
      title: "Citizen Centric",
      description: "Citizen Centric Services & Public Utility Offerings",
      href: "https://drive.google.com/file/d/1DVElOPPVR7zp2ozmQLCmcOA-fyOubPIE/view?usp=sharing",
      icon: Users,
      className: "bg-[#388e3c]", // Green
    },
    {
      title: "Direct Post",
      description: "Unaddressed direct mail service for advertising",
      href: "https://drive.google.com/file/d/1B1icWf0K50kTgaK47RNdrz1zc8i5sKlT/view?usp=sharing",
      icon: Send,
      className: "bg-[#1976d2]", // Blue
    },
    {
      title: "ePayment",
      description: "Electronic payment collection and disbursement services",
      href: "https://drive.google.com/file/d/1q09ZTEXMc9wxUxvd5ywgYLjVqwyO28d8/view?usp=sharing",
      icon: CreditCard,
      className: "bg-[#ef6c00]", // Orange
    },
    {
      title: "ePost",
      description: "Send electronic messages to physical addresses",
      href: "https://drive.google.com/file/d/1cr0h-aU_h-czFnaejTedPtZUqJ0HW1-W/view?usp=sharing",
      icon: Mail,
      className: "bg-[#009688]", // Teal
    },
    {
      title: "Magazine Post",
      description: "Postal services for periodicals and magazine distribution",
      href: "https://drive.google.com/file/d/1SxjOhAeIG845KTboqUVV5JlfgglaeQb1/view?usp=sharing",
      icon: BookOpen,
      className: "bg-[#7b1fa2]", // Purple
    },
    {
      title: "Media Post",
      description: "Advertising services on postal vehicles and cards",
      href: "https://drive.google.com/file/d/14BhCH3I_QVahGLYHNMkHHBPX1DslRXJD/view?usp=sharing",
      icon: Volume2,
      className: "bg-[#d32f2f]", // Red
    },
    {
      title: "Retail Post",
      description: "Sale of various retail products through post offices",
      href: "https://drive.google.com/file/d/1PWYMwhNrmojFmGoCm-GbDE9rrxpa82pL/view?usp=sharing",
      icon: ShoppingBag,
      className: "bg-[#ef6c00]", // Orange
    },
    {
      title: "All BD Products",
      description: "Comprehensive guide to all Business Development products",
      href: "https://drive.google.com/file/d/1BMLEY5_QVVkJQ22rNUzfJyK36_MhRUjD/view",
      icon: LayoutGrid,
      className: "bg-[#1976d2]", // Blue
    },
    {
      title: "PO Order 01/2024",
      description: "Official PO Order BD/01/2024 documentation",
      href: "https://drive.google.com/file/d/17Ii0KFxbcuHeXSj5wEFsehAiS2V6erkw/view",
      icon: FileText,
      className: "bg-[#388e3c]", // Green
    },
  ];

  return (
    <div className="min-h-screen bg-[#ebebeb] flex flex-col font-sans">
      {/* Top Header - White Area */}
      <header className="bg-white py-3 px-4 flex justify-between items-center border-b border-gray-200">
        <div className="flex items-center space-x-6">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" 
            alt="Emblem of India" 
            className="h-12 w-auto"
          />
          <img 
            src="https://upload.wikimedia.org/wikipedia/en/3/32/India_Post.svg" 
            alt="India Post Logo" 
            className="h-10 w-auto"
          />
        </div>
        
        <div className="text-center flex-grow">
          <h1 className="text-3xl font-bold text-[#1c1c1c]">Business Development Products</h1>
        </div>

        <div className="flex items-center space-x-4">
          <button className="bg-[#4696d0] text-white px-4 py-1.5 rounded-full text-sm font-bold flex items-center">
            What's New?
          </button>
          <div className="flex items-center space-x-2 text-gray-600">
            <Maximize2 size={18} />
            <Wifi size={18} />
            <div className="relative">
              <Bell size={18} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">2</span>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <div className="flex items-center space-x-2">
              <span className="text-sm font-bold text-gray-700">Welcome, KALANDI CHARAN</span>
              <div className="bg-[#fdb913] text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shadow-sm">
                KC
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Nav - Yellow Bar */}
      <nav className="bg-[#fdb913] shadow-md z-10 px-4">
        <ul className="flex items-center h-12 overflow-x-auto no-scrollbar">
          {navItems.map((item, idx) => (
            <li key={idx} className="flex items-center px-4 h-full cursor-pointer hover:bg-black/5 transition-colors whitespace-nowrap border-r border-black/10 last:border-r-0">
              <span className="text-sm font-bold text-[#333]">{item}</span>
            </li>
          ))}
          <li className="flex items-center px-4 h-full cursor-pointer hover:bg-black/5 transition-colors">
            <span className="text-sm font-bold text-[#333] mr-1">Others</span>
            <ChevronDown size={14} className="text-[#333]" />
          </li>
        </ul>
      </nav>

      {/* Ticker - Red Bar */}
      <div className="bg-[#c62828] py-1 text-center">
        <p className="text-sm font-medium text-white">No news available</p>
      </div>

      {/* Section Title Bar - Grey */}
      <div className="bg-[#dee2e6] py-3 px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2 text-gray-700 text-sm font-medium group cursor-pointer hover:text-black">
          <LayoutGrid size={16} />
          <span>Favourites (Ctrl+F)</span>
        </div>
        <h2 className="text-2xl font-medium text-[#4a4a4a] absolute left-1/2 -translate-x-1/2">
          Business Development
        </h2>
        <div className="text-gray-500 text-[10px font-mono]">Office ID: 26530013</div>
      </div>

      {/* Card Grid Container */}
      <main className="flex-grow p-8 max-w-[1400px] mx-auto w-full relative">
        {/* Faded background image logic could go here, simulating with a watermark-like style */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center pointer-events-none">
          <img src="https://upload.wikimedia.org/wikipedia/en/3/32/India_Post.svg" className="w-[500px]" alt="" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
          {products.map((product, index) => (
            <ProductCard
              key={product.title}
              title={product.title}
              description={product.description}
              href={product.href}
              icon={product.icon}
              className={product.className}
              index={index}
            />
          ))}
        </div>
      </main>

      {/* Footer Title Bar */}
      <div className="bg-[#dee2e6] py-1 px-4 text-left border-t border-gray-300">
        <div className="flex items-center space-x-2 text-gray-700 text-sm font-medium">
          <FileText size={14} />
          <span>Rules/Guidelines</span>
        </div>
      </div>

      {/* Main Footer - Dark Grey */}
      <footer className="bg-[#333] py-2 px-4 text-center">
        <p className="text-sm text-white font-light">
          Designed and Developed by CEPT © Copyright Department of Posts
        </p>
      </footer>
    </div>
  );
}
