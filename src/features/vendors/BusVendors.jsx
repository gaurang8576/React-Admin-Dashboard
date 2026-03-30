import DataTable from '../../components/ui/DataTable/DataTable';
import { VENDOR_COLUMNS } from '../../data/tableColumns';
import './BusVendors.css';

const BusVendors = ({ filteredSortedVendors }) => {
  return (
    <div className="vendors-content" style={{ padding: 0 }}>
      {/* ── Table ── */}
      <DataTable
        columns={VENDOR_COLUMNS}
        rows={filteredSortedVendors}
        emptyMessage="No vendors found"
        renderRow={(v, i) => (
          <tr key={v.vendorId || i}>
            <td>{v.vendorName || v.name || 'N/A'}</td>
            <td>{v.contactNo || v.contact || v.phone || 'N/A'}</td>
            <td className="truncate">{v.emailId || v.email || 'N/A'}</td>
          </tr>
        )}
      />
    </div>
  );
};

export default BusVendors;
