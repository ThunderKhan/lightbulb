import { test } from "node:test";
import assert from "node:assert/strict";
import { readEvents } from "../stream.ts";
const chunks=(text)=>new ReadableStream({start(c){for(const b of new TextEncoder().encode(text))c.enqueue(Uint8Array.of(b));c.close();}});
test("SSE parses split UTF-8 and multiple frames",async()=>{
 const seen=[];await readEvents(chunks('data: {"text":"η"}\n\ndata: {"type":"done"}\n\n'),e=>seen.push(e));
 assert.deepEqual(seen,[{text:"η"},{type:"done"}]);
});
test("rejects invalid and incomplete frames",async()=>{
 await assert.rejects(readEvents(chunks('oops\n\n'),()=>{}));
 await assert.rejects(readEvents(chunks('data: {}'),()=>{}));
});
