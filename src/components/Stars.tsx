import Link from 'next/link';
import { stars } from '@/data/stars';
import { Img } from './ui';
/** The two star products. `slim` sits at the very top of the home page. */
export default function Stars({ slim }: { slim?: boolean }) {
  return (
    <div className={slim ? 'stars slim' : 'stars'}>
      {stars.map((s) => (
        <Link key={s.slug} href={`/work/${s.slug}/`} className={`star ${s.tone}`}>
          <Img src={`/media/art/${s.art}.webp`} alt="" eager={slim} />
          <div><h2 className={slim ? 'name' : 'title'}>{s.name}<span className="soon">Soon</span></h2><p>{s.line}</p></div>
        </Link>
      ))}
    </div>
  );
}
