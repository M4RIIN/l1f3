export interface Branch {
  slug: string;
}

export function findBranchIndex(branches: Branch[], subSlug: string | undefined): number {
  return branches.findIndex(({ slug }) => slug === subSlug);
}

export function branchNumber(sectionNumber: string, branchIndex: number): string {
  return `${sectionNumber}.${branchIndex + 1}`;
}
