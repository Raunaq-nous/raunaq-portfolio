// Tools with their own redesigned interface: hosted here in full, each with a film. Everything else about a tool stays in its tour and stack files.
export interface Studio { name: string; line: string; ask: string; screens: [hash: string, title: string, caption: string, click?: string][] }
export const studios: Record<string, Studio> = {
  'software-factory': {
    name: 'Software Factory', line: 'Say what you need. It asks ten questions, stops five times for your yes, and hands you a tool that has been checked.', ask: 'Try the factory',
    screens: [['#/start', 'Say it', 'One sentence is enough to start.'], ['#/ask/3', 'Ten questions', 'What goes in, what comes out, and what would make it wrong.'], ['#/gates/kestrel-three-way-match/1', 'The brief', 'Every line says where it came from: you, or a file you gave it.'], ['#/gates/kestrel-three-way-match/2', 'The research', 'What the rules really say, with a source for each.'], ['#/gates/kestrel-three-way-match/3', 'The plan and its tests', 'The tests are locked before the tool exists.'], ['#/gates/kestrel-three-way-match/5', 'The release', 'Seven reviews, and what each one found.'], ['#/use/kestrel-three-way-match', 'Checking invoices', 'Thirty invoice lines. Two would have been paid twice.'], ['#/use/saint-brigid-overtime', 'Nurses’ overtime', 'Clock times in, pay out, and the ones it would not guess about.'], ['#/use/ridgeline-earned-value', 'A project’s real progress', 'Behind the plan, over the budget, and by how much.'], ['#/use/northwind-replenishment', 'What to order next', 'Stock on the shelf against the days until more arrives.'], ['#/how', 'How it works', 'Eight stages. Five of them end with you.']],
  },
  'forward-deployed': {
    name: 'Forward Deployed', line: 'What a company knows is spread across its systems and files. This ties it together, so people can ask, and act.', ask: 'Open the demo company',
    screens: [['#overview', 'Nine systems, one place', 'Everything the demo company knows, tied into one set of facts.'], ['#assistant', 'Ask', 'The same question from two people. Each sees only what they may open.'], ['#cockpit', 'Act', 'It writes the draft. Nothing goes out until a named person says yes.'], ['#records', 'One company, many names', 'Clear matches are joined. Close calls wait for a person.'], ['#documents', 'Check the reading', 'Each value shows the exact words it came from.'], ['#ontology', 'How it all joins', 'Every kind of thing in the business, and the links between them.'], ['#systems', 'The systems', 'What the company runs on, and who owns it.'], ['#sources', 'The sources', 'Where each record came from, and when it was last read.'], ['#catalogue', 'The catalogue', 'Every field, what it means, and who may see it.'], ['#objects', 'The records', 'Each one with its links and its history.'], ['#activity', 'The record', 'Who did what, when, and why.']],
  },
  'learning-toolkit': {
    name: 'Hyperpersonalized Learning', line: 'A hard idea is often a clear idea, seen through someone else’s glasses. This brings it into focus through yours.', ask: 'Take the eye test',
    screens: [['#/start', 'Same idea. Your eyes.', 'It starts with what you already know.'], ['#/test', 'The eye test', 'Four quick choices, and the chart gets clearer.'], ['#/see/alarm', 'The lens', 'A page of textbook behind, your own world in front.'], ['#/see/growth', 'Another idea', 'The line you expect, and the line you get.'], ['#/see/luck', 'Luck and skill', 'Move one slider and watch the best ten slip back.'], ['#/see/narrow', 'Bottlenecks', 'Add help anywhere you like. See what comes out.'], ['#/proof', 'A second opinion', 'Each source has a grade. The awkward ones stay in.'], ['#/check/alarm', 'The check-up', 'A hint first. The answer is yours to find.'], ['#/book', 'Any topic', 'Your order for a whole notebook, on anything.']],
  },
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
  'groundwork': {
    name: 'Groundwork', line: 'Is this quote fair? It takes the price to pieces and finds the one line worth asking about.', ask: 'Weigh a quote',
    screens: [['', 'The quote on one side, the truth on the other', 'The total sounds fair. That is how one bad line hides.', '.key1'], ['#/roof/worked', 'The sum behind every part', 'How much of each thing, times what one costs.'], ['#/roof/market', 'Next to the going rate', 'What it should cost, what sellers get, and what you were asked.'], ['#/kitchen/together', 'What you are really buying', 'The bigger the brick, the more it costs.'], ['#/roof/later', 'After you buy', 'The price is only the first bill.'], ['#/roof/system', 'How it works', 'From one number to every number.']],
  },
  'yardstick': {
    name: 'Yardstick', line: 'The paper says yours cost three times theirs. Yardstick makes the comparison fair first.', ask: 'Make it fair',
    screens: [['', 'Same size, year, money and place', 'Every pencil is what somebody paid. Make it fair and they change height.', '.key1'], ['#/pool/parts', 'Piece by piece', 'The total is normal. The roof is not.'], ['#/pool/why', 'Why it differs', 'What you chose, and what nobody can explain.'], ['#/pool/trust', 'Can you trust it', 'Every number has a source, and every source has a score.'], ['#/lane/lower', 'What could come down', 'Tick a change and see where you would stand.'], ['#/pool/system', 'How it works', 'Find them, make them fair, stand next to them.']],
  },
  'costline': {
    name: 'Costline', line: 'Shows what something costs for as long as you keep it, not just on the day you buy it.', ask: 'Look under the water',
    screens: [['', 'The price is the tip', 'What you pay on the day is above the water. Everything after it is below.'], ['#/coffee/lines', 'Every line', 'Each cost, and the sum behind it.'], ['#/vans/years', 'Year by year', 'When the money really goes out.'], ['#/coffee/ifs', 'What if', 'Change one thing and see whether your choice still wins.'], ['#/vans/offers', 'The offers, side by side', 'Cheapest to buy is not always cheapest to own.'], ['#/coffee/system', 'How it works', 'From a price to a whole life.']],
  },
  'generative-concepts': {
    name: 'Variant', line: 'Draws every way to fit it in, throws out what cannot work, and prices the rest.', ask: 'Use every rule',
    screens: [['', 'Forty thousand ways to arrange a room', 'Put the rules on and watch most of them fall away.', 'main .key1'], ['#/cafe/close', 'Look closer', 'One layout, measured, with what it does well and badly.'], ['#/clinic/cost', 'What it costs', 'Every wall and door, priced.'], ['#/cafe/rank', 'The best of what is left', 'Decide what matters and the order changes.'], ['#/cafe/swaps', 'Small changes', 'What one swap would save.'], ['#/clinic/ledger', 'Where the sizes come from', 'Every rule, and who says so.'], ['#/cafe/system', 'How it works', 'From a list of needs to a room you can stand in.']],
  },
  'outturn-forecast': {
    name: 'Outturn', line: 'Asks how long it took everybody else, then tells you what to promise.', ask: 'How long, really?',
    screens: [['', 'How long it really takes', 'Each blade is a job somebody finished. Choose how sure you want to be.'], ['#/kitchen/others', 'How it went for others', 'Most went over. A few went far over.'], ['#/move/yours', 'Yours next to theirs', 'What makes yours easier or harder than most.'], ['#/kitchen/both', 'Time and money together', 'Being on time and on budget is rarer than either.'], ['#/kitchen/ready', 'Are you ready', 'What the ones that went well had done first.'], ['#/move/system', 'How it works', 'From other people’s stories to a number you can keep.']],
  },
  'precedent': {
    name: 'Precedent', line: 'Opens the drawer of people who have already done it, and finds what you forgot to budget for.', ask: 'Open the drawer',
    screens: [['', 'Somebody has done this before', 'Pick something missing from your budget and see who paid for it.', '.mis button:nth-child(3)'], ['#/wedding/gaps', 'What is missing', 'Things most of them paid for, and you have not written down.'], ['#/fair/line', 'Next to them', 'Where your number stands among the real ones.'], ['#/wedding/parts', 'Part by part', 'Each share, beside what is usual.'], ['#/wedding/best', 'What helped', 'What the ones that stayed close had in common.'], ['#/fair/system', 'How it works', 'From a drawer of finished jobs to a number you can believe.']],
  },
  'forensic': {
    name: 'Forensic', line: 'It went wrong. Follow the thread, one day at a time, to who and what really made it late.', ask: 'Follow the thread',
    screens: [['', 'The wall', 'Everything that happened, pinned up in order. The thread runs only through what mattered.'], ['#/shop/days', 'Day by day', 'Put each thing back and watch the end move, or not.'], ['#/shop/bill', 'The bill', 'Line by line, what was asked and what the facts support.'], ['#/shop/why', 'Mistake or choice', 'Three plain questions, and the paper behind each.'], ['#/site/plan', 'Was the plan any good', 'Eight checks on day one.'], ['#/shop/again', 'Start again', 'A new plan, worked out twice.'], ['#/shop/system', 'How it works', 'From a pile of messages to a fair answer.']],
  },
  'hindsight': {
    name: 'Hindsight', line: 'What you learned last time, at the moment you need it this time.', ask: 'Look back',
    screens: [['', 'The road behind you', 'The sign nearest to you is the lesson for today. Drag the days and it changes.'], ['#/fest/ask', 'Ask the notes', 'In your own words, with the page it came from.'], ['#/moves/when', 'When it matters', 'Every lesson has its moment.'], ['#/fest/helped', 'What helped', 'What each job did, next to how it turned out.'], ['#/fest/others', 'Other people', 'Kept apart, and always named.'], ['#/fest/stick', 'Did it stick', 'It counts when something has changed.'], ['#/fest/system', 'How it works', 'From a forgotten folder to the right moment.']],
  },
  'opportunity-map': {
    name: 'Foresight', line: 'Which chance is worth chasing? See what is growing, and what it is waiting for.', ask: 'See what is growing',
    screens: [['', 'The shelf', 'Every chance is a seed. Say what matters to you and watch them grow or stop.'], ['#/bakery/signs', 'The signs', 'What was heard, who said it, and how much of it is left today.'], ['#/bakery/fit', 'The fit', 'Your own questions, with your own weights.'], ['#/bakery/needs', 'What it is waiting for', 'One thing sets the date. Hurry that one.'], ['#/bakery/rival', 'Who else', 'How hard a fight it would be.'], ['#/band/worth', 'Is it worth it', 'What it brings in, less what it takes.'], ['#/bakery/system', 'How it works', 'From something you heard to a date.']],
  },
  'pit': {
    name: 'Casebook', line: 'Says who? Every number, with the page it came from.', ask: 'Open a folder',
    screens: [['', 'The folder', 'Pick a number. The glass shows the sentence it came from.'], ['#/halls/all', 'All of them', 'What was promised, what it cost, and how sure we are.'], ['#/halls/chart', 'Late and over', 'The late ones are the dear ones.'], ['#/halls/time', 'Year by year', 'The day that was promised, and everything after it.'], ['#/halls/wrong', 'What went wrong', 'Every reason has a code and a page.'], ['#/games/words', 'What we mean', 'Agree on the words before you argue about numbers.'], ['#/halls/scan', 'A new search', 'It reads everything, then reads it back.'], ['#/halls/system', 'How it works', 'From two hundred pages to one you can point at.']],
  },
  't-minus': {
    name: 'T-Minus', line: 'Ready before you stop.', ask: 'See what holds you down',
    screens: [['', 'The pad', 'Every orange arm is something you still wait for.'], ['#/kitchen/asks', 'What is in', 'Twelve wishes. Seven can only be done while you are shut.'], ['#/kitchen/ways', 'How to work', 'Four ways, each in one number.'], ['#/kitchen/hours', 'Hour by hour', 'Nobody is ever in two places at once.'], ['#/ferry/year', 'The year', 'Two stops, one team of welders.'], ['#/kitchen/gates', 'The gates', 'Each one opens with proof.'], ['#/ferry', 'Another stop', 'The same pad, for a ship.'], ['#/kitchen/system', 'How it works', 'From a pile of wishes to the day you begin.']],
  },
  'cockpit': {
    name: 'Cockpit', line: 'Every needle should point up. Look for the one that does not.', ask: 'Find the needle',
    screens: [['', 'The panel', 'Six are fine. You can see it without reading.'], ['#/cafes/one', 'Up close', 'Six rules, agreed before there was any trouble.'], ['#/cafes/photo', 'The photo', 'The report says one thing. The camera says another.'], ['#/cafes/work', 'Work and money', 'What was spent, and what was really built for it.'], ['#/cafes/nine', 'Nine signs', 'Trouble shows in small things first.'], ['#/cafes/fix', 'What to do', 'Four ways to catch up. One costs more than it saves.'], ['#/shows/photo', 'Another job', 'The same check, on a theatre stage.'], ['#/cafes/system', 'How it works', 'From a hundred photos to one light.']],
  },
  'bhoomi-setu': {
    name: 'Crosscheck', line: 'Two papers about the same thing. See where they disagree.', ask: 'Lay one on the other',
    screens: [['', 'The table', 'Violet is where they agree. Everything else needs a look.'], ['#/orchard/papers', 'The papers', 'Every word shows the line it came from.'], ['#/orchard/facts', 'Fact by fact', 'They agree, look here, or nobody can say.'], ['#/orchard/size', 'Three sizes', 'Measured corner by corner.'], ['#/orchard/above', 'From above', 'The same corner, nine years apart.'], ['#/orchard/next', 'What to do', 'One question and a letter, in English and Hindi.'], ['#/orchard/seal', 'The seal', 'Change one digit and it breaks.'], ['#/orchard/system', 'How it works', 'From two old papers to one good question.']],
  },
  'haus-nous': {
    name: 'Compass', line: 'Start with the right question. Then try it small.', ask: 'Draw the circle',
    screens: [['', 'The circle', 'One leg on the question. The other says how far to go.'], ['#/bakery/ask', 'The question', 'What you said, and what you meant.'], ['#/bakery/tries', 'Ways to find out', 'Four small tries against one big one.'], ['#/bakery/gates', 'Three stops', 'A person says yes each time.'], ['#/pool/think', 'Think', 'A famous framework, without the name.'], ['#/bakery/shelf', 'The shelf', 'Twelve frameworks, by the question they answer.'], ['#/bakery/help', 'Helpers', 'Six helpers for twelve kinds of work.'], ['#/bakery/system', 'How it works', 'From a worry to a small first step.']],
  },
  'hitman': {
    name: 'Good Call', line: 'Were you right, or just lucky?', ask: 'Make a call',
    screens: [['', 'Your call', 'A real match, stopped just before the ball.'], ['', 'The verdict', 'Your call is judged. The result is not.', '.lane:nth-child(2)'], ['#/end/replay', 'What happened', 'The chance of winning after every ball.'], ['#/end/record', 'Your calls', 'How sure you were, and how often you were right.'], ['#/end/who', 'Who you are', 'Worked out from your calls.'], ['#/end/crew', 'Friends', 'Ranked by judgement, without the luck.'], ['#/end/eleven', 'Pick eleven', 'Eleven people and one hundred to spend.'], ['#/end/proof', 'The proof', 'A source for every number.'], ['#/end/system', 'How it works', 'From every ball ever recorded to one question.']],
  },
  'maate': {
    name: 'Maate', line: 'Look after them from anywhere.', ask: 'Call Amma',
    screens: [['', 'Today', 'Four boxes for a day. One is still full.'], ['', 'After the call', 'She fell asleep. Now it is empty.', '.tab g[style*=pointer] >> nth=1'], ['#/amma/paper', 'Papers', 'It reads the note and asks about one word.'], ['#/amma/week', 'The week', 'What gets missed, and why.'], ['#/amma/story', 'The story', 'What a new doctor asks first.'], ['#/amma/ask', 'Ask', 'Answers from the papers, with the page.'], ['#/amma/people', 'Family', 'Who can see what.'], ['#/amma/doctor', 'A doctor', 'A door that closes by itself.'], ['#/amma/yours', 'Yours', 'Three questions, asked one at a time.'], ['#/amma/system', 'How it works', 'From a drawer of papers to four boxes.']],
  },
  'bolo-english': {
    name: 'Bolo English', line: 'You think in Hindi. Now say it in English.', ask: 'Say one sentence',
    screens: [['', 'Today', 'One sentence to say. Hindi hangs below the line, English goes on top.'], ['', 'After you say it', 'A solid line for each word you said. Dots for each word you missed.'], ['classroom/', 'Put words in order', 'In Hindi the action word comes last. In English it comes in the middle.'], ['rules/', 'The 22 rules', 'Each one is explained with something from home.'], ['grammar/', 'One rule', 'The rule, an example, and a question to try.'], ['voice/', 'Say anything', 'It gives you the right sentence, and tells you why.'], ['translate-coach/', 'Hindi to English', 'Aarti Didi says it in Hindi. You say it in English.'], ['learn/', 'Sayings and sentences', 'Ready sentences for the day you need them.'], ['scenarios/', 'Who will you talk to?', 'The market, the doctor, the family group, a café, your grandson.'], ['scenarios/sabzi-mandi/', 'A real talk', 'Ramesh answers. Aarti Didi shows you a better way to ask.'], ['roleplay/', 'Going abroad', 'A doctor, a shop and a neighbour, for a visit to your children.'], ['dashboard/', 'Your week', 'Each bar is what you practised that day.'], ['vocabulary/', 'Your words', 'Words worth keeping, ready to hear again.'], ['settings/', 'Make it comfortable', 'Bigger letters, a slower voice, Hindi or English.'], ['', 'At night', 'The same line, on black.'], ['scenarios/sabzi-mandi/', 'A talk at night', 'Every screen works in the dark too.']],
  },
  'momentum-os': {
    name: 'Momentum', line: 'Start small enough, and the big thing falls.', ask: 'Push the first one',
    screens: [['', 'The row', 'The thing you keep putting off is at the end.'], ['', 'Four down', 'Each one is only a bit bigger than the last.', '.rw rect[style*=pointer] >> nth=3'], ['#/essay/days', 'The days', 'How much a day is enough.'], ['#/essay/focus', 'Now', 'A clock you can see fall over.'], ['#/essay/habits', 'Every day', 'Miss one. Never miss two.'], ['#/essay/say', 'Say it', 'Plain words in, a day and a first step out.'], ['#/essay/life', 'Balance', 'This week, next to the week you wanted.'], ['#/essay/past', 'Knocked over', 'You have done this before.'], ['#/essay/system', 'How it works', 'From one sentence to a row that falls.']],
  },
  'career-os': {
    name: 'COS', line: 'Your career operating system. Play the long game.', ask: 'Try it yourself',
    screens: [['', 'Today', 'One move to make, one line to remember, one hard moment to try, one person to write to.'], ['play/', 'Play a hard moment', 'Choose what to do. See this week, and three years on.'], ['learn/', 'A book written for you', 'Its examples come from your own work. It asks just before you forget.'], ['jobs/', 'The wall', 'Every hold is a job. Bigger fits better. Higher is closer to an offer.'], ['ingest/', 'Add a job', 'Paste a link. It reads the posting and marks your fit, with reasons.'], ['application/', 'One job', 'How far you have climbed, and the one thing to do next.'], ['application/', 'How you fit', 'Five marks out of five. Each one says why.'], ['application/', 'Write it for me', 'A resume for this job, from your own facts only.'], ['jobs/', 'The inbox', 'Drafts wait here. Nothing leaves until you press send.'], ['application/', 'Tell it what happened', 'One plain sentence moves the job, saves the date and reminds you.'], ['batch/', 'Search for many', 'It reads the job sites and scores what it finds.'], ['skills/', 'What to learn', 'The skill most of your jobs ask for comes first.'], ['welcome/', 'An invitation', 'Each person you invite gets a page with their own name on it.'], ['jobs/', 'At night', 'The same wall, with the lights off.'], ['jobs/', 'The chess look', 'The same jobs, as pieces on a board. Change it in settings.'], ['welcome/', 'An invitation, in chess', 'Choose which look your guest sees first.']],
  },
  'blueprint': {
    name: 'Blueprint', line: 'From one paragraph to Monday morning.', ask: 'Watch it fold up',
    screens: [['', 'The drawing', 'Lines are plans. Press play and they fold up.'], ['#/library/brief', 'The paragraph', 'Yellow is what it understood. Then it asks.'], ['#/library/pieces', 'The pieces', 'Each one small enough to start.'], ['#/library/order', 'The order', 'What comes first, and what cannot be late.'], ['#/library/check', 'Does it hold?', 'A helper whose only job is to break the plan.'], ['#/library/risk', 'What if', 'Pick a worry. See what it does to the last day.'], ['#/library/system', 'How it works', 'Four helpers that check each other.']],
  },
  'hyper-personalized-learning': {
    name: 'Ink', line: 'A book that knows what you will forget.', ask: 'Let a month go by',
    screens: [['', 'Your page', 'Each sentence is as dark as you still know it.'], ['#/lou/world', 'Your world', 'The same idea, in the words of your own day.'], ['#/lou/proof', 'The proof', 'The page it came from, next to the sentence.'], ['#/lou/ask', 'Ask me', 'Only what is about to fade.'], ['#/lou/when', 'The month', 'One stroke for each idea. A circle is a question.'], ['#/kofi/listen', 'Listen', 'It reads to you, and the page follows.'], ['#/lou/system', 'How it works', 'From a pile of sources to one book.']],
  },
  'portfolio-dashboard': {
    name: 'Melon', line: 'Green outside. Look inside.', ask: 'Cut one open',
    screens: [['', 'The stand', 'Every report says all fine. Cut one open.', '.hd .go'], ['#/play/inside', 'Inside', 'Each slice is a part of the job. Red is behind.'], ['#/play/seeds', 'Who fixes it', 'Every reason has a paper and a name.'], ['#/play/ask', 'Ask', 'It only answers with things that were counted.'], ['#/play/sum', 'The sum', 'Add first, then divide.'], ['#/play/late', 'The last day', 'Why there are two numbers.'], ['#/play/system', 'How it works', 'From the bills to the melon.']],
  },
  'approval-workflow-agents': {
    name: 'Stamp', line: 'Everything is ready. A person decides.', ask: 'Send a request',
    screens: [['', 'The desks', 'The red sheet is the request. Watch where it goes.'], ['#/soup/ready', 'Ready', 'The folder arrives with the answers in it.'], ['#/soup/decide', 'Decide', 'No helper can press these buttons.', '.bt .go'], ['#/soup/rules', 'Rules', 'It watches the clock, so nobody has to ask.'], ['#/soup/pile', 'The pile', 'Why a five minute question takes three weeks.'], ['#/soup/record', 'The record', 'Who said yes, and why.'], ['#/soup/system', 'How it works', 'Helpers prepare. Rules watch. People decide.']],
  },
  'readiness-checker': {
    name: 'Packed', line: 'Find the gap before you leave.', ask: 'Pack the suitcase',
    screens: [['', 'The suitcase', 'Seven files say how it is going.'], ['#/pool/proof', 'The proof', 'It only packs what it can prove.'], ['#/pool/find', 'Find', 'Plain word search, on your own computer.'], ['#/pool/rules', 'The rules', 'Write a sentence and see how it reads.'], ['#/pool/trust', 'Trust it?', 'The same pages, read by a person.'], ['#/sea/proof', 'Another one', 'A school trip to the sea.'], ['#/pool/system', 'How it works', 'The files stay on your computer.']],
  },
};
