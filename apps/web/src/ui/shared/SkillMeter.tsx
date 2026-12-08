import { MAX_SKILL_LEVEL } from '../../domain/portfolio';

interface SkillMeterProps {
  level: number;
}

const SEGMENT_NUMBERS = Array.from({ length: MAX_SKILL_LEVEL }, (_, index) => index + 1);

export function SkillMeter({ level }: SkillMeterProps) {
  return (
    <span className="meter" role="img" aria-label={`Niveau ${level} sur ${MAX_SKILL_LEVEL}`}>
      {SEGMENT_NUMBERS.map((segment) => (
        <i key={segment} data-filled={segment <= level} />
      ))}
    </span>
  );
}
