// The two star products. Their repositories, demos and notebooks are added here as they arrive.
export interface Star { slug: string; name: string; line: string; art: string; tone: string; what: string; how: [name: string, text: string][]; parts?: { id: string; name: string; line: string; art: string }[]; coming: string[] }
export const stars: Star[] = [
  {
    slug: 'software-factory', name: 'Software Factory', line: 'Tell it what you need. It interviews you, then builds the tool.', art: 'star-factory', tone: 'blue',
    what: 'Most tools on this site started the same way: a problem, a long conversation about what was really needed, then a build. The Software Factory turns that into a product. You describe what you want in plain words and it makes the tool from scratch.',
    how: [['You say what you need', 'A sentence is enough to start.'], ['It interviews you', 'It asks who will use it, what goes in, what has to come out, and what would make it wrong.'], ['It builds', 'The answers become a design, and the design becomes a working tool.']],
    coming: ['A working version to try', 'The walkthrough video', 'The architecture', 'The code', 'The research notebook'],
  },
  {
    slug: 'forward-deployed', name: 'Forward Deployed', line: 'The factory, taken on site, for the two systems companies ask for most.', art: 'star-forward', tone: 'green',
    what: 'A forward deployed engineer sits with the people who have the problem and builds the system there, with them. This is that way of working, powered by the Software Factory: where to start, what to build first, and how it ends up in daily use.',
    how: [['Start where the work is', 'With the people, the files and the systems they already have.'], ['Build with the factory', 'The same interview and the same build, pointed at one company.'], ['Leave a system that runs', 'Something people open every morning, not a slide about it.']],
    parts: [
      { id: 'knowledge', name: 'Enterprise knowledge system', line: 'Everything a company knows, in one place that answers.', art: 'star-knowledge' },
      { id: 'command', name: 'Command centre', line: 'Everything that is happening, on one desk, with the next move.', art: 'star-command' },
    ],
    coming: ['Both systems, working, to try', 'A walkthrough video for each', 'The architecture', 'The code', 'The research notebook'],
  },
];
