import {accountsConfig} from './accounts-config.mjs?v=guitar-v30-e3d81e39a6753c77';
import {mountHobbyAccounts} from './accounts-v2.mjs?v=guitar-v30-e3d81e39a6753c77';
const root=document.getElementById('guitarSharedAccountRoot');
const prefix='maxus00labs:preview-guitar-30:accounts:';
const storage=Object.freeze({
 getItem:k=>globalThis.localStorage.getItem(prefix+k),
 setItem:(k,v)=>globalThis.localStorage.setItem(prefix+k,v),
 removeItem:k=>globalThis.localStorage.removeItem(prefix+k)
});
try{
 const bridge=globalThis.GuitarAccountsBridge;if(!root||!bridge)throw Error('Nie przygotowano kartoteki.');
 root.replaceChildren();
 const controller=mountHobbyAccounts({mount:root,config:Object.freeze({...accountsConfig,enabled:false,projectUrl:'',publishableKey:''}),app:'guitar',bridge,storage,fetchImpl:()=>Promise.reject(Error('Połączenia z kontem są wyłączone w podglądzie.'))});
 bridge.setController(controller);
}catch(_){if(root)root.textContent='TEST — wyłącznie tryb gościa. Kartoteka i narzędzia działają lokalnie.';}
