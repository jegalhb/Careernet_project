//iterator === 반복자
//배열의 반복탐색~

const arr = [10,20,30,40,50,undefined,null,NaN,Infinity];
//인덱스 === 배열의 순서! 기반의 반복문
// 단점 : 인덱스를 계산해서 데이터를 참조하기 때문에 느림
for(let i =0; i<arr.length; i++){
    let num = arr[i];
    console.log(arr[i]+"입니다");
    console.log(i,num)
}
//반복자 기반 반복문! (반복자가 next기반으로 이동하면서 데이터를 참조하기 때문에 인덱스 기반보다 빠르다.)
for (let num of arr){
    console.log(num)
}
console.log("=========Array 내부 반복문 forEach=============")
console.log("동작은 이터레이터와 유사하고 , 배열 내부에서 반복문이 동작, 그러기 때문에 함수 재사용 가능!")
arr.forEach(function (value,index,array){
    console.log(index,value);
})

const arrFunc =(num)=>{
    console.log("내부반복문 :"+num)
}
arr.forEach(arrFunc);
