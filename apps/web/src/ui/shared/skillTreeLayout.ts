import { Skill, SkillGroup } from '../../domain/portfolio';

export const TREE_WIDTH = 1000;
export const TREE_HEIGHT = 520;

const ROOT = { x: 500, y: 490 };
const FAMILY_ROW_Y = 415;
const SKILL_ROW_STEP = 75;
const SIDE_MARGIN = 85;
const RAISED_COLUMN_LIFT = 38;

export const ROW_GUIDE_HEIGHTS = [FAMILY_ROW_Y, FAMILY_ROW_Y - SKILL_ROW_STEP, FAMILY_ROW_Y - 2 * SKILL_ROW_STEP, FAMILY_ROW_Y - 3 * SKILL_ROW_STEP];

export interface Point {
  x: number;
  y: number;
}

export interface PositionedSkill extends Point {
  skill: Skill;
}

export interface PositionedGroup extends Point {
  slug: string;
  label: string;
  relatedTo: string[];
  skills: PositionedSkill[];
}

export interface SkillTreeLayout {
  root: Point;
  groups: PositionedGroup[];
}

export interface SkillLink {
  from: Skill;
  to: Skill;
  fromPoint: Point;
  toPoint: Point;
}

export interface FamilyLink {
  key: string;
  fromPoint: Point;
  toPoint: Point;
}

function columnX(index: number, count: number): number {
  const span = TREE_WIDTH - 2 * SIDE_MARGIN;
  return count === 1 ? ROOT.x : SIDE_MARGIN + (index * span) / (count - 1);
}

function columnLift(index: number): number {
  return index % 2 === 1 ? RAISED_COLUMN_LIFT : 0;
}

function positionSkills(skills: Skill[], x: number, lift: number): PositionedSkill[] {
  return skills.map((skill, index) => ({ skill, x, y: FAMILY_ROW_Y - lift - (index + 1) * SKILL_ROW_STEP }));
}

export function layoutSkillTree(groups: SkillGroup[]): SkillTreeLayout {
  return {
    root: ROOT,
    groups: groups.map(({ slug, label, relatedTo = [], skills }, index) => {
      const x = columnX(index, groups.length);
      const lift = columnLift(index);
      return { slug, label, relatedTo, x, y: FAMILY_ROW_Y - lift, skills: positionSkills(skills, x, lift) };
    }),
  };
}

export function relatedSkillLinks(groups: PositionedGroup[]): SkillLink[] {
  const positioned = groups.flatMap(({ skills }) => skills);
  const byName = new Map(positioned.map((entry) => [entry.skill.name, entry]));
  return positioned.flatMap(({ skill, x, y }) =>
    (skill.relatedTo ?? []).flatMap((relatedName) => {
      const related = byName.get(relatedName);
      return related ? [{ from: skill, to: related.skill, fromPoint: { x, y }, toPoint: { x: related.x, y: related.y } }] : [];
    }),
  );
}

export function relatedFamilyLinks(groups: PositionedGroup[]): FamilyLink[] {
  const bySlug = new Map(groups.map((group) => [group.slug, group]));
  return groups.flatMap((group) =>
    group.relatedTo.flatMap((slug) => {
      const related = bySlug.get(slug);
      return related ? [{ key: `${group.slug}>${slug}`, fromPoint: group, toPoint: related }] : [];
    }),
  );
}

export function asPercent(point: Point): { left: string; top: string } {
  return { left: `${(point.x / TREE_WIDTH) * 100}%`, top: `${(point.y / TREE_HEIGHT) * 100}%` };
}
