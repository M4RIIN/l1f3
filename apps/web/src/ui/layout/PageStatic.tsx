interface PageStaticProps {
  burst: number;
}

export function PageStatic({ burst }: PageStaticProps) {
  if (burst === 0) return null;

  return (
    <div key={burst} className="page-static" aria-hidden="true">
      <span className="page-static__noise" />
      <span className="page-static__tear page-static__tear--high" />
      <span className="page-static__tear page-static__tear--low" />
    </div>
  );
}
