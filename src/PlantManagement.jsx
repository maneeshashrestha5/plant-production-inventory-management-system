
import { useEffect, useState } from 'react'
import './PlantManagement.css'

const API_URL = 'http://localhost/plant-management-api/plants.php'

function PlantManagement({ onBack }) {
  const [plants, setPlants] = useState([])
  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [dateReceived, setDateReceived] = useState('')
  const [search, setSearch] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function loadPlants() {
    try {
      const response = await fetch(API_URL)
      const data = await response.json()

      if (!response.ok || !Array.isArray(data)) {
        throw new Error('Could not load plant records.')
      }

      setPlants(data)
    } catch (error) {
      setMessage('Could not load plants. Check that XAMPP is running.')
    }
  }

  useEffect(() => {
    loadPlants()
  }, [])

  async function handleAddPlant(e) {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          plant_name: name,
          category: category,
          date_received: dateReceived,
        }),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Could not save plant.')
      }

      setName('')
      setCategory('')
      setDateReceived('')
      setMessage('Plant saved successfully!')
      await loadPlants()
    } catch (error) {
      setMessage(error.message || 'Could not connect to the server.')
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(id) {
     console.log('Deleting plant ID:', id)
  const confirmed = window.confirm(
    'Are you sure you want to delete this plant?'
  )

  if (!confirmed) return

  try {
    const response = await fetch(API_URL, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id }),
    })

    const data = await response.json()

    if (!response.ok || !data.success) {
      throw new Error(data.error || 'Could not delete plant.')
    }

    setMessage('Plant deleted successfully!')
    await loadPlants()
  } catch (error) {
    setMessage(error.message || 'Could not delete plant.')
  }
}

  const filteredPlants = plants.filter((plant) =>
    (plant.plant_name || '')
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <div className="plant-page">
      <header className="plant-header">
        <div>
          <h1>Plant Management</h1>
          <p>Manage medicinal and aromatic plants</p>
        </div>

        <button type="button" onClick={onBack}>
          Back to Dashboard
        </button>
      </header>

      <section className="plant-section">
        <h2>Add New Plant</h2>

        <form onSubmit={handleAddPlant}>
          <label>Plant Name</label>
          <input
            type="text"
            placeholder="Enter plant name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="">Select category</option>
            <option value="Medicinal">Medicinal</option>
            <option value="Aromatic">Aromatic</option>
            <option value="Other">Other</option>
          </select>

          <label>Date Received</label>
          <input
            type="date"
            value={dateReceived}
            onChange={(e) => setDateReceived(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Saving...' : 'Add Plant'}
          </button>
        </form>

        {message && <p role="status">{message}</p>}
      </section>

      <section className="plant-section">
        <h2>Plant Records ({filteredPlants.length})</h2>

        <input
          type="text"
          placeholder="Search by plant name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="plant-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Plant ID</th>
                <th>Plant Name</th>
                <th>Category</th>
                <th>Date Received</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredPlants.length === 0 ? (
                <tr>
                  <td colSpan="5">No plant records found.</td>
                </tr>
              ) : (
                filteredPlants.map((plant) => (
                  <tr key={plant.id}>
                    <td>{plant.id}</td>
                    <td>{plant.plant_name}</td>
                    <td>{plant.category}</td>
                    <td>{plant.date_received}</td>
                    <td>
                      <button
                        type="button"
                        className="delete-button"
                        onClick={() => handleDelete(plant.id)}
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

export default PlantManagement
