
import { useEffect, useState } from 'react'
import './InventoryManagement.css'

const API_URL = 'http://localhost/plant-management-api/'

function InventoryManagement({ onBack }) {
  const [records, setRecords] = useState([])
  const [plants, setPlants] = useState([])
  const [plantId, setPlantId] = useState('')
  const [quantity, setQuantity] = useState('')
  const [location, setLocation] = useState('')
  const [updatedDate, setUpdatedDate] = useState('')

  async function loadData() {
    try {
      const [plantResponse, inventoryResponse] = await Promise.all([
        fetch(API_URL + 'plants.php'),
        fetch(API_URL + 'inventory.php')
      ])

      if (!plantResponse.ok || !inventoryResponse.ok) {
        throw new Error('Failed to load records')
      }

      const plantData = await plantResponse.json()
      const inventoryData = await inventoryResponse.json()

      setPlants(plantData)
      setRecords(inventoryData)
    } catch (error) {
      console.error(error)
      alert('Unable to load inventory data.')
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()

    try {
      const response = await fetch(API_URL + 'inventory.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          plant_id: Number(plantId),
          available_quantity: Number(quantity),
          location: location,
          record_date: updatedDate
        })
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Failed to save inventory')
      }

      alert('Inventory saved successfully!')

      setPlantId('')
      setQuantity('')
      setLocation('')
      setUpdatedDate('')

      loadData()
    } catch (error) {
      console.error(error)
      alert(error.message)
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this record?')) {
      return
    }

    try {
      const response = await fetch(API_URL + 'inventory.php', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ id })
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Failed to delete record')
      }

      alert('Inventory record deleted successfully!')
      loadData()
    } catch (error) {
      console.error(error)
      alert(error.message)
    }
  }

  return (
    <div className="inventory-page">
      <header className="inventory-header">
        <div>
          <h1>Inventory Management</h1>
          <p>Track available plant quantities and locations</p>
        </div>

        <button type="button" onClick={onBack}>
          Back to Dashboard
        </button>
      </header>

      <section className="inventory-section">
        <h2>Add Inventory Record</h2>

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

          <label>Available Quantity</label>
          <input
            type="number"
            min="0"
            step="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="Enter quantity"
            required
          />

          <label>Location / Greenhouse</label>
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Enter location"
            required
          />

          <label>Record Date</label>
          <input
            type="date"
            value={updatedDate}
            onChange={(e) => setUpdatedDate(e.target.value)}
            required
          />

          <button type="submit">Save Inventory</button>
        </form>
      </section>

      <section className="inventory-section">
        <h2>Inventory Records ({records.length})</h2>

        <div className="inventory-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Plant Name</th>
                <th>Available Quantity</th>
                <th>Location</th>
                <th>Record Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {records.length === 0 ? (
                <tr>
                  <td colSpan="5">No inventory records found.</td>
                </tr>
              ) : (
                records.map((record) => (
                  <tr key={record.id}>
                    <td>{record.plant_name}</td>
                    <td>{record.available_quantity}</td>
                    <td>{record.location}</td>
                    <td>{record.record_date}</td>
                    <td>
                      <button
                        type="button"
                        className="inventory-delete-button"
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

export default InventoryManagement
