// Simple JavaScript Quiz Game

// Array of questions and answers
const quiz = [
  { question: "What is the capital of India?", answer: "delhi" },
  { question: "Which planet is known as the Red Planet?", answer: "mars" },
  { question: "What is the largest mammal?", answer: "blue whale" },
  { question: "Which language runs in a web browser?", answer: "javascript" },
  { question: "How many days are there in a week?", answer: "7" }
];

// Function to start the quiz
function startQuiz() {
  let score = 0; // Track score

  alert("Welcome to the Quiz Game!");

  for (let i = 0; i < quiz.length; i++) {
    let userInput = prompt(quiz[i].question);

    // If user presses cancel
    if (userInput === null) {
      alert("You exited the quiz!");
      return;
    }

    // Clean user input
    userInput = userInput.toLowerCase().trim();

    // Check answer
    if (userInput === quiz[i].answer) {
      alert("Correct! 🎉");
      score++;
    } else {
      alert("Wrong! ❌ The correct answer is: " + quiz[i].answer);
    }
  }

  // Final result
  alert("Quiz Complete! Your final score is: " + score + "/" + quiz.length);
}

// Run the quiz
startQuiz();
