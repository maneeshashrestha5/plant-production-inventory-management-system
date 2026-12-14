
<?php
require_once "db.php";

header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] === "GET") {

    $sql = "SELECT * FROM plants ORDER BY id DESC";
    $result = $conn->query($sql);

    $plants = [];

    while ($row = $result->fetch_assoc()) {
        $plants[] = $row;
    }

    echo json_encode($plants);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $data = json_decode(file_get_contents("php://input"), true);

    $plantName = trim($data["plant_name"] ?? "");
    $category = trim($data["category"] ?? "");
    $dateReceived = $data["date_received"] ?? "";

    if ($plantName === "" || $dateReceived === "") {
        http_response_code(400);
        echo json_encode(["error" => "Plant name and received date are required."]);
        exit;
    }

    $stmt = $conn->prepare(
        "INSERT INTO plants (plant_name, category, date_received)
         VALUES (?, ?, ?)"
    );

    $stmt->bind_param("sss", $plantName, $category, $dateReceived);

    if ($stmt->execute()) {
        echo json_encode([
            "success" => true,
            "message" => "Plant saved successfully!",
            "id" => $conn->insert_id
        ]);
    } else {
        http_response_code(500);
        echo json_encode(["error" => "Could not save plant."]);
    }

    $stmt->close();
    exit;
}

if ($_SERVER["REQUEST_METHOD"] === "DELETE") {

    $data = json_decode(file_get_contents("php://input"), true);
    $id = intval($data["id"] ?? 0);

    if ($id <= 0) {
        http_response_code(400);
        echo json_encode(["error" => "Invalid plant ID."]);
        exit;
    }

    $stmt = $conn->prepare("DELETE FROM plants WHERE id = ?");
    $stmt->bind_param("i", $id);

    if ($stmt->execute()) {
        if ($stmt->affected_rows > 0) {
            echo json_encode([
                "success" => true,
                "message" => "Plant deleted successfully!"
            ]);
        } else {
            http_response_code(404);
            echo json_encode(["error" => "Plant record not found."]);
        }
    } else {
        http_response_code(500);
        echo json_encode(["error" => "Could not delete plant."]);
    }

    $stmt->close();
    exit;
}

http_response_code(405);
echo json_encode(["error" => "Method not allowed."]);
?>
