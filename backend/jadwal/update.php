<?php
require_once __DIR__ . "/../config/cors.php";
require_once __DIR__ . "/../config/db.php";

$input = json_decode(file_get_contents("php://input"), true);

$id = (int)($input["id"] ?? 0);
$mk = $conn->real_escape_string($input["mata_kuliah"] ?? "");
$hari = $conn->real_escape_string($input["hari"] ?? "");
$mulai = $conn->real_escape_string($input["jam_mulai"] ?? "");
$selesai = $conn->real_escape_string($input["jam_selesai"] ?? "");
$ruangan = $conn->real_escape_string($input["ruangan"] ?? "");
$dosen = $conn->real_escape_string($input["dosen"] ?? "");

if ($id <= 0) {
    http_response_code(400);
    echo json_encode(["error" => "ID tidak valid"]);
    exit;
}

$sql = "UPDATE jadwal SET
  mata_kuliah='$mk',
  hari='$hari',
  jam_mulai='$mulai',
  jam_selesai='$selesai',
  ruangan='$ruangan',
  dosen=" . ($dosen === "" ? "NULL" : "'$dosen'") . "
  WHERE id=$id";

if ($conn->query($sql)) echo json_encode(["success" => true]);
else {
    http_response_code(500);
    echo json_encode(["error" => $conn->error]);
}
