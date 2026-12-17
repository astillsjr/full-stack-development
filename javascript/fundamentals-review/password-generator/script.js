function generatePassword(length) {
  const passwordArr = [];
  const randomChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";

  for (let i = 0; i < length; i++){
    passwordArr.push(randomChars[Math.floor(Math.random() * randomChars.length)])
  }

  return passwordArr.join("");
}

const password = generatePassword(10);
console.log(`Generated password: ${password}`);