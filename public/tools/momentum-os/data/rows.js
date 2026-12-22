// Invented. Each row is one big thing and the small things that stand in front of it: [what, minutes].
export const CASES = [
  { id: 'essay', title: 'An essay, 4,000 words', big: 'The essay', who: 'Due in nine days', due: 9, inst: 'cleaned the kitchen', row: [['Open the file', 2], ['Write a bad title', 4], ['List what you know', 8], ['Find three good books', 15], ['One bad page', 25], ['Three more pages', 45], ['Get to the end', 80], ['Fix it, slowly', 120]] },
  { id: 'move', title: 'Moving out', big: 'The flat', who: 'The keys go back in ten days', due: 10, inst: 'looked at sofas', row: [['Find one box', 2], ['Empty one drawer', 4], ['The books', 8], ['Shoes and coats', 15], ['The wardrobe', 30], ['The kitchen', 55], ['Everything else', 90], ['Clean it', 150]] },
];
export const HABITS = [['Read ten pages', [1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0]], ['Walk after lunch', [1, 1, 0, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0]], ['Phone out of the bedroom', [0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0]]];
export const AREAS = [['Study', 14, 19], ['Body', 4, 3], ['People', 8, 2], ['Home', 4, 4], ['Rest', 10, 6]]; // hours a week: wanted, spent
export const PAST = [['A talk for class', 6, 210], ['The tax letter', 4, 45], ['A birthday cake', 5, 160], ['The gym form', 3, 12], ['Two exams', 8, 900]]; // name, steps, minutes
export const SAY = ['Hand in the essay on Friday at 5 pm', 'Read ten pages every evening', 'Call Mum tomorrow for 20 minutes', 'Physics exam next Tuesday at 9'];
