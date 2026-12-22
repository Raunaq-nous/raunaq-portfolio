// Tools with their own redesigned interface: hosted here in full, each with a film. Everything else about a tool stays in its tour and stack files.
export interface Studio { name: string; line: string; ask: string; screens: [hash: string, title: string, caption: string, click?: string][] }
export const studios: Record<string, Studio> = {
  'generative-scheduler': {
    name: 'Sequence', line: 'Say what you need to deliver. It works out the steps, tries every mix of teams, and shows which plan finishes when, at what cost.', ask: 'Plan any work that repeats',
    screens: [['#/plan/stores/options', 'Every plan that works', 'Each dot is a complete plan. The blue ones can’t be beaten on both time and cost.'], ['#/plan/stores/schedule', 'The plan, day by day', 'What happens when, and what sets the finish date.'], ['#/plan/stores/steps', 'Steps and teams', 'Change a team and the finish date moves with it.'], ['#/plan/wards/playback', 'Watch it happen', 'The plan played forward, one day at a time.'], ['#/system', 'How it works', 'What goes in, what each part does, and what comes out.']],
  },
  abacus: {
    name: 'Abacus', line: 'Somebody offers you $30M for your company. Abacus tells you what you would have to believe for that to be right.', ask: 'Test an offer',
    screens: [['', 'Every belief is a bead', 'Drag one and the worth changes. The offer stands on the same line as the answer.'], ['#/fernway/profit', 'The books, open', 'Seven pages of working. Touch any number to see the sum behind it.'], ['#/oddfellow/worth', 'Added up in today’s money', 'Each year’s cash, marked down for the wait and the risk.'], ['#/fernway/doubt', 'How far off could it be?', 'Every belief moved a little either way, to show which one matters.']],
  },
  cartograph: {
    name: 'Cartograph', line: 'Everyone says put AI in it. Cartograph draws how the work really runs, then tells you whether AI would help.', ask: 'Follow a piece of work',
    screens: [['', 'The work, drawn as ground', 'The road is as long as the job takes. Hills are people working. The flat ground is waiting.'], ['#/claims/change', 'A different road', 'AI prepares each claim, so it never joins the queue. A person still decides.'], ['#/claims/worth', 'What it costs to get there', 'Sometimes the honest answer is: not in the first year.'], ['#/claims/proof', 'The evidence', 'Numbered pins open the exact words each claim rests on.']],
  },
  'needle': {
    name: 'Needle', line: 'Ask your files a question. See the exact sentence that answers it.', ask: 'Ask a question',
    screens: [['', 'Tied to the page', 'Every line of the answer runs back to the sentence somebody wrote.', '.needle.start form ~ * button'], ['#/harbour/inside', 'The files', 'Contracts, email, slides and sheets, opened and read as they are.'], ['#/harbour/system', 'How it works', 'From a pile of files to an answer with its source.']],
  },
  'watchtower': {
    name: 'Watchtower', line: 'It reads the night’s news in every language, and wakes you for the few stories that are about you.', ask: 'See what came in',
    screens: [['', 'The whole night at once', 'Every headline is there. Only the ones about you are lit.'], ['', 'One story, told four times', 'Reports in three languages become one story, with how sure it is and what to do next.', '.four button'], ['#/drinks/log', 'The log', 'The dark ones are kept too, so you can check its judgement.'], ['#/builders/map', 'Where it is happening', 'Bigger means it matters more to you.'], ['#/drinks/mine', 'What you watch', 'Your subjects, your idea of big, and when to wake you.'], ['#/drinks/system', 'How it works', 'Many voices in. One light out.']],
  },
  'pulse': {
    name: 'Pulse', line: 'It finds the word in your question that is giving people the answer, and asks it again, fairly.', ask: 'Fix a question',
    screens: [['', 'The word that leans', 'It marks the word, says why, and offers a fair way to ask.'], ['#/menu/people', 'How many to ask', 'Move the slider and see how close to the truth you would be.'], ['#/week/plan', 'The plan', 'Every question has a reason, and says where it came from.'], ['#/menu/send', 'Try it yourself', 'Answer it on a phone before anybody else has to.'], ['#/menu/bank', 'The question bank', 'Questions that have worked before come first.'], ['#/menu/system', 'How it works', 'Four helpers, and you say yes in between.']],
  },
  'risk-analysis': {
    name: 'Odds', line: 'You have a date. Odds plays out the plan four thousand times and tells you how often you would make it.', ask: 'Test a date',
    screens: [['', 'Every ball is one way it could go', 'Orange lands on time. Dark is late. Drag the date and see.'], ['#/shop/risks', 'What could go wrong', 'The one that hurts most comes first, with the price of dealing with it.'], ['#/shop/plan', 'Which task decides the date', 'The stronger the colour, the more often everything waits for it.'], ['#/move/money', 'What it will cost', 'A likely number, and a safe one to keep in hand.'], ['#/shop/who', 'Who holds it', 'Each risk belongs with the person who can do something about it.'], ['#/shop/two', 'A second opinion', 'The same risks added up two ways, with the gap explained.'], ['#/move/system', 'How it works', 'From a plan and a list of worries to a date you can promise.']],
  },
  'first-draft': {
    name: 'First Draft', line: 'Forty-two pages, due Monday. It finds what they really want, and where you have already answered it.', ask: 'Start a draft',
    screens: [['', 'The draft, and why it says that', 'Their request on the left, your answer in the middle, the words you used last time on the right.'], ['#/lunch/asked', 'What they really asked', 'Every ask, by page. The one nobody has answered is marked.'], ['#/lunch/past', 'What you said before', 'Old work, found by meaning and pointed at the part it helps.'], ['#/bikes/plan', 'The plan', 'Who does what, week by week, checked against the start date.'], ['#/lunch/system', 'How it works', 'From a long request to a draft you have agreed.']],
  },
  'digital-twin': {
    name: 'Storyboard', line: 'Don’t read the plan. Watch it build itself, and see what goes wrong before it does.', ask: 'Press play',
    screens: [['#/lib', 'The plan, building itself', 'Each line in the list becomes a thing on the stage, on its day.'], ['#/fest/list', 'The list it came from', 'Every piece points back to the line that put it there.'], ['#/fest/links', 'What waits for what', 'Pick a piece and walk along the chain.'], ['#/lib/real', 'As it really went', 'The plan beside what happened. Red should have been finished.'], ['#/fest/system', 'How it works', 'From plan files to a film you can share.']],
  },
};
