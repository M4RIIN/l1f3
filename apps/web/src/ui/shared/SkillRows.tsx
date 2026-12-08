import { Skill } from '../../domain/portfolio';
import { SkillMeter } from './SkillMeter';

interface SkillRowsProps {
  skills: Skill[];
  withNotes?: boolean;
}

export function SkillRows({ skills, withNotes = false }: SkillRowsProps) {
  return (
    <ul className="skill-rows">
      {skills.map(({ name, level, note }) => (
        <li key={name}>
          <span className="skill-rows__name">{name}</span>
          {withNotes && <span className="skill-rows__note">{note}</span>}
          <SkillMeter level={level} />
        </li>
      ))}
    </ul>
  );
}
