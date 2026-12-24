import { sido } from './sido';
import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useLocalePath } from '../i18n/useLang';
import type { NewsBlock, NewsMeta } from './types';
import { renderEmbed } from './site';

/**
 * Jutun runko lohkoista. Ei HTML:ää eikä markdownia tekstin sisällä: teksti renderöidään
 * sellaisenaan, joten kielitiedosto ei voi rikkoa sivua eikä tuoda skriptiä.
 */
export default function Prose({ blocks, meta, afterIntro }: { blocks: NewsBlock[]; meta: NewsMeta; /** Sisältö alkukappaleiden jälkeen, ennen ensimmäistä väliotsikkoa. */ afterIntro?: ReactNode }) {
  const to = useLocalePath();
  const ekaOtsikko = blocks.findIndex((b) => b.t === 'h2');
  return (
    <div className="nw-prose">
      {blocks.map((b, i) => {
        switch (b.t) {
          case 'p':
            return <p key={i}>{sido(b.text)}</p>;
          case 'h2':
            return <Fragment key={i}>{i === ekaOtsikko && afterIntro}<h2 className="serif">{sido(b.text)}</h2></Fragment>;
          case 'ul':
            return <ul key={i}>{b.items.map((it, j) => <li key={j}>{sido(it)}</li>)}</ul>;
          case 'note':
            return <p key={i} className="nw-note">{sido(b.text)}</p>;
          case 'link':
            return (
              <p key={i} className="nw-linkp">
                {sido(b.text)}{' '}
                <Link to={to(b.href)} className="nw-inlink">{b.label} →</Link>
              </p>
            );
          case 'embed':
            return <Fragment key={i}>{renderEmbed(b, meta)}</Fragment>;
          default:
            return null;
        }
      })}
    </div>
  );
}
