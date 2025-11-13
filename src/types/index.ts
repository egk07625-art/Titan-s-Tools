// 상품 입력 데이터 타입
export interface Product {
  id: string;
  상품명?: string;
  판매가: number;
  개당순수익: number;
  광고비: number;
  전환수: number;
}

// 계산 결과 타입
export interface CalculatedResult {
  매출: number;
  ROAS: number;
  ROI: number;
  순수익: number;
}

// 상품과 계산 결과를 함께 포함하는 타입
export interface ProductWithResult extends Product {
  result?: CalculatedResult;
  isOptimal?: boolean;
}

