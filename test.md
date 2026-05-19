# testproject 디렉토리 구조

## 프로젝트 개요
- **타입**: React + Vite 프론트엔드 프로젝트
- **버전**: 0.0.0
- **주요 의존성**: React 19, @google/generative-ai (Gemini AI SDK), Vite 8

## 디렉토리 구조

```
testproject/
├── src/                        # 소스 코드
│   ├── assets/                 # 정적 에셋
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── App.css                 # 앱 스타일
│   ├── App.jsx                 # 루트 컴포넌트
│   ├── index.css               # 글로벌 스타일
│   └── main.jsx                # 앱 진입점
├── public/                     # 정적 파일 (빌드 시 그대로 복사)
│   ├── favicon.svg
│   └── icons.svg
├── dist/                       # 빌드 결과물
│   ├── assets/
│   │   ├── index-3zFw7Pze.js
│   │   └── index-Bh9ZkiLQ.css
│   ├── favicon.svg
│   ├── icons.svg
│   └── index.html
├── node_modules/               # 패키지 의존성 (git 제외)
├── .gitignore
├── eslint.config.js            # ESLint 설정
├── index.html                  # HTML 진입점
├── package.json                # 프로젝트 설정 및 의존성
├── package-lock.json
├── vite.config.js              # Vite 빌드 설정
└── README.md
```

## 주요 스크립트

| 명령어 | 설명 |
|--------|------|
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 |
| `npm run preview` | 빌드 결과 미리보기 |
| `npm run lint` | ESLint 코드 검사 |

## 의존성

### 런타임
- `react` ^19.2.6
- `react-dom` ^19.2.6
- `@google/generative-ai` ^0.24.1 — Google Gemini AI 연동

### 개발
- `vite` ^8.0.12
- `@vitejs/plugin-react` ^6.0.1
- `eslint` + react 관련 플러그인
