# Math Alive AI 문제 자동 출제 시스템 - 프로젝트 계획서

## 📋 프로젝트 개요

### 목표
기존 Math Alive 학습 플랫폼에 AI 기반 문제 자동 생성 기능을 추가하여, 교사가 학생들에게 다양한 수학 문제를 실시간으로 출제할 수 있도록 합니다.

### 핵심 원칙
- ✅ **기존 프론트엔드 UI/UX 완전 보존**
- ✅ **기존 교사-학생 통신 시스템 활용**
- ✅ **점진적 기능 추가 (Backward Compatible)**
- ✅ **확장 가능한 아키텍처**

---

## 🔍 현재 시스템 분석

### 기존 구현 현황

#### ✅ 완성된 부분
1. **백엔드 서버 구조**
   - Express.js 서버 구축 완료 (`backend/server.js`)
   - `/api/generate-question` 엔드포인트 존재
   - CORS 설정 완료
   - 포트: 3000

2. **교사-학생 통신 시스템**
   - `tsoc_prod.js`: 교사 측 통신 라이브러리
     - `tsoc_o.sendAll(obj)`: 전체 학생에게 메시지 전송
     - `tsoc_o.sendPADToID(id, obj)`: 특정 학생에게 메시지 전송
   - `psoc.js`: 학생 측 통신 라이브러리
   - postMessage 기반 실시간 통신

3. **학생 측 문제 수신 로직**
   - `new_question.js`: 새로운 문제 수신 처리
   - `app_o.receive()` 함수로 'new_question' 타입 메시지 처리
   - `question-container` div에 문제 표시

4. **프론트엔드 프레임워크**
   - Vue.js 기반 UI
   - 반응형 디자인
   - 다양한 콘텐츠 모듈 (빙고, 어휘, 나는 누구 등)

#### ⚠️ 미완성 부분
1. **LLM API 통합 부재**
   - 현재는 하드코딩된 6개 질문만 랜덤 반환
   - 실제 AI 연동 필요

2. **교사 UI 미구현**
   - AI 문제 출제 버튼 없음
   - 백엔드 API 호출 로직 없음
   - 학생에게 전송하는 로직 없음

---

## 🎯 실현 가능성 평가

### 종합 평가: **매우 높음 (95%)**

#### 장점
1. ✅ 백엔드 기본 구조 완성
2. ✅ 통신 인프라 완비
3. ✅ 프론트엔드 프레임워크 완성
4. ✅ 명확한 데이터 플로우
5. ✅ 확장 가능한 아키텍처

#### 리스크
1. ⚠️ LLM API 비용 (해결책: API 사용량 제한)
2. ⚠️ 응답 속도 (해결책: 로딩 UI, 캐싱)
3. ⚠️ 문제 품질 관리 (해결책: 프롬프트 최적화)

---

## 🏗️ 시스템 아키텍처

### 데이터 플로우
```
[교사 UI]
    ↓ (1) 버튼 클릭
[교사 JavaScript]
    ↓ (2) fetch API 호출
[백엔드 서버 /api/generate-question]
    ↓ (3) LLM API 호출
[OpenAI/Claude API]
    ↓ (4) JSON 응답
[백엔드 서버]
    ↓ (5) 파싱 및 가공
[교사 JavaScript]
    ↓ (6) tsoc_o.sendAll() 호출
[학생 브라우저]
    ↓ (7) app_o.receive() 처리
[학생 UI - question-container]
```

### 기술 스택

#### 프론트엔드 (기존 유지)
- HTML5, CSS3, JavaScript (ES6+)
- Vue.js 2.x
- jQuery 1.8.3
- mathalive_lib (커스텀 라이브러리)

#### 백엔드 (확장)
- **런타임**: Node.js v18+
- **프레임워크**: Express.js v5.1.0
- **주요 패키지**:
  - `cors`: CORS 처리
  - `express`: 웹 서버
  - `openai` 또는 `@anthropic-ai/sdk`: LLM API 클라이언트

#### AI/LLM
- **옵션 1**: OpenAI API (GPT-4 / GPT-3.5-turbo)
- **옵션 2**: Anthropic Claude API (Claude 3.5 Sonnet)
- **옵션 3**: Google Gemini API
- **권장**: OpenAI GPT-3.5-turbo (비용 효율적, 빠른 응답)

---

## 📅 개발 계획

### Phase 1: 백엔드 LLM 통합 (2-3일)

#### 작업 내용
1. **LLM API 설정**
   ```bash
   npm install openai dotenv
   ```

2. **환경 변수 설정** (`backend/.env`)
   ```
   OPENAI_API_KEY=your-api-key-here
   PORT=3000
   ```

