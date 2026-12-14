
import './Dashboard.css'

function Dashboard({ onLogout, onOpenModule }) {
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1>Plant Management System</h1>
          <p>Plant Production and Inventory Management</p>
        </div>

        <button onClick={onLogout}>Logout</button>
      </header>

      <h2>Dashboard</h2>
      <p>Welcome to the Plant Management System.</p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Plants</h3>
          <p>0</p>
        </div>

        <div className="dashboard-card">
          <h3>Production</h3>
          <p>0</p>
        </div>

        <div className="dashboard-card">
          <h3>Damaged / Dead</h3>
          <p>0</p>
        </div>

        <div className="dashboard-card">
          <h3>Dispatched</h3>
          <p>0</p>
        </div>
      </div>

      <h2>System Modules</h2>

      <div className="dashboard-modules">
        <button onClick={() => onOpenModule('plants')}>
          Plant Management
        </button>

        <button onClick={() => onOpenModule('production')}>
          Production
        </button>

        <button onClick={() => onOpenModule('inventory')}>
          Inventory
        </button>

        <button onClick={() => onOpenModule('damage')}>
          Damaged / Dead
        </button>

        <button onClick={() => onOpenModule('dispatch')}>
          Dispatch
        </button>

        <button onClick={() => onOpenModule('reports')}>
          Reports
        </button>
      </div>
    </div>
  )
}

export default Dashboard