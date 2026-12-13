// Parse our single-line JSON SSE frames across arbitrary UTF-8 chunks.
export async function readEvents(stream: ReadableStream<Uint8Array>, onEvent: (event: unknown)=>void) {
  const reader=stream.getReader(),decoder=new TextDecoder();
  let buffer="";
  try {
    while(true){
      const {done,value}=await reader.read();
      buffer+=done?decoder.decode():decoder.decode(value,{stream:true});
      if(buffer.length>65536)throw new Error("Stream frame too large");
      let end;
      while((end=buffer.indexOf("\n\n"))>=0){
        const frame=buffer.slice(0,end);buffer=buffer.slice(end+2);
        if(!frame.startsWith("data: "))throw new Error("Malformed stream frame");
        onEvent(JSON.parse(frame.slice(6)));
      }
      if(done){if(buffer.trim())throw new Error("Incomplete stream");return;}
    }
  }finally{await reader.cancel().catch(()=>undefined);reader.releaseLock();}
}
