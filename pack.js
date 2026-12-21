// Store UTF-8 Markdown without compression. No downloads or external dependencies.
function workflowZip(entries){
 const utf=new TextEncoder(),files=[],directory=[]
 function record(bytes,fields){
 const data=new Uint8Array(bytes),v=new DataView(data.buffer)
 for(const [offset,value,size] of fields)size===2?v.setUint16(offset,value,true):v.setUint32(offset,value,true)
 return data
 }
 let offset=0,dirSize=0
 for(const item of entries){
 if(!/^video-[a-z0-9-]+$/.test(item.name)||!item.body)throw Error('Invalid workflow')
 const path=utf.encode(item.name+'/SKILL.md'),body=utf.encode(item.body+'\n')
 let crc=-1
 for(const byte of body){
 crc^=byte
 for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)
 }
 const fields=[[4,20,2],[6,2048,2],[12,33,2],[14,~crc],[18,body.length],[22,body.length],[26,path.length,2]]
 const header=record(30,[[0,0x04034b50],...fields])
 const index=record(46,[[0,0x02014b50],[4,20,2],...fields.map(([p,v,s])=>[p+2,v,s]),[42,offset]])
 files.push(header,path,body);directory.push(index,path)
 offset+=header.length+path.length+body.length
 dirSize+=index.length+path.length
 }
 return new Blob([...files,...directory,record(22,[[0,0x06054b50],[8,entries.length,2],[10,entries.length,2],[12,dirSize],[16,offset]])],{type:'application/zip'})
}
