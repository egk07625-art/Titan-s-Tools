// 도구 메타데이터 타입 정의
export interface ToolMetadata {
  id: string;
  name: string;
  path: string;
  description: string;
  icon?: string;
}

// 네비게이션 항목 타입
export interface NavigationItem {
  label: string;
  path: string;
}

