//비동기 실행을 동기화하는 promise
//WebAPIs setTimeout, XMLHttpRequest, fetch , setInterval

let a = 10;
setTimeout(()=>{
    a=20;
},1)

console.log(a)
//동기화 : 코드가 순서대로 실행되는 것 처럼 보이게 하는 것!!

let b = 10;
new Promise((resolve)=>{
    setTimeout(()=>{
        b=20;
        resolve("성공");
    },5000)
}).then((msg)=>{
    console.log("promise안에 있는 :"+b)
})
console.log(b)

console.log("============async/await============")

async function aa(){
    let c = 1000;
    let msg =await new Promise((resolve)=>{
        setTimeout(()=>{
            c=3000;
            resolve("전달");
        },1000)
    })
    console.log("aa",msg + c)

        // .then(()=>{
        // console.log("async에오 :" +c())
}
aa();