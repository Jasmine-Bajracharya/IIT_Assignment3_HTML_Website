let questions = [
  {
    id: 1,
    question: "What does Artificial Intelligence (AI) primarily aim to do?",
    options: [
      {
        id: 1,
        option: "Build faster computers",
      },
      {
        id: 2,
        option: "Simulate human intelligence in machines",
      },
      {
        id: 3,
        option: "Store large amounts of data",
      },
      {
        id: 4,
        option: "Replace all human jobs",
      },
    ],
    correctOption: 2,
  },
  {
    id: 2,
    question: "Which of the following is an example of Narrow AI?",
    options: [
      {
        id: 1,
        option: "A robot that can perform any human task",
      },
      {
        id: 2,
        option: "A chess-playing computer",
      },
      {
        id: 3,
        option: "A machine that thinks exactly like a human",
      },
      {
        id: 4,
        option: "whauwhauwA superintelligent AI that rules the worldhauwhau",
      },
    ],
    correctOption: 2,
  },
  {
    id: 3,
    question: "Which of the following is a real-world use of AI in daily life?",
    options: [
      {
        id: 1,
        option: "Online shopping recommendations",
      },
      {
        id: 2,
        option: "Weather patterns",
      },
      {
        id: 3,
        option: "Growing crops",
      },
      {
        id: 4,
        option: "Writing books manually",
      },
    ],
    correctOption: 1,
  },
  {
    id: 4,
    question: "What is the difference between AI and Machine Learning (ML)?",
    options: [
      {
        id: 1,
        option: "AI is about learning from data, while ML is about emotions",
      },
      {
        id: 2,
        option: "AI is a broad field, and ML is a subset that learns from data",
      },
      {
        id: 3,
        option: "AI and ML are the same",
      },
      {
        id: 4,
        option: "ML is broader than AI",
      },
    ],
    correctOption: 2,
  },
  {
    id: 5,
    question: "Which of these is an ethical concern in AI?",
    options: [
      {
        id: 1,
        option: "Faster internet speeds",
      },
      {
        id: 2,
        option: "Data privacy and bias",
      },
      {
        id: 3,
        option: "More entertainment options",
      },
      {
        id: 4,
        option: "High electricity bills",
      },
    ],
    correctOption: 2,
  },
];

function createQuiz() {
  let quizDiv = document.getElementById("quiz");

  questions.forEach((question) => {
    let questionDiv = document.createElement("div");
    questionDiv.id = `question-${question.id}`;

    let questionText = document.createElement("p");
    questionText.textContent = `${question.id}) ${question.question}`;
    questionDiv.appendChild(questionText);

    let optionsList = document.createElement("ul");
    optionsList.style = "list-style-type: none;";
    question.options.forEach((option) => {
      let optionLi = document.createElement("li");

      // Creating radio button
      let radio = document.createElement("input");
      radio.type = "radio"; 
      radio.id = `q${question.id}-option${option.id}`;

      radio.name = `question-${question.id}`; 
      radio.value = option.option; 

      // Create label for radio
      let label = document.createElement("label");
      label.htmlFor = `q${question.id}-option${option.id}`;

      label.textContent = `${option.id})${option.option}`;

      optionLi.appendChild(radio);
      optionLi.appendChild(label);

      optionsList.appendChild(optionLi);
    });
    questionDiv.appendChild(optionsList);

    quizDiv.appendChild(questionDiv);
  });
}
createQuiz();

function onQuizSubmit() {
  let answers = [];
  let total_questions = questions.length;

  for (let i = 1; i <= total_questions; i++) {
    // console.log(i);
    let selectedOption = document.querySelector(
      `input[name="question-${i}"]:checked`
    );

    if (selectedOption) {
      let selectedIndex = selectedOption.id.split("-")[1].replace("option", "");
      console.log(`Question ${i} selected option id: ${selectedIndex}`);
      answers = [
        ...answers,
        { questionId: i, selectedOptionId: selectedIndex },
      ];
    } else {
      console.log(`Question ${i} has no selection`);
      answers = [...answers, { questionId: i, selectedOptionId: 0 }];
    }
  }

  checkAnswers(answers);
}

function checkAnswers(answers) {
  let total_questions = questions.length;
  let correct_answers = 0;
  answers.forEach((answer) => {
    let question = questions.find((item) => item.id == answer.questionId);
    if (question.correctOption == answer.selectedOptionId) correct_answers += 1;
  });

  alert(`Report: ${correct_answers}/ ${total_questions} are correct!!`);
}

// export functions called from html file this is required to use additional script file as one is already being used in main.html
window.onQuizSubmit = onQuizSubmit;
