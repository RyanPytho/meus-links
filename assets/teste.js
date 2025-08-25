let idade = Number(prompt('Digite sua idade.'));
if (idade < 12) {
  console.log('você é uma criança');
} else if (idade >= 12 && idade <= 17) {
  console.log('você é um adolecente');
} else {
  console.log('você e adulto');
}