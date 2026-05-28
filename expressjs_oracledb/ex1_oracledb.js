//// ex1_oracledb.js
import oracledb from 'oracledb';
oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;

const deConfig = {
    user:"scott",
    password:"tiger",
    connectString:"localhost:1521/XEPDB1"
}

async function dbConnTest(){
    let conn;
    let sql = "select * from DEPT";
    try {
        conn = await oracledb.getConnection(deConfig);
        const result = await conn.execute(sql);
        // console.log(result)

        console.log(JSON.stringify(result.rows))

        for (const dept of result.rows){
            console.log(dept)
        }
    }catch (e){
        console.log(e)
    }finally {
        conn ?.close
        conn.close();
    }
}
dbConnTest();