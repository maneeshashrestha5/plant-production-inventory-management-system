
import { useEffect, useState } from 'react'
import './ProductionManagement.css'

const PRODUCTION_API = 'http://localhost/plant-management-api/production.php'
const PLANT_API = 'http://localhost/plant-management-api/plants.php'

function ProductionManagement({ onBack }) {
  const [records, setRecords] = useState([])
  const [plants, setPlants] = useState([])
  const [plantId, setPlantId] = useState('')
  const [stage, setStage] = useState('')
  const [startDate, setStartDate] = useState('')
  const [quantity, setQuantity] = useState('')
  const [notes, setNotes] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function loadData() {
    try {
      const [plantResponse, productionResponse] = await Promise.all([
        fetch(PLANT_API),
        fetch(PRODUCTION_API),
      ])

      const plantData = await plantResponse.json()
      const productionData = await productionResponse.json()

      if (!plantResponse.ok || !Array.isArray(plantData)) {
        throw new Error('Could not load plants.')
      }

      if (!productionResponse.ok || !Array.isArray(productionData)) {
        throw new Error('Could not load production records.')
      }

      setPlants(plantData)
      setRecords(productionData)
    } catch (error) {
      setMessage(error.message || 'Could not load records. Check XAMPP.')
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const response = await fetch(PRODUCTION_API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          plant_id: plantId,
          production_stage: stage,
          production_date: startDate,
          quantity: quantity,
          notes: notes,
        }),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Could not save production record.')
      }

      setPlantId('')
      setStage('')
      setStartDate('')
      setQuantity('')
      setNotes('')

      setMessage('Production record saved successfully!')
      await loadData()
    } catch (error) {
      setMessage(error.message || 'Could not connect to the server.')
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this production record?'
    )

    if (!confirmed) return

    try {
      const response = await fetch(PRODUCTION_API, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id }),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Could not delete record.')
      }

      setMessage('Production record deleted successfully!')
      await loadData()
    } catch (error) {
      setMessage(error.message || 'Could not delete record.')
    }
  }

  return (
    <div className="production-page">
      <header className="production-header">
        <div>
          <h1>Production Management</h1>
          <p>Track plant production stages and quantities</p>
        </div>

        <button type="button" onClick={onBack}>
          Back to Dashboard
        </button>
      </header>

      <section className="production-section">
        <h2>Add Production Record</h2>

        <form onSubmit={handleSubmit}>
          <label>Plant Name</label>
          <select
            value={plantId}
            onChange={(e) => setPlantId(e.target.value)}
            required
          >
            <option value="">Select plant</option>
            {plants.map((plant) => (
              <option key={plant.id} value={plant.id}>
                {plant.plant_name}
              </option>
            ))}
          </select>

          <label>Production Stage</label>
          <select
            value={stage}
            onChange={(e) => setStage(e.target.value)}
            required
          >
            <option value="">Select stage</option>
            <option value="Seedling">Seedling</option>
            <option value="Growing">Growing</option>
            <option value="Mature">Mature</option>
            <option value="Ready for Dispatch">Ready for Dispatch</option>
          </select>

          <label>Production Date</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
          />

          <label>Quantity</label>
          <input
            type="number"
            min="1"
            step="1"
            placeholder="Enter quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            required
          />

          <label>Notes (optional)</label>
          <textarea
            rows="3"
            placeholder="Enter production notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Saving...' : 'Save Production Record'}
          </button>
        </form>

        {message && <p role="status">{message}</p>}
      </section>

      <section className="production-section">
        <h2>Production Records ({records.length})</h2>

        <div className="production-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Plant Name</th>
                <th>Stage</th>
                <th>Production Date</th>
                <th>Quantity</th>
                <th>Notes</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {records.length === 0 ? (
                <tr>
                  <td colSpan="6">No production records found.</td>
                </tr>
              ) : (
                records.map((record) => (
                  <tr key={record.id}>
                    <td>{record.plant_name}</td>
                    <td>{record.production_stage}</td>
                    <td>{record.production_date}</td>
                    <td>{record.quantity}</td>
                    <td>{record.notes || '-'}</td>
                    <td>
                      <button
                        type="button"
                        className="production-delete-button"
                        onClick={() => handleDelete(record.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export default ProductionManagement
