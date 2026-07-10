/**I 
 *
 *  *** This replaces filter.js ***
 *  Original approach: querySelector + classList + addEventListener (imperative).
 *  React approach:    the parent holds `activeCategory` in useState;
 *                     this component receives it as a prop and fires a
 *                     callback — zero direct DOM manipulation needed.
 *
 * Props:
 *  - categories    {Array<{id, label}>} — Button definitions.
 *  - activeCategory {string}            — Currently selected category id.
 *  - onSelect       {function}          — Called with the chosen category id.
 */
export default function CategoryFilter({ categories, activeCategory, onSelect }) {
  return (
    <section className="py-4">
      <div className="container text-center">
        <div className="btn-group" role="group" aria-label="Category filters">
          {categories.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className={`btn btn-outline-secondary${activeCategory === id ? ' active' : ''}`}
              onClick={() => onSelect(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
