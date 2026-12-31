import type { CSSProperties, ReactNode } from 'react';
import '../shape'; // the lit edges of a style
import { EmptyFrame } from './frame';
import type { Empty } from './shared';
import './scene.css';

type Props = {
  look: string;
  empty: Empty;
  /** The grounds behind the words, all in one element, so a style can lay its lit edge round them. `true` if the stylesheet draws them alone. */
  ground?: ReactNode;
  /** What is drawn. A screen reader gets the same from the words. */
  children?: ReactNode;
  /** What stands beside the button. Default: what you will see after pressing it. */
  gain?: ReactNode;
  /** Stands above or beside the button and says how many there are, so only a screen reader needs the words. */
  count?: ReactNode;
  style?: CSSProperties;
};

/** What the nine drawn designs share: why the list is empty, and the way on. The stylesheet of the design puts them in their places. */
export function EmptyScene({ look, empty, ground, children, gain = empty.shows, count, style }: Props) {
  const { message, hint } = empty.props;
  return (
    <EmptyFrame look={`${look} empty-drawn`} empty={empty} style={style}>
      {ground && (
        <div className="empty-scene-ground" data-ui-edge aria-hidden="true">
          {ground}
        </div>
      )}
      {children && <div aria-hidden="true">{children}</div>}
      <div className="empty-reason">
        <h4>{message}</h4>
        {hint && <p>{hint}</p>}
      </div>
      <div className="empty-way">
        {gain && <p className={count ? 'empty-spoken' : 'empty-gain'}>{gain}</p>}
        {count}
        <button type="button" className="empty-button" onClick={empty.press}>
          {empty.action}
        </button>
      </div>
    </EmptyFrame>
  );
}

/** The number of entries that the button brings back, large, with its unit. */
export const Count = ({ empty }: { empty: Empty }) => (
  <div className="empty-count" aria-hidden="true">
    <b>{empty.number(empty.next.count)}</b> {empty.unitOf(empty.next)}
  </div>
);
