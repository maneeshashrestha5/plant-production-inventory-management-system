
<?php
require_once "db.php";

if ($_SERVER["REQUEST_METHOD"] === "GET") {

    $sql = "SELECT damage_records.*, plants.plant_name,
            plants.date_received
            FROM damage_records
            JOIN plants ON damage_records.plant_id = plants.id
            ORDER BY damage_records.id DESC";

    $result = $conn->query($sql);
    $records = [];

    while ($row = $result->fetch_assoc()) {
        $records[] = $row;
    }

    echo json_encode($records);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $data = json_decode(file_get_contents("php://input"), true);

    $plantId = intval($data["plant_id"] ?? 0);
    $incidentDate = $data["incident_date"] ?? "";
    $incidentType = $data["incident_type"] ?? "";
    $quantity = intval($data["quantity_affected"] ?? 0);
    $stage = $data["production_stage"] ?? "";
    $reason = $data["reason"] ?? "";

    if ($plantId <= 0 || $incidentDate === "" ||
        $incidentType === "" || $quantity <= 0) {

        http_response_code(400);
        echo json_encode(["error" => "Please provide all required details."]);
        exit;
    }

    $stmt = $conn->prepare(
        "INSERT INTO damage_records
        (plant_id, incident_date, incident_type,
         quantity_affected, production_stage, reason)
        VALUES (?, ?, ?, ?, ?, ?)"
    );

    $stmt->bind_param(
        "ississ",
        $plantId,
        $incidentDate,
        $incidentType,
        $quantity,
        $stage,
        $reason
    );

    if ($stmt->execute()) {
        echo json_encode([
            "success" => true,
            "message" => "Damage record saved successfully!"
        ]);
    } else {
        http_response_code(500);
        echo json_encode(["error" => "Could not save damage record."]);
    }

    $stmt->close();
    exit;
}

if ($_SERVER["REQUEST_METHOD"] === "DELETE") {

    $data = json_decode(file_get_contents("php://input"), true);
    $id = intval($data["id"] ?? 0);

    if ($id <= 0) {
        http_response_code(400);
        echo json_encode(["error" => "Invalid record ID."]);
        exit;
    }

    $stmt = $conn->prepare(
        "DELETE FROM damage_records WHERE id = ?"
    );
    $stmt->bind_param("i", $id);

    if ($stmt->execute() && $stmt->affected_rows > 0) {
        echo json_encode([
            "success" => true,
            "message" => "Damage record deleted successfully!"
        ]);
    } else {
        http_response_code(404);
        echo json_encode(["error" => "Damage record not found."]);
    }

    $stmt->close();
    exit;
}

http_response_code(405);
echo json_encode(["error" => "Method not allowed."]);
?>
