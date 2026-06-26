// 💡 선생님을 위한 공간: 여기에 문제를 자유롭게 추가하거나 수정하세요!
const quizData = [
    {
        question: "1. 5대양 6대륙 중 가장 넓은 면적을 차지하는 대륙은 어디일까요?",
        choices: ["유럽", "아시아", "아프리카", "북아메리카"],
        correct: 1 // 정답의 인덱스 (0부터 시작하므로 '아시아'는 1입니다)
    },
    {
        question: "2. 우리나라는 어떤 대륙에 속해 있을까요?",
        choices: ["아시아", "오세아니아", "유럽", "남아메리카"],
        correct: 0
    },
    {
        question: "3. 세계에서 가장 넓은 바다(대양)의 이름은 무엇인가요?",
        choices: ["대서양", "인도양", "북극해", "태평양"],
        correct: 3
    },
    {
        question: "4. 적도를 기준으로 북쪽을 무엇이라고 부를까요?",
        choices: ["남반구", "북반구", "동반구", "서반구"],
        correct: 1
    }
];

// 변수 초기화
let currentQuestionIndex = 0;
let score = 0;

// HTML 요소 가져오기
const questionEl = document.getElementById('question');
const choicesEl = document.getElementById('choices');
const quizBox = document.getElementById('quiz-box');
const resultBox = document.getElementById('result-box');
const scoreText = document.getElementById('score-text');

// 퀴즈 불러오기 함수
function loadQuestion() {
    // 기존 버튼 초기화
    choicesEl.innerHTML = '';
    
    // 현재 문제 가져오기
    const currentQuiz = quizData[currentQuestionIndex];
    questionEl.innerText = currentQuiz.question;

    // 선택지 버튼 생성
    currentQuiz.choices.forEach((choice, index) => {
        const button = document.createElement('button');
        button.innerText = choice;
        button.onclick = () => checkAnswer(index);
        choicesEl.appendChild(button);
    });
}

// 정답 확인 함수
function checkAnswer(selectedIndex) {
    const currentQuiz = quizData[currentQuestionIndex];
    
    // 정답일 경우 점수 증가
    if (selectedIndex === currentQuiz.correct) {
        score++;
    }

    // 다음 문제로 이동
    currentQuestionIndex++;

    // 문제가 남아있으면 다음 문제 로드, 아니면 결과 창 표시
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

// 결과 창 표시 함수
function showResult() {
    quizBox.classList.add('hidden');
    resultBox.classList.remove('hidden');
    scoreText.innerText = `총 ${quizData.length}문제 중 ${score}문제를 맞췄습니다!`;
}

// 퀴즈 다시 시작 함수
function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    resultBox.classList.add('hidden');
    quizBox.classList.remove('hidden');
    loadQuestion();
}

// 첫 문제 로드 실행
loadQuestion();
