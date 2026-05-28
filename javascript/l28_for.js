let n = 0;
while (n<3){
    n++;
    console.log(n)
}
const arr = ["사과", "바나나", "망고","딸기"]
console.log(arr[0]+"를 먹습니다~")
console.log(arr[1]+"를 먹습니다~")
console.log(arr[2]+"를 먹습니다~")

console.log("======================")
n= 0;
while (n<arr.length){
    console.log(arr[n++]+"먹습니다~")
}
console.log("======================")
for (let i=0;i<arr.length;i++){
    console.log(i)
    console.log(i+"번 "+arr+"먹습니다~")
}
console.log("======================")
for (let i = 3; i >=0 ; i--) {
    console.log(i+"번 "+arr[i]+"먹습니다")
}
console.log("=========break,continue=============")
//break 는 더이상 반복하지 않겟다!
for (let i=0;i<arr.length;i++){
    if (i===2) break;
    console.log(arr[i])
}
//continue는 해당 구간만 무시하겟다~
for (let i=3;i>0;i--){
    if (i===2) continue;
    console.log(arr[i])
}