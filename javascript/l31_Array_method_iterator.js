const arr =["철수","명희","둘리","뽀뽀로"]
console.log("객체는 필드와 메소드가 존재!!")
console.log(arr.length); // == 필드!
console.log(arr.push("제갈")) // == 소괄호 존재! 함수~
console.log(arr.toString()) // == 소괄호~ 함수~
console.log("=====================")
// console.log(arr.unshift(4))
console.log(arr.pop())
console.log(arr)
console.log("======배열의 메소드 중에 반복탐색하는 메소드===========")
console.log("find(찾기!),sort(정렬),forEach(반복),map(변경),filter(제거),reduce(하나로합치기)")
console.log()
let is철수 =false; // 철수가 있다면 true
arr.forEach((name,i,arr)=>{
    if (name==="철수") is철수 = true;
    console.log(i+name)
})
console.log(is철수)
result=arr.findIndex((name)=>name==="뽀뽀로")
console.log(result)
result=arr.includes("명희")
console.log(result)
let is영희 = arr.includes("영희")
console.log(is영희)


console.log("===========Map=========")
console.log("map은 기존 배열을 바꾸는 함수")
const nums =[11,22,33,44];


nums.map((num)=>0);
const newNums =nums.map((num)=>num*num)
console.log(newNums)
nums.map((num)=>num**2);
console.log(nums)

const strNums = [123,345,456,"십일",null,undefined]
console.log(strNums)
console.log(strNums.map(str=>Number(str)))

console.log("===========filter==원하지 않는 데이터 제거(NaN)=======")
let arr2 = strNums
    .filter(str=>!isNaN(str) && str!=null)
    .map(str=>Number(str))
console.log(arr2)

console.log("=========reduce:하나의 결과를 반환!==========")
let sum = 0;
strNums.forEach(()=>{
    if(!isNaN(strNums)) sum+=Number(strNums);
})
console.log(sum)

let sum2 = strNums.reduce((str1,str2)=>str1+str2)
console.log(sum2)
let sum3 = strNums.reduce((result,str)=>result+str,0)
console.log(sum3)

let sum4 = strNums
    .filter(str=>!isNaN(str))
    .reduce((result,str)=>result+Number(str),0)
console.log(sum4)

//console.log(strNums.map(str=>Number(str)).filter(num=>num%2==0))

console.log("=========sort: 기존의 배열을 정렬합니다!=========")
console.log("기본값 : 문자열 기준 정렬")

let arr3 = [111,22,-33,789,-999];
arr3.sort();
console.log(arr3)
arr3.sort((a,b)=>b-a);
console.log(arr3)
arr3.sort((a,b)=>a-b);
console.log(arr3)
// arr3.sort((a,b)=>b); // 하지마셈 문제 많음
console.log(arr3)
// arr3.sort((a,b)=>b);
// console.log(arr3)
console.log("=======================")

arr3=["aa","zz","bb","ff","cc","AA","ZZ","BB","FF","CC"]
arr3.sort();
console.log(arr3)



