# Math Alive - AI 맞춤형 학습 시스템

N-View 기반 다중 학생 동시 관리 및 AI 문제 생성 시스템

## 주요 기능

- **N-View 시스템**: 여러 학생 동시 관리
- **오늘의 5문제**: 난이도/유형을 고려한 자동 생성
- **AI 문제 생성**: Google Gemini API 기반
- **맞춤형 문제**: 학생 학습 이력 분석 후 생성
- **실시간 대시보드**: 학습 통계 및 분석
- **학생 랭킹**: 성취도 기반 순위

## 설치 및 실행

### 1. 의존성 설치

```bash
cd backend
npm install
```

### 2. 환경 변수 설정

`backend/.env` 파일 생성:

```env
GEMINI_API_KEY=your_google_gemini_api_key_here
PORT=3000
```

### 3. 서버 실행

**터미널 1 - 백엔드 서버:**
```bash
cd backend
node server_nview.js
```

**터미널 2 - 프론트엔드 서버:**
```bash
cd public
npx http-server -p 8080 -c-1
```

### 4. 접속

- **교사 페이지**: http://localhost:8080/content/bingo/teacher/ai_demo_nview.html
- **대시보드**: http://localhost:8080/content/bingo/teacher/dashboard.html

## API 키 발급

Google Gemini API 키는 다음에서 발급받을 수 있습니다:
https://makersuite.google.com/app/apikey

## 기술 스택

- **Backend**: Node.js, Express, Google Gemini API
- **Frontend**: HTML5, CSS3, Vanilla JavaScript, Chart.js
- **Communication**: Window.postMessage API (N-View)

## 라이선스

MIT

---

🤖 Generated with [Claude Code](https://claude.com/claude-code)
