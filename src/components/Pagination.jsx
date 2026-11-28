export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;
  return <div className="pagination"><span>Page {page} of {pages}</span><div><button disabled={page === 1} onClick={() => onChange(page - 1)}>Previous</button><button disabled={page === pages} onClick={() => onChange(page + 1)}>Next</button></div></div>;
}
