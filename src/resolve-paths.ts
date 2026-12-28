const raw = await new Response(Bun.stdin.stream()).text();
const cfg = JSON.parse(raw) as { compilerOptions?: { paths?: Record<string, string[]> } };
const paths = cfg.compilerOptions?.paths ?? {};
const aliases = Object.keys(paths).length;
const targets = Object.values(paths).reduce((acc, v) => acc + v.length, 0);
console.log(`aliases=${aliases} targets=${targets}`);
if (aliases === 0) process.exit(2);