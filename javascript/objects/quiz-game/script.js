const questions = [];

const createQuestionObject = (category, question, choices, answer) => {
  return { category, question, choices, answer }
}

questions.push(createQuestionObject(
  "Math", 
  "If a store marks up a $40 shirt by 25%, what is the new price of the shirt?",
  ["$65", "$30", "$50"],
  "$50")
);
questions.push(createQuestionObject(
  "Biology", 
  "Which organelle in a eukaryotic cell is primarily responsible for generating ATP through cellular respiration?",
  ["Ribosome", "Golgi apparatus", "Mitochondrion"],
  "Mitochondrion")
);
questions.push(createQuestionObject(
  "Geography", 
  "Which world capital lies directly along the equator?",
  ["Quito", "Lima", "Caracas"],
  "Quito")
);
questions.push(createQuestionObject(
  "Grammar", 
  "Which sentence uses the word 'affect' correctly as a verb?",
  ["Sudden temperature drops can affect citrus crops.", "We waited to see the final affect of the new law.", "The storm had a strong affect on the ferry schedule."],
  "Sudden temperature drops can affect citrus crops.")
);
questions.push(createQuestionObject(
  "Computer Science", 
  "What does the HTTP status code $404$ indicate when browsing a website?",
  ["The server has permanently moved the page", "The requested resource could not be found", "The client lacks valid authentication credentials"],
  "The requested resource could not be found")
);

function selectRandomly(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomQuestion(questions) {
  return selectRandomly(questions);
}

function getRandomComputerChoice(choices) {
  return selectRandomly(choices);
}

function getResults(question, choice) {
  if (choice === question.answer) {
    return "The computer's choice is correct!";
  } else {
    return `The computer's choice is wrong. The correct answer is: ${question.answer}`;
  }
}