3. **server.js 수정**
   - OpenAI 클라이언트 초기화
   - 프롬프트 엔지니어링
   - 에러 핸들링
   - 응답 검증

4. **프롬프트 설계**
   ```
   당신은 초등학교 수학 교사입니다.
   {난이도} 수준의 {문제유형} 문제를 생성해주세요.
   반드시 JSON 형식으로 답변하세요:
   {"question": "문제내용", "answer": "정답"}
   ```

#### 예상 결과물
- 실제 AI가 문제를 생성하는 백엔드 API
- 다양한 난이도/유형 지원
- 안정적인 에러 처리

---

### Phase 2: 교사 UI 구현 (2-3일)

#### 작업 내용
1. **teacher/index.html에 UI 추가**
   - "AI 문제 출제" 버튼
   - 난이도 선택 드롭다운
   - 문제 유형 선택
   - 로딩 인디케이터

2. **teacher.js 확장**
   ```javascript
   async function generateAndSendQuestion() {
     // 1. 백엔드 API 호출
     const response = await fetch('http://localhost:3000/api/generate-question', {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify({
         difficulty: 'medium',
         type: 'addition'
       })
     });

     // 2. 응답 파싱
     const questionData = await response.json();

     // 3. 모든 학생에게 전송
     tsoc_o.sendAll({
       type: 'new_question',
       data: questionData
     });
   }
   ```

3. **에러 처리 및 피드백**
   - 네트워크 오류 처리
   - API 실패 시 사용자 알림
   - 로딩 상태 표시

#### 예상 결과물
- 교사가 버튼 클릭만으로 AI 문제 출제 가능
- 직관적인 UI/UX
- 명확한 상태 피드백

---

### Phase 3: 학생 UI 개선 (1-2일)

#### 작업 내용
1. **new_question.js 확장**
   - 문제 애니메이션 효과
   - 답변 입력 필드 추가
   - 정답 확인 기능
   - 피드백 표시

2. **student/index.html 스타일링**
   - 기존 디자인과 일관성 유지
   - 반응형 레이아웃
   - 접근성 개선

#### 예상 결과물
- 학생이 문제를 명확히 볼 수 있음
- 답변 제출 및 피드백 기능
- 매끄러운 사용자 경험

---

### Phase 4: 테스트 및 최적화 (2-3일)

#### 4.1 단위 테스트
- **백엔드 API 테스트**
  - 유효한 요청 → 올바른 JSON 반환
  - 잘못된 요청 → 적절한 에러 응답
  - API 키 오류 → 명확한 에러 메시지

- **프론트엔드 함수 테스트**
  - API 호출 성공/실패 시나리오
  - 데이터 파싱 정확성
  - 통신 함수 동작 확인

#### 4.2 통합 테스트
- **End-to-End 시나리오**
  1. 교사가 버튼 클릭
  2. 로딩 인디케이터 표시
  3. 백엔드 API 호출
  4. LLM 응답 수신
  5. 파싱 및 검증
  6. 학생에게 전송
  7. 학생 UI 업데이트

- **네트워크 테스트**
  - 느린 네트워크 환경
  - API 타임아웃
  - 연결 끊김 시나리오

#### 4.3 품질 검증
- **문제 품질 평가**
  - 수학적 정확성
  - 난이도 적절성
  - 문제 다양성
  - 100개 샘플 생성 후 인간 평가

- **성능 측정**
  - API 응답 시간 (목표: 3초 이내)
  - 동시 사용자 처리 능력
  - 메모리 사용량
  - 에러율 (목표: 1% 미만)

#### 4.4 사용자 수용 테스트 (UAT)
- 실제 교사 2-3명과 테스트
- 실제 학생 5-10명과 테스트
- 피드백 수집 및 개선

#### 예상 결과물
- 안정적이고 신뢰할 수 있는 시스템
- 명확한 테스트 커버리지
- 성능 벤치마크 문서

---

## 🚀 빌드 및 배포 계획

### 개발 환경 설정

#### 백엔드
```bash
# 의존성 설치
cd backend
npm install

# 환경 변수 설정
cp .env.example .env
# .env 파일에 API 키 입력

# 개발 서버 실행
npm run dev
```

#### 프론트엔드
```bash
# 정적 파일 서버 실행 (개발용)
npx http-server public -p 8080 -c-1
```

---

### 프로덕션 배포

#### 백엔드 배포 (Node.js 서버)

**옵션 1: 전통적 서버 (Linux/Ubuntu)**
```bash
# 1. 서버 준비
sudo apt update
sudo apt install nodejs npm

# 2. 프로젝트 복사
git clone [repository]
cd backend
npm install --production

# 3. PM2로 프로세스 관리
npm install -g pm2
pm2 start server.js --name "mathalive-api"
pm2 startup
pm2 save

# 4. Nginx 리버스 프록시 설정
sudo apt install nginx
# /etc/nginx/sites-available/mathalive 설정
```

