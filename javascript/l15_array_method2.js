const arr = ["사과", "귤", "레몬", "오렌지"];
console.log(arr)
console.log(arr.splice(1,2, "배","체리"));
console.log(arr)
console.log(arr.slice(1,3));
console.log(arr) // slice 는 특정 구간을 복제하기 때문에 기존 배열은 변화가 없다.
const arr2 = arr.slice(); // 아무것도 안쓴  slice는 원본 자체가 복사된다.
console.log(arr2)
console.log(arr,arr2) // 복제: 동일한 데이터를 새로 만드는 것 , 복제하기 전 데이터에 간섭하지 않아야함. (원본 유지)

const arr3 = ["수박",...arr,"망고"]; // 스프레드 문법! 복사하며 추가 가능
console.log(arr3);

arr2[3] ="가지"
console.log(arr,arr2)

// 원하는 문자열로 잘라내서 배열로 변환
let str = "안녕하세요";
const arr4 = Array.from(str);
console.log(arr4)
console.log(str,str.split(""));
