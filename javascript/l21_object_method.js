//리터럴
let obj={
    a:10,
    b:20,
    "c":30,
    "d":40,
    0:50,
    1:60,
    2:70
}
console.log(obj)
console.log(obj.a)
console.log(obj.b)
console.log(obj.c)
console.log(obj[0])
console.log(obj["1"])

function timer(a,b,c) {
    console.log(a,b,c)
    console.log(arguments)
    console.log(arguments[0])
    console.log(arguments[1])
    console.log(arguments[2])
    console.log(arguments[3])
    console.log(arguments[4])
    console.log(arguments.length)
}
timer(1,2,45678910)
timer(1,2,3)
timer.arguments;

console.log("======js key는 수를 넣으면 오름차순으로 정렬한다!=====")
let keys = Object.keys(obj)
console.log(keys)

console.log(Object.values(obj))
console.log(Object.entries(obj))
console.log("A" in Object)
console.log("a" in Object)
console.log(Object.hasOwn(obj,"a"))
let user={name:"경민"};
let user2 = {...user}; // 객체복제!!!
console.log(user,user2)
console.log(Object.hasOwn(obj,"0"))
console.log(Object.hasOwn(obj,0))
