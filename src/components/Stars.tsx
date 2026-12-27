import Link from 'next/link';
import { stars } from '@/data/stars';
import { Img } from './ui';
/** The three star products. `slim` sits at the very top of the home page. */
export default function Stars({ slim }: { slim?: boolean }) {
  return (
    <div className={slim ? 'stars slim' : 'stars three'}>
      {stars.map((s) => (
        <Link key={s.slug} href={`/work/${s.slug}/`} className={`star ${s.tone}`}>
          <Img src={`/media/art/${s.art}.webp`} alt="" eager={slim} />
          <div><h2 className={slim ? 'name' : 'title'}>{s.name}</h2><p>{s.line}</p></div>
        </Link>
      ))}
    </div>
  );
}
