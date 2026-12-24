import {readFile,writeFile} from 'node:fs/promises';
// Publish a public price snapshot so browsing never waits for a sleeping server.
const path='public/catalog.json';
try {
 const response=await fetch('https://clayz-kiln.fpour22940.chatgpt.site/api/catalog',{signal:AbortSignal.timeout(10000)});
 if(!response.ok)throw Error('Studio unavailable');
 const data=await response.json();
 if(!data.prices||typeof data.prices!=='object'||Array.isArray(data.prices))throw Error('Invalid catalog');
 const prices=Object.fromEntries(Object.entries(data.prices).filter(([id,n])=>/^[a-z0-9-]+$/.test(id)&&(n===null||(Number.isSafeInteger(n)&&n>=0&&n<=100000000))));
 const saved=JSON.parse(await readFile(path,'utf8'));
 await writeFile(path,JSON.stringify({prices:{...saved.prices,...prices},canEdit:false},null,2)+'\n');
 console.log('Refreshed public price snapshot.');
} catch {
 const previous=JSON.parse(await readFile(path,'utf8'));
 if(!previous.prices)throw Error('No saved price snapshot');
 console.warn('Studio unavailable; keeping saved public prices.');
}
