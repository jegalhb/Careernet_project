let user = {name : "경민",
birth : "1986-05-25",
age : 27+13,
    isMarried : true,
    children : null,
    name:"경민코딩",
    say:() => {console.log(this.name+"안녕")},
    u : undefined,
    birthDate : new Date(1986,5,25)};
// Json Stringify (object to string) : 객체를 문자열로 -> JSON.stringify() 문자열 JSON으로 변환 (직렬화)
// console.log(JSON.stringify(user));

//JSON으로 변환 가능한 데이터

console.log(user)
let str = JSON.stringify(user,null,4);
console.log(str);
//key는 무조건 "" 문자열로 취급
//문자열 데이터는 무조건 "" 큰따음표로 표기
//JSON은 객체 자체를 저장불가
//함수는 해킹에 악용될 수 있기 때문에 제거됨
//undefined == 정의되지 않음 자체기 때문에 제거 정의되지 않은 데이터는 넣을 필요없기 때문에

let jsonError = `{
    "name": '경민코딩',
    "birth": 1986-05-25,
    "age": 삼십,
    "isMarried": undefined,
    "children": ()=>{},
    "birthDate": new Date()
}`;
// let objError = JSON.parse(jsonError);
// console.log(objError)

let json = `{
    "name": "경민코딩",
    "birth": "1986-05-25",
    "age": 40,
    "isMarried": true,
    "children": null,
    "birthDate": "1986-06-24T15:00:00.000Z",
    "name": "제갈코딩"
}`;
let obj = JSON.parse(json);
console.log(obj)

// const obj2 = {};
// obj2.self = obj2;
// JSON.stringify(obj2);