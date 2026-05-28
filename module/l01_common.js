// 모듈 == rib (프로그램 사용되는 도구)
// 패키지를 패키징해서 타인이 사용할 수 있도록 하는 행위 : 배포
import { Temporal } from 'temporal-polyfill' // ex module 브라우저 + 최근 문법 + 최근에 많이 쓰여요 + 리엑트 프레임 워크에서 쓰임
// const { Temporal } = require('temporal-polyfill') // commonjs 요즘 안씀;

console.log(Temporal.Now.zonedDateTimeISO().toString())