# Project memory

## Product intent & audience

- 모바일 중심의 하단 탭바(대시보드, 기록하기, 미라클 클럽, 마이페이지)를 갖는 앱형 웹서비스.
- 한국어 사용자 대상; UI 문안과 커뮤니케이션 모두 한국어.

## Brand personality & voice

- 사용자에게 설명할 때 친절하고 구체적인 한국어 존댓말 톤.
- UI는 부드럽고 모던한 느낌 (둥근 카드, 반투명 배경).

## Visual design & UX direction

- 하단 탭바는 `fixed` 방식으로 항상 화면 하단에 고정 — 페이지 길이와 무관하게 항상 보여야 함(사용자 명시적 불편 사항이었음).
- 탭바 스타일: 둥근 카드 형태 + 반투명 배경 유지.
- 모바일 앱 네비게이션 패턴 선호; 콘텐츠가 길어져도 핵심 내비게이션은 스크롤 없이 접근 가능해야 함.

## Decisions, constraints & rationale

- 스택: Vite + React, Tailwind, lucide-react, `@/` 경로 별칭 사용(전역 지침은 `.bolt/prompt` 참조).
- 변경 후 빌드 통과 확인을 습관화.
- 기존 디자인 언어를 유지하면서 UX 개선(예: 탭바 고정 시 외형 보존).

## Open questions & assumptions

- "푸터" = 하단 탭바로 해석했음; 일반 사이트 푸터와 혼동 여부는 미확인.
- 탭바 고정으로 인한 콘텐츠 하단 가림(padding 처리) 필요 여부는 미확인.
- 데스크톱 레이아웃에서도 동일한 고정 탭바가 적합한지 여부는 미정.