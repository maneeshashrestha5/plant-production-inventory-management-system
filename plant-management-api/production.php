
<?php
require_once "db.php";

if ($_SERVER["REQUEST_METHOD"] === "GET") {

    $sql = "SELECT production.*, plants.plant_name
            FROM production
            JOIN plants ON production.plant_id = plants.id
            ORDER BY production.id DESC";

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
    $stage = $data["production_stage"] ?? "";
    $productionDate = $data["production_date"] ?? "";
    $quantity = intval($data["quantity"] ?? 0);
    $notes = $data["notes"] ?? "";

    if ($plantId <= 0 || $stage === "" ||
        $productionDate === "" || $quantity <= 0) {

        http_response_code(400);
        echo json_encode(["error" => "Please provide all required details."]);
        exit;
    }

    $stmt = $conn->prepare(
        "INSERT INTO production
        (plant_id, production_stage, production_date, quantity, notes)
        VALUES (?, ?, ?, ?, ?)"
    );

    $stmt->bind_param(
        "issis",
        $plantId,
        $stage,
        $productionDate,
        $quantity,
        $notes
    );

    if ($stmt->execute()) {
        echo json_encode([
            "success" => true,
            "message" => "Production record saved successfully!"
        ]);
    } else {
        http_response_code(500);
        echo json_encode(["error" => "Could not save production record."]);
    }

    $stmt->close();
    exit;
}

if ($_SERVER["REQUEST_METHOD"] === "DELETE") {

    $data = json_decode(file_get_contents("php://input"), true);
    $id = intval($data["id"] ?? 0);

    if ($id <= 0) {
        http_response_code(400);
        echo json_encode(["error" => "Invalid production record ID."]);
        exit;
    }

    $stmt = $conn->prepare("DELETE FROM production WHERE id = ?");
    $stmt->bind_param("i", $id);

    if ($stmt->execute() && $stmt->affected_rows > 0) {
        echo json_encode([
            "success" => true,
            "message" => "Production record deleted successfully!"
        ]);
    } else {
        http_response_code(404);
        echo json_encode(["error" => "Production record not found."]);
    }

    $stmt->close();
    exit;
}

http_response_code(405);
echo json_encode(["error" => "Method not allowed."]);
?>
