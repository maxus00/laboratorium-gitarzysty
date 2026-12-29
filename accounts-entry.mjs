if(globalThis.location?.origin!=="https://maxus00.github.io"||globalThis.location?.pathname!=="/laboratorium-gitarzysty/")throw new Error("Nieprawidłowy adres programu. Otwórz zatwierdzony adres HTTPS.");
import {accountsConfig} from './accounts-config.mjs?v=guitar-v30-guest1';
import {mountHobbyAccounts} from './accounts-v2.mjs?v=guitar-v30-guest1';
const root=document.getElementById('guitarSharedAccountRoot');
if(accountsConfig.enabled&&/[?&](?:code|error)=/.test(location.search))document.getElementById('guitarAccountMenu').open=true;
async function loadSDK(){
 if(!accountsConfig.enabled)return undefined;
 const src=new URL('./vendor/supabase-2.121.0.js?v=guitar-v30-guest1',import.meta.url);
 if(src.origin!==location.origin)throw Error('Moduł logowania musi pochodzić z tej aplikacji.');
 const script=document.createElement('script');script.src=src.href;
 script.integrity='sha256-TsO36HseQcOxHmL/OloGa7jzXMGKnwbql+A+1YlSt4I=';
 await new Promise((resolve,reject)=>{script.onload=resolve;script.onerror=()=>reject(Error('Nie udało się przygotować modułu logowania.'));document.head.append(script);});
 if(typeof globalThis.supabase?.createClient!=='function')throw Error('Brak oficjalnego modułu logowania.');
 return globalThis.supabase.createClient;
}
try{
 const bridge=globalThis.GuitarAccountsBridge;if(!root||!bridge)throw Error('Nie przygotowano kartoteki.');
 const createClient=await loadSDK();
 root.replaceChildren();
 const controller=mountHobbyAccounts({mount:root,config:accountsConfig,app:'guitar',bridge,createClient});
 bridge.setController(controller);
}catch(_){if(root)root.textContent='Gość — moduł kont chwilowo niedostępny. Kartoteka i narzędzia działają lokalnie. Dane nie zostały przesłane.';}
