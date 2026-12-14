Plant Production and Inventory Management System

1. Project Overview

The Plant Production and Inventory Management System is a web-based application developed for Ashok Medicinal and Aromatic Plants Centre.

The system is designed to simplify and manage plant production, inventory, damage records, dispatch operations, and reporting through a centralized platform.

It helps maintain organized records, monitor plant-related activities, and improve overall management efficiency.

2. Project Objectives

- To maintain plant information and records.
- To manage plant production activities.
- To monitor available inventory.
- To record damaged plants and materials.
- To manage dispatch information.
- To generate reports for better decision-making.
- To improve the efficiency of plant management operations.

3. Technologies Used

Frontend:

- React.js
- JavaScript
- HTML5
- CSS3
- Vite

Backend:

- PHP

Database:

- MySQL

Development Tools:

- Visual Studio Code
- XAMPP
- phpMyAdmin
- Git
- GitHub

4. Main Modules

1. Dashboard Management
2. Plant Management
3. Production Management
4. Inventory Management
5. Damage Management
6. Dispatch Management
7. Reports Management

5. Project Structure

plant-production-inventory-management-system/
│
├── database/
│   └── plant_management.sql
│
├── plant-management-api/
│   ├── db.php
│   ├── plants.php
│   ├── production.php
│   ├── inventory.php
│   ├── damage.php
│   ├── dispatch.php
│   └── reports.php
│
├── public/
│
├── src/
│   ├── App.jsx
│   ├── Dashboard.jsx
│   ├── PlantManagement.jsx
│   ├── ProductionManagement.jsx
│   ├── InventoryManagement.jsx
│   ├── DamageManagement.jsx
│   ├── DispatchManagement.jsx
│   └── Reports.jsx
│
├── package.json
├── package-lock.json
└── README.md

6. Installation and Setup

Frontend Setup

1. Clone the repository:

git clone https://github.com/maneeshashrestha5/plant-production-inventory-management-system.git

2. Open the project folder:

cd plant-production-inventory-management-system

3. Install dependencies:

npm install

4. Start the development server:

npm run dev

5. Open the localhost URL displayed in the terminal.

Backend Setup

1. Install and open XAMPP.
2. Start Apache and MySQL.
3. Copy the "plant-management-api" folder into the XAMPP "htdocs" directory.
4. Configure the database connection in "db.php".

Database Setup

1. Open phpMyAdmin.
2. Create or select the required MySQL database.
3. Import the "database/plant_management.sql" file.
4. Ensure the database configuration in "db.php" matches your database.

7. GitHub Repository

Project Source Code:

https://github.com/maneeshashrestha5/plant-production-inventory-management-system

8. Project Status

The project source code is maintained on GitHub. Application testing and verification of frontend, backend, and database integration are part of the development process.

9. Future Enhancements

- User authentication and role-based access.
- Improved reporting and analytics.
- Data visualization.
- Automated inventory alerts.
- Online deployment and accessibility.
