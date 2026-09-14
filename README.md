# 노신용 포트폴리오 웹사이트

순수 HTML, CSS, JavaScript로 제작한 반응형 포트폴리오 웹사이트입니다. 입사지원용 포트폴리오 완성과 함께, React 학습 전 필요한 `DOM 조작`, `이벤트`, `비동기 처리`, `상태 관리` 개념을 직접 구현하는 것을 목표로 했습니다.

## 배포 URL

[https://shinyongnoh.github.io/B1-1.Who-am-I/](https://shinyongnoh.github.io/B1-1.Who-am-I/)

## 스크린샷

![노신용 포트폴리오 웹사이트 화면 미리보기 라이트 테마](images/portfolio-preview-light.png)
[라이트 테마]

![노신용 포트폴리오 웹사이트 화면 미리보기 다크 테마](images/portfolio-preview-dark.png)
[다크 테마]


## 주요 섹션

- **Hero**: 자기소개와 작업물·문의 CTA
- **About**: 자기소개와 프로필 이미지
- **Skills**: HTML, CSS, JavaScript, DOM, 비동기 처리 등 기술 스택
- **Projects**: GitHub API로 공개 저장소를 불러오는 프로젝트 카드
- **Contact**: 이름·이메일·메시지 입력 폼과 유효성 검사
- **Footer**: 저작권, GitHub, 이메일 링크

## 적용한 개발 조건

### 시맨틱 HTML

- 전체 레이아웃에 `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` 사용
- 각 섹션으로 이동할 수 있는 네비게이션 앵커 링크 구성
- 프로필 이미지에 의미 있는 `alt` 속성 적용
- 모든 폼 요소에 `label`과 `id`를 연결

### CSS 스타일링

- 외부 스타일시트 `css/style.css` 사용
- `:root`에 색상, 폰트, 간격 CSS 변수 정의
- `[data-theme="dark"]`에 다크 모드 변수 정의
- 네비게이션은 Flexbox로 배치
- Projects 카드는 `auto-fit`, `minmax()` 기반 CSS Grid로 구성
- 모바일 우선 반응형 레이아웃 적용
- 768px 태블릿, 1024px 데스크톱 브레이크포인트 적용
- 버튼과 카드에 hover, transition, box-shadow 적용

### JavaScript 기초

- `<script defer>`로 JavaScript 파일 연결
- `var` 없이 `const`, `let`만 사용
- 인라인 `onclick` 대신 `addEventListener` 사용
- `querySelector`, `querySelectorAll`, `textContent`, `innerHTML`, `classList` 활용
- `click`, `submit`, `scroll`, `input` 이벤트 처리
- `event.preventDefault()`로 폼 기본 제출 동작 제어

### 인터랙션

- 햄버거 메뉴 열기·닫기
- 네비게이션 클릭 시 부드러운 섹션 이동
- 300px 이상 스크롤 시 최상단 이동 버튼 표시
- 60px 이상 스크롤 시 헤더 스타일 변경
- 다크 모드 전환 및 `localStorage`를 이용한 설정 유지
- `IntersectionObserver`와 `threshold: 0.2`를 이용한 스크롤 애니메이션

## 상태 관리 흐름

이 프로젝트의 핵심 학습 목표인 다음 흐름을 코드에 적용했습니다.

```text
사용자 이벤트 → 상태 변경 → 렌더링 함수 실행 → 화면 업데이트
```

### 다크 모드

```text
토글 클릭
→ state.theme 변경
→ renderTheme()
→ data-theme 변경 및 화면 스타일 업데이트
→ localStorage 저장
```

### GitHub Projects

```text
API 요청
→ state.projectsStatus 변경
→ 로딩·성공·에러·빈 상태 렌더링
→ state.projects 변경
→ 프로젝트 카드 목록 렌더링
```

### Contact 폼

```text
input/submit 이벤트
→ state.form 유효성 상태 변경
→ renderFormMessage()
→ 에러 또는 성공 메시지 표시
```

## GitHub API 연동

다음 엔드포인트에서 저장소 데이터를 가져옵니다.

```text
https://api.github.com/users/ShinyongNoh/repos
```

- `fetch`와 `async/await` 사용
- `try/catch` 에러 처리
- fork 저장소 필터링
- `map`으로 카드 HTML 생성
- 로딩, 성공, 에러, 빈 상태 UI 제공
- 에러 발생 시 다시 시도 버튼 제공

## 사용 기술

- HTML
- CSS
- JavaScript
- GitHub Pages

외부 JavaScript 라이브러리나 프레임워크는 사용하지 않았습니다.

## 프로젝트 구조

```text
B1-1.Who-am-I/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── portfolio-preview.svg
│   └── profile.svg
└── README.md
```

## 로컬 실행

정적 파일 프로젝트이므로 `index.html`을 브라우저에서 바로 열 수 있습니다. GitHub API 동작까지 확인하려면 로컬 정적 서버를 사용하는 것을 권장합니다.

```bash
python3 -m http.server 8000
```

그 다음 브라우저에서 [http://localhost:8000](http://localhost:8000)을 엽니다.

## 배포 방식

GitHub Actions 없이 GitHub Pages의 `master` 브랜치 루트(`/`)를 게시 소스로 사용합니다.

GitHub 저장소 설정:

```text
Settings → Pages → Deploy from a branch → master → /(root)
```

## 문의 폼 안내

현재 문의 폼은 프론트엔드 유효성 검사와 상태 메시지 표시까지 구현되어 있습니다.

실제 이메일 전송을 위해서는 별도의 서버 또는 폼 처리 서비스 연동이 필요합니다.
