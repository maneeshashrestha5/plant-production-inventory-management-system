
import { useEffect, useState } from 'react'
import './Reports.css'

const API_URL = 'http://localhost/plant-management-api/reports.php'

function Reports({ onBack }) {
  const [month, setMonth] = useState('12')
  const [year, setYear] = useState('2026')
  const [reports, setReports] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const months = [
  { value: '1', label: 'January' },
  { value: '2', label: 'February' },
  { value: '3', label: 'March' },
  { value: '4', label: 'April' },
  { value: '5', label: 'May' },
  { value: '6', label: 'June' },
  { value: '7', label: 'July' },
  { value: '8', label: 'August' },
  { value: '9', label: 'September' },
  { value: '10', label: 'October' },
  { value: '11', label: 'November' },
  { value: '12', label: 'December' }
]

  async function loadReports() {
    if (!month || !year || Number(year) < 2000) {
      setError('Please select a valid month and year.')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch(
        `${API_URL}?month=${month}&year=${year}`
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Unable to load reports.')
      }

      setReports(data)
    } catch (err) {
      console.error('Report error:', err)
      setError(err.message)
      setReports(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadReports()
  }, [month, year])

  function ReportTable({ title, columns, data }) {
    return (
      <section className="report-card">
        <h2>{title} ({data.length})</h2>

        {data.length === 0 ? (
          <p>No records found for this period.</p>
        ) : (
          <div className="report-table-wrapper">
            <table>
              <thead>
                <tr>
                  {columns.map((column) => (
                    <th key={column.label}>{column.label}</th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {data.map((record) => (
                  <tr key={record.id}>
                    {columns.map((column) => (
                      <td key={column.label}>
                        {record[column.key] || '-'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    )
  }

  return (
    <div className="reports-page">

      <header>
        <h1>Monthly Reports</h1>
        <p>Plant Production and Inventory Management System</p>
        <button type="button" onClick={onBack}>
          Back to Dashboard
        </button>
      </header>

      <div className="reports-filter">
        <label>Select Month:</label>

        <select
          value={month}
          onChange={(e) => setMonth(e.target.value)}
        >
          {months.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>

        <label>Select Year:</label>

        <input
          type="number"
          min="2000"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />

        <button type="button" onClick={loadReports}>
          Generate Reports
        </button>
      </div>

      {loading && <p>Loading reports...</p>}

      {error && <p className="report-notice">{error}</p>}

      {reports && !loading && (
        <>
          <h2>Report Summary</h2>

          <div className="report-sections">
            <div className="report-card">
              <h3>Plants Received</h3>
              <h2>{reports.plants_received.length}</h2>
              <p>New plant records</p>
            </div>

            <div className="report-card">
              <h3>Production Records</h3>
              <h2>{reports.production.length}</h2>
              <p>Production entries</p>
            </div>

            <div className="report-card">
              <h3>Damage / Death Records</h3>
              <h2>{reports.damage.length}</h2>
              <p>Recorded incidents</p>
            </div>

            <div className="report-card">
              <h3>Dispatch Records</h3>
              <h2>{reports.dispatch.length}</h2>
              <p>Dispatch entries</p>
            </div>
          </div>

          <ReportTable
            title="Plants Received Report"
            data={reports.plants_received}
            columns={[
              { key: 'plant_name', label: 'Plant Name' },
              { key: 'category', label: 'Category' },
              { key: 'date_received', label: 'Date Received' }
            ]}
          />

          <ReportTable
            title="Production Report"
            data={reports.production}
            columns={[
              { key: 'plant_name', label: 'Plant Name' },
              { key: 'production_stage', label: 'Production Stage' },
              { key: 'production_date', label: 'Production Date' },
              { key: 'quantity', label: 'Quantity' },
              { key: 'notes', label: 'Notes' }
            ]}
          />

          <ReportTable
            title="Damaged / Dead Plants Report"
            data={reports.damage}
            columns={[
              { key: 'plant_name', label: 'Plant Name' },
              { key: 'incident_date', label: 'Incident Date' },
              { key: 'incident_type', label: 'Incident Type' },
              { key: 'quantity_affected', label: 'Quantity Affected' },
              { key: 'production_stage', label: 'Production Stage' },
              { key: 'reason', label: 'Reason' }
            ]}
          />

          <ReportTable
            title="Dispatch Report"
            data={reports.dispatch}
            columns={[
              { key: 'plant_name', label: 'Plant Name' },
              { key: 'quantity_dispatched', label: 'Quantity' },
              { key: 'dispatch_date', label: 'Dispatch Date' },
              { key: 'destination', label: 'Destination' },
              { key: 'notes', label: 'Notes' }
            ]}
          />

          <ReportTable
            title="Current Inventory Report"
            data={reports.inventory}
            columns={[
              { key: 'plant_name', label: 'Plant Name' },
              { key: 'available_quantity', label: 'Available Quantity' },
              { key: 'location', label: 'Location' },
              { key: 'record_date', label: 'Record Date' }
            ]}
          />

          <p className="report-notice">
            Inventory displays the current recorded inventory.
            Other reports are filtered by the selected month and year.
          </p>
        </>
      )}
    </div>
  )
}

export default Reports
