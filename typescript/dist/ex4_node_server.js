import http, { Server, IncomingMessage, ServerResponse } from 'node:http';
import * as fs from "node:fs/promises";
const app = http.createServer((async (req, res) => {
    //req.url! : ts 무조건 undefined가 아니야
    const url = new URL(req.url || "/", "http://localhost:7777");
    //동적리소스의 경로는 약속이다(products m product?id=,user)
    if (url.pathname === "/") { // 경로를 지정하는거 -- 라우팅
        let html = await fs.readFile("./typescript/static/index.html");
        res.end(html);
    }
    else if (url.pathname === "/products") {
        res.end("products info");
    }
    else if (url.pathname === "/product") {
        let id = url.searchParams.get("id");
        res.end(id + "products detail");
    }
    else {
        res.statusCode = 404; // 상태코드
        res.end("404 not found");
    }
}));
app.listen(7777, () => {
    console.log("http://localhost:7777");
});
//# sourceMappingURL=ex4_node_server.js.map