
<?php
include 'db.php';

$month = isset($_GET['month']) ? (int)$_GET['month'] : 0;
$year = isset($_GET['year']) ? (int)$_GET['year'] : 0;

if ($month < 1 || $month > 12 || $year < 2000) {
    http_response_code(400);
    echo json_encode(["error" => "Please provide a valid month and year."]);
    exit;
}

$startDate = sprintf("%04d-%02d-01", $year, $month);
$endDate = date("Y-m-d", strtotime($startDate . " +1 month"));

function getRecords($conn, $sql, $startDate, $endDate) {
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("ss", $startDate, $endDate);
    $stmt->execute();

    $result = $stmt->get_result();
    $records = [];

    while ($row = $result->fetch_assoc()) {
        $records[] = $row;
    }

    return $records;
}

$reports = [];

$reports['plants_received'] = getRecords(
    $conn,
    "SELECT id, plant_name, category, date_received
     FROM plants
     WHERE date_received >= ? AND date_received < ?
     ORDER BY date_received",
    $startDate,
    $endDate
);

$reports['production'] = getRecords(
    $conn,
    "SELECT production.id, plants.plant_name,
            production.production_stage,
            production.production_date,
            production.quantity,
            production.notes
     FROM production
     JOIN plants ON production.plant_id = plants.id
     WHERE production.production_date >= ?
       AND production.production_date < ?
     ORDER BY production.production_date",
    $startDate,
    $endDate
);

$reports['damage'] = getRecords(
    $conn,
    "SELECT damage_records.id, plants.plant_name,
            damage_records.incident_date,
            damage_records.incident_type,
            damage_records.quantity_affected,
            damage_records.production_stage,
            damage_records.reason
     FROM damage_records
     JOIN plants ON damage_records.plant_id = plants.id
     WHERE damage_records.incident_date >= ?
       AND damage_records.incident_date < ?
     ORDER BY damage_records.incident_date",
    $startDate,
    $endDate
);

$reports['dispatch'] = getRecords(
    $conn,
    "SELECT dispatch.id, plants.plant_name,
            dispatch.quantity_dispatched,
            dispatch.dispatch_date,
            dispatch.destination,
            dispatch.notes
     FROM dispatch
     JOIN plants ON dispatch.plant_id = plants.id
     WHERE dispatch.dispatch_date >= ?
       AND dispatch.dispatch_date < ?
     ORDER BY dispatch.dispatch_date",
    $startDate,
    $endDate
);

$inventorySql = "SELECT inventory.id, plants.plant_name,
                        inventory.available_quantity,
                        inventory.location,
                        inventory.record_date
                 FROM inventory
                 JOIN plants ON inventory.plant_id = plants.id
                 ORDER BY plants.plant_name";

$inventoryResult = $conn->query($inventorySql);
$reports['inventory'] = [];

while ($row = $inventoryResult->fetch_assoc()) {
    $reports['inventory'][] = $row;
}

echo json_encode($reports);
?>
