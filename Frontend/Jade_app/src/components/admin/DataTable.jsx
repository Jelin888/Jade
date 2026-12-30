import styles from './DataTable.module.css';
import Loader from '../common/Loader';

/**
 * @param {string[]} columns - Column headers
 * @param {Array} data       - Row data objects
 * @param {function} renderRow - (row, index) => <tr>...</tr>
 * @param {boolean} loading
 * @param {string}  emptyText
 */
const DataTable = ({ columns, data = [], renderRow, loading, emptyText = 'No records found.' }) => (
  <div className={styles.wrapper}>
    {loading ? (
      <Loader text="Loading data..." />
    ) : data.length === 0 ? (
      <div className={styles.empty}>
        <span>📭</span>
        <p>{emptyText}</p>
      </div>
    ) : (
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col} className={styles.th}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => renderRow(row, i))}
          </tbody>
        </table>
      </div>
    )}
  </div>
);

export default DataTable;
