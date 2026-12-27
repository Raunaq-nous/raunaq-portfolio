// The three star products. They sit at the top of the home page and the work page.
export interface Star { slug: string; name: string; line: string; art: string; tone: string; way?: [name: string, text: string][]; parts?: { id: string; name: string; line: string; art: string; href: string }[] }
export const stars: Star[] = [
  {
    slug: 'software-factory', name: 'Software Factory', line: 'Tell it what you need. It interviews you, then builds the tool.', art: 'star-factory', tone: 'blue',
  },
  {
    slug: 'forward-deployed', name: 'Forward Deployed', line: 'Every system a company runs, tied together, so people can ask and act.', art: 'star-forward', tone: 'green',
    way: [['Start where the work is', 'With the people, the files and the systems they already have.'], ['Build with the factory', 'The same interview and the same build, pointed at one company.'], ['Leave a system that runs', 'Something people open every morning, not a slide about it.']],
    parts: [
      { id: 'knowledge', name: 'Enterprise knowledge system', line: 'Everything a company knows, in one place that answers.', art: 'star-knowledge', href: '/tools/forward-deployed/index.html#assistant' },
      { id: 'command', name: 'Command centre', line: 'Everything that is happening, on one desk, with the next move.', art: 'star-command', href: '/tools/forward-deployed/index.html#cockpit' },
    ],
  },
  {
    slug: 'learning-toolkit', name: 'Hyperpersonalized Learning', line: 'A hard idea, brought into focus through the world you already know.', art: 'star-learn', tone: 'red',
  },
];
