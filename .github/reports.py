"""Rebuild the report from Issues. Never render user-supplied titles or bodies."""
import json
import os
import re
from collections import defaultdict
from pathlib import Path
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
REPO = 'Emuydesu/matrix-buaa'


def catalog():
    daily = json.loads((ROOT / 'questions.json').read_text('utf-8'))['questions']
    rows = {}
    for number, q in enumerate(daily, 1):
        key = f"daily/{q['i']}"
        rows[key] = f"日常练习 · 第 {number} 题 · {q['topic']}"
        if q.get('variant'):
            rows[key + '/alt'] = rows[key] + '（变式）'
    raw = (ROOT / 'papers-data.js').read_text('utf-8').split(' = ', 1)[1]
    for p in json.loads(raw.strip().removesuffix(';')):
        for number, q in enumerate(p['items'], 1):
            rows[f"paper/{p['id']}/{number}"] = f"{p['title']} · {q['sec']} {q['label']} · {q['topic']}"
    return rows


def issues():
    page = 1
    while True:
        url = f'https://api.github.com/repos/{REPO}/issues?state=all&sort=created&direction=asc&per_page=100&page={page}'
        req = Request(url, headers={'Authorization': 'Bearer ' + os.environ['GH_TOKEN'],
                                    'Accept': 'application/vnd.github+json'})
        with urlopen(req, timeout=30) as response:
            batch = json.load(response)
        yield from batch
        if len(batch) < 100:
            break
        page += 1


def render(entries):
    names = catalog()
    groups = defaultdict(dict)
    for item in entries:
        if 'pull_request' in item:
            continue
        marker = re.search(r'<!-- matrix-buaa:([a-zA-Z0-9/-]{1,80}) -->', item.get('body') or '')
        if not marker or marker[1] not in names:
            continue
        groups[marker[1]][int(item['number'])] = (item['created_at'][:10], item['state'] == 'open')
    total = sum(map(len, groups.values()))
    pending = sum(flag for group in groups.values() for _, flag in group.values())
    lines = ['# 答案报错记录', '', f'共 {total} 条反馈，涉及 {len(groups)} 道题，待处理 {pending} 条。',
             '', '按累计次数排序。点击编号查看原反馈。关闭的反馈仍保留在累计中。日期使用 UTC。', '',
             '| 题目 | 累计 | 待处理 | 最近报错 | 反馈记录 |',
             '| --- | ---: | ---: | --- | --- |']
    for key, group in sorted(groups.items(), key=lambda row: (-len(row[1]), row[0])):
        links = '、'.join(f'[#{n}](https://github.com/{REPO}/issues/{n})' +
                         ('（待处理）' if group[n][1] else '（已关闭）') for n in sorted(group, reverse=True))
        name = names[key].replace('|', '｜')
        dates = [d for d, _ in group.values()]
        count = sum(flag for _, flag in group.values())
        lines.append(f'| {name} <br> <code>{key}</code> | {len(group)} | {count} | {max(dates)} | {links} |')
    return '\n'.join(lines) + '\n'


if __name__ == '__main__':
    (ROOT / 'ANSWER_REPORTS.md').write_text(render(issues()), encoding='utf-8')
