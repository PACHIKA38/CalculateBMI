
// console.log(height)
// console.log(weight)

// let num = prompt("input weight")
// console.log(num)

function CalculateBMI(){
    let height = document.getElementById('bmi-height').value; 
    let weight = document.getElementById('bmi-weight').value;
    let imgElement = document.getElementById("bmi-image");

    if (height === "" || weight === "") {
        alert("กรุณากรอกข้อมูลให้ครบทั้งส่วนสูงและน้ำหนัก!");
        return;
    }
    
    let BMIresult = parseFloat(weight) /(parseFloat(height)/100)**2;

    if (isNaN(BMIresult)) {
    alert("กรุณากรอกเฉพาะตัวเลขเท่านั้น");
    return;
}
    
    if(BMIresult < 18.5){
        document.getElementById("resultBMI").innerHTML = "ค่า BMI ของคุณคือ : " + BMIresult.toFixed(2);
        document.getElementById("statusBMI").innerHTML = "สถานะของคุณ : ผอมเกินไป";
        document.getElementById("desc").innerHTML = "คุณมีน้ำหนักน้อยหรือผอม โดยทั่วไป ค่าดัชนีมวลกายปกติมีค่าน้อยกว่า 18.50";
        imgElement.src = "/img/anorexia.png";
    }else if (BMIresult < 25){
        document.getElementById("resultBMI").innerHTML = "ค่า BMI ของคุณคือ : " + BMIresult.toFixed(2);
        document.getElementById("statusBMI").innerHTML = "สถานะของคุณ : น้ำหนักปกติ";
        document.getElementById("desc").innerHTML = "คุณมีน้ำหนักอยู่ในเกณฑ์มาตรฐาน ค่าดัชนีมวลกายมีค่าระหว่าง 18.50 - 24.90";
        imgElement.src = "/img/healthy.png";
    }else if(BMIresult <30){
        document.getElementById("resultBMI").innerHTML = "ค่า BMI ของคุณคือ : " + BMIresult.toFixed(2);
        document.getElementById("statusBMI").innerHTML = "สถานะของคุณ : อ้วน";
        document.getElementById("desc").innerHTML = "ถ้าคุณไม่ใช่คนออกกำลังกาย คุณเข้าเกณฑ์อ้วนแล้ว (อ้วนระดับ 2) ค่าดัชนีมวลกายมีค่าระหว่าง 25 - 29.90";
        imgElement.src = "/img/fat.png";
    }else{
        document.getElementById("resultBMI").innerHTML = "ค่า BMI ของคุณคือ : " + BMIresult.toFixed(2);
        document.getElementById("statusBMI").innerHTML = "สถานะของคุณ : อ้วนมาก";
        document.getElementById("desc").innerHTML = "แย่แล้ว!! ถ้าคุณไม่ใช้คนออกกำลังกาย หรือนักเพาะกาย คุณอ้วนมากแล้ว (อ้วนระดับ 3) ค่าดัชนีมวลกายมีค่ามากกว่า 30";
        imgElement.src = "/img/obesity.png";
    }

    
}  

function resetResult(){
    document.getElementById('bmi-height').value = "";
    document.getElementById('bmi-weight').value = "";

    document.getElementById("resultBMI").innerHTML = "";
    document.getElementById("statusBMI").innerHTML = "";
    document.getElementById("desc").innerHTML = "";
    document.getElementById("bmi-image").src = "";
}
