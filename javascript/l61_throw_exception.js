console.log(
    Boolean(null),
    Boolean(undefined),
    Boolean(0),
    Boolean(""),
    Boolean([]),
    Boolean({}),
)
function valid(str){
    if (!str){
        throw new Error("사용불가능한 문자열")
    }
}

// console.log(valid())
valid("dd")
try {
    valid("")
}catch (e){
    console.log(e.message)
}
// JSON.parse("{key:value}")


// try catch로 예외처리 후 다시 예외 발생시키기.
function validObj(json){
    try {
        JSON.parse(json);
    }catch (e){
        console.log("parse오류" +e.message+ "")
        throw new Error("객체 파싱오류 ㄷㄷ")
    }
    //throw 에러를 하면 함수가 종료됨
    try {
        validObj("[11,22])")
    }catch (e){
        console.log(e.message)
    }

}
