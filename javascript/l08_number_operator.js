//alert(); 브라우저 js 가능


// 수학적연산
console.log(10+20); // + 연산
let a=11 , b = 22
console.log("a/b"+a/b)
console.log(a/b)
console.log(a,b);
console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log("a%b = ",a%b); // 나머지
console.log("a**b = ",a**b);
console.log("b**ab = ",b**a);
console.log("(Math.pow(a,b)) : "+Math.pow(a,b));
console.log("(Math.pow(b,a))"+Math.pow(b,a));


let i = 10;

console.log(i)
console.log("i++ :"+ ++i) // 전위
console.log("i++ :"+ i++) // 후위
console.log("i++ :"+ --i) // 전위
console.log("i++ :"+ i--) // 후위

let result = i-- * i--;
console.log("result : "+result,i)
//동등비교
console.log(a===b)

// 대입연산
i= i+ 100;
console.log(i);
i+=100;
console.log(i);
i+=1 // == ++i 증감연산자는 증감 대입연산자이다~
console.log(i)

let s = "12.33"
console.log(s)
console.log(Number (s))
let f = true;
console.log(Number(f))
let g = false;
console.log(Number(g))

s= "삼심삼쩜육육";
// 숫자가 아닌 것을 수로 바꾸려는 에러인 상태
console.log(Number(s)) // NaN Not a Number 숫자가 아닌 상태를 칭함
// 오류는 프로그램 자체를 종료시켜버린다.
// 하지만, NaN상태(status)는 프로그램을 종료시키지않음






