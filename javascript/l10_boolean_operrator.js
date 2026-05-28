let a = 10.11;
let b = 10.11;
let c = "10.11";

console.log(a == b);
console.log(a == c)
console.log(a === Number(c));
console.log(a === c);

// == 비교하는 두 데이터 타입이 다르면 수로 형변환 후 비교
// === 일치 : 두 데이터의 타입이 달라도 타입 변환 없이 타입과 값을 모두 비교

console.log("=============")
a = 0;
b = 1;
c = "1"
// > < >= <= : 수만 비교 가능 / 수가 아닌 데이터가 나오면 무조건 수로 형변환
console.log(a<b)
console.log(a<c)

console.log("=============")
// 문자열 번호인 아스키 코드 기준으로 비교 , 첫째가 같을 시 두번째꺼로 비교 etc ...
console.log( "A" > "B")
console.log( "AB" > "BC")
console.log( "AB" < "BC")
console.log( "ABASDASSADADASDADSDSADASD" < "ACSDSGSSFSFDSFDSFDSF")


console.log("=============")
// 특이한 상황
console.log(null + 0)
console.log(null == 0)
console.log(Number(null) == 0)
console.log(null>-1) // 크기 비교시 0으로 변환
let n = null;
console.log(n===null);

console.log("==========")
console.log(undefined==null)
console.log(undefined>-1);
// NaN은 오류인 상태기 때문에 어떤 비교도 false

console.log("==========")
console.log(undefined==null);
console.log(undefined===null);

console.log("==========")
console.log(Number("안녕"));
console.log(NaN == NaN) // 수학적 오류인 상태기 때문에 무조건 FALSE
console.log(Number.isNaN(NaN));  // NaN인지 확인
console.log(isNaN("이십")) // 해당 데이터가 수로 형변환이 안되는게 맞나? 물어보는 것






