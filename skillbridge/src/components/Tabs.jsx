// Reusable tab bar.  tabs = [{ key: 'friends', label: 'My Friends (3)' }, ...]
export default function Tabs({ tabs, active, onChange }) {
  return (
    <ul className="nav nav-tabs mb-4">
      {tabs.map((tab) => (
        <li className="nav-item" key={tab.key}>
          <button
            className={`nav-link ${active === tab.key ? 'active' : ''}`}
            onClick={() => onChange(tab.key)}
          >
            {tab.label}
          </button>
        </li>
      ))}
    </ul>
  )
}
