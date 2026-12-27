"""Export only question fields from the offline quiz. No browser storage or original files."""
from pathlib import Path
import json
import re
import sys

def convert(source):
    html = source.read_text(encoding='utf-8-sig')
    raw = json.JSONDecoder().raw_decode
    sources = raw(html.split('const sources=',1)[1])[0]
    db = raw(html.split('const db=',1)[1])[0]
    rows = []
    ids = {x['i'] for x in db}
    assert len(ids)==len(db)>0
    for x in db:
        row = {k:x[k] for k in ('i','g','t','q','o','a','e','n','topic','summary','steps','refs','related','variant','ch4','slots') if k in x}
        assert set(row.get('related',[]))<=ids
        assert all(row['steps']) and row['refs']
        for version in (row, {**row,**row.get('variant',{})}):
            labels='对错' if row['t']=='判断' else 'ABCD'
            assert len(version['o'])==len(labels)
            assert version['a'] and version['a']==''.join(k for k in labels if k in version['a'])
        rows.append(row)
    slots = [slot for row in rows for slot in row.get('slots',[])]
    if len(slots) != len(set(slots)) or any(not re.fullmatch(r'[1-4]-[1-9][0-9]*', slot) for slot in slots):
        raise ValueError('Invalid or duplicate chapter position')
    refs = {k:sources[k][:3] for k in sorted({r for x in rows for r in x['refs']})}
    return {'sources':refs,'questions':rows}

if __name__=='__main__':
    data=convert(Path(sys.argv[1]))
    out=Path(__file__).with_name('questions.json')
    if out.exists():
        old=json.loads(out.read_text(encoding='utf-8-sig'))['questions']
        if [x['i'] for x in old]!=[x['i'] for x in data['questions'][:len(old)]]:
            sys.exit('Check stable question IDs before replacing the bank.')
    text=json.dumps(data,ensure_ascii=False,indent=2)
    if re.search(r'(?i)([a-z]:[\\/]|file:|https?://|onedrive|\.png|\.pdf|@|clipboard-|[0-9]{11})',text):
        sys.exit('Check private data and paths before exporting.')
    out.write_text(text+'\n',encoding='utf-8')
    print(len(data['questions']),'questions',len(data['sources']),'references')