**옵션 2: Docker 컨테이너**
```dockerfile
# Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
```

```bash
# 빌드 및 실행
docker build -t mathalive-backend .
docker run -d -p 3000:3000 --env-file .env mathalive-backend
```

**옵션 3: 클라우드 플랫폼**
- **Vercel**: 자동 배포, 무료 티어
- **Railway**: 쉬운 설정, 저렴한 비용
- **AWS EC2**: 완전한 제어, 확장성

#### 프론트엔드 배포 (정적 파일)

**옵션 1: Nginx**
```nginx
server {
    listen 80;
    server_name mathalive.example.com;

    root /var/www/mathalive/public;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }

    # API 프록시
    location /api {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

**옵션 2: CDN (Cloudflare, AWS CloudFront)**
- 빠른 전송 속도
- DDoS 방어
- 무료 SSL 인증서

---

### 배포 체크리스트

#### 배포 전
- [ ] 모든 테스트 통과 확인
- [ ] API 키 환경 변수 설정
- [ ] CORS 설정 검증
- [ ] 에러 로깅 설정
- [ ] 성능 벤치마크 완료

#### 배포 후
- [ ] 헬스 체크 엔드포인트 동작 확인
- [ ] API 응답 시간 모니터링
- [ ] 에러율 모니터링
- [ ] 사용량 추적 (API 호출 횟수)
- [ ] 비용 모니터링 (LLM API)

---

## 💰 예상 비용

### LLM API 비용 (OpenAI GPT-3.5-turbo 기준)
- **입력**: $0.0015 / 1K tokens
- **출력**: $0.002 / 1K tokens
- **문제당 평균**: ~200 tokens (입력 100 + 출력 100)
- **문제당 비용**: 약 $0.00025 (약 0.3원)

#### 예상 사용량
- 교사 10명 × 수업 5회/일 × 문제 20개 = 1,000문제/일
- **월간 비용**: 1,000 × 30 × $0.00025 = $7.5 (약 10,000원)

### 서버 호스팅 비용
- **개발/소규모**: Vercel/Railway 무료 티어 ($0)
- **중규모**: AWS EC2 t3.small ($15/월)
- **대규모**: AWS EC2 t3.medium ($30/월)

### 총 예상 비용
- **월간**: $7.5 ~ $37.5 (10,000원 ~ 50,000원)
- **매우 저렴하고 확장 가능**

---

## 📊 성공 지표 (KPI)

### 기술적 지표
- API 응답 시간: < 3초 (90% percentile)
- 가용성: > 99.5%
- 에러율: < 1%
- 동시 사용자: 50명 이상 지원

### 사용자 지표
- 교사 만족도: > 4.0/5.0
- 학생 참여도: 기존 대비 +20%
- 문제 품질: > 4.5/5.0
- 일일 활성 사용자(DAU): 50명 이상

### 비즈니스 지표
- 월간 비용: < $50
- ROI: 3개월 내 긍정적
- 기능 사용률: > 60%

---

## ⚠️ 리스크 관리

### 기술적 리스크

#### 1. LLM API 장애
- **확률**: 낮음
- **영향**: 높음
- **완화 방안**:
  - 타임아웃 설정 (10초)
  - 재시도 로직 (최대 3회)
  - 폴백 메커니즘 (하드코딩된 문제 리스트)
  - 에러 메시지 명확화

#### 2. 문제 품질 저하
- **확률**: 중간
- **영향**: 중간
- **완화 방안**:
  - 프롬프트 최적화 및 검증
  - 응답 검증 로직 (JSON 스키마)
  - 교사 피드백 수집
  - A/B 테스트

#### 3. 성능 병목
- **확률**: 낮음
- **영향**: 중간
- **완화 방안**:
  - 응답 캐싱 (동일 요청 30분)
  - 로딩 인디케이터
  - 비동기 처리
  - 수평 확장 가능한 아키텍처

### 운영 리스크

#### 1. API 비용 폭증
- **확률**: 낮음
- **영향**: 높음
- **완화 방안**:
  - 사용량 제한 (교사당 50문제/일)
  - 비용 알림 설정
  - 예산 상한선 설정
  - 사용 통계 대시보드

#### 2. 보안 취약점
- **확률**: 낮음
- **영향**: 높음
- **완화 방안**:
  - API 키 환경 변수 저장
  - HTTPS 사용
  - 입력 검증 및 sanitization
  - Rate limiting

---

## 🔄 향후 확장 계획

### 단기 (1-3개월)
1. **난이도 자동 조절**
   - 학생 정답률 분석
   - 개인화된 문제 난이도

2. **문제 유형 확장**
   - 뺄셈, 곱셈, 나눗셈
   - 분수, 소수
   - 기하학 문제

3. **이미지 포함 문제**
   - DALL-E API 연동
   - 시각적 문제 생성

### 중기 (3-6개월)
1. **문제 은행 시스템**
   - 생성된 문제 저장
   - 재사용 및 공유
   - 태그 및 검색 기능

2. **분석 대시보드**
   - 학생 진도 추적
   - 취약 영역 파악
   - 리포트 생성

3. **다국어 지원**
   - 영어, 중국어 등
   - 번역 API 통합

### 장기 (6-12개월)
1. **AI 튜터링**
   - 학생 질문 답변
   - 단계별 문제 풀이 가이드
   - 음성 인터랙션

2. **게임화 요소**
   - 포인트 시스템
   - 리더보드
   - 배지 및 보상

3. **VR/AR 통합**
   - 몰입형 수학 학습
   - 3D 시각화

---

## 📝 결론

### 실현 가능성 종합 평가

✅ **높은 실현 가능성 (95%)**

#### 성공 요인
1. 견고한 기반 인프라 (백엔드, 통신 시스템)
2. 명확한 요구사항과 범위
3. 검증된 기술 스택
4. 점진적 개발 가능
5. 낮은 초기 비용

#### 예상 타임라인
- **개발**: 7-11일
- **테스트**: 2-3일
- **배포**: 1일
- **총 소요 시간**: 2-3주

#### 예상 비용
- **개발**: 인건비 별도
- **운영**: 월 10,000~50,000원
- **ROI**: 매우 긍정적

### 권장 사항

1. **즉시 시작 가능**
   - 기술적 장벽 낮음
   - 명확한 개발 경로

2. **단계적 접근**
   - MVP 먼저 (기본 문제 생성)
   - 피드백 기반 개선
   - 점진적 기능 추가

3. **품질 우선**
   - 철저한 테스트
   - 사용자 피드백 수집
   - 지속적 개선

---

## 📞 다음 단계

### 즉시 실행 가능한 작업

1. **LLM 제공사 선택**
   - OpenAI 계정 생성
   - API 키 발급
   - 사용량 제한 설정

2. **개발 환경 구축**
   - 로컬 서버 테스트
   - Git 저장소 설정
   - 이슈 트래킹 시스템

3. **Phase 1 시작**
   - `backend/server.js` 수정
   - LLM API 통합
   - 기본 테스트

### 의사결정 필요 사항

- [ ] LLM 제공사 선택 (OpenAI vs Claude vs Gemini)
- [ ] 배포 환경 선택 (클라우드 vs 온프레미스)
- [ ] 예산 승인
- [ ] 개발 일정 확정

---

## 부록

### A. API 엔드포인트 명세

```yaml
POST /api/generate-question
Content-Type: application/json

