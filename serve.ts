import { createServer } from 'node:http';
import { readFile, realpath, stat } from 'node:fs/promises';
import { dirname, extname, isAbsolute, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = await realpath(resolve(dirname(fileURLToPath(import.meta.url)), 'game'));
const args = process.argv.slice(2);
if (args.length !== 0 && (args.length !== 2 || args[0] !== '--port')) throw new Error('Usage: node serve.ts [--port 8080]');
const port = args.length ? Number(args[1]) : 8080;
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Port must be between 1 and 65535');
const types = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.json':'application/json', '.png':'image/png', '.jpg':'image/jpeg', '.svg':'image/svg+xml', '.wav':'audio/wav' };
const inside = (path) => {
  const rel = relative(root,path);
  return !isAbsolute(rel) && rel !== '..' && !rel.startsWith(`..${sep}`);
};
const server = createServer(async (req,res) => {
  if(req.method !== 'GET' && req.method !== 'HEAD') {res.writeHead(405,{Allow:'GET, HEAD'});res.end();return;}
  try {
    const path = decodeURIComponent((req.url ?? '/').split('?')[0]);
    if(path.includes('\0') || path.includes('\\')) {res.writeHead(403);res.end('Forbidden');return;}
    let file = resolve(root,`.${path}`);
    if(!inside(file)) {res.writeHead(403);res.end('Forbidden');return;}
    file = await realpath(file);
    if(!inside(file)) {res.writeHead(403);res.end('Forbidden');return;}
    if((await stat(file)).isDirectory()) file = await realpath(resolve(file,'index.html'));
    if(!inside(file)) {res.writeHead(403);res.end('Forbidden');return;}
    const bytes = await readFile(file);
    res.writeHead(200,{'Content-Type':types[extname(file)] ?? 'application/octet-stream','Content-Length':bytes.length,'X-Content-Type-Options':'nosniff','Cache-Control':'no-store'});
    res.end(req.method === 'HEAD' ? undefined : bytes);
  } catch(error) {
    const code=error.code;
    res.writeHead(error instanceof URIError ? 400 : code==='ENOENT'||code==='ENOTDIR' ? 404 : 500);
    res.end('Unable to serve this path');
  }
});
server.on('error',error=>{console.error(error.message);process.exitCode=1;});
server.listen(port,'127.0.0.1',()=>console.log(`County Line: http://localhost:${port}`));
