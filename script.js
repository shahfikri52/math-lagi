let num1, num2, correctAnswer;
let score = 0;

const question = document.getElementById('question');
const answer = document.getElementById('answer');
const submit = document.getElementById('submit');
const feedback = document.getElementById('feedback');
const scoreDisplay = document.getElementById('score');

function newQuestion() {
  const operations = ['+', '-', '*'];
  const op = operations[Math.floor(Math.random() * operations.length)];
  num1 = Math.floor(Math.random() * 10) + 1;
  num2 = Math.floor(Math.random() * 10) + 1;

  if (op === '+') correctAnswer = num1 + num2;
  else if (op === '-') correctAnswer = num1 - num2;
  else correctAnswer = num1 * num2;

  question.textContent = `What is ${num1} ${op} ${num2}?`;
  answer.value = '';
  feedback.textContent = '';
}

submit.addEventListener('click', () => {
  const userAnswer = parseInt(answer.value);
  if (isNaN(userAnswer)) {
    feedback.textContent = 'Please enter a number!';
    feedback.style.color = 'yellow';
    return;
  }

  if (userAnswer === correctAnswer) {
    feedback.textContent = '✅ Correct!';
    feedback.style.color = 'lightgreen';
    score++;
  } else {
    feedback.textContent = `❌ Wrong! The correct answer was ${correctAnswer}`;
    feedback.style.color = 'red';
  }

  scoreDisplay.textContent = score;
  setTimeout(newQuestion, 1000);
});

newQuestion();
