function getAverage(scores) {
  let total = 0;
  
  for (const score of scores) {
    total += score;
  }
  
  return total / scores.length;
}

function getGrade(score) {
  if (score <= 59) {
    return "F";
  } else if (score <= 69) {
    return "D";
  } else if (score <= 79) {
    return "C";
  } else if (score <= 89) {
    return "B";
  } else if (score <= 99) {
    return "A";
  } else {
    return "A+";
  }
}

function hasPassingGrade(score) {
  return getGrade(score) !== "F";
}

function studentMsg(classScores, studentScore) {
  const classAverage = getAverage(classScores);
  const studentGrade = getGrade(studentScore);
  const courseStatus = hasPassingGrade(studentScore) ? "You passed the course" : "You failed the course";

  return `Class average: ${classAverage}. Your grade: ${studentGrade}. ${courseStatus}.`;
}