if(globalThis.location?.origin!=="https://maxus00.github.io"||globalThis.location?.pathname!=="/laboratorium-gitarzysty/podglad-30-final/")throw Error("Nieprawidłowy adres testu.");
import {accountsConfig} from './accounts-config.mjs?v=guitar-v30-final-test1';
import {mountHobbyAccounts} from './accounts-v2.mjs?v=guitar-v30-final-test1';
const root=document.getElementById('guitarSharedAccountRoot'),bridge=globalThis.GuitarAccountsBridge;
const memory=new Map(),storage={get length(){return memory.size},key(i){return [...memory.keys()][i]??null},getItem(k){return memory.get(k)??null},setItem(k,v){memory.set(String(k),String(v))},removeItem(k){memory.delete(k)}};
try{
 if(!root||!bridge||accountsConfig.enabled)throw Error('Niepoprawny test');
 root.replaceChildren();
 const controller=mountHobbyAccounts({mount:root,config:accountsConfig,app:'guitar',bridge,storage,createClient:undefined});
 bridge.setController(controller);
}catch(_){if(root)root.textContent='TEST — konto wyłączone; ćwiczenia i fikcyjna kartoteka lokalna.';}
