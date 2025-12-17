"use client"; // 👈 [중요] 이 줄이 반드시 파일 맨 첫 줄에 있어야 에러가 안 납니다!

import Link from "next/link";
import { usePathname } from "next/navigation"; // 현재 주소를 가져오는 훅
import { ArrowRight } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname(); // 현재 페이지 경로 (예: "/services")

  // 메뉴 리스트 정의
  const navItems = [
    { name: "Story", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Product", href: "/product" },
    { name: "Resources", href: "/resources" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#FAFAFA]/90 backdrop-blur-sm border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* 로고 */}
        <Link href="/" className="font-serif text-2xl font-bold tracking-tighter">
          K-OPS.
        </Link>

        {/* 메뉴 링크 (자동 활성화 처리) */}
        <div className="hidden md:flex space-x-10 text-xs font-medium tracking-widest uppercase">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`transition-colors duration-200 ${
                  isActive
                    ? "text-black font-bold"     // 활성화: 검정색 + 볼드
                    : "text-zinc-500 hover:text-black" // 비활성: 회색 + 호버 시 검정
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* 우측 버튼 */}
        <Link 
          href="mailto:hello@k-ops.com"
          className="hidden md:flex items-center gap-2 bg-black text-white px-5 py-2 text-xs font-medium hover:bg-zinc-800 transition-all"
        >
          Start Project <ArrowRight className="w-3 h-3" />
        </Link>

      </div>
    </nav>
  );
}