console.log("Array 배열 선언의 3가지 방법!")
let arr = [1,2,3]
console.log(arr)
arr = new Array(10,20,30)
console.log(arr)
arr= Array.of(100,200,300)
console.log(arr)

arr = new Array(10);
console.log(arr)
console.log(arr[1]) //undefined empty 가 호출되면 undefined가 된다~


console.log("=======js의 배열 Array는 길이 변경이 가능한 배열(java는 불가능 그래서 ArrayList를 사용했었음)============")
arr=["사과","딸기","망고","배","망고스틱"]
console.log(arr.length)
console.log(arr[0])
console.log(arr[1])
console.log(arr[2])
console.log(arr[3])
console.log(arr[4])

console.log(arr[arr.length-1])
console.log(arr[arr.length+1]) //undefined

console.log(arr)
console.log(arr.splice(2,2))
console.log(arr)
arr[3] = "파인애플";
console.log(arr)
arr[10]="바나나"
console.log(arr)

console.log("========Array타입이 아닌데 길이와 인덱스가 있는 데이터============")
let str = "abcdefghijklmn"
console.log(str.length)
console.log(str[2])

// array.from(유사배열) : 유사배열을 Array로 변경!
arr = Array.from(str);
console.log(arr)