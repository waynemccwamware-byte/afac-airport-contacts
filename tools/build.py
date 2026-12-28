#!/usr/bin/env python3
"""tpl.html + checks.js + app.js + data.json -> site/index.html, then the shared GGP footer blocks."""
import importlib.util,sys
from pathlib import Path
R=Path(__file__).resolve().parent.parent
t=(R/'tpl.html').read_text(); i=t.index('<script>\n/*CHECKS*/'); j=t.index('<!-- GGP-FOOTER-JS START -->')
t=t[:i]+'<script>\n'+(R/'checks.js').read_text()+'</script>\n<script>\n'+(R/'app.js').read_text().replace('/*MAIL*/',(R/'mail.js').read_text()).replace('/*DATA*/',(R/'data.json').read_text())+'</script>\n'+t[j:]
s=importlib.util.spec_from_file_location('f',sys.argv[1]); f=importlib.util.module_from_spec(s); s.loader.exec_module(f)
w=f.render(dict(key='afac-airport-contacts',file='site/index.html',label='AFAC Airport Contacts',es=True))
for k,rx in f.BLOCKS:
    assert len(rx.findall(t))==1,k; t=rx.sub(lambda m:w[k],t,count=1)
(R/'site/index.html').write_text(t); print('built',len(t))
