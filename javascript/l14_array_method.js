const arr = [10 , 20 , 30];
arr[3] = 40;
console.log(arr);
console.log("const 상수는 참조하는 데이터가 다른 데이터로 바뀌는 것을 막는다!")
console.log("하지만 참조하는 데이터가 다른 데이터를 참조하는 것은 문제가 없다.")
console.log("js 개발자들은 동적 타입인것이 불편해서 배열을 상수로 많이 정의!")

arr[arr.length] = 50; // 배열 마지막에 데이터를 추가하는 문법
console.log(arr)
arr.push(60,70,80);
console.log(arr)
console.log(arr.pop());
console.log(arr.pop());
console.log(arr.pop());
console.log(arr.pop());
console.log(arr)
console.log(arr.shift()) // 앞쪽 배열을 제거!
console.log(arr)
arr.unshift(0,1,2);
console.log(arr)
console.log(arr.splice(3,2))
console.log(arr)
console.log(arr.splice(3,2,100,200))
console.log(arr)

const arr2 = [1,2,3];
const arr3 = [4,5,6];
console.log(arr2 + arr3) // 배열은 더하기가 안된다! 문자열이기 때문
// concat은 새로운 배열을 만드는것!
result = arr2.concat(arr3);
console.log(result)
