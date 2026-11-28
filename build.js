const fs=require('fs');fs.rmSync('www',{recursive:true,force:true});fs.mkdirSync('www/lib',{recursive:true});
fs.copyFileSync('src/index.html','www/index.html');
[['html2canvas/dist/html2canvas.min.js','html2canvas.min.js'],['jspdf/dist/jspdf.umd.min.js','jspdf.umd.min.js'],['jspdf-autotable/dist/jspdf.plugin.autotable.min.js','jspdf.plugin.autotable.min.js']]
.forEach(([a,b])=>fs.copyFileSync('node_modules/'+a,'www/lib/'+b));console.log('www ready');
