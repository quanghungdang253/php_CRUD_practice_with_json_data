

let btn = document.getElementById("btn");
let btnSendData = document.getElementById("btnSendData");
let showData = document.getElementById("showData");
btn.addEventListener("click", () => {
        fetch('index.php')
        .then(res => {
            return res.json();
        })
        .then(data => {
                data.forEach(element => {
                        let btnDel  = document.createElement('button');
                        btnDel.textContent = "Delete";
                        let btnUpdate = document.createElement('button');
                        btnUpdate.textContent = "Update";


                        btnUpdate.onclick = function(){
                        
                                let fullname = prompt("Nhập vào tên mới");
                                let age = prompt(" Nhập vào tuổi ");
                                    fetch('index.php', {
                                        method: "PUT",
                                        headers: {
                                            'Content-Type': 'application/json'
                                        },
                                    body: JSON.stringify({
                                            "id": element.id,
                                            "fullname": fullname,
                                            "age": age
                                    })
                                })
                                .then(res => {
                                    return res.json();
                                })
                                .then(data => {
                                     console.log("Cập nhật dữ liệu thành công ", data);
                                })
                        }

                        let fullname = document.createElement('h2');
                        fullname.textContent = element.fullname;
                        let age = document.createElement('h2');
                        age.textContent = element.age;
                        // thực hiện khai báo hàm Expresiton gán hàm cho biến 
                        btnDel.onclick = function(){
                            fetch('index.php', {
                                method: "DELETE",
                                headers: {
                                    'Content-Type': 'application/json'
                                },
                                body: JSON.stringify({
                                    "id": element.id
                                })
                            })
                        }
                        showData.appendChild(btnDel);
                        showData.appendChild(btnUpdate);
                        showData.appendChild(fullname);
                        showData.appendChild(age);


                });

            
        })
        .catch(error => {
            console.log(" Lỗi khi lấy dữ liệu ", error);
        })
})

btnSendData.addEventListener('click', () => {
     let fullname = document.getElementById("fullname").value;
     let age = document.getElementById("age").value;

     fetch('index.php', {
        method: "POST",
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
             fullname: fullname,
             age: age
        })
     })
     .then(res => {
        return res.json();
     })
     .then(data => {
        console.log("add users successful" + data);
     })
     .catch(error => {
         console.log("error! when add users "+ error);
         
     })
})