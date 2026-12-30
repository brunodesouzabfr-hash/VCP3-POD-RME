import {type MentorDraft,privateMode} from "./mentor";
import type {Entry} from "./Shift";

async function transact<T>(name:string,store:string,mode:IDBTransactionMode,op:(s:IDBObjectStore)=>IDBRequest<T>):Promise<T>{
 // Drafts are intentionally not read or written from the private authenticated pilot.
 if(privateMode())throw Error("Private pilot requires a permissioned repository.");
 const db=await new Promise<IDBDatabase>((resolve,reject)=>{
  const r=indexedDB.open(name,1);
  r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains(store))r.result.createObjectStore(store,{keyPath:"id"})};
  r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error("blocked"));
 });
 try{return await new Promise<T>((ok,fail)=>{
  const tx=db.transaction(store,mode),r=op(tx.objectStore(store));
  tx.oncomplete=()=>ok(r.result);tx.onabort=()=>fail(tx.error);tx.onerror=()=>fail(tx.error);
 })}finally{db.close()}
}
export const listDrafts=()=>transact<MentorDraft[]>("vcp3-mentor-v1","drafts","readonly",s=>s.getAll());
export const addDraft=(d:MentorDraft)=>transact("vcp3-mentor-v1","drafts","readwrite",s=>s.add(d));
export const readDiary=()=>transact<Entry[]>("vcp3-local-shift","entries","readonly",s=>s.getAll());
export async function exportDraft(d:MentorDraft){
 const a=d.attachment;
 const attachment=a?{name:a.name,mime:a.type,content:await new Promise<string>((ok,fail)=>{const r=new FileReader();r.onload=()=>ok(String(r.result));r.onerror=()=>fail(r.error);r.readAsDataURL(a)})}:undefined;
 const url=URL.createObjectURL(new Blob([JSON.stringify({...d,attachment},null,2)],{type:"application/json"}));
 const link=document.createElement("a");link.href=url;link.download=d.kind+"-"+d.id+".json";link.click();setTimeout(()=>URL.revokeObjectURL(url),10000);
}
