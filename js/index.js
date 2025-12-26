// 1
const friends = ['Mango', 'Poly', 'Kiwi', 'Ajax'];
let string = '';

for (let i = 0; i < friends.length; i++) {
  string += friends[i];
  if (i < friends.length - 1) {
    string += ', ';
  }
}

console.log('Через for:', string);

const joinedString = friends.join(', ');
console.log('Через join:', joinedString);

// 2
const cards = [
  'Карточка-1',
  'Карточка-2',
  'Карточка-3',
  'Карточка-4',
  'Карточка-5',
];

console.log('Початкові картки:', cards);

// 3
const cardToRemove = 'Карточка-3';
let index = cards.indexOf(cardToRemove);

if (index !== -1) {
  cards.splice(index, 1);
}

console.log('Після видалення:', cards);

// 4
const cardToInsert = 'Карточка-6';
index = 2;

cards.splice(index, 0, cardToInsert);

console.log('Після додавання:', cards);

// 5
const cardToUpdate = 'Карточка-4';
const newCard = 'Оновлена-карточка-4';

index = cards.indexOf(cardToUpdate);

if (index !== -1) {
  cards.splice(index, 1, newCard);
}

console.log('Після оновлення:', cards);
