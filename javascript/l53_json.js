
// Object vs JSON (자바 스크립트 객체 명세서)
let str = '{"key":13,"name":"경민}'; // json -> Object
str = '[11,22,33,true,null,"안녕",{}]'; // json -> Array
console.log(str[0]);
// json : 객체를 json으로 변환하거나 json을 객체로 변환
// 구조화된 데이터를 통신하는데 json이 가장 좋다.
const arr = JSON.parse(str);
console.log(str)
console.log(str)
console.log(arr[0])

let obj = [11,22,33]
obj = new Array();
obj[0] = 11;
obj[1] = 22;
obj[2] = 33;


let obj2 = '[11,22,33,44,55]'
obj = [];
obj[0] = 11;
obj[1] = 22;
obj[2] = 33;
obj[3] = 44;
obj[4] = 55;
const arr2 = JSON.parse(obj2)
console.log(arr2)