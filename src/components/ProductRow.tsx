"use client";

import { useState, useEffect } from "react";
import { Product, CalculatedResult } from "@/types";

interface ProductRowProps {
  product: Product;
  result?: CalculatedResult;
  isOptimal?: boolean;
  onUpdate: (id: string, field: keyof Product, value: number | string) => void;
  onDelete: (id: string) => void;
}

export default function ProductRow({
  product,
  result,
  isOptimal = false,
  onUpdate,
  onDelete,
}: ProductRowProps) {
  // 로컬 상태로 포맷된 값 관리
  const [formattedValues, setFormattedValues] = useState({
    판매가: "",
    개당순수익: "",
    광고비: "",
    전환수: "",
  });

  // product 값이 변경될 때 포맷팅 업데이트
  useEffect(() => {
    setFormattedValues({
      판매가: product.판매가 ? product.판매가.toLocaleString("ko-KR") : "",
      개당순수익: product.개당순수익 ? product.개당순수익.toLocaleString("ko-KR") : "",
      광고비: product.광고비 ? product.광고비.toLocaleString("ko-KR") : "",
      전환수: product.전환수 ? product.전환수.toLocaleString("ko-KR") : "",
    });
  }, [product]);

  // 콤마 제거하고 숫자만 추출하는 함수
  const parseNumber = (value: string): number => {
    const cleaned = value.replace(/,/g, "").replace(/[^0-9.]/g, "");
    return parseFloat(cleaned) || 0;
  };

  const handleNumberInput = (
    field: "판매가" | "개당순수익" | "광고비" | "전환수",
    value: string
  ) => {
    // 숫자와 소수점만 허용 (전환수는 정수만)
    const cleaned = field === "전환수" 
      ? value.replace(/[^0-9]/g, "")
      : value.replace(/[^0-9.]/g, "");
    
    // 로컬 상태 업데이트 (입력 중 콤마 표시)
    const numValue = parseNumber(cleaned);
    
    if (cleaned === "" || cleaned === ".") {
      // 입력 중이거나 소수점만 입력한 경우
      setFormattedValues(prev => ({
        ...prev,
        [field]: cleaned
      }));
      onUpdate(product.id, field, 0);
    } else if (numValue >= 0) {
      // 숫자가 입력된 경우 콤마 추가
      setFormattedValues(prev => ({
        ...prev,
        [field]: numValue.toLocaleString("ko-KR")
      }));
      onUpdate(product.id, field, numValue);
    }
  };

  const rowClassName = isOptimal
    ? "bg-yellow-50 border-2 border-yellow-400 shadow-md"
    : "bg-white hover:bg-gray-50 border-b border-gray-200";

  const inputClassName = isOptimal
    ? "w-full px-3 py-2 border-2 border-yellow-400 rounded-lg bg-white text-gray-900 text-center font-medium focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
    : "w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 text-center focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-gray-500 transition-all hover:bg-gray-50";

  return (
    <tr className={`${rowClassName} transition-all duration-200`}>
      <td className="px-4 py-3 text-center">
        <input
          type="text"
          value={product.상품명 || ""}
          onChange={(e) => onUpdate(product.id, "상품명", e.target.value)}
          className={inputClassName}
          placeholder="상품명"
        />
      </td>
      <td className="px-4 py-3 text-center">
        <input
          type="text"
          value={formattedValues.판매가}
          onChange={(e) => handleNumberInput("판매가", e.target.value)}
          className={inputClassName}
          placeholder="0"
        />
      </td>
      <td className="px-4 py-3 text-center">
        <input
          type="text"
          value={formattedValues.개당순수익}
          onChange={(e) => handleNumberInput("개당순수익", e.target.value)}
          className={inputClassName}
          placeholder="0"
        />
      </td>
      <td className="px-4 py-3 text-center">
        <input
          type="text"
          value={formattedValues.광고비}
          onChange={(e) => handleNumberInput("광고비", e.target.value)}
          className={inputClassName}
          placeholder="0"
        />
      </td>
      <td className="px-4 py-3 text-center">
        <input
          type="text"
          value={formattedValues.전환수}
          onChange={(e) => handleNumberInput("전환수", e.target.value)}
          className={inputClassName}
          placeholder="0"
        />
      </td>
      <td className="px-4 py-3 text-center text-gray-800 font-medium">
        {result ? result.매출.toLocaleString() : "-"}
      </td>
      <td className="px-4 py-3 text-center text-gray-800 font-medium">
        {result ? `${(result.ROAS * 100).toFixed(2)}%` : "-"}
      </td>
      <td className="px-4 py-3 text-center text-gray-800 font-medium">
        {result ? `${result.ROI.toFixed(2)}%` : "-"}
      </td>
      <td className={`px-4 py-3 text-center font-bold text-lg ${
        result && result.순수익 > 0 
          ? "text-green-600" 
          : result && result.순수익 < 0
          ? "text-red-600"
          : "text-gray-700"
      }`}>
        {result ? result.순수익.toLocaleString() : "-"}
      </td>
      <td className="px-4 py-3 text-center">
        <button
          onClick={() => onDelete(product.id)}
          className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-lg transition-all duration-200 font-semibold shadow-md hover:shadow-lg hover:scale-105 flex items-center justify-center mx-auto"
          aria-label="행 삭제"
          title="삭제"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </td>
    </tr>
  );
}
