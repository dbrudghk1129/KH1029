# Changelog

## [1.0.0] - 2024-01-01

### ✨ 초기 릴리즈

#### 기능
- ✅ 결재 라인 커스텀 설정 UI 구현
- ✅ 조건 설정 (If this happens)
  - 금액, 부서, 프로젝트, 예산항목 필드 지원
  - AND/OR 논리 연산자 지원
  - 동적 조건 추가/삭제
- ✅ 결재 단계 설정 (Then this will happen)
  - 승인자 관리
  - 승인 라인 텍스트 입력
  - 제외자 설정
- ✅ 추가 설정 옵션
  - 메모 생략 허용
  - API(Memo) 값만 허용
- ✅ 정책 적용 대상 설정 모달
  - 전체 직원
  - 법인별 선택
  - 본부별 다중 선택

#### 기술 스택
- React 18
- TypeScript
- Tailwind CSS
- Vite
- Axios

#### 컴포넌트
- `ApprovalLineCustom` - 메인 컴포넌트
- `Sidebar` - 사이드바 네비게이션
- `ConditionSection` - 조건 설정 섹션
- `ConditionRow` - 개별 조건 행
- `ApprovalStepSection` - 결재 단계 섹션
- `AdditionalOptionsSection` - 추가 옵션 섹션
- `PolicyModal` - 정책 대상 설정 모달

#### API 연동
- 결재 라인 설정 CRUD
- 법인 목록 조회
- 본부 목록 조회
- 승인자 검색
- Mock API 서비스 제공

#### Custom Hooks
- `useApprovalLineConfig` - 결재 라인 설정 상태 관리

#### 문서
- README.md - 프로젝트 개요 및 설치 가이드
- API_GUIDE.md - API 연동 상세 가이드
- COMPONENTS.md - 컴포넌트 사용법
- QUICK_START.md - 빠른 시작 가이드

#### 설정
- ESLint 설정
- TypeScript 설정
- Tailwind CSS 커스텀 테마
- Vite 빌드 설정

---

## 향후 계획

### v1.1.0 (예정)
- [ ] 결재 마법사 기능 구현
- [ ] 승인자 검색 자동완성
- [ ] 다단계 결재 프로세스 시각화
- [ ] 결재 라인 템플릿 저장/불러오기

### v1.2.0 (예정)
- [ ] 조건 미리보기 기능
- [ ] 결재 히스토리 조회
- [ ] 통계 대시보드
- [ ] 엑셀 내보내기/가져오기

### v2.0.0 (예정)
- [ ] 다국어 지원 (i18n)
- [ ] 다크 모드
- [ ] 모바일 반응형 최적화
- [ ] 실시간 협업 기능



