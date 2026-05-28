// Promise Chaining
//로그인 => 성공! => data.json조회(2초)
function fetchUser(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log("유져 로딩 성공!")
            resolve({name:"경민"})
        },2000)
    })
}
new Promise(resolve => {
    setTimeout(()=>{
        console.log("로그인 성공")
        try {
            resolve(true);
        }catch (e){
            resolve(false);
            alert("로그인 실패")
        }
        // resolve(true);
        // if (resolve(false)){
        //     alert("로그인 실패")
        // }
    },1000)
}).then((isLogin)=>{
    console.log(isLogin)
   return fetchUser();
}).then((user)=>{
    console.log("로딩된 유저 :" +user.name)
})