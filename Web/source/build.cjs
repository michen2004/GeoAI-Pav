const fs=require('fs'),path=require('path')
const roots=[path.resolve(__dirname,'node_modules'),...(process.env.NODE_PATH||'').split(path.delimiter).filter(Boolean)]
function lib(n){return require(require.resolve(n,{paths:roots.map(r=>path.dirname(r))}))}
const {compile}=lib('@vue/compiler-dom'),esbuild=lib('esbuild')
const {code}=compile(fs.readFileSync(path.join(__dirname,'view.html'),'utf8'),{mode:'module',prefixIdentifiers:true,hoistStatic:true})
fs.writeFileSync(path.join(__dirname,'compiled.js'),code)
esbuild.buildSync({
  entryPoints:[path.join(__dirname,'app.js')],bundle:true,minify:true,target:'es2021',format:'esm',nodePaths:roots,
  outfile:path.resolve(__dirname,'../site/app.js'),
  define:{'process.env.NODE_ENV':'"production"',__VUE_OPTIONS_API__:'false',__VUE_PROD_DEVTOOLS__:'false',__VUE_PROD_HYDRATION_MISMATCH_DETAILS__:'false'},
  legalComments:'inline'
})
