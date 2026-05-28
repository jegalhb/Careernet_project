// boolean () -> true, false인지 확인해주는 거
console.log(Boolean(1))
console.log(Boolean(-1)) // 존재하기 때문에 true

// js 는 존재하지 않음을 false로 본다!

console.log("======================")

console.log(Boolean(0))
console.log(Boolean(null))
console.log(Boolean(undefined))
console.log(Boolean(NaN)) // 상태적으로 거짓

//문자열
console.log("=====문자열======")
console.log(Boolean("")) // 문자열이 비어있으면 false
console.log(Boolean(" ")) // 문자열의 공간이있으면 true 존재함
console.log(Boolean("false"))

//주의
console.log("==주의==")
console.log(NaN === NaN); // NaN은 비교할 수 없다
console.log(null===null);
console.log(undefined===undefined)

console.log("-0", Boolean(-0));
console.log(0 === -0) // 물리적으로 다르지만 비교연산은 값을 비교하기 때문에 true