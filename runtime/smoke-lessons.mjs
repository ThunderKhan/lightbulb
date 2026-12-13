import assert from "node:assert/strict";
const origin="http://127.0.0.1:3000";
async function call(path,method="GET",payload,cookie="",override=origin){
  return fetch(origin+path,{method,headers:{"Content-Type":"application/json",Origin:override,Cookie:cookie},body:payload===undefined?undefined:JSON.stringify(payload),signal:AbortSignal.timeout(8000)});
}
const create=()=>call("/api/session","POST",{topic:"free-fall",consent:true});
const a=await create(),b=await create();assert.equal(a.status,201);assert.equal(b.status,201);
const ca=a.headers.get("set-cookie").split(";")[0],cb=b.headers.get("set-cookie").split(";")[0];
assert.match(a.headers.get("set-cookie"),/HttpOnly/i);
let s=await a.json(),other=await b.json(),path="/api/session/"+s.id;
try{
 for(const method of ["GET","PATCH","DELETE"])assert.equal((await call(path,method,method==="PATCH"?{version:0,action:{type:"reason",text:"wrong owner"}}:undefined,cb)).status,404);
 assert.equal((await call(path,"PATCH",{version:0,action:{type:"reason",text:"test"}},ca,"https://example.invalid")).status,403);
 async function act(action){
  const r=await call(path,"PATCH",{version:s.version,action},ca);assert.equal(r.status,200);s=await r.json();
 }
 assert.equal((await call(path,"PATCH",{version:0,action:{type:"transfer",answer:1}},ca)).status,400);
 await act({type:"reason",text:"Mass changes acceleration."});
 assert.equal((await call(path,"PATCH",{version:0,action:{type:"predict",answer:0}},ca)).status,409);
 await act({type:"predict",answer:0});
 assert.equal((await call("/api/tutor/respond","POST",{id:s.id,version:s.version,text:"Why?",consent:true},ca)).status,503);
 assert.equal((await call(path,"PATCH",{version:s.version,action:{type:"set",parameters:{...s.state.parameters,height:-1}}},ca)).status,400);
 await act({type:"set",parameters:{...s.state.parameters,height:10}});assert.equal(s.state.parameters.height,10);
 await act({type:"observe"});await act({type:"explain",text:"Equal acceleration."});await act({type:"transfer",answer:1});
 const saved=await call(path,"GET",undefined,ca);assert.equal(saved.status,200);assert.deepEqual(await saved.json(),s);
 assert.equal(s.state.phase,"review");assert.equal(s.state.transfer,1);
 assert.equal(s.state.parameters.height,10);
 assert.equal((await call(path,"DELETE",undefined,ca)).status,200);
 assert.equal((await call(path,"GET",undefined,ca)).status,404);
 console.log("PASS: owner isolation, CSRF, stale version, complete lesson, persistence, delete");
}finally{await call(path,"DELETE",undefined,ca);await call("/api/session/"+other.id,"DELETE",undefined,cb);}
