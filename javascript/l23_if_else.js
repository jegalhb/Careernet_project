//20세 이상이 성인

let age = 10;
if (age>=20){
    console.log(age+"살이시네용 바로 술 ㄱㄱ")
}else {
    console.log(age+"살이네요? 나가")
}
function  isAlcohol(age){
    if (age>=20){
        console.log(age+"살이시네용 바로 술 ㄱㄱ")
        confirm(age+"살이시네요 술 ㄱㄱ")
        //window.alert(age+"살이시네용 바로 술 ㄱㄱ")
    }else {
        console.log(age+"살이네요? 나가")
        window.alert(age+"살이네요? 나가")
    }
}

alcoholForm.onsubmit = function (e){
    e.preventDefault();//submit이벤트 멈추기
  //this == 이벤트가 발생한 개체 (alcoholForm)
    //console.log(alcoholForm.age.value)
    //console.log(this.age.value)
    let age = Number(this.age.value);
    if (age>=19){
        confirm(age+"살은 주류 구입할 수 있어요")
    }else{
        alert(age+"살은 술 구입 못해요")
    }
}

const busForm = document.getElementById('busForm');
const resultDisplay = document.getElementById('resultDisplay');

busForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const age = parseInt(document.getElementById('userAge').value);

    checkBus(age);
});

function checkBus(age) {
    let message = ""; // 출력할 메시지를 담을 변수

    if (isNaN(age)) {
        message = "나이는 수(0~130)까지만 입력해줘요";
    } else if (age < 6 || age > 64) {
        message = "요금 무료에오";
    } else if (age <= 12) {
        message = age + "살이네요 어린이 요금 : 550원";
    } else if (age <= 18) {
        message = age + "살이네요 청소년 요금 : 900원";
    } else {
        message = age + "살이네요 성인 요금 : 1500원";
    }

    console.log(message);
    resultDisplay.innerText = message;
}
let month = 4;

monthForm.onsubmit = function(e) {
    e.preventDefault();
    let month = Number(this.monthNumber.value);
    checkMonth(month);
};

function checkMonth(month) {
    if (month === 2) {
        alert("28일");
    } else if (month === 4 || month === 6 || month === 9 || month === 11) {
        alert("30일");
    } else if (month >= 1 && month <= 12) {
        alert("31일");
    } else {
        alert("잘못된 달 번호");
    }
}
snifflingForm.onsubmit = function (e){
    e.preventDefault();
    let inputNum = Number(this.Number.value);
    sniffling(inputNum);
}
function sniffling(num) {
    if (num % 2 === 0) alert("짝수");
    else alert("홀수");

    switch (num % 2) {
        case 0:
            alert("짝수");
            break;
        case 1:
            alert("홀수");
            break;
        default:
            alert("숫자가 아님");
    }
}
// GradeForm.onsubmit=function (e){
//     e.preventDefault();
//     let inputNum = Number(this.Number.value);
//     Grade(inputNum);
// }
GradeForm.addEventListener('submit', function(e) {
    e.preventDefault();
    let inputNum = Number(this.Number.value);
    Grade(inputNum);
})
function Grade(num){
    if (num>=90){
         alert(num+"A등급 입니다")
    }else if (num>=80){
         alert(num+" B등급 입니다")
    }else if (num>=70){
         alert(num+"C등급 입니다")
    }else if (num>=60){
         alert(num+"D등급")
    }else{
         alert(num+"F등급 나가")
    }
    }

switch(month) {
    case 2:
        console.log("28일");
        break;
    case 4: case 6: case 9: case 11:
        console.log("30일");
        break;
    case 1: case 3: case 5: case 7: case 8: case 10: case 12:
        console.log("31일");
        break;
    default:
        console.log("잘못된 달 번호");
}