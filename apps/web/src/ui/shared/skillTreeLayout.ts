import { Skill, SkillGroup } from '../../domain/portfolio';

export const TREE_WIDTH = 1000;
export const TREE_HEIGHT = 520;
export const TREE_RING_RADII = [130, 250, 350];

const ROOT = { x: 500, y: 480 };
const FAMILY_RADIUS = 130;
const FIRST_FAMILY_ANGLE = 155;
const LAST_FAMILY_ANGLE = 25;
const LEAF_SPREAD_DEGREES = 17;
const LEAF_BASE_RADIUS = 200;
const LEAF_RADIUS_PER_LEVEL = 30;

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

function pointOnArc(radius: number, angleDegrees: number): Point {
  const angle = (angleDegrees * Math.PI) / 180;
  return { x: ROOT.x + radius * Math.cos(angle), y: ROOT.y - radius * Math.sin(angle) };
}

function familyAngle(index: number, count: number): number {
  if (count === 1) return (FIRST_FAMILY_ANGLE + LAST_FAMILY_ANGLE) / 2;
  const step = (FIRST_FAMILY_ANGLE - LAST_FAMILY_ANGLE) / (count - 1);
  return FIRST_FAMILY_ANGLE - index * step;
}

function positionSkills(skills: Skill[], angle: number): PositionedSkill[] {
  const middle = (skills.length - 1) / 2;
  return skills.map((skill, index) => ({
    skill,
    ...pointOnArc(LEAF_BASE_RADIUS + skill.level * LEAF_RADIUS_PER_LEVEL, angle + (index - middle) * LEAF_SPREAD_DEGREES),
  }));
}

export function layoutSkillTree(groups: SkillGroup[]): SkillTreeLayout {
  return {
    root: ROOT,
    groups: groups.map(({ slug, label, skills }, index) => {
      const angle = familyAngle(index, groups.length);
      return { slug, label, ...pointOnArc(FAMILY_RADIUS, angle), skills: positionSkills(skills, angle) };
    }),
  };
}

export function asPercent(point: Point): { left: string; top: string } {
  return { left: `${(point.x / TREE_WIDTH) * 100}%`, top: `${(point.y / TREE_HEIGHT) * 100}%` };
}
