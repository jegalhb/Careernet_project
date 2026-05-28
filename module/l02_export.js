// l02_export...

function multi(a,b,c){
    return a*b*c;
}
// module.exports = multi; // 모듈 전체가 == multi가 됌
module.exports ={
    multi : multi

}