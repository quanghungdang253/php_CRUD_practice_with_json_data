<?php
    header('Content-Type: application/json');
    $link = "data.json";
    $data = json_decode(file_get_contents($link), true);

    if($_SERVER['REQUEST_METHOD'] === "GET"){
            echo json_encode($data);
    }

if($_SERVER['REQUEST_METHOD'] === "DELETE"){
    $dataInput = json_decode(file_get_contents('php://input'), true);
    $id = $dataInput['id'];
    $filter = array_filter($data, function($num) use($id){
        return $num['id'] != $id;
    });

    $sort = array_values($filter);

// thực hiện tạo mới hoặc ghì đè dữ liệu dạng chuỗi 
    file_put_contents($link, json_encode($sort));

    
    
}
if($_SERVER['REQUEST_METHOD'] === "POST"){
        $dataInput = json_decode(file_get_contents('php://input'), true);
        $fullname = $dataInput['fullname'];
        $age = $dataInput['age'];

        $id = count($data) > 0 ? max(array_column($data, 'id')) + 1 : 0;
        $postData = [
            "id" => $id,
            "fullname" => $fullname,
            "age" => $age
        ];
        // thực hiện thêm một phẩn tử vào cuối mảng 
        $data[] = $postData;
        file_put_contents($link, json_encode($data));


}
if($_SERVER['REQUEST_METHOD'] === "PUT"){
    $dataInput = json_decode(file_get_contents('php://input'), true);
    $id = $dataInput['id'];
    $fullname = $dataInput['fullname'];
    $age = $dataInput['age'];
// dùng dấu & dùng để tạo tham chiếu 
    foreach ($data as &$item) {
        if($item['id'] == $id){
            $item['fullname'] = $fullname;
            $item['age'] = $age;
            break;
        }
    }
    // thực hiện ghì đè cập nhật file json 
    file_put_contents($link, json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

    


}


?>