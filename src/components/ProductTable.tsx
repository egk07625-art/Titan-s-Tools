"use client";

import { useState } from "react";
import { Product, CalculatedResult } from "@/types";
import { calculateMetrics, findOptimalProductId, getOptimalProductInfo } from "@/utils/calculations";
import ProductRow from "./ProductRow";

export default function ProductTable() {
  const [products, setProducts] = useState<Product[]>([
    {
      id: "1",
      상품명: "상품 1",
      판매가: 0,
      개당순수익: 0,
      광고비: 0,
      전환수: 0,
    },
  ]);
  const [results, setResults] = useState<Record<string, CalculatedResult>>({});
  const [optimalId, setOptimalId] = useState<string | null>(null);

  const handleCalculate = () => {
    console.log("계산하기 버튼 클릭됨");
    const newResults: Record<string, CalculatedResult> = {};
    
    products.forEach((product) => {
      const result = calculateMetrics(product);
      newResults[product.id] = result;
      console.log(`상품 ${product.id} 계산 결과:`, result);
    });

    setResults(newResults);

    const optimal = findOptimalProductId(products);
    setOptimalId(optimal);
    console.log("최적 상품 ID:", optimal);
  };

  const handleAddRow = () => {
    const newId = Date.now().toString();
    const newProduct: Product = {
      id: newId,
      상품명: `상품 ${products.length + 1}`,
      판매가: 0,
      개당순수익: 0,
      광고비: 0,
      전환수: 0,
    };
    setProducts([...products, newProduct]);
    console.log("행 추가됨:", newId);
  };

  const handleUpdate = (id: string, field: keyof Product, value: number | string) => {
    setProducts(
      products.map((product) =>
        product.id === id ? { ...product, [field]: value } : product
      )
    );
    console.log(`상품 ${id} 업데이트: ${field} = ${value}`);
  };

  const handleDelete = (id: string) => {
    if (products.length > 1) {
      setProducts(products.filter((product) => product.id !== id));
      const newResults = { ...results };
      delete newResults[id];
      setResults(newResults);
      console.log("행 삭제됨:", id);
    } else {
      alert("최소 하나의 행은 유지해야 합니다.");
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-4 md:p-6">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
        <div className="p-4 md:p-6 border-b border-gray-200 bg-gray-50">
          <h1 className="text-2xl md:text-3xl font-bold mb-2 text-gray-900">
            마케팅 성과 계산 도구
          </h1>
          <p className="text-gray-600 text-sm md:text-base">
            상품의 판매가, 개당 순수익, 광고비, 전환수를 입력하고 계산하기 버튼을 클릭하세요.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-900 text-white">
                <th className="px-4 py-4 text-center text-sm font-bold">
                  상품명
                </th>
                <th className="px-4 py-4 text-center text-sm font-bold">
                  판매가
                </th>
                <th className="px-4 py-4 text-center text-sm font-bold">
                  개당 순수익
                </th>
                <th className="px-4 py-4 text-center text-sm font-bold">
                  광고비
                </th>
                <th className="px-4 py-4 text-center text-sm font-bold">
                  전환수
                </th>
                <th className="px-4 py-4 text-center text-sm font-bold">
                  매출
                </th>
                <th className="px-4 py-4 text-center text-sm font-bold">
                  ROAS (%)
                </th>
                <th className="px-4 py-4 text-center text-sm font-bold">
                  ROI (%)
                </th>
                <th className="px-4 py-4 text-center text-sm font-bold">
                  순수익
                </th>
                <th className="px-4 py-4 text-center text-sm font-bold">
                  삭제
                </th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <ProductRow
                  key={product.id}
                  product={product}
                  result={results[product.id]}
                  isOptimal={optimalId === product.id}
                  onUpdate={handleUpdate}
                  onDelete={handleDelete}
                />
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 md:p-6 border-t border-gray-200 bg-gray-50 flex flex-col sm:flex-row gap-3 justify-between items-center">
          <button
            onClick={handleAddRow}
            className="px-6 py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-lg transition-all duration-200 font-semibold shadow-md hover:shadow-lg hover:scale-105 w-full sm:w-auto"
          >
            행 추가
          </button>
          <button
            onClick={handleCalculate}
            className="px-6 py-3 bg-black hover:bg-gray-900 text-white rounded-lg transition-all duration-200 font-semibold shadow-md hover:shadow-lg hover:scale-105 w-full sm:w-auto"
          >
            계산하기
          </button>
        </div>

        {optimalId && (
          <>
            <div className="p-4 md:p-6 bg-yellow-50 border-t border-yellow-200">
              <p className="text-sm md:text-base text-gray-800 font-medium">
                <span className="font-bold text-yellow-700">
                  ✨ 최적의 광고 성과:
                </span>{" "}
                순수익이 가장 높은 상품이 하이라이트되었습니다.
              </p>
            </div>
            {(() => {
              const optimalInfo = getOptimalProductInfo(products, results);
              if (!optimalInfo) return null;
              
              return (
                <div className="p-4 md:p-6 bg-gray-50 border-t border-gray-200">
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3">
                    📊 결과 해석
                  </h3>
                  <p className="text-base md:text-lg text-gray-800 font-medium">
                    <span className="font-bold text-gray-900">
                      {optimalInfo.상품명}
                    </span>
                    이(가){" "}
                    <span className="font-bold text-green-600 text-lg">
                      {optimalInfo.순수익.toLocaleString()}원
                    </span>
                    의 순수익(ROI:{" "}
                    <span className="font-bold text-green-600 text-lg">
                      {optimalInfo.ROI.toFixed(2)}%
                    </span>
                    )으로 가장 성과가 좋습니다. 🎉
                  </p>
                </div>
              );
            })()}
          </>
        )}
      </div>
    </div>
  );
}
