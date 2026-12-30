import { useState } from "react";
import "./StandingsTable.css";
import standings from "../assets/data.json";

const SEASONS = ["2024", "2025", "2026"];
const CATEGORIES = ["MotoGP", "Moto2", "Moto3"];
const TYPES = ["Riders", "Constructors", "Teams"];

function StandingsTable() {
  const [season, setSeason] = useState("2024");
  const [category, setCategory] = useState("MotoGP");
  const [type, setType] = useState("Riders");

  const rows = standings[season]?.[category]?.[type] ?? [];

  return (
    <div className="standings-container">
      <div className="filters">
        <label>
          Season
          <select value={season} onChange={(e) => setSeason(e.target.value)}>
            {SEASONS.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </label>

        <label>
          Category
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>

        <label>
          Type
          <select value={type} onChange={(e) => setType(e.target.value)}>
            {TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
      </div>

      {rows.length === 0 ? (
        <p className="empty-state">
          No {type} data for {season} {category}.
        </p>
      ) : (
        <table className="standings-table">
          <thead>
            <tr>
              <th>Pos</th>
              <th>{type.slice(0, -1)}</th>
              <th>Pts</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={`${season}-${category}-${type}-${row.name}`}>
                <td>{row.position}</td>
                <td>{row.name}</td>
                <td>{row.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StandingsTable;