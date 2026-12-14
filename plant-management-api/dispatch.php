
<?php
include 'db.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $sql = "SELECT 
                dispatch.id,
                dispatch.plant_id,
                plants.plant_name,
                dispatch.quantity_dispatched,
                dispatch.dispatch_date,
                dispatch.destination,
                dispatch.notes
            FROM dispatch
            JOIN plants ON dispatch.plant_id = plants.id
            ORDER BY dispatch.id DESC";

    $result = $conn->query($sql);

    $records = [];

    while ($row = $result->fetch_assoc()) {
        $records[] = $row;
    }

    echo json_encode($records);
}

elseif ($method === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);

    $plant_id = $data['plant_id'];
    $quantity_dispatched = $data['quantity_dispatched'];
    $dispatch_date = $data['dispatch_date'];
    $destination = $data['destination'];
    $notes = $data['notes'] ?? '';

    $stmt = $conn->prepare(
        "INSERT INTO dispatch 
        (plant_id, quantity_dispatched, dispatch_date, destination, notes)
        VALUES (?, ?, ?, ?, ?)"
    );

    $stmt->bind_param(
        "iisss",
        $plant_id,
        $quantity_dispatched,
        $dispatch_date,
        $destination,
        $notes
    );

    if ($stmt->execute()) {
        echo json_encode(["message" => "Dispatch record saved successfully"]);
    } else {
        http_response_code(500);
        echo json_encode(["error" => "Failed to save dispatch record"]);
    }
}

elseif ($method === 'DELETE') {
    $data = json_decode(file_get_contents("php://input"), true);
    $id = $data['id'];

    $stmt = $conn->prepare("DELETE FROM dispatch WHERE id = ?");
    $stmt->bind_param("i", $id);

    if ($stmt->execute()) {
        echo json_encode(["message" => "Dispatch record deleted successfully"]);
    } else {
        http_response_code(500);
        echo json_encode(["error" => "Failed to delete dispatch record"]);
    }
}
?>
