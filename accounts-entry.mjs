import {accountsConfig} from './accounts-config.mjs?v=guitar-accounts-e73d1b173ce3474c';
import {validateConfig} from './accounts-client.mjs?v=guitar-accounts-e73d1b173ce3474c';
import {mountAccountPanel} from './accounts-panel.mjs?v=guitar-accounts-e73d1b173ce3474c';
const root=document.getElementById('guitarSharedAccountRoot');
// An OAuth return is intentionally separate from tutorial onboarding.
if(accountsConfig.enabled&&/[?&](?:code|error)=/.test(location.search)){
 const menu=document.getElementById('guitarAccountMenu');if(menu)menu.open=true;
}
async function loadSDK(){
 if(!accountsConfig.enabled)return undefined;
 validateConfig(accountsConfig); // reject unsafe/service keys before loading SDK
 const src=new URL('./vendor/supabase-2.121.0.js?v=guitar-accounts-e73d1b173ce3474c',import.meta.url);
 if(src.origin!==location.origin)throw Error('Moduł logowania musi pochodzić z tej aplikacji.');
 const script=document.createElement('script');script.src=src.href;
 script.integrity='sha256-TsO36HseQcOxHmL/OloGa7jzXMGKnwbql+A+1YlSt4I=';
 await new Promise((resolve,reject)=>{script.onload=resolve;script.onerror=()=>reject(Error('Nie udało się przygotować modułu logowania.'));document.head.append(script);});
 if(typeof globalThis.supabase?.createClient!=='function')throw Error('Brak oficjalnego modułu logowania.');
 return globalThis.supabase.createClient;
}
try{
 const bridge=globalThis.GuitarAccountsBridge;
 if(!root||!bridge)throw Error('Moduł kont nie został przygotowany.');
 const createClient=await loadSDK();
 // The controller starts as guest; no auth/network/service call until explicit action.
 mountAccountPanel({root,config:accountsConfig,app:'guitar',bridge,createClient});
}catch(_){if(root)root.textContent='Gość — nie udało się przygotować modułu logowania. Wszystkie narzędzia gitarowe działają lokalnie. Dane nie zostały przesłane.';}
