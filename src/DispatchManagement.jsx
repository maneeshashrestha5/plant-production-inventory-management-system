
import { useEffect, useState } from 'react'
import './DispatchManagement.css'

const API_URL = 'http://localhost/plant-management-api/'

function DispatchManagement({ onBack }) {
  const [records, setRecords] = useState([])
  const [plants, setPlants] = useState([])

  const [plantId, setPlantId] = useState('')
  const [quantity, setQuantity] = useState('')
  const [dispatchDate, setDispatchDate] = useState('')
  const [destination, setDestination] = useState('')
  const [purpose, setPurpose] = useState('')

  // Load plants and dispatch records
  async function loadData() {
    try {
      const [plantResponse, dispatchResponse] = await Promise.all([
        fetch(API_URL + 'plants.php'),
        fetch(API_URL + 'dispatch.php')
      ])

      if (!plantResponse.ok || !dispatchResponse.ok) {
        throw new Error('Failed to load data')
      }

      const plantData = await plantResponse.json()
      const dispatchData = await dispatchResponse.json()

      setPlants(plantData)
      setRecords(dispatchData)
    } catch (error) {
      console.error('Loading error:', error)
      alert('Unable to load plants or dispatch records.')
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  // Save dispatch record
  async function handleSubmit(e) {
    e.preventDefault()

    try {
      const response = await fetch(API_URL + 'dispatch.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          plant_id: Number(plantId),
          quantity_dispatched: Number(quantity),
          dispatch_date: dispatchDate,
          destination: destination,
          notes: purpose
        })
      })

      const result = await response.json()

      if (!response.ok) {
        alert(result.error || 'Failed to save dispatch record.')
        return
      }

      alert('Dispatch record saved successfully!')

      setPlantId('')
      setQuantity('')
      setDispatchDate('')
      setDestination('')
      setPurpose('')

      await loadData()
    } catch (error) {
      console.error('Saving error:', error)
      alert('Unable to save dispatch record.')
    }
  }

  // Delete dispatch record
  async function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this record?')) {
      return
    }

    try {
      const response = await fetch(API_URL + 'dispatch.php', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ id: id })
      })

      const result = await response.json()

      if (!response.ok) {
        alert(result.error || 'Failed to delete record.')
        return
      }

      alert('Dispatch record deleted successfully!')

      await loadData()
    } catch (error) {
      console.error('Deleting error:', error)
      alert('Unable to delete dispatch record.')
    }
  }

  return (
    <div className="dispatch-page">

      <header className="dispatch-header">
        <div>
          <h1>Dispatch Management</h1>
          <p>Record plants dispatched from the center</p>
        </div>

        <button type="button" onClick={onBack}>
          Back to Dashboard
        </button>
      </header>

      <section className="dispatch-section">
        <h2>Add Dispatch Record</h2>

        <form onSubmit={handleSubmit}>

          <label>Plant Name</label>
          <select
            value={plantId}
            onChange={(e) => setPlantId(e.target.value)}
            required
          >
            <option value="">Select Plant</option>

            {plants.map((plant) => (
              <option key={plant.id} value={plant.id}>
                {plant.plant_name}
              </option>
            ))}
          </select>

          <label>Quantity Dispatched</label>
          <input
            type="number"
            min="1"
            step="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="Enter quantity"
            required
          />

          <label>Dispatch Date</label>
          <input
            type="date"
            value={dispatchDate}
            onChange={(e) => setDispatchDate(e.target.value)}
            required
          />

          <label>Destination</label>
          <input
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Enter destination"
            required
          />

          <label>Purpose / Notes</label>
          <textarea
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            placeholder="Enter purpose or notes"
            rows="3"
          />

          <button type="submit">Save Dispatch Record</button>

        </form>
      </section>

      <section className="dispatch-section">
        <h2>Dispatch Records ({records.length})</h2>

        <div className="dispatch-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Plant Name</th>
                <th>Quantity</th>
                <th>Dispatch Date</th>
                <th>Destination</th>
                <th>Purpose / Notes</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {records.length === 0 ? (
                <tr>
                  <td colSpan="6">
                    No dispatch records found.
                  </td>
                </tr>
              ) : (
                records.map((record) => (
                  <tr key={record.id}>
                    <td>{record.plant_name}</td>
                    <td>{record.quantity_dispatched}</td>
                    <td>{record.dispatch_date}</td>
                    <td>{record.destination}</td>
                    <td>{record.notes || '-'}</td>
                    <td>
                      <button
                        type="button"
                        className="dispatch-delete-button"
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

export default DispatchManagement
