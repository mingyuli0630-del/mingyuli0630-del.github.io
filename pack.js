// ZIP with stored entries. PDFs are already compressed.
export async function bundle(items,status){
 const data=[],directory=[],enc=new TextEncoder();
 const table=Array.from({length:256},(_,x)=>{
   for(let i=0;i<8;i++)x=(x>>>1)^((x&1)?0xedb88320:0);
   return x;
 });
 function header(...fields){
  const bytes=[];
  for(const [n,length] of fields)for(let j=0;j<length;j++)bytes.push(n>>>(8*j)&255);
  return new Uint8Array(bytes);
 }
 let offset=0;
 for(const [i,m] of items.entries()){
  status('準備中 '+(i+1)+' / '+items.length);
  const r=await fetch(m.pdf);if(!r.ok)throw Error();
  const buf=new Uint8Array(await r.arrayBuffer());
  if(String.fromCharCode(...buf.slice(0,5))!=='%PDF-')throw Error();
  let crc=-1;for(const byte of buf)crc=table[(crc^byte)&255]^(crc>>>8);
  const name=enc.encode(String(i+1).padStart(2,'0')+'_'+m.title.replace(/[\\/:*?"<>|]/g,'-')+'.pdf');
  const [y,mo,d]=m.date.split('.').map(Number);
  const info=[[20,2],[2048,2],[0,2],[0,2],[((y-1980)<<9)|(mo<<5)|(d||1),2],[~crc,4],[buf.length,4],[buf.length,4],[name.length,2],[0,2]];
  const local=header([0x04034b50,4],...info);
  data.push(local,name,buf);
  directory.push(header([0x02014b50,4],[20,2],...info,[0,2],[0,2],[0,2],[0,4],[offset,4]),name);
  offset+=local.length+name.length+buf.length;
 }
 const end=header([0x06054b50,4],[0,4],[items.length,2],[items.length,2],[directory.reduce((n,x)=>n+x.length,0),4],[offset,4],[0,2]);
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([...data,...directory,end],{type:'application/zip'}));
 a.download='李明諭數學教材-'+items.length+'.zip';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);status('已打包 '+items.length+' 份教材');
}