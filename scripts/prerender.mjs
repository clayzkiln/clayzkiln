import {readFile,writeFile} from 'node:fs/promises';
import React from 'react';
import {renderToString} from 'react-dom/server';
import {createServer} from 'vite';

// Render the same React page for everyone at build time. Search engines and
// visitors receive the full collection before JavaScript hydrates the controls.
const vite=await createServer({server:{middlewareMode:true},appType:'custom'});
try{
 const {default:Home}=await vite.ssrLoadModule('/src/Home.tsx');
 const content=renderToString(React.createElement(Home));
 const page=await readFile('dist/index.html','utf8');
 if(!page.includes('<div id="root"></div>'))throw Error('Expected empty root before prerendering');
 await writeFile('dist/index.html',page.replace('<div id="root"></div>',()=>`<div id="root">${content}</div>`));
 console.log('Prerendered the Clayz Kiln collection into production HTML.');
}finally{await vite.close()}
