import { Skill, SkillGroup } from '../../domain/portfolio';

export const TREE_WIDTH = 1000;
export const TREE_HEIGHT = 520;
export const TREE_RING_RADII = [130, 290, 430];

const ROOT = { x: 500, y: 480 };
const FAMILY_STRETCH = 1.8;
export const LEAF_STRETCH = 1.3;
const NEAR_FAMILY_RADIUS = 100;
const FAR_FAMILY_RADIUS = 165;
const FIRST_FAMILY_ANGLE = 150;
const LAST_FAMILY_ANGLE = 30;
const FIRST_LEAF_RADIUS = 290;
const LEAF_RADIUS_STEP = 48;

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
  skills: PositionedSkill[];
}

export interface SkillTreeLayout {
  root: Point;
  groups: PositionedGroup[];
}

function pointOnArc(radius: number, angleDegrees: number, stretch: number): Point {
  const angle = (angleDegrees * Math.PI) / 180;
  return { x: ROOT.x + radius * stretch * Math.cos(angle), y: ROOT.y - radius * Math.sin(angle) };
}

function familyAngle(index: number, count: number): number {
  if (count === 1) return (FIRST_FAMILY_ANGLE + LAST_FAMILY_ANGLE) / 2;
  const step = (FIRST_FAMILY_ANGLE - LAST_FAMILY_ANGLE) / (count - 1);
  return FIRST_FAMILY_ANGLE - index * step;
}

function familyRadius(index: number): number {
  return index % 2 === 0 ? NEAR_FAMILY_RADIUS : FAR_FAMILY_RADIUS;
}

function positionSkills(skills: Skill[], angle: number): PositionedSkill[] {
  return skills.map((skill, index) => ({
    skill,
    ...pointOnArc(FIRST_LEAF_RADIUS + index * LEAF_RADIUS_STEP, angle, LEAF_STRETCH),
  }));
}

export function layoutSkillTree(groups: SkillGroup[]): SkillTreeLayout {
  return {
    root: ROOT,
    groups: groups.map(({ slug, label, skills }, index) => {
      const angle = familyAngle(index, groups.length);
      return { slug, label, ...pointOnArc(familyRadius(index), angle, FAMILY_STRETCH), skills: positionSkills(skills, angle) };
    }),
  };
}

export interface SkillLink {
  from: Skill;
  to: Skill;
  fromPoint: Point;
  toPoint: Point;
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

export function asPercent(point: Point): { left: string; top: string } {
  return { left: `${(point.x / TREE_WIDTH) * 100}%`, top: `${(point.y / TREE_HEIGHT) * 100}%` };
}
