import { useRef, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';

export default function BookFilterBar({ groups, filters, update }) {
  const drawer = useRef(null);
  const [draft, setDraft] = useState({});
  const reset = Object.fromEntries(groups.map(group => [group.key, 'all']));

  function fields(mobile) {
    const values = mobile ? draft : filters;
    return groups.map(({ key, title, options }) => (
      <fieldset key={key}>
        <legend>{title}</legend>
        {Object.entries({ all: 'All', ...options }).map(([value, label]) => (
          <label key={value}>
            <input type="radio" name={(mobile ? 'drawer-' : 'side-') + key}
              value={value} checked={values[key] === value}
              onChange={() => mobile ? setDraft({ ...draft, [key]: value }) : update({ [key]: value })} />
            {label}
          </label>
        ))}
        {key === 'price' && <small>Includes reference prices for catalogue-only books.</small>}
      </fieldset>
    ));
  }

  return (
    <>
      <aside aria-label="Book filters">{fields(false)}</aside>
      <button className="filter-open" aria-haspopup="dialog" onClick={() => {
        setDraft(Object.fromEntries(groups.map(({ key }) => [key, filters[key]])));
        drawer.current.showModal();
      }}><SlidersHorizontal size={16} /> Filters</button>
      <dialog ref={drawer} className="catalog-drawer" aria-labelledby="drawer-heading">
        <header><h3 id="drawer-heading">Filters</h3>
          <button aria-label="Close filters" onClick={() => drawer.current.close()}><X /></button>
        </header>
        <div>{fields(true)}</div>
        <footer>
          <button onClick={() => setDraft(reset)}>Reset</button>
          <button onClick={() => { drawer.current.close(); update(draft, { jump: true }); }}>Apply filters</button>
        </footer>
      </dialog>
    </>
  );
}
