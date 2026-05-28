import {sum,userName,User} from "./l04_module_export.js";

console.log(sum(11,22,33))

//node.js는 전역에서 await 사용 가능
// 브라우저에서도 모듈로 사용되는 js의 전역은 await 사용가능 ==> 모듈이 비동기로 호출되기 때문==전역이 promise 화가 되어있기 때문에 사용가능
const module = await import("./l04_module_export.js");
console.log(module)

console.log(userName)

console.log(new User("제갈","6"))