#!/usr/bin/env python3
"""Index every question in kb/graders/*.js -> kb/questions.tsv (exam, id, title, weight, fetch endpoints, tech hints)."""
import re, glob, os, sys
rows=[]
for p in sorted(glob.glob(os.path.join(os.path.dirname(__file__),'kb/graders/exam-tds-*.js'))):
    ex=os.path.basename(p)[5:-3]; s=open(p,encoding='utf8',errors='ignore').read()
    for m in re.finditer(r'(?:let|const|var)?\s*[a-z]=["\'](q-[a-z0-9-]+)["\'],[a-z]=(["\'`])(.*?)\2',s):
        qid,title=m.group(1),m.group(3)
        seg=s[m.start():m.start()+60000]
        nxt=re.search(r'["\']q-[a-z0-9-]+["\'],[a-z]=["\'`]',seg[40:]); seg=seg[:nxt.start()+40] if nxt else seg
        eps=sorted(set(re.findall(r'fetch\(\s*[`"\']([^`"\']{3,80})',seg)))[:4]
        hints=[k for k in ['seedrandom','questionData','WebSocket','canvas','getUserMedia','github.com','vercel','duckdb','pyodide','openai','aipipe','POST','audio','maze','leaflet'] if k.lower() in seg.lower()]
        rows.append((ex,qid,title,';'.join(eps),','.join(hints)))
out=os.path.join(os.path.dirname(__file__),'kb/questions.tsv')
open(out,'w').write('exam\tid\ttitle\tendpoints\thints\n'+'\n'.join('\t'.join(r) for r in rows))
print(len(rows),'questions ->',out)
