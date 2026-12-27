# matrix-buaa

[打开在线练习](https://emuydesu.github.io/matrix-buaa/)

矩阵理论非官方复习题库，支持单选、多选、判断、错题重做、收藏、搜索、随机练习和关联题。每道题都带分步解析、知识点和资料页码。讲义和原始截图未随项目发布。部分题目为改编或补拟，已在题目旁标明。

## 本地记录

每次提交的题目编号、选项、判分、时间和版本，以及收藏和上次停留的题目都保存在当前浏览器的 localStorage。进度统计取每题最近一次结果，直接看解析不计入作答。已进入的练习列表保持稳定，切换筛选条件时重新计算。

网页只读取静态资源，不上传答题记录，无账号系统。相同浏览器配置下使用同一网站会共享记录。更换设备、浏览器或清理站点数据前，可通过「练习记录」导出备份，在另一浏览器手动导入。线上和本地 HTML 不共享存储。请勿把个人记录提交到仓库。

## 更新题库

维护者可直接编辑 questions.json，或在本地使用 Python 3 从配套的离线题库导出。

```sh
python export_bank.py "矩阵理论刷题库.html"
python -m http.server 8000 --bind 127.0.0.1
```

打开 http://127.0.0.1:8000/ 预览。确认后在仓库中只提交更新后的 questions.json，推送到 main 即可更新网站。也可以在 GitHub 网页端替换同名文件。无需上传原 HTML、讲义和截图。

```sh
git add questions.json
git commit -m "更新题库"
git push origin main
```

questions 数组按显示顺序排列。i 为永久数字 ID，不复用、不修改，新增题目追加到末尾。t 为题型，g 为知识点分类，q 为题干，o 为选项，a 为按字母顺序排列的答案或对、错。e 为复盘，n 为备注，topic、summary、steps 分别表示考点、总结和步骤。refs 引用 sources 中的资料，related 引用其他题的 ID，variant 可指定另一版题干或选项和答案。

## 部署

纯静态 HTML、CSS 和 JavaScript。GitHub Pages 从 main 分支根目录发布，无需构建或数据库。
