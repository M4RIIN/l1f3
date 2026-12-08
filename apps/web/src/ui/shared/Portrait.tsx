import { CrtScreen } from './CrtScreen';
import { usePortraitPlayback } from './usePortraitPlayback';

interface PortraitProps {
  firstName: string;
}

export function Portrait({ firstName }: PortraitProps) {
  const { playing, toggle } = usePortraitPlayback();
  const source = playing ? '/portrait-animation.gif' : '/portrait-fixe.png';

  return (
    <figure className="portrait">
      <CrtScreen title="PORTRAIT_001" indicator={playing ? 'ROT 360°' : 'FIXE'}>
        <div className="portrait__picture">
          <img src={source} width={315} height={311} alt={`Portrait de ${firstName} sur un écran cathodique ambré`} />
          <span className="portrait__scanlines" aria-hidden="true" />
        </div>
      </CrtScreen>
      <button type="button" className="button button--small" aria-pressed={!playing} onClick={toggle}>
        {playing ? 'Figer le portrait' : 'Animer le portrait'}
      </button>
    </figure>
  );
}
