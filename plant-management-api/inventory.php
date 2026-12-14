
<?php
include 'db.php';

if ($_SERVER["REQUEST_METHOD"] === "GET") {

    $sql = "SELECT inventory.id, inventory.plant_id,
                   plants.plant_name,
                   inventory.available_quantity,
                   inventory.location,
                   inventory.record_date
            FROM inventory
            JOIN plants ON inventory.plant_id = plants.id
            ORDER BY inventory.id DESC";

    $result = $conn->query($sql);

    $records = [];

    while ($row = $result->fetch_assoc()) {
        $records[] = $row;
    }

    echo json_encode($records);
}

elseif ($_SERVER["REQUEST_METHOD"] === "POST") {

    $data = json_decode(file_get_contents("php://input"), true);

    $plant_id = $data["plant_id"];
    $quantity = $data["available_quantity"];
    $location = $data["location"];
    $record_date = $data["record_date"];

    $stmt = $conn->prepare(
        "INSERT INTO inventory
        (plant_id, available_quantity, location, record_date)
        VALUES (?, ?, ?, ?)"
    );

    $stmt->bind_param(
        "iiss",
        $plant_id,
        $quantity,
        $location,
        $record_date
    );

    if ($stmt->execute()) {
        echo json_encode(["message" => "Inventory saved successfully"]);
    } else {
        http_response_code(500);
        echo json_encode(["error" => "Failed to save inventory"]);
    }
}

elseif ($_SERVER["REQUEST_METHOD"] === "DELETE") {

    $data = json_decode(file_get_contents("php://input"), true);
    $id = $data["id"];

    $stmt = $conn->prepare("DELETE FROM inventory WHERE id = ?");
    $stmt->bind_param("i", $id);

    if ($stmt->execute()) {
        echo json_encode(["message" => "Inventory deleted successfully"]);
    } else {
        http_response_code(500);
        echo json_encode(["error" => "Failed to delete inventory"]);
    }
}
?>
