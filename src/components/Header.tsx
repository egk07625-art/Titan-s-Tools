"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navigationItems = [
  { label: "홈", path: "/" },
  { label: "성과 계산기", path: "/tools/performance-calculator" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* 로고 */}
          <Link href="/" className="flex items-center group space-x-3">
            {/* 교차된 망치 두 개 로고 */}
            <div className="relative w-8 h-8 md:w-10 md:h-10 flex-shrink-0">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full text-gray-900 group-hover:text-gray-700 transition-colors"
              >
                {/* 첫 번째 망치 (왼쪽 위 → 오른쪽 아래) */}
                <g transform="rotate(45 12 12)">
                  {/* 망치 머리 */}
                  <rect x="8" y="6" width="8" height="4" rx="1" fill="currentColor" />
                  {/* 망치 손잡이 */}
                  <rect x="11" y="10" width="2" height="8" rx="1" fill="currentColor" />
                </g>
                {/* 두 번째 망치 (오른쪽 위 → 왼쪽 아래) */}
                <g transform="rotate(-45 12 12)">
                  {/* 망치 머리 */}
                  <rect x="8" y="6" width="8" height="4" rx="1" fill="currentColor" />
                  {/* 망치 손잡이 */}
                  <rect x="11" y="10" width="2" height="8" rx="1" fill="currentColor" />
                </g>
              </svg>
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-900 group-hover:text-gray-700 transition-colors">
              타이탄의 도구
            </h1>
          </Link>

          {/* 데스크톱 네비게이션 */}
          <nav className="hidden md:flex space-x-2">
            {navigationItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-gray-900 text-white shadow-md"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* 모바일 메뉴 버튼 */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
            aria-label="메뉴 열기"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* 모바일 네비게이션 메뉴 */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            {navigationItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2 rounded-lg text-base font-semibold transition-all ${
                    isActive
                      ? "bg-gray-900 text-white shadow-md"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
