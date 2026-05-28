//일반적으로 객체 반복문은 불가능
const user= {name: "경민",age:40,isMarried:true};
console.log(user["name"]);
console.log(user["age"]);
console.log(user.isMarried);
console.log("age" in user);
console.log("key,entry,forin")
for(let key in user){
    console.log(key,user[key])
}
console.log(Object.keys(user))
console.log("======forof======")
for(let key of Object.keys(user)){
    console.log(key,user[key])
}
console.log("=========entries======")
console.log("entries: 키와 상관업이 객체를 반복탐색할 때 사용")
console.log(Object.entries(user));
for(let entry of Object.entries(user)){
    let key = entry[0];
    let value = entry[1];
    console.log(key,value);
}