require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Gemini API 초기화
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });

app.post('/api/generate-question', async (req, res) => {
  try {
    const { difficulty = 'medium', type = 'addition', game_type = 'bingo' } = req.body;

    let prompt = '';

    // 게임 타입별로 다른 프롬프트 생성
    if (game_type === 'bingo') {
      // 수학 빙고
      const diffText = difficulty === 'easy' ? '쉬운' : difficulty === 'hard' ? '어려운' : '중간';
      const typeText = type === 'addition' ? '덧셈' : type === 'subtraction' ? '뺄셈' : type === 'multiplication' ? '곱셈' : '나눗셈';

      prompt = `당신은 초등학교 수학 교사입니다.
${diffText} 난이도의 ${typeText} 문제를 1개 생성해주세요.

반드시 다음 JSON 형식으로만 답변하세요:
{"question": "문제내용", "answer": "정답"}

예시: {"question": "5 + 3 = ?", "answer": "8"}`;

    } else if (game_type === 'voca') {
      // 어휘 학습
      const gradeText = difficulty === 'easy' ? '초등 1~2학년' : difficulty === 'hard' ? '초등 5~6학년' : '초등 3~4학년';

      if (type === 'korean_word') {
        prompt = `당신은 초등학교 국어 교사입니다.
${gradeText} 수준의 국어 단어 뜻을 묻는 문제를 1개 생성해주세요.

반드시 다음 JSON 형식으로만 답변하세요:
{"question": "다음 단어의 뜻은? '단어'", "answer": "뜻 설명"}

예시: {"question": "다음 단어의 뜻은? '기쁘다'", "answer": "즐겁고 흐뭇한 느낌이다"}`;

      } else if (type === 'english_word') {
        prompt = `당신은 초등학교 영어 교사입니다.
${gradeText} 수준의 영어 단어 뜻을 묻는 문제를 1개 생성해주세요.

반드시 다음 JSON 형식으로만 답변하세요:
{"question": "What does 'word' mean?", "answer": "한글 뜻"}

예시: {"question": "What does 'happy' mean?", "answer": "기쁜, 행복한"}`;

      } else if (type === 'synonym') {
        prompt = `당신은 초등학교 국어 교사입니다.
${gradeText} 수준의 유의어 찾기 문제를 1개 생성해주세요.

반드시 다음 JSON 형식으로만 답변하세요:
{"question": "'단어'의 유의어는?", "answer": "유의어"}

예시: {"question": "'즐겁다'의 유의어는?", "answer": "기쁘다"}`;

      } else if (type === 'antonym') {
        prompt = `당신은 초등학교 국어 교사입니다.
${gradeText} 수준의 반의어 찾기 문제를 1개 생성해주세요.

반드시 다음 JSON 형식으로만 답변하세요:
{"question": "'단어'의 반의어는?", "answer": "반의어"}

예시: {"question": "'크다'의 반의어는?", "answer": "작다"}`;
      }

    } else if (game_type === 'whoami') {
      // 나는 누구
      const diffText = difficulty === 'easy' ? '쉬운' : difficulty === 'hard' ? '어려운' : '중간';

      if (type === 'person') {
        prompt = `당신은 초등학교 교사입니다.
${diffText} 난이도의 유명한 인물을 맞히는 추리 문제를 생성해주세요.

반드시 다음 JSON 형식으로만 답변하세요:
{"question": "나는 누구일까요? 힌트: 간단한 설명", "answer": "인물 이름"}

예시: {"question": "나는 누구일까요? 힌트: 한국의 위대한 과학자, 거북선을 만들었어요", "answer": "이순신"}`;

      } else if (type === 'animal') {
        prompt = `당신은 초등학교 교사입니다.
${diffText} 난이도의 동물을 맞히는 추리 문제를 생성해주세요.

반드시 다음 JSON 형식으로만 답변하세요:
{"question": "나는 누구일까요? 힌트: 동물 설명", "answer": "동물 이름"}

예시: {"question": "나는 누구일까요? 힌트: 목이 길고, 점무늬가 있어요", "answer": "기린"}`;

      } else if (type === 'object') {
        prompt = `당신은 초등학교 교사입니다.
${diffText} 난이도의 사물을 맞히는 추리 문제를 생성해주세요.

반드시 다음 JSON 형식으로만 답변하세요:
{"question": "나는 무엇일까요? 힌트: 사물 설명", "answer": "사물 이름"}

예시: {"question": "나는 무엇일까요? 힌트: 시간을 알려주고, 손목에 차요", "answer": "시계"}`;

      } else {
        // 기본: 인물
        prompt = `당신은 초등학교 교사입니다.
${diffText} 난이도의 추리 문제를 생성해주세요.

반드시 다음 JSON 형식으로만 답변하세요:
{"question": "나는 누구/무엇일까요? 힌트: 설명", "answer": "정답"}`;
      }
    }

    console.log(`Generating ${game_type} question (${difficulty}, ${type})...`);
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    console.log('Gemini response:', text);

    // JSON 파싱 시도
    let questionData;
    try {
      const jsonMatch = text.match(/\{[^}]+\}/);
      if (jsonMatch) {
        questionData = JSON.parse(jsonMatch[0]);
      } else {
        questionData = JSON.parse(text);
      }
    } catch (parseError) {
      console.error('JSON parsing error:', parseError);

      // 게임별 폴백
      if (game_type === 'voca') {
        questionData = {
          question: "다음 단어의 뜻은? '기쁘다'",
          answer: "즐겁고 흐뭇한 느낌이다"
        };
      } else if (game_type === 'whoami') {
        questionData = {
          question: "나는 누구일까요? 힌트: 목이 길고 점무늬가 있어요",
          answer: "기린"
        };
      } else {
        questionData = {
          question: "3 + 5 = ?",
          answer: "8"
        };
      }
    }

    res.json(questionData);
  } catch (error) {
    console.error('Error generating question:', error);

    // 게임별 폴백 질문
    const { game_type = 'bingo' } = req.body;
    let fallbackQuestion;

    if (game_type === 'voca') {
      const vocaFallback = [
        { question: "다음 단어의 뜻은? '기쁘다'", answer: "즐겁고 흐뭇한 느낌이다" },
        { question: "What does 'happy' mean?", answer: "기쁜, 행복한" },
        { question: "'즐겁다'의 유의어는?", answer: "기쁘다" },
        { question: "'크다'의 반의어는?", answer: "작다" }
      ];
      fallbackQuestion = vocaFallback[Math.floor(Math.random() * vocaFallback.length)];

    } else if (game_type === 'whoami') {
      const whoamiFallback = [
        { question: "나는 누구일까요? 힌트: 목이 길고 점무늬가 있어요", answer: "기린" },
        { question: "나는 누구일까요? 힌트: 한국의 위대한 과학자, 거북선을 만들었어요", answer: "이순신" },
        { question: "나는 무엇일까요? 힌트: 시간을 알려주고, 손목에 차요", answer: "시계" }
      ];
      fallbackQuestion = whoamiFallback[Math.floor(Math.random() * whoamiFallback.length)];

    } else {
      const bingoFallback = [
        { question: "2 + 3 = ?", answer: "5" },
        { question: "5 - 1 = ?", answer: "4" },
        { question: "4 × 2 = ?", answer: "8" },
        { question: "10 ÷ 2 = ?", answer: "5" }
      ];
      fallbackQuestion = bingoFallback[Math.floor(Math.random() * bingoFallback.length)];
    }

    res.json(fallbackQuestion);
  }
});

// 헬스 체크 엔드포인트
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

app.listen(port, () => {
  console.log(`✅ Server is running on http://localhost:${port}`);
  console.log(`✅ API endpoint: http://localhost:${port}/api/generate-question`);
});