// 논리연산 And, Or, Not?
let a = 10;
let b = 20;
let c = 30;
let result = (a>b) || b<c;
console.log(result);

console.log("or || : 하나라도 true인 것이 있나? 있으면 후위 계산 x")
result = ++a>b || ++ a > b || ++ a > b;
console.log(result,a);

result = b<c||++b>c || ++ b > c || ++ b > c;
console.log(result,b);


console.log("and && : 하나라도 거짓이 있으면 false , 모두가 true인가? 전부 계산하며 확인");

a = 10;b = 20;c = 30;
result = (a>b) && b<c;
console.log(result);
result = a<b && b<c && a>c;
console.log(a,result)

result = ++ a<b && ++ a< b && ++ a<b;
console.log(result);

result = ++ b<c && ++ b< c && ++ b<c;
console.log(b,result);

result = ++ b>c && ++ b< c && ++ b<c;
console.log(b,result+"false 발견해서 후위 연산 x");

console.log("해당 문자열이 NaN이 아니면 수로 형변환")
let str = "ddasdasdsadsadsa";
let n =Boolean(!isNaN(str) && Number(str));
console.log(str,n)

