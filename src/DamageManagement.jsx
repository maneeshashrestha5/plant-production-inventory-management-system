
import { useEffect, useState } from 'react'
import './DamageManagement.css'

const DAMAGE_API = 'http://localhost/plant-management-api/damage.php'
const PLANT_API = 'http://localhost/plant-management-api/plants.php'

function DamageManagement({ onBack }) {
  const [records, setRecords] = useState([])
  const [plants, setPlants] = useState([])
  const [plantId, setPlantId] = useState('')
  const [incidentDate, setIncidentDate] = useState('')
  const [incidentType, setIncidentType] = useState('')
  const [quantity, setQuantity] = useState('')
  const [reason, setReason] = useState('')
  const [stage, setStage] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const selectedPlant = plants.find(
    (plant) => String(plant.id) === String(plantId)
  )

  async function loadData() {
    try {
      const [plantResponse, damageResponse] = await Promise.all([
        fetch(PLANT_API),
        fetch(DAMAGE_API),
      ])

      const plantData = await plantResponse.json()
      const damageData = await damageResponse.json()

      if (!plantResponse.ok || !Array.isArray(plantData)) {
        throw new Error('Could not load plants.')
      }

      if (!damageResponse.ok || !Array.isArray(damageData)) {
        throw new Error('Could not load damage records.')
      }

      setPlants(plantData)
      setRecords(damageData)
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
      const response = await fetch(DAMAGE_API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          plant_id: plantId,
          incident_date: incidentDate,
          incident_type: incidentType,
          quantity_affected: quantity,
          production_stage: stage,
          reason: reason,
        }),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Could not save record.')
      }

      setPlantId('')
      setIncidentDate('')
      setIncidentType('')
      setQuantity('')
      setReason('')
      setStage('')

      setMessage('Damage record saved successfully!')
      await loadData()
    } catch (error) {
      setMessage(error.message || 'Could not connect to the server.')
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this record?'
    )

    if (!confirmed) return

    try {
      const response = await fetch(DAMAGE_API, {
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

      setMessage('Damage record deleted successfully!')
      await loadData()
    } catch (error) {
      setMessage(error.message || 'Could not delete record.')
    }
  }

  return (
    <div className="damage-page">
      <header className="damage-header">
        <div>
          <h1>Damaged / Dead Plants</h1>
          <p>Record and monitor plant damage and death</p>
        </div>

        <button type="button" onClick={onBack}>
          Back to Dashboard
        </button>
      </header>

      <section className="damage-section">
        <h2>Add Damage / Death Record</h2>

        <form onSubmit={handleSubmit}>
          <label>Plant Name</label>
          <select
            value={plantId}
            onChange={(e) => {
              setPlantId(e.target.value)
              setIncidentDate('')
            }}
            required
          >
            <option value="">Select plant</option>
            {plants.map((plant) => (
              <option key={plant.id} value={plant.id}>
                {plant.plant_name}
              </option>
            ))}
          </select>

          <label>Date Received</label>
          <input
            type="date"
            value={selectedPlant?.date_received || ''}
            readOnly
            required
          />

          <label>Damage / Death Date</label>
          <input
            type="date"
            value={incidentDate}
            min={selectedPlant?.date_received || undefined}
            onChange={(e) => setIncidentDate(e.target.value)}
            required
          />

          <label>Incident Type</label>
          <select
            value={incidentType}
            onChange={(e) => setIncidentType(e.target.value)}
            required
          >
            <option value="">Select type</option>
            <option value="Damaged">Damaged</option>
            <option value="Dead">Dead</option>
          </select>

          <label>Quantity Affected</label>
          <input
            type="number"
            min="1"
            step="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="Enter quantity"
            required
          />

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
          </select>

          <label>Reason (if known)</label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Enter reason, if known"
            rows="3"
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Saving...' : 'Save Record'}
          </button>
        </form>

        {message && <p role="status">{message}</p>}
      </section>

      <section className="damage-section">
        <h2>Damage / Death Records ({records.length})</h2>

        <div className="damage-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Plant</th>
                <th>Date Received</th>
                <th>Incident Date</th>
                <th>Type</th>
                <th>Quantity</th>
                <th>Stage</th>
                <th>Reason</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {records.length === 0 ? (
                <tr>
                  <td colSpan="8">No records available.</td>
                </tr>
              ) : (
                records.map((record) => (
                  <tr key={record.id}>
                    <td>{record.plant_name}</td>
                    <td>{record.date_received}</td>
                    <td>{record.incident_date}</td>
                    <td>{record.incident_type}</td>
                    <td>{record.quantity_affected}</td>
                    <td>{record.production_stage}</td>
                    <td>{record.reason || '-'}</td>
                    <td>
                      <button
                        type="button"
                        className="damage-delete-button"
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

export default DamageManagement
