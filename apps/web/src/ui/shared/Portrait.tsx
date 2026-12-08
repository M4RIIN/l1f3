import { usePortraitPlayback } from './usePortraitPlayback';

interface PortraitProps {
  firstName: string;
}

export function Portrait({ firstName }: PortraitProps) {
  const { playing, toggle } = usePortraitPlayback();
  const source = playing ? '/portrait-animation.gif' : '/portrait-fixe.png';

  return (
    <figure className="portrait">
      <div className="portrait__screen">
        <img src={source} width={315} height={311} alt={`Portrait de ${firstName} sur un écran cathodique ambré`} />
        <span className="portrait__scanlines" aria-hidden="true" />
        <span className="portrait__corner portrait__corner--tl" aria-hidden="true" />
        <span className="portrait__corner portrait__corner--br" aria-hidden="true" />
      </div>
      <button type="button" className="button button--small" aria-pressed={!playing} onClick={toggle}>
        {playing ? 'Figer le portrait' : 'Animer le portrait'}
      </button>
    </figure>
  );
}
