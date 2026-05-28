let arr = ["사과","망고","딸기"]
arr[3]="바나나"
console.log(arr)

arr = new Array("딸기","사과","망고");
arr[3]="파인애플";
console.log(arr);
arr[10]="바나나"
console.log(arr)

arr = Array.of("딸기","사과","망고");
arr[3]="파인애플";
console.log(arr);


console.log(arr[0],arr[1],arr[2])

let o  ={0:"사과",1:"망고",2:"딸기",6:"바나나",length:6}
console.log(o[0],o[1],o[2])
console.log(o[0])

//Array.from: array 타입과 유사한 배열이거나 배열인척하는 object를 array를 변환
console.log(Array.from(o))

//let o = new Object();

let age = 19
if (age>19){
    console.log(age+"우와 성인이에오")
}else {
    console.log(age+"살이시네요 나가!")
}

let result = (age>19) ? "성인이에오" : "나가"
console.log(result)