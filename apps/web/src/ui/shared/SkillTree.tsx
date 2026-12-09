import { CSSProperties, useState } from "react";
import { Skill, SkillGroup } from "../../domain/portfolio";
import { branchHash } from "../navigation";
import { SkillMeter } from "./SkillMeter";
import {
  Point,
  ROW_GUIDE_HEIGHTS,
  SkillLink,
  TREE_HEIGHT,
  TREE_WIDTH,
  asPercent,
  layoutSkillTree,
  relatedSkillLinks,
} from "./skillTreeLayout";

interface SkillTreeProps {
  groups: SkillGroup[];
  activeSlug: string | undefined;
  sectionId: string;
}

function RelationLine({
  link,
  highlighted,
}: {
  link: SkillLink;
  highlighted: boolean;
}) {
  return (
    <line
      className="skill-tree__relation"
      x1={link.fromPoint.x}
      y1={link.fromPoint.y}
      x2={link.toPoint.x}
      y2={link.toPoint.y}
      data-highlighted={highlighted}
    />
  );
}

function Branch({
  from,
  to,
  active,
}: {
  from: Point;
  to: Point;
  active: boolean;
}) {
  return (
    <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} data-active={active} />
  );
}

export function SkillTree({ groups, activeSlug, sectionId }: SkillTreeProps) {
  const { root, groups: positioned } = layoutSkillTree(groups);
  const activeGroup =
    positioned.find(({ slug }) => slug === activeSlug) ?? positioned[0];
  const [selectedName, setSelectedName] = useState(
    activeGroup.skills[0].skill.name,
  );
  const links = relatedSkillLinks(positioned);
  const selected = positioned
    .flatMap(({ skills }) => skills)
    .find(({ skill }) => skill.name === selectedName)!.skill;

  return (
    <>
      <p className="hud-panel__caption">Arbre de compétences</p>
      <div className="skill-tree">
        <div
          className="skill-tree__canvas"
          role="group"
          aria-label="Arbre de compétences"
        >
          <svg
            className="skill-tree__lines"
            viewBox={`0 0 ${TREE_WIDTH} ${TREE_HEIGHT}`}
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            {ROW_GUIDE_HEIGHTS.map((height) => (
              <line
                key={height}
                className="skill-tree__row-guide"
                x1={0}
                y1={height}
                x2={TREE_WIDTH}
                y2={height}
              />
            ))}
            {links.map((link) => (
              <RelationLine
                key={`${link.from.name}>${link.to.name}`}
                link={link}
                highlighted={
                  link.from.name === selected.name ||
                  link.to.name === selected.name
                }
              />
            ))}
            {positioned
              .filter((group) => !group.hubless)
              .map((group) => (
                <g key={group.slug}>
                  <Branch
                    from={root}
                    to={group}
                    active={group === activeGroup}
                  />
                  {group.skills.map(({ skill, x, y }, index) => (
                    <Branch
                      key={skill.name}
                      from={index === 0 ? group : group.skills[index - 1]}
                      to={{ x, y }}
                      active={group === activeGroup}
                    />
                  ))}
                </g>
              ))}
          </svg>
          <span
            className="skill-tree__root"
            style={asPercent(root)}
            aria-hidden="true"
          >
            L1F3
          </span>
          {positioned.map((group) => (
            <div
              key={group.slug}
              className="skill-tree__family"
              data-active={group === activeGroup}
            >
              {!group.hubless && (
                <a
                  className="skill-tree__hub"
                  href={branchHash(sectionId, group.slug)}
                  style={asPercent(group)}
                  aria-label={`Famille ${group.label}`}
                  aria-current={group === activeGroup ? "true" : undefined}
                >
                  <span className="skill-tree__hub-dot" aria-hidden="true" />
                  <span className="skill-tree__hub-label" aria-hidden="true">
                    {group.label}
                  </span>
                </a>
              )}
              {group.skills.map(({ skill, x, y }) => (
                <SkillNode
                  key={skill.name}
                  skill={skill}
                  position={asPercent({ x, y })}
                  selected={skill.name === selected.name}
                  onSelect={() => setSelectedName(skill.name)}
                />
              ))}
            </div>
          ))}
        </div>
        <SkillReadout
          skill={selected}
          relatedNames={relatedNames(links, selected)}
        />
      </div>
    </>
  );
}

interface SkillNodeProps {
  skill: Skill;
  position: { left: string; top: string };
  selected: boolean;
  onSelect: () => void;
}

function SkillNode({ skill, position, selected, onSelect }: SkillNodeProps) {
  return (
    <button
      type="button"
      className="skill-node"
      style={{ ...position, "--level": skill.level } as CSSProperties}
      aria-pressed={selected}
      aria-label={`${skill.name}, niveau ${skill.level} sur 5`}
      onClick={onSelect}
      onMouseEnter={onSelect}
      onFocus={onSelect}
    >
      <span className="skill-node__dot" aria-hidden="true" />
      <span className="skill-node__label" aria-hidden="true">
        {skill.name}
      </span>
    </button>
  );
}

function relatedNames(links: SkillLink[], skill: Skill): string[] {
  const names = links.flatMap(({ from, to }) =>
    from.name === skill.name
      ? [to.name]
      : to.name === skill.name
        ? [from.name]
        : [],
  );
  return [...new Set(names)];
}

function SkillReadout({
  skill,
  relatedNames,
}: {
  skill: Skill;
  relatedNames: string[];
}) {
  return (
    <div className="skill-tree__readout" aria-live="polite">
      <p className="skill-tree__readout-name">{skill.name}</p>
      <p className="skill-tree__readout-note">{skill.note}</p>
      {relatedNames.length > 0 && (
        <p className="skill-tree__readout-related">
          Lié à : {relatedNames.join(", ")}
        </p>
      )}
      <SkillMeter level={skill.level} />
    </div>
  );
}
