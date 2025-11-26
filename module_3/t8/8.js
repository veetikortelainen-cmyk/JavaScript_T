const button = document.querySelector('#start');

button.addEventListener('click', function () {
  const num1 = Number(document.getElementById('num1').value);
  const num2 = Number(document.getElementById('num2').value);
  const op   = document.getElementById('operation').value;

  let answer;

  if (op === 'add') {
    answer = num1 + num2;
  } else if (op === 'sub') {
    answer = num1 - num2;
  } else if (op === 'mul') {
    answer = num1 * num2;
  } else if (op === 'div') {
    answer = num1 / num2;
  }

  document.getElementById('result').innerText = `Result: ${answer}`;
});


