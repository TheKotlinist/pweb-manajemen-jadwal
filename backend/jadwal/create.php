<?php
require_once __DIR__ . "/../config/cors.php";
require_once __DIR__ . "/../config/db.php";

$input = json_decode(file_get_contents("php://input"), true);

$mk = $conn->real_escape_string($input["mata_kuliah"] ?? "");
$hari = $conn->real_escape_string($input["hari"] ?? "");
$mulai = $conn->real_escape_string($input["jam_mulai"] ?? "");
$selesai = $conn->real_escape_string($input["jam_selesai"] ?? "");
$ruangan = $conn->real_escape_string($input["ruangan"] ?? "");
$dosen = $conn->real_escape_string($input["dosen"] ?? "");

if ($mk === "" || $hari === "" || $mulai === "" || $selesai === "" || $ruangan === "") {
    http_response_code(400);
    echo json_encode(["error" => "Field wajib belum lengkap"]);
    exit;
}

$sql = "INSERT INTO jadwal (mata_kuliah,hari,jam_mulai,jam_selesai,ruangan,dosen)
        VALUES ('$mk','$hari','$mulai','$selesai','$ruangan', " . ($dosen === "" ? "NULL" : "'$dosen'") . ")";

if ($conn->query($sql)) echo json_encode(["success" => true, "id" => $conn->insert_id]);
else {
    http_response_code(500);
    echo json_encode(["error" => $conn->error]);
}
