// Two invented requests. A desk is seen by one named person. Minutes are what one request takes that person.
export const CASES = [
  { id: 'soup', title: 'A soup cart', who: 'Amal, at the Saturday market', what: 'sell soup at the market', gather: [6, 1], first: 'Amal asks on a Monday',
    desks: [{ n: 'Kitchen', who: 'Bea', day: 9, old: 46, now: 9 }, { n: 'Fire', who: 'Ruben', day: 8, old: 52, now: 10 }, { n: 'Street', who: 'Ayo', day: 7, old: 59, now: 11 }],
    pack: [['Is the kitchen clean?', 'Visit on 2 May. Yes.', 'Visit note, page 1', 1], ['Is Amal insured?', 'Until next April.', 'Insurance paper, page 2', 1], ['Is there room on the street?', '3.2 metres. Two are needed.', 'Market map', 1], ['Is the gas far from the roof?', '60 centimetres. One metre is needed.', 'Photo 3', 0]],
    odd: 'The gas bottle is too close to the roof', reason: 'Move it to the other side of the cart', at: 1,
    rules: [['Nobody has looked for 2 days', 'Remind the person', 2], ['Nobody has looked for 4 days', 'Give it to somebody else', 1], ['A paper is missing', 'Ask the person who sent it. Not the desk', 5], ['A number is over the limit', 'Show it to a person, on top', 3], ['Everything fits', 'Put it on the desk, ready', 29]], back: [['Kitchen', 1, 1], ['Fire', 1, 2], ['Street', 1, 1]] },
  { id: 'oven', title: 'A new oven', who: 'A school kitchen, £6,400', what: 'buy an oven before school starts', gather: [8, 1], first: 'Mrs Okoro asks on a Tuesday',
    desks: [{ n: 'Needs', who: 'Paul', day: 6, old: 70, now: 12 }, { n: 'Money', who: 'Hana', day: 10, old: 42, now: 8 }, { n: 'Safety', who: 'Iris', day: 7, old: 60, now: 14 }],
    pack: [['Is the old one broken?', 'Repaired four times this year.', 'Repair bills', 1], ['Three prices?', '£6,400, £7,100 and £6,900.', 'Three offers', 1], ['Is the money there?', '£9,000 is left for kitchens.', 'Budget, line 14', 1], ['Does it fit the plug?', 'It needs a stronger one.', 'Oven manual, page 6', 0]],
    odd: 'The plug in the wall is too weak for it', reason: 'Yes, with a new plug. £180 more', at: 2,
    rules: [['Nobody has looked for 2 days', 'Remind the person', 1], ['Nobody has looked for 4 days', 'Give it to somebody else', 1], ['A paper is missing', 'Ask the person who sent it. Not the desk', 4], ['A number is over the limit', 'Show it to a person, on top', 2], ['Everything fits', 'Put it on the desk, ready', 32]], back: [['Needs', 1, 1], ['Money', 1, 1], ['Safety', 2, 1]] },
];
