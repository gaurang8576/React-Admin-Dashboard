import './DataTable.css';

/**
 * Generic data table.
 * Props:
 *   columns    - Array of { label, width } objects for the header
 *   rows       - Array of data items
 *   renderRow  - (item, index) => <tr> JSX
 *   emptyMessage - String shown when rows is empty
 */
const DataTable = ({ columns, rows, renderRow, emptyMessage = 'No data found' }) => (
  <div className="data-table-wrapper">
    <div className="data-table-scroll">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((col, i) => (
              <th key={i} style={{ width: col.width }}>{col.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr className="data-table-empty">
              <td colSpan={columns.length}>{emptyMessage}</td>
            </tr>
          ) : (
            rows.map((row, i) => renderRow(row, i))
          )}
        </tbody>
      </table>
    </div>
  </div>
);

export default DataTable;
