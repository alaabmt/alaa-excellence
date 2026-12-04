import http from "node:http";
const ids={"qa-legacy":"aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa","qa-creator":"bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb"};
http.createServer((req,res)=>{
 if(req.url==="/auth/v1/user"){
  const id=ids[(req.headers.authorization||"").replace(/^Bearer /,"")];
  res.setHeader("content-type","application/json");
  if(!id){res.statusCode=401;return res.end(JSON.stringify({message:"Invalid test identity"}))}
  return res.end(JSON.stringify({id,aud:"authenticated",role:"authenticated",is_anonymous:false}));
 }
 if(!req.url.startsWith("/rest/v1/")){res.statusCode=404;return res.end()}
 const up=http.request({hostname:"127.0.0.1",port:3000,path:req.url.slice("/rest/v1".length),method:req.method,headers:{...req.headers,host:"127.0.0.1:3000"}},r=>{res.writeHead(r.statusCode,r.headers);r.pipe(res)});
 up.on("error",()=>{res.statusCode=502;res.end()});req.pipe(up);
}).listen(54320,"127.0.0.1");
