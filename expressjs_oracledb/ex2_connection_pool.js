// 커넥션풀 :  미리 접속하고 있다가 커넥션을 반환
//Connection Pool
import oracledb from 'oracledb';
//oracledb 객체 내부에 커넥션풀을 포함
async function connPoll(){
    try {
        await oracledb.createPool({
            user:"scott",
            password:"tiger",
            connectString:"localhost:1521/XEPDB1",
            poolMin:1,
            poolMax:5,
            poolIncrement:1
        })
    }catch (e){
        console.error(e)
    }
}
await connPoll();

async function connTest(){
    let conn;
    try {
        conn = await oracledb.getConnection(); //커넥션 풀일때 커넥션 반환
        const result = await conn.execute("select * from DEPT");
        console.log(result.rows)
    }catch (e){
        console.log(e)
    }finally {
        conn?.close();
    }
}
await connTest();

oracledb.getPool().close();