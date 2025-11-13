import { Product, CalculatedResult } from "@/types";

/**
 * 상품 데이터를 기반으로 마케팅 지표를 계산합니다.
 * 
 * 계산 공식:
 * - 매출 = 판매가 × 전환수
 * - 총 순수익 = (개당 순수익 × 전환수) - 광고비
 * - ROAS = 매출 / 광고비
 * - ROI = (총 순수익 / 광고비) × 100
 * 
 * @param product - 계산할 상품 데이터
 * @returns 계산된 마케팅 지표
 */
export function calculateMetrics(product: Product): CalculatedResult {
  const { 판매가, 개당순수익, 광고비, 전환수 } = product;

  // 입력값 검증: 음수 방지 및 숫자 타입 확인
  const validated판매가 = Math.max(0, Number(판매가) || 0);
  const validated개당순수익 = Math.max(0, Number(개당순수익) || 0);
  const validated광고비 = Math.max(0, Number(광고비) || 0);
  const validated전환수 = Math.max(0, Number(전환수) || 0);

  // 매출 계산
  const 매출 = validated판매가 * validated전환수;

  // 총 순수익 계산
  const 순수익 = validated개당순수익 * validated전환수 - validated광고비;

  // ROAS 계산 (광고비가 0이면 0 반환)
  const ROAS = validated광고비 > 0 ? 매출 / validated광고비 : 0;

  // ROI 계산 (광고비가 0이면 0 반환)
  const ROI = validated광고비 > 0 ? (순수익 / validated광고비) * 100 : 0;

  return {
    매출: Math.round(매출 * 100) / 100, // 소수점 2자리 반올림
    ROAS: Math.round(ROAS * 100) / 100,
    ROI: Math.round(ROI * 100) / 100,
    순수익: Math.round(순수익 * 100) / 100,
  };
}

/**
 * 여러 상품 중 순수익이 가장 높은 상품의 ID를 찾습니다.
 * 
 * @param products - 상품 배열
 * @returns 최적 상품의 ID (없으면 null)
 */
export function findOptimalProductId(products: Product[]): string | null {
  if (products.length === 0) return null;

  let max순수익 = -Infinity;
  let optimalId: string | null = null;

  products.forEach((product) => {
    const result = calculateMetrics(product);
    if (result.순수익 > max순수익) {
      max순수익 = result.순수익;
      optimalId = product.id;
    }
  });

  return optimalId;
}

/**
 * 최적 상품의 상세 정보를 반환합니다.
 * 
 * @param products - 상품 배열
 * @param results - 계산 결과 객체
 * @returns 최적 상품 정보 (없으면 null)
 */
export function getOptimalProductInfo(
  products: Product[],
  results: Record<string, CalculatedResult>
): { 상품명: string; 순수익: number; ROI: number } | null {
  const optimalId = findOptimalProductId(products);
  if (!optimalId) return null;

  const optimalProduct = products.find((p) => p.id === optimalId);
  const result = results[optimalId];
  
  if (!optimalProduct || !result) return null;

  const 상품명 = optimalProduct.상품명 || `상품 ${optimalId}`;
  
  return {
    상품명,
    순수익: result.순수익,
    ROI: result.ROI,
  };
}

