<?php
require_once __DIR__ . "/../config/cors.php";
require_once __DIR__ . "/../config/db.php";

$sql = "SELECT * FROM jadwal
        ORDER BY FIELD(hari,'Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'), jam_mulai";
$res = $conn->query($sql);

$data = [];
while ($row = $res->fetch_assoc()) $data[] = $row;
echo json_encode($data);
