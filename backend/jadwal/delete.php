<?php
require_once __DIR__ . "/../config/cors.php";
require_once __DIR__ . "/../config/db.php";

$input = json_decode(file_get_contents("php://input"), true);
$id = (int)($input["id"] ?? 0);

if ($id <= 0) { http_response_code(400); echo json_encode(["error"=>"ID tidak valid"]); exit; }

if ($conn->query("DELETE FROM jadwal WHERE id=$id")) echo json_encode(["success"=>true]);
else { http_response_code(500); echo json_encode(["error"=>$conn->error]); }