Request:
{
  "difficulty": "easy|medium|hard",
  "type": "addition|subtraction|multiplication|division",
  "count": 1  # 생성할 문제 수
}

Response (Success):
{
  "question": "5 + 3 = ?",
  "answer": "8",
  "difficulty": "easy",
  "type": "addition"
}

Response (Error):
{
  "error": "API key not configured",
  "code": "CONFIGURATION_ERROR"
}
```

### B. 데이터베이스 스키마 (향후 확장)

```sql
CREATE TABLE questions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  question TEXT NOT NULL,
  answer VARCHAR(255) NOT NULL,
  difficulty ENUM('easy', 'medium', 'hard'),
  type VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  teacher_id INT,
  usage_count INT DEFAULT 0
);

CREATE TABLE student_responses (
  id INT PRIMARY KEY AUTO_INCREMENT,
  question_id INT,
  student_id INT,
  answer TEXT,
  is_correct BOOLEAN,
  response_time INT,  -- 초 단위
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (question_id) REFERENCES questions(id)
);
```

### C. 환경 변수 템플릿

```bash
# backend/.env.example
PORT=3000
NODE_ENV=development

# OpenAI
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-3.5-turbo
OPENAI_MAX_TOKENS=200
OPENAI_TEMPERATURE=0.7

# Rate Limiting
MAX_REQUESTS_PER_MINUTE=60
MAX_REQUESTS_PER_DAY=1000

# CORS
ALLOWED_ORIGINS=http://localhost:8080,https://mathalive.example.com

# Logging
LOG_LEVEL=info
```

---

**문서 버전**: 1.0
**작성일**: 2025-11-08
**작성자**: AI Assistant (Claude)
**상태**: 검토 대기
