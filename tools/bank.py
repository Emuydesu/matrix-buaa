"""Check the shared question data and synchronize it with a local offline copy."""
import argparse
from pathlib import Path
import json
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
DAILY = DATA / "questions.json"
DEFAULT_HTML = ROOT.parent / "矩阵理论刷题库.html"

def convert(source):
    return public_daily(source.read_text(encoding="utf-8-sig"))


def public_daily(html):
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

def export_daily(path):
    data=convert(path)
    out=DAILY
    if out.exists():
        old=json.loads(out.read_text(encoding='utf-8-sig'))['questions']
        if [x['i'] for x in old]!=[x['i'] for x in data['questions'][:len(old)]]:
            sys.exit('Check stable question IDs before replacing the bank.')
    text=json.dumps(data,ensure_ascii=False,indent=2)
    if re.search(r'(?i)([a-z]:[\\/]|file:|https?://|onedrive|\.png|\.pdf|@|clipboard-|[0-9]{11})',text):
        sys.exit('Check private data and paths before exporting.')
    out.write_text(text+'\n',encoding='utf-8')
    print(len(data['questions']),'questions',len(data['sources']),'references')



def inline(html, marker, update):
    if html.count(marker) != 1:
        raise ValueError(f'离线文件缺少唯一的数据区段 {marker}')
    start = html.index(marker) + len(marker)
    old, end = json.JSONDecoder().raw_decode(html, start)
    new = update(old)
    if old == new:
        return html
    text = json.dumps(new, ensure_ascii=False, indent=2 if marker.endswith(' = ') else None)
    return html[:start] + text.replace('</', '<\\/') + html[end:]


def load_bank():
    daily = json.loads(DAILY.read_text('utf-8-sig'))
    raw = json.JSONDecoder().raw_decode
    data = {}
    for name, keys in [('papers', ['matrixPapers']), ('syllabus', ['courseCriteria', 'courseKeys'])]:
        script = (DATA / (name + '.js')).read_text('utf-8-sig')
        for key in keys:
            marker = f'const {key} = '
            data[marker] = raw(script.split(marker, 1)[1])[0]
    papers = data['const matrixPapers = ']
    questions = daily['questions']
    ids = {'daily/'+str(q['i']) for q in questions}
    paper_ids = set()
    if len(ids) != len(questions) or not ids:
        raise ValueError('日常题号为空或重复')
    for paper in papers:
        if paper['id'] in paper_ids or not paper['items']:
            raise ValueError(paper['id'])
        paper_ids.add(paper['id'])
        if paper.get('mock'):
            items = paper['items']
            bonus = [q for q in items if q.get('bonus')]
            if not (1 <= len(bonus) <= 3 and sum(q['pts'] for q in bonus) == 20
                    and sum(q['pts'] for q in items) == 120):
                raise ValueError(f"{paper['id']} 须有 100 分正卷和 20 分附加题")
            for q in items:
                if not q.get('summary') or not q.get('link') or q['pts'] <= 0:
                    raise ValueError(f"{paper['id']} 缺知识点或有效分值")
                if q['type'] == '解答':
                    marks = re.findall(r'（(\d+) 分）', ''.join(q['steps']))
                    if sum(map(int, marks)) != q['pts']:
                        raise ValueError(f"{paper['id']} {q['topic']} 分步评分与总分不一致")
        for i,q in enumerate(paper['items']):
            if not q['q'] or not q['a'] or not q['steps']:
                raise ValueError((paper['id'], i))
            ids.add(f"{paper['id']}/{i}")
    keys = data['const courseKeys = ']
    if ids != set(keys) or set(keys.values()) - set(data['const courseCriteria = ']):
        raise ValueError('请核对题号和大纲标注')
    print(f'日常 {len(questions)} 题，试卷与专题 {len(papers)} 组，共 {len(ids)} 题')
    return daily, data


def sync(path, write):
    daily, data = load_bank()
    if not path.exists() and not write:
        print("未提供离线版，仅检查项目数据")
        return
    original = path.read_text(encoding='utf-8-sig')
    def merge_questions(old):
        new = daily['questions']
        if [q['i'] for q in old] != [q['i'] for q in new[:len(old)]]:
            raise ValueError('日常题号不匹配，已停止同步')
        private = ('inBatch', 'recent', 'earlier', 'src')
        return [dict({k:v for k,v in old[i].items() if k in private}, **q) if i < len(old)
                else q for i,q in enumerate(new)]
    def merge_sources(old):
        old = old.copy()
        for key, ref in daily['sources'].items():
            if key not in old:
                raise ValueError(f'请先在离线版中补齐讲义引用 {key}')
            old[key] = ref + old[key][3:]
        return old
    html = inline(original, 'const db=', merge_questions)
    html = inline(html, 'const sources=', merge_sources)
    for marker,value in data.items():
        html = inline(html, marker, lambda _:value)
    if public_daily(html) != daily:
        raise ValueError('离线版和日常题数据不一致，已停止同步')
    if html == original:
        print('离线题库已同步')
    elif not write:
        sys.exit('离线内容与项目不一致，确认更新方向后运行 sync 或 export')
    else:
        # Replace only after validation. Leave the previous page intact if writing fails.
        temp = path.with_name(path.name+'.tmp')
        with temp.open('x', encoding='utf8') as f:
            f.write(html)
        temp.replace(path)
        print('已更新', path)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('action', choices=['check','sync','export'], default='check', nargs='?')
    args = parser.parse_args()
    if args.action == 'export':
        export_daily(DEFAULT_HTML)
    else:
        sync(DEFAULT_HTML, args.action == 'sync')
