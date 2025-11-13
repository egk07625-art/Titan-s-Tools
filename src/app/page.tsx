import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "홈 - 마케팅 도구",
  description: "다양한 마케팅 도구 모음",
};

const tools = [
  {
    id: "performance-calculator",
    name: "성과 계산기",
    path: "/tools/performance-calculator",
    description: "상품의 판매가, 개당 순수익, 광고비, 전환수를 입력하여 매출, ROAS, ROI, 순수익을 자동으로 계산하고 여러 상품을 비교할 수 있는 도구입니다.",
    icon: "📊",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen py-8 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 헤더 섹션 */}
        <div className="text-center mb-12">
          <p className="text-lg md:text-xl text-gray-600 font-medium">
            다양한 마케팅 도구를 활용하여 비즈니스 성과를 향상시키세요
          </p>
        </div>

        {/* 도구 목록 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <Link
              key={tool.id}
              href={tool.path}
              className="group bg-white rounded-xl shadow-md p-6 hover:shadow-xl hover:scale-105 transition-all duration-300 border border-gray-200"
            >
              <div className="flex items-start mb-4">
                <span className="text-5xl mr-4 group-hover:scale-110 transition-transform">{tool.icon}</span>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors">
                    {tool.name}
                  </h2>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {tool.description}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-center bg-gray-900 hover:bg-gray-800 text-white font-semibold px-4 py-2 rounded-lg transition-all">
                사용하기
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
