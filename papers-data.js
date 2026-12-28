const matrixPapers = [
  {
    "id": "2024-25-A",
    "title": "2024–2025 学年 · 期末 A 卷",
    "course": "矩阵理论与应用 I",
    "items": [
      {
        "topic": "线性子空间的封闭性",
        "q": "设 <math><mrow><mi>V</mi><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x0007B;</mo><mi>A</mi><mo>&#x02208;</mo><msup><mi mathvariant=\"double-struck\">R</mi><mrow><mn>3</mn><mo>&#x000D7;</mo><mn>3</mn></mrow></msup><mo>&#x02223;</mo><mi>A</mi></mrow></math> 的行列式等于 <math><mrow><mn>0</mn><mo stretchy=\"false\">&#x0007D;</mo></mrow></math>，则 <math><mrow><mi>V</mi></mrow></math> 在 <math><mrow><mi mathvariant=\"double-struck\">R</mi></mrow></math> 上定义的普通矩阵加法和数乘下构成一个线性空间。",
        "a": "错",
        "steps": [
          "只需找到两个属于集合的矩阵，证明它们的和不属于该集合。",
          "取 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mo>diag</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>0</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>、<math><mrow><mi>B</mi><mo>&#x0003D;</mo><mo>diag</mo><mo stretchy=\"false\">&#x00028;</mo><mn>0</mn><mo>&#x0002C;</mo><mn>0</mn><mo>&#x0002C;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。两者都有零对角元，行列式均为零。",
          "但 <math><mrow><mi>A</mi><mo>&#x0002B;</mo><mi>B</mi><mo>&#x0003D;</mo><msub><mi>I</mi><mn>3</mn></msub></mrow></math>，行列式为 <math><mrow><mn>1</mn></mrow></math>。该集合对加法不封闭，所以不能构成线性空间。"
        ],
        "pts": 2,
        "review": 6,
        "key": 1,
        "sec": "一 判断题",
        "label": "1",
        "type": "判断",
        "cat": "线性空间与子空间",
        "link": "7-2",
        "summary": "先核对运算和封闭性。并列各空间的基可求和的维数，两空间交的维数等于维数和减去和空间维数。",
        "ref": "期末复习考点清单 · 第 2 页"
      },
      {
        "topic": "不同基下的坐标",
        "q": "在有限维线性空间中，同一个向量在不同基下的坐标可能相同。",
        "a": "对",
        "steps": [
          "题目说“可能”，只须给出一个例子。即使要求向量非零，也很容易构造。",
          "在 <math><mrow><msup><mi mathvariant=\"double-struck\">R</mi><mn>2</mn></msup></mrow></math> 中取基 <math><mrow><mi>&#x003B1;</mi><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><msub><mi>e</mi><mn>1</mn></msub><mo>&#x0002C;</mo><msub><mi>e</mi><mn>2</mn></msub><mo stretchy=\"false\">&#x00029;</mo></mrow></math> 和 <math><mrow><mi>&#x003B2;</mi><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><msub><mi>e</mi><mn>1</mn></msub><mo>&#x0002C;</mo><mn>2</mn><msub><mi>e</mi><mn>2</mn></msub><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。二者的第二个基向量不同。",
          "取 <math><mrow><mi>x</mi><mo>&#x0003D;</mo><msub><mi>e</mi><mn>1</mn></msub></mrow></math>，则 <math><mrow><mi>x</mi><mo>&#x0003D;</mo><mn>1</mn><msub><mi>e</mi><mn>1</mn></msub><mo>&#x0002B;</mo><mn>0</mn><msub><mi>e</mi><mn>2</mn></msub><mo>&#x0003D;</mo><mn>1</mn><msub><mi>e</mi><mn>1</mn></msub><mo>&#x0002B;</mo><mn>0</mn><mo stretchy=\"false\">&#x00028;</mo><mn>2</mn><msub><mi>e</mi><mn>2</mn></msub><mo stretchy=\"false\">&#x00029;</mo></mrow></math>，两组坐标都是 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>0</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>。换基时有些向量的坐标可以保持不变。"
        ],
        "pts": 2,
        "review": 6,
        "key": 1,
        "sec": "一 判断题",
        "label": "2",
        "type": "判断",
        "cat": "坐标与换基",
        "link": "5-1",
        "summary": "同一向量换基时坐标一般会改变，但若 Px=x，两组坐标仍相同。",
        "ref": "专题 · 换基与相似 · 第 1 页"
      },
      {
        "topic": "相似与 Jordan 块",
        "q": "设 <math><mrow><mi>n</mi></mrow></math> 阶复方阵 <math><mrow><mi>A</mi></mrow></math>、<math><mrow><mi>B</mi></mrow></math> 有相同的特征多项式和最小多项式，则 <math><mrow><mi>A</mi></mrow></math> 与 <math><mrow><mi>B</mi></mrow></math> 一定相似。",
        "a": "错",
        "steps": [
          "取 <math><mrow><mi>J</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>，令 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mo>diag</mo><mo stretchy=\"false\">&#x00028;</mo><mi>J</mi><mo>&#x0002C;</mo><mi>J</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math>，<math><mrow><mi>B</mi><mo>&#x0003D;</mo><mo>diag</mo><mo stretchy=\"false\">&#x00028;</mo><mi>J</mi><mo>&#x0002C;</mo><mn>0</mn><mo>&#x0002C;</mo><mn>0</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。两个方阵的阶数都是 4。",
          "它们都是严格上三角矩阵，特征多项式同为 <math><mrow><msup><mi>&#x003BB;</mi><mn>4</mn></msup></mrow></math>。两者非零且平方均为零，所以最小多项式同为 <math><mrow><msup><mi>&#x003BB;</mi><mn>2</mn></msup></mrow></math>。",
          "每个 <math><mrow><mi>J</mi></mrow></math> 的秩为 1，故 <math><mrow><mi>A</mi></mrow></math> 的秩为 2，<math><mrow><mi>B</mi></mrow></math> 的秩为 1。相似变换保持秩，反例成立。",
          "特征多项式只给出每个特征值对应的总阶数，最小多项式只给出最大块阶数。还要知道其余各块的大小和个数。"
        ],
        "pts": 2,
        "review": 6,
        "key": 1,
        "sec": "一 判断题",
        "label": "3",
        "type": "判断",
        "cat": "Jordan 形与相似",
        "link": "3-29",
        "summary": "同一根的代数重数看块阶数之和，几何重数看块数，最小多项式看最大块。全部块都为一阶才可对角化。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 29 页",
        "more": [
          "3-30",
          "3-27"
        ]
      },
      {
        "topic": "矩阵乘积的列空间与零空间",
        "q": "设 <math><mrow><mi>A</mi></mrow></math>、<math><mrow><mi>B</mi></mrow></math> 均是 <math><mrow><mi>n</mi></mrow></math> 阶复方阵，则 <math><mrow><mi>R</mi><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mi>B</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x02286;</mo><mi>R</mi><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math>，<math><mrow><mi>N</mi><mo stretchy=\"false\">&#x00028;</mo><mi>B</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x02286;</mo><mi>N</mi><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mi>B</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。",
        "a": "对",
        "steps": [
          "按定义，列空间由所有可能的输出构成，零空间由使输出为零的输入构成。",
          "任取 <math><mrow><mi>y</mi><mo>&#x02208;</mo><mi>R</mi><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mi>B</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math>，存在 <math><mrow><mi>x</mi></mrow></math> 使 <math><mrow><mi>y</mi><mo>&#x0003D;</mo><mi>A</mi><mi>B</mi><mi>x</mi><mo>&#x0003D;</mo><mi>A</mi><mo stretchy=\"false\">&#x00028;</mo><mi>B</mi><mi>x</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。令 <math><mrow><mi>z</mi><mo>&#x0003D;</mo><mi>B</mi><mi>x</mi></mrow></math>，就有 <math><mrow><mi>y</mi><mo>&#x0003D;</mo><mi>A</mi><mi>z</mi><mo>&#x02208;</mo><mi>R</mi><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。",
          "任取 <math><mrow><mi>x</mi><mo>&#x02208;</mo><mi>N</mi><mo stretchy=\"false\">&#x00028;</mo><mi>B</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math>，都有 <math><mrow><mi>B</mi><mi>x</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math>，从而 <math><mrow><mi>A</mi><mi>B</mi><mi>x</mi><mo>&#x0003D;</mo><mi>A</mi><mn>0</mn><mo>&#x0003D;</mo><mn>0</mn></mrow></math>，所以 <math><mrow><mi>x</mi><mo>&#x02208;</mo><mi>N</mi><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mi>B</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。看输出时关注左因子，看被消去的输入时关注右因子。"
        ],
        "pts": 2,
        "review": 6,
        "key": 1,
        "sec": "一 判断题",
        "label": "4",
        "type": "判断",
        "cat": "像与核",
        "link": "2-6",
        "summary": "核由齐次方程得到，像由变换矩阵的主元列张成。核的维数加秩等于定义域维数。",
        "ref": "第二章 · 线性映射与线性变换 · 第 6 页"
      },
      {
        "topic": "矩阵正弦与可逆性",
        "q": "设 <math><mrow><mi>A</mi></mrow></math> 是 <math><mrow><mi>n</mi></mrow></math> 阶可逆复方阵，则 <math><mrow><mi>sin</mi><mi>A</mi></mrow></math> 必可逆。",
        "a": "错",
        "steps": [
          "取 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mi>&#x003C0;</mi><msub><mi>I</mi><mi>n</mi></msub></mrow></math>，其行列式为 <math><mrow><msup><mi>&#x003C0;</mi><mi>n</mi></msup><mo>&#x02260;</mo><mn>0</mn></mrow></math>，满足题设。",
          "由正弦幂级数，每次幂 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003C0;</mi><msub><mi>I</mi><mi>n</mi></msub><msup><mo stretchy=\"false\">&#x00029;</mo><mi>k</mi></msup><mo>&#x0003D;</mo><msup><mi>&#x003C0;</mi><mi>k</mi></msup><msub><mi>I</mi><mi>n</mi></msub></mrow></math>，因此 <math><mrow><mi>sin</mi><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003C0;</mi><msub><mi>I</mi><mi>n</mi></msub><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>sin</mi><mi>&#x003C0;</mi><mo stretchy=\"false\">&#x00029;</mo><msub><mi>I</mi><mi>n</mi></msub><mo>&#x0003D;</mo><mn>0</mn></mrow></math>。",
          "可逆只排除了零特征值。要使 <math><mrow><mi>sin</mi><mi>A</mi></mrow></math> 可逆，必须排除正弦函数的所有零点，即每个特征值都不能是 <math><mrow><mi>&#x003C0;</mi></mrow></math> 的整数倍。"
        ],
        "pts": 2,
        "review": 6,
        "key": 1,
        "sec": "一 判断题",
        "label": "5",
        "type": "判断",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页"
      },
      {
        "topic": "正交变换与基的选择",
        "q": "设 <math><mrow><mi>T</mi></mrow></math> 是 <math><mrow><mi>n</mi></mrow></math> 维欧氏空间 <math><mrow><mi>V</mi></mrow></math> 的一个正交变换，则 <math><mrow><mi>T</mi></mrow></math> 对应的矩阵一定是正交矩阵。",
        "a": "错",
        "steps": [
          "取 <math><mrow><mi>T</mi><mo stretchy=\"false\">&#x00028;</mo><mi>x</mi><mo>&#x0002C;</mo><mi>y</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>y</mi><mo>&#x0002C;</mo><mi>x</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。交换坐标保持内积，所以它确实是正交变换。选一组基 <math><mrow><mi>&#x003B2;</mi><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><msub><mi>e</mi><mn>1</mn></msub><mo>&#x0002C;</mo><mn>2</mn><msub><mi>e</mi><mn>2</mn></msub><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。",
          "因为 <math><mrow><mi>T</mi><mo stretchy=\"false\">&#x00028;</mo><msub><mi>e</mi><mn>1</mn></msub><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo stretchy=\"false\">&#x00028;</mo><mn>2</mn><msub><mi>e</mi><mn>2</mn></msub><mo stretchy=\"false\">&#x00029;</mo></mrow></math>，<math><mrow><mi>T</mi><mo stretchy=\"false\">&#x00028;</mo><mn>2</mn><msub><mi>e</mi><mn>2</mn></msub><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mn>2</mn><msub><mi>e</mi><mn>1</mn></msub></mrow></math>，把两组坐标按列排列得到 <math><mrow><mi>C</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>0</mn></mtd><mtd><mn>2</mn></mtd></mtr><mtr><mtd><mn>1</mn><mo>&#x0002F;</mo><mn>2</mn></mtd><mtd><mn>0</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。",
          "具体地，第一列是 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>0</mn><mo>&#x0002C;</mo><mn>1</mn><mo>&#x0002F;</mo><mn>2</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>，第二列是 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>2</mn><mo>&#x0002C;</mo><mn>0</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>。两列点积为零，但长度分别为 <math><mrow><mn>1</mn><mo>&#x0002F;</mo><mn>2</mn></mrow></math> 和 <math><mrow><mn>2</mn></mrow></math>，所以这组坐标没有保持通常的欧氏长度。",
          "计算 <math><mrow><msup><mi>C</mi><mi>T</mi></msup><mi>C</mi><mo>&#x0003D;</mo><mo>diag</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002F;</mo><mn>4</mn><mo>&#x0002C;</mo><mn>4</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x02260;</mo><mi>I</mi></mrow></math>，故该矩阵不正交。",
          "一般基下有 <math><mrow><msup><mi>C</mi><mi>T</mi></msup><mi>G</mi><mi>C</mi><mo>&#x0003D;</mo><mi>G</mi></mrow></math>，其中 <math><mrow><mi>G</mi></mrow></math> 是基的度量矩阵。若补上“在标准正交基下”，就有 <math><mrow><mi>G</mi><mo>&#x0003D;</mo><mi>I</mi></mrow></math>，结论成立。",
          "再看斜基 β=((1,0)ᵀ,(1,1)ᵀ)。逆时针转 90° 后两列坐标为 (−1,1)ᵀ、(−2,1)ᵀ。C=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>-1</span><span>-2</span><span>1</span><span>1</span></span>，G=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>1</span><span>2</span></span>。此时 CᵀGC=G，直接验算 CᵀC 却不等于 I。"
        ],
        "pts": 2,
        "review": 6,
        "key": 1,
        "sec": "一 判断题",
        "label": "6",
        "type": "判断",
        "cat": "正交变换与基",
        "link": "2-12",
        "summary": "一般基用度量矩阵 G 衡量长度，正交变换满足 CᵀGC=G。标准正交基下 G=I，此时可直接检查 CᵀC=I。",
        "ref": "第二章 · 线性映射与线性变换 · 第 12 页",
        "more": [
          "1-10"
        ]
      },
      {
        "topic": "可交换正规矩阵的同时酉对角化",
        "q": "设 <math><mrow><mi>A</mi></mrow></math>、<math><mrow><mi>B</mi></mrow></math> 均是正规复矩阵，且 <math><mrow><mi>A</mi><mi>B</mi><mo>&#x0003D;</mo><mi>B</mi><mi>A</mi></mrow></math>，则 <math><mrow><mi>A</mi><mi>B</mi></mrow></math> 和 <math><mrow><mi>B</mi><mi>A</mi></mrow></math> 均是正规矩阵。",
        "a": "对",
        "steps": [
          "由正规矩阵谱定理，<math><mrow><mi>A</mi></mrow></math> 的不同特征子空间互相正交，直和为全空间。对 <math><mrow><mi>A</mi><mi>x</mi><mo>&#x0003D;</mo><mi>&#x003BB;</mi><mi>x</mi></mrow></math>，由交换性得 <math><mrow><mi>A</mi><mo stretchy=\"false\">&#x00028;</mo><mi>B</mi><mi>x</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mi>B</mi><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mi>x</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mi>&#x003BB;</mi><mi>B</mi><mi>x</mi></mrow></math>。",
          "因此每个特征子空间都在 <math><mrow><mi>B</mi></mrow></math> 下不变。在按这些子空间分组的标准正交基下，<math><mrow><mi>B</mi></mrow></math> 分块对角，且正规性保证每个块都正规。",
          "写成 <math><mrow><mi>B</mi><mo>&#x0003D;</mo><mo>diag</mo><mo stretchy=\"false\">&#x00028;</mo><msub><mi>B</mi><mn>1</mn></msub><mo>&#x0002C;</mo><mi>&#x02026;</mi><mo>&#x0002C;</mo><msub><mi>B</mi><mi>s</mi></msub><mo stretchy=\"false\">&#x00029;</mo></mrow></math> 后，<math><mrow><msup><mi>B</mi><mi>H</mi></msup><mi>B</mi></mrow></math> 与 <math><mrow><mi>B</mi><msup><mi>B</mi><mi>H</mi></msup></mrow></math> 的第 <math><mrow><mi>j</mi></mrow></math> 个对角块分别是 <math><mrow><msubsup><mi>B</mi><mi>j</mi><mi>H</mi></msubsup><msub><mi>B</mi><mi>j</mi></msub></mrow></math> 和 <math><mrow><msub><mi>B</mi><mi>j</mi></msub><msubsup><mi>B</mi><mi>j</mi><mi>H</mi></msubsup></mrow></math>。由整个矩阵正规，逐块比较就得二者相等。",
          "在每块内部再酉对角化 <math><mrow><mi>B</mi></mrow></math>，此时 <math><mrow><mi>A</mi></mrow></math> 在该块内是数量矩阵，仍为对角形。于是有同一酉矩阵 <math><mrow><mi>U</mi></mrow></math> 使 <math><mrow><msup><mi>U</mi><mi>H</mi></msup><mi>A</mi><mi>U</mi><mo>&#x0003D;</mo><msub><mi>D</mi><mn>1</mn></msub></mrow></math>，<math><mrow><msup><mi>U</mi><mi>H</mi></msup><mi>B</mi><mi>U</mi><mo>&#x0003D;</mo><msub><mi>D</mi><mn>2</mn></msub></mrow></math>。",
          "所以 <math><mrow><msup><mi>U</mi><mi>H</mi></msup><mi>A</mi><mi>B</mi><mi>U</mi><mo>&#x0003D;</mo><msub><mi>D</mi><mn>1</mn></msub><msub><mi>D</mi><mn>2</mn></msub></mrow></math> 为对角矩阵。能酉对角化就正规，又 <math><mrow><mi>B</mi><mi>A</mi><mo>&#x0003D;</mo><mi>A</mi><mi>B</mi></mrow></math>，故二者均正规。"
        ],
        "pts": 2,
        "review": 6,
        "key": 1,
        "sec": "一 判断题",
        "label": "7",
        "type": "判断",
        "cat": "可交换与正规矩阵",
        "link": "3-18",
        "summary": "可交换使每个特征子空间保持不变，正规性允许在各块中取标准正交特征向量。由此可同时酉对角化。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 18 页"
      },
      {
        "topic": "谱范数与 Frobenius 范数",
        "q": "设 <math><mrow><mi>A</mi></mrow></math> 是 <math><mrow><mi>n</mi></mrow></math> 阶复方阵，则 <math><mrow><msub><mrow><mo stretchy=\"false\">‖</mo><mi>A</mi><mo stretchy=\"false\">‖</mo></mrow><mn>2</mn></msub><mo>&#x02264;</mo><msub><mrow><mo stretchy=\"false\">‖</mo><mi>A</mi><mo stretchy=\"false\">‖</mo></mrow><mi>F</mi></msub></mrow></math>。",
        "a": "对",
        "steps": [
          "按从大到小排列奇异值 <math><mrow><msub><mi>&#x003C3;</mi><mn>1</mn></msub><mo>&#x02265;</mo><mo>&#x022EF;</mo><mo>&#x02265;</mo><msub><mi>&#x003C3;</mi><mi>n</mi></msub><mo>&#x02265;</mo><mn>0</mn></mrow></math>，谱范数等于最大的奇异值 <math><mrow><msub><mi>&#x003C3;</mi><mn>1</mn></msub></mrow></math>。",
          "把 <math><mrow><mi>A</mi></mrow></math> 写成 <math><mrow><mi>U</mi><mi>&#x003A3;</mi><msup><mi>V</mi><mi>H</mi></msup></mrow></math>。左乘酉矩阵保持长度。令 <math><mrow><mi>y</mi><mo>&#x0003D;</mo><msup><mi>V</mi><mi>H</mi></msup><mi>x</mi></mrow></math>，则单位向量 <math><mrow><mi>x</mi></mrow></math> 对应单位向量 <math><mrow><mi>y</mi></mrow></math>，而 <math><mrow><mo stretchy=\"false\">‖</mo><mi>A</mi><mi>x</mi><msubsup><mo stretchy=\"false\">‖</mo><mn>2</mn><mn>2</mn></msubsup><mo>&#x0003D;</mo><msub><mo>&#x02211;</mo><mi>j</mi></msub><msubsup><mi>&#x003C3;</mi><mi>j</mi><mn>2</mn></msubsup><mo stretchy=\"false\">&#x0007C;</mo><msub><mi>y</mi><mi>j</mi></msub><msup><mo stretchy=\"false\">&#x0007C;</mo><mn>2</mn></msup><mo>&#x02264;</mo><msubsup><mi>&#x003C3;</mi><mn>1</mn><mn>2</mn></msubsup></mrow></math>。取 <math><mrow><mi>y</mi><mo>&#x0003D;</mo><msub><mi>e</mi><mn>1</mn></msub></mrow></math> 就能达到这个上界。",
          "Frobenius 范数的平方为 <math><mrow><mo>tr</mo><mo stretchy=\"false\">&#x00028;</mo><msup><mi>A</mi><mi>H</mi></msup><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><msubsup><mo>&#x02211;</mo><mrow><mi>j</mi><mo>&#x0003D;</mo><mn>1</mn></mrow><mi>n</mi></msubsup><msubsup><mi>&#x003C3;</mi><mi>j</mi><mn>2</mn></msubsup></mrow></math>。",
          "各项都非负，故 <math><mrow><msubsup><mi>&#x003C3;</mi><mn>1</mn><mn>2</mn></msubsup><mo>&#x02264;</mo><msub><mo>&#x02211;</mo><mi>j</mi></msub><msubsup><mi>&#x003C3;</mi><mi>j</mi><mn>2</mn></msubsup></mrow></math>。开平方即得结论。等号成立当且仅当其余奇异值全为零，即秩不超过 1。",
          "例如 A=diag(3,4)，最大奇异值为 4，平方和开根号为 5。若改成 diag(0,4)，两个范数就都是 4。"
        ],
        "pts": 2,
        "review": 6,
        "key": 1,
        "sec": "一 判断题",
        "label": "8",
        "type": "判断",
        "cat": "范数与奇异值",
        "link": "7-12",
        "summary": "比较时把两个范数都写成奇异值的函数。一个只看最大项，另一个把所有项的平方加起来再开根。",
        "ref": "期末复习考点清单 · 第 12 页"
      },
      {
        "topic": "Jordan 块与条件收敛",
        "q": "设 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mo>&#x02212;</mo><mn>1</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mo>&#x02212;</mo><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mo>&#x02212;</mo><mn>1</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>，则级数 <math><mrow><msubsup><mo>&#x02211;</mo><mrow><mi>k</mi><mo>&#x0003D;</mo><mn>1</mn></mrow><mrow><mo>&#x0221E;</mo></mrow></msubsup><mfrac><mrow><mn>1</mn></mrow><mrow><msup><mi>k</mi><mn>2</mn></msup></mrow></mfrac><msup><mi>A</mi><mi>k</mi></msup></mrow></math> 收敛但不绝对收敛。",
        "a": "对",
        "steps": [
          "令 <math><mrow><mi>N</mi><mo>&#x0003D;</mo><mi>A</mi><mo>&#x0002B;</mo><mi>I</mi></mrow></math>。仅有 <math><mrow><msub><mi>N</mi><mrow><mn>12</mn></mrow></msub><mo>&#x0003D;</mo><mn>1</mn></mrow></math> 非零，因而 <math><mrow><msup><mi>N</mi><mn>2</mn></msup><mo>&#x0003D;</mo><mn>0</mn></mrow></math>。这里 <math><mrow><mi>&#x003C1;</mi><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mn>1</mn></mrow></math>，要逐项分析收敛性。",
          "把 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mo>&#x02212;</mo><mi>I</mi><mo>&#x0002B;</mo><mi>N</mi></mrow></math> 作二项式展开。含 <math><mrow><mi>N</mi></mrow></math> 二次及以上的项全部消失，得到 <math><mrow><msup><mi>A</mi><mi>k</mi></msup><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mo>&#x02212;</mo><mn>1</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>k</mi></msup><mi>I</mi><mo>&#x0002B;</mo><mi>k</mi><mo stretchy=\"false\">&#x00028;</mo><mo>&#x02212;</mo><mn>1</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mrow><mi>k</mi><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mi>N</mi></mrow></math>。",
          "除以 <math><mrow><msup><mi>k</mi><mn>2</mn></msup></mrow></math>。对角元产生 <math><mrow><mo>&#x02211;</mo><mo stretchy=\"false\">&#x00028;</mo><mo>&#x02212;</mo><mn>1</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>k</mi></msup><mo>&#x0002F;</mo><msup><mi>k</mi><mn>2</mn></msup></mrow></math>，绝对收敛。第 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>2</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math> 项产生 <math><mrow><mo>&#x02211;</mo><mo stretchy=\"false\">&#x00028;</mo><mo>&#x02212;</mo><mn>1</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mrow><mi>k</mi><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mo>&#x0002F;</mo><mi>k</mi></mrow></math>，按交错级数判别法收敛。其余元素为零，故矩阵级数收敛。",
          "还可以直接写出和。由交错调和级数及交错平方倒数级数，<math><mrow><msubsup><mo>&#x02211;</mo><mrow><mi>k</mi><mo>&#x0003D;</mo><mn>1</mn></mrow><mo>&#x0221E;</mo></msubsup><msup><mi>A</mi><mi>k</mi></msup><mo>&#x0002F;</mo><msup><mi>k</mi><mn>2</mn></msup><mo>&#x0003D;</mo><mo>&#x02212;</mo><mo stretchy=\"false\">&#x00028;</mo><msup><mi>&#x003C0;</mi><mn>2</mn></msup><mo>&#x0002F;</mo><mn>12</mn><mo stretchy=\"false\">&#x00029;</mo><mi>I</mi><mo>&#x0002B;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>ln</mi><mn>2</mn><mo stretchy=\"false\">&#x00029;</mo><mi>N</mi></mrow></math>。判断收敛性时只需说明各元素是否收敛，无需求出这两个常数。",
          "但 <math><mrow><msub><mrow><mo stretchy=\"false\">‖</mo><msup><mi>A</mi><mi>k</mi></msup><mo>&#x0002F;</mo><msup><mi>k</mi><mn>2</mn></msup><mo stretchy=\"false\">‖</mo></mrow><mi>F</mi></msub><mo>&#x02265;</mo><mn>1</mn><mo>&#x0002F;</mo><mi>k</mi></mrow></math>，而调和级数发散。有限维空间中范数等价，所以该级数仅条件收敛。"
        ],
        "pts": 2,
        "review": 6,
        "key": 1,
        "sec": "一 判断题",
        "label": "9",
        "type": "判断",
        "cat": "矩阵幂与级数",
        "link": "6-8",
        "summary": "几何级数收敛等价于 ρ(A)<1。一般幂级数在收敛圆边界要考虑 Jordan 块带来的多项式因子，先检查通项。",
        "ref": "历年卷分析 · 第 8 页"
      },
      {
        "topic": "矩阵范数与向量范数的相容性",
        "q": "<math><mrow><mo>&#x02200;</mo><mi>A</mi><mo>&#x02208;</mo><msup><mi mathvariant=\"double-struck\">C</mi><mrow><mi>n</mi><mo>&#x000D7;</mo><mi>n</mi></mrow></msup></mrow></math>，<math><mrow><mi>x</mi><mo>&#x02208;</mo><msup><mi mathvariant=\"double-struck\">C</mi><mi>n</mi></msup></mrow></math>，若向量范数 <math><mrow><msub><mrow><mo stretchy=\"false\">‖</mo><mi>x</mi><mo stretchy=\"false\">‖</mo></mrow><mi>v</mi></msub></mrow></math> 与矩阵范数 <math><mrow><msub><mrow><mo stretchy=\"false\">‖</mo><mi>A</mi><mo stretchy=\"false\">‖</mo></mrow><mi>m</mi></msub></mrow></math> 满足不等式 <math><mrow><msub><mrow><mo stretchy=\"false\">‖</mo><mi>A</mi><mi>x</mi><mo stretchy=\"false\">‖</mo></mrow><mi>v</mi></msub><mo>&#x02265;</mo><msub><mrow><mo stretchy=\"false\">‖</mo><mi>A</mi><mo stretchy=\"false\">‖</mo></mrow><mi>m</mi></msub><msub><mrow><mo stretchy=\"false\">‖</mo><mi>x</mi><mo stretchy=\"false\">‖</mo></mrow><mi>v</mi></msub></mrow></math>，则称矩阵范数 <math><mrow><msub><mrow><mo stretchy=\"false\">‖</mo><mi>A</mi><mo stretchy=\"false\">‖</mo></mrow><mi>m</mi></msub></mrow></math> 与向量范数 <math><mrow><msub><mrow><mo stretchy=\"false\">‖</mo><mi>x</mi><mo stretchy=\"false\">‖</mo></mrow><mi>v</mi></msub></mrow></math> 是相容的。",
        "a": "错",
        "steps": [
          "相容性的定义是 <math><mrow><msub><mrow><mo stretchy=\"false\">‖</mo><mi>A</mi><mi>x</mi><mo stretchy=\"false\">‖</mo></mrow><mi>v</mi></msub><mo>&#x02264;</mo><msub><mrow><mo stretchy=\"false\">‖</mo><mi>A</mi><mo stretchy=\"false\">‖</mo></mrow><mi>m</mi></msub><msub><mrow><mo stretchy=\"false\">‖</mo><mi>x</mi><mo stretchy=\"false\">‖</mo></mrow><mi>v</mi></msub></mrow></math>。矩阵范数给出向量长度放大倍数的上界。",
          "取 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mo>diag</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>0</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>，<math><mrow><mi>x</mi><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>0</mn><mo>&#x0002C;</mo><mn>1</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>，使用谱范数与向量 2 范数，这是一对相容范数。",
          "此时 <math><mrow><mi>A</mi><mi>x</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math>，而 <math><mrow><msub><mrow><mo stretchy=\"false\">‖</mo><mi>A</mi><mo stretchy=\"false\">‖</mo></mrow><mn>2</mn></msub><msub><mrow><mo stretchy=\"false\">‖</mo><mi>x</mi><mo stretchy=\"false\">‖</mo></mrow><mn>2</mn></msub><mo>&#x0003D;</mo><mn>1</mn></mrow></math>。题中的方向会得到 <math><mrow><mn>0</mn><mo>&#x02265;</mo><mn>1</mn></mrow></math>，因此不能作为相容性定义。"
        ],
        "pts": 2,
        "review": 6,
        "key": 1,
        "sec": "一 判断题",
        "label": "10",
        "type": "判断",
        "cat": "相容范数",
        "link": "7-12",
        "summary": "相容性给出 ‖Ax‖≤‖A‖‖x‖，从属范数是单位向量上 ‖Ax‖ 的最大值。矩阵范数还须满足次乘性。",
        "ref": "期末复习考点清单 · 第 12 页"
      },
      {
        "topic": "解空间的交与秩",
        "q": "设 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>，<math><mrow><mi>B</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>2</mn></mtd><mtd><mo>&#x02212;</mo><mn>1</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mo>&#x02212;</mo><mn>1</mn></mtd><mtd><mn>3</mn></mtd><mtd><mn>7</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>，<math><mrow><msub><mi>V</mi><mn>1</mn></msub></mrow></math> 和 <math><mrow><msub><mi>V</mi><mn>2</mn></msub></mrow></math> 分别是齐次方程组 <math><mrow><mi>A</mi><mi>x</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math> 和 <math><mrow><mi>B</mi><mi>x</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math> 的解空间，则 <math><mrow><mi>dim</mi><mo stretchy=\"false\">&#x00028;</mo><msub><mi>V</mi><mn>1</mn></msub><mo>&#x02229;</mo><msub><mi>V</mi><mn>2</mn></msub><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo></mrow></math> ____。",
        "a": "<math><mrow><mn>1</mn></mrow></math>",
        "steps": [
          "对 A 作行变换。用第一行减去第二行得到 (0,1,0,−1)，以它消去第二列的其他元素，得到 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>1</span><span>2</span><span>0</span><span>1</span><span>0</span><span>-1</span></span>。",
          "把上一步拆开。先用原第一行减第二行，交换两行得到 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>1</span><span>1</span><span>1</span><span>0</span><span>1</span><span>0</span><span>−1</span></span>。再做第一行减第二行，最后一列变成 1−(−1)=2，因此两式是 <math><mrow><msub><mi>x</mi><mn>1</mn></msub><mo>&#x0002B;</mo><msub><mi>x</mi><mn>3</mn></msub><mo>&#x0002B;</mo><mn>2</mn><msub><mi>x</mi><mn>4</mn></msub><mo>&#x0003D;</mo><mn>0</mn></mrow></math> 和 <math><mrow><msub><mi>x</mi><mn>2</mn></msub><mo>&#x02212;</mo><msub><mi>x</mi><mn>4</mn></msub><mo>&#x0003D;</mo><mn>0</mn></mrow></math>。",
          "第 1、2 列有主元，故 rank A=2。共有 4 个未知量，dim V₁=4−2=2。令 x₃=s，x₄=t，得到 x₂=t，x₁=−s−2t。",
          "所以 x=s(−1,0,1,0)ᵀ+t(−2,1,0,1)ᵀ。这两个向量是基础解系。即使另找到第三个解，它也一定能由这两个向量线性表示。",
          "把 <math><mrow><mi>x</mi><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mo>&#x02212;</mo><mi>s</mi><mo>&#x02212;</mo><mn>2</mn><mi>t</mi><mo>&#x0002C;</mo><mi>t</mi><mo>&#x0002C;</mo><mi>s</mi><mo>&#x0002C;</mo><mi>t</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math> 代回另一组方程。第一行给出 <math><mrow><mn>2</mn><mo stretchy=\"false\">&#x00028;</mo><mo>&#x02212;</mo><mi>s</mi><mo>&#x02212;</mo><mn>2</mn><mi>t</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x02212;</mo><mi>t</mi><mo>&#x0002B;</mo><mi>t</mi><mo>&#x0003D;</mo><mo>&#x02212;</mo><mn>2</mn><mi>s</mi><mo>&#x02212;</mo><mn>4</mn><mi>t</mi></mrow></math>，第二行给出 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mo>&#x02212;</mo><mi>s</mi><mo>&#x02212;</mo><mn>2</mn><mi>t</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x02212;</mo><mi>t</mi><mo>&#x0002B;</mo><mn>3</mn><mi>s</mi><mo>&#x0002B;</mo><mn>7</mn><mi>t</mi><mo>&#x0003D;</mo><mn>2</mn><mi>s</mi><mo>&#x0002B;</mo><mn>4</mn><mi>t</mi></mrow></math>。",
          "令这两个分量都等于零。因为它们互为相反数，只多了一个独立约束 <math><mrow><mi>s</mi><mo>&#x0003D;</mo><mo>&#x02212;</mo><mn>2</mn><mi>t</mi></mrow></math>。",
          "代回得 x=t(0,1,−2,1)ᵀ，只剩一个自由变量，所以交空间维数为 1。也可以把 A、B 上下拼接，得到秩为 3 的矩阵，直接计算 4−3=1。"
        ],
        "pts": 4,
        "review": 7,
        "key": 1,
        "sec": "二 填空题",
        "label": "1",
        "type": "填空",
        "cat": "像与核",
        "link": "2-6",
        "summary": "先数自由变量，得到每个解空间的维数。求交集时要让同一个向量同时满足两组方程。",
        "ref": "第二章 · 线性映射与线性变换 · 第 6 页",
        "more": [
          "1-13"
        ]
      },
      {
        "topic": "由系数矩阵判断线性无关",
        "q": "已知向量组 <math><mrow><msub><mi>&#x003B1;</mi><mn>1</mn></msub><mo>&#x0002C;</mo><msub><mi>&#x003B1;</mi><mn>2</mn></msub><mo>&#x0002C;</mo><msub><mi>&#x003B1;</mi><mn>3</mn></msub></mrow></math> 线性无关，若向量组 <math><mrow><msub><mi>&#x003B1;</mi><mn>1</mn></msub><mo>&#x0002B;</mo><msub><mi>&#x003B1;</mi><mn>2</mn></msub><mo>&#x0002C;</mo><msub><mi>&#x003B1;</mi><mn>2</mn></msub><mo>&#x0002B;</mo><msub><mi>&#x003B1;</mi><mn>3</mn></msub><mo>&#x0002C;</mo><msub><mi>&#x003B1;</mi><mn>3</mn></msub><mo>&#x0002B;</mo><mi>k</mi><msub><mi>&#x003B1;</mi><mn>1</mn></msub></mrow></math> 也线性无关，则 <math><mrow><mi>k</mi></mrow></math> 应满足 ____。",
        "a": "<math><mrow><mi>k</mi><mo>&#x02260;</mo><mo>&#x02212;</mo><mn>1</mn></mrow></math>",
        "steps": [
          "以原向量组作为其张成空间的基，把新向量对应的系数逐列写出。",
          "得到系数矩阵 <math><mrow><mi>C</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd><mtd><mi>k</mi></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。新向量组线性无关等价于 <math><mrow><mi>C</mi></mrow></math> 可逆。",
          "若将三个新向量依次乘以 <math><mrow><mi>u</mi><mo>&#x0002C;</mo><mi>v</mi><mo>&#x0002C;</mo><mi>w</mi></mrow></math> 再相加，得到 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>u</mi><mo>&#x0002B;</mo><mi>k</mi><mi>w</mi><mo stretchy=\"false\">&#x00029;</mo><msub><mi>&#x003B1;</mi><mn>1</mn></msub><mo>&#x0002B;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>u</mi><mo>&#x0002B;</mo><mi>v</mi><mo stretchy=\"false\">&#x00029;</mo><msub><mi>&#x003B1;</mi><mn>2</mn></msub><mo>&#x0002B;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>v</mi><mo>&#x0002B;</mo><mi>w</mi><mo stretchy=\"false\">&#x00029;</mo><msub><mi>&#x003B1;</mi><mn>3</mn></msub></mrow></math>。原向量组无关，所以这个和为零恰好要求三个系数都为零，即 <math><mrow><mi>C</mi><mo stretchy=\"false\">&#x00028;</mo><mi>u</mi><mo>&#x0002C;</mo><mi>v</mi><mo>&#x0002C;</mo><mi>w</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup><mo>&#x0003D;</mo><mn>0</mn></mrow></math>。",
          "第一行非零元素位于第 1、3 列，余子式的符号均为正。故 <math><mrow><mo movablelimits=\"true\">det</mo><mi>C</mi><mo>&#x0003D;</mo><mn>1</mn><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x000B7;</mo><mn>1</mn><mo>&#x02212;</mo><mn>0</mn><mo>&#x000B7;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002B;</mo><mi>k</mi><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x000B7;</mo><mn>1</mn><mo>&#x02212;</mo><mn>1</mn><mo>&#x000B7;</mo><mn>0</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mn>1</mn><mo>&#x0002B;</mo><mi>k</mi></mrow></math>。",
          "要让齐次方程只有零解，必须且只需 <math><mrow><mi>k</mi><mo>&#x02260;</mo><mo>&#x02212;</mo><mn>1</mn></mrow></math>。若 <math><mrow><mi>k</mi><mo>&#x0003D;</mo><mo>&#x02212;</mo><mn>1</mn></mrow></math>，第一个新向量减第二个再加第三个恰好为零，可以验证这个排除值。"
        ],
        "pts": 4,
        "review": 7,
        "key": 1,
        "sec": "二 填空题",
        "label": "2",
        "type": "填空",
        "cat": "线性空间与子空间",
        "link": "7-2",
        "summary": "先核对运算和封闭性。并列各空间的基可求和的维数，两空间交的维数等于维数和减去和空间维数。",
        "ref": "期末复习考点清单 · 第 2 页"
      },
      {
        "topic": "秩一投影与行列式",
        "q": "设 <math><mrow><mi>M</mi><mo>&#x0003D;</mo><mi>I</mi><mo>&#x02212;</mo><mi>w</mi><msup><mi>w</mi><mi>T</mi></msup></mrow></math>，<math><mrow><mi>w</mi><mo>&#x0003D;</mo><mfrac><mrow><mn>1</mn></mrow><mrow><msqrt><mrow><mspace height=\"0.68em\" width=\"0.06em\"></mspace><mi>n</mi><mspace width=\"0.11em\"></mspace></mrow></msqrt></mrow></mfrac><mo stretchy=\"false\">[</mo><mn>1</mn><mo>&#x0002C;</mo><mn>1</mn><mo>&#x0002C;</mo><mi>&#x02026;</mi><mo>&#x0002C;</mo><mn>1</mn><msup><mo stretchy=\"false\">]</mo><mi>T</mi></msup><mo>&#x02208;</mo><msup><mi mathvariant=\"double-struck\">R</mi><mi>n</mi></msup></mrow></math>，则 <math><mrow><mi>M</mi></mrow></math> 的行列式等于 ____。",
        "a": "<math><mrow><mn>0</mn></mrow></math>",
        "steps": [
          "向量 <math><mrow><mi>w</mi></mrow></math> 的每个分量都是 <math><mrow><mn>1</mn><mo>&#x0002F;</mo><msqrt><mrow><mspace height=\"0.68em\" width=\"0.06em\"></mspace><mi>n</mi><mspace width=\"0.11em\"></mspace></mrow></msqrt></mrow></math>，所以 <math><mrow><msup><mi>w</mi><mi>T</mi></msup><mi>w</mi><mo>&#x0003D;</mo><mn>1</mn></mrow></math>。",
          "计算 <math><mrow><mi>M</mi><mi>w</mi><mo>&#x0003D;</mo><mi>w</mi><mo>&#x02212;</mo><mi>w</mi><mo stretchy=\"false\">&#x00028;</mo><msup><mi>w</mi><mi>T</mi></msup><mi>w</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mn>0</mn></mrow></math>。由于 <math><mrow><mi>w</mi><mo>&#x02260;</mo><mn>0</mn></mrow></math>，矩阵 <math><mrow><mi>M</mi></mrow></math> 存在非零核向量，故行列式为零。",
          "也可以直接读出特征值。任取 <math><mrow><mi>v</mi><mi>&#x027C2;</mi><mi>w</mi></mrow></math>，有 <math><mrow><mi>M</mi><mi>v</mi><mo>&#x0003D;</mo><mi>v</mi><mo>&#x02212;</mo><mi>w</mi><mo stretchy=\"false\">&#x00028;</mo><msup><mi>w</mi><mi>T</mi></msup><mi>v</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mi>v</mi></mrow></math>。沿 <math><mrow><mi>w</mi></mrow></math> 方向的特征值为 0，其余 <math><mrow><mi>n</mi><mo>&#x02212;</mo><mn>1</mn></mrow></math> 个特征值都为 1，故乘积为 0。",
          "几何上它把向量投影到 <math><mrow><mi>w</mi></mrow></math> 的正交补。注意反射矩阵写作 <math><mrow><mi>I</mi><mo>&#x02212;</mo><mn>2</mn><mi>w</mi><msup><mi>w</mi><mi>T</mi></msup></mrow></math>，多了系数 2。"
        ],
        "pts": 4,
        "review": 7,
        "key": 1,
        "sec": "二 填空题",
        "label": "3",
        "type": "填空",
        "cat": "投影与幂等矩阵",
        "link": "3-22",
        "summary": "P²=P 表示沿核投影到像。若再有 Pᴴ=P，就是正交投影。特征值仅有 0、1，故秩等于迹。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 22 页"
      },
      {
        "topic": "矩阵与向量的三种范数",
        "q": "设 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>2</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>，<math><mrow><mi>x</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>，则 <math><mrow><msub><mrow><mo stretchy=\"false\">‖</mo><mi>A</mi><mo stretchy=\"false\">‖</mo></mrow><mn>1</mn></msub><mo>&#x0003D;</mo></mrow></math> ____，<math><mrow><msub><mrow><mo stretchy=\"false\">‖</mo><mi>A</mi><mi>x</mi><mo stretchy=\"false\">‖</mo></mrow><mrow><mo>&#x0221E;</mo></mrow></msub><mo>&#x0003D;</mo></mrow></math> ____，<math><mrow><msub><mrow><mo stretchy=\"false\">‖</mo><mi>A</mi><mo stretchy=\"false\">‖</mo></mrow><mi>F</mi></msub><mo>&#x0003D;</mo></mrow></math> ____。",
        "a": "<math><mrow><mn>4</mn></mrow></math>，<math><mrow><mn>3</mn></mrow></math>，<math><mrow><msqrt><mrow><mn>18</mn></mrow></msqrt></mrow></math>",
        "steps": [
          "用定义 <math><mrow><msub><mrow><mo stretchy=\"false\">‖</mo><mi>A</mi><mo stretchy=\"false\">‖</mo></mrow><mn>1</mn></msub><mo>&#x0003D;</mo><msub><mo>max</mo><mi>j</mi></msub><msub><mo>&#x02211;</mo><mi>i</mi></msub><mo stretchy=\"false\">&#x0007C;</mo><msub><mi>a</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo stretchy=\"false\">&#x0007C;</mo></mrow></math>，各列分别给出 <math><mrow><mn>2</mn><mo>&#x0002B;</mo><mn>1</mn><mo>&#x0002B;</mo><mn>1</mn><mo>&#x0002C;</mo><mtext>&#x000A0;</mtext><mn>1</mn><mo>&#x0002B;</mo><mn>2</mn><mo>&#x0002B;</mo><mn>1</mn><mo>&#x0002C;</mo><mtext>&#x000A0;</mtext><mn>1</mn><mo>&#x0002B;</mo><mn>1</mn><mo>&#x0002B;</mo><mn>2</mn></mrow></math>。三者都等于 4，故矩阵 1 范数为 4。",
          "<math><mrow><mi>A</mi><mi>x</mi></mrow></math> 是第 1 列加第 3 列，结果是 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>3</mn><mo>&#x0002C;</mo><mn>2</mn><mo>&#x0002C;</mo><mn>3</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>。这里取向量无穷范数，即最大的分量绝对值 3。",
          "矩阵有三个 2 和六个 1，因此 <math><mrow><msub><mrow><mo stretchy=\"false\">‖</mo><mi>A</mi><mo stretchy=\"false\">‖</mo></mrow><mi>F</mi></msub><mo>&#x0003D;</mo><msqrt><mrow><mn>3</mn><mo>&#x000B7;</mo><msup><mn>2</mn><mn>2</mn></msup><mo>&#x0002B;</mo><mn>6</mn><mo>&#x000B7;</mo><msup><mn>1</mn><mn>2</mn></msup></mrow></msqrt><mo>&#x0003D;</mo><msqrt><mrow><mn>18</mn></mrow></msqrt></mrow></math>。"
        ],
        "pts": 4,
        "review": 7,
        "key": 1,
        "sec": "二 填空题",
        "label": "4",
        "type": "填空",
        "cat": "范数与奇异值",
        "link": "7-12",
        "summary": "矩阵 1 范数取最大绝对列和，∞ 范数取最大绝对行和。2 范数取最大奇异值，F 范数取奇异值平方和的平方根。",
        "ref": "期末复习考点清单 · 第 12 页"
      },
      {
        "topic": "几何重数与 Jordan 块数",
        "q": "设 <math><mrow><mi>A</mi><mo>&#x02208;</mo><msup><mi mathvariant=\"double-struck\">R</mi><mrow><mn>3</mn><mo>&#x000D7;</mo><mn>3</mn></mrow></msup></mrow></math>，特征值 <math><mrow><mi>&#x003BB;</mi><mo>&#x0003D;</mo><mn>2</mn></mrow></math> 是三重根且其只有一个线性无关的特征向量，则 <math><mrow><mi>A</mi></mrow></math> 的 Jordan 标准形是 ____。",
        "a": "<math><mrow><msub><mi>J</mi><mn>3</mn></msub><mo stretchy=\"false\">&#x00028;</mo><mn>2</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>2</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>2</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>2</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>",
        "steps": [
          "三重根说明对应 2 的所有 Jordan 块总阶数为 3。矩阵是三阶，所以没有其他特征值。",
          "只有一个线性无关的特征向量说明几何重数是 1。几何重数等于这个特征值对应的 Jordan 块数。",
          "把 3 拆成正整数之和，只有 <math><mrow><mn>3</mn></mrow></math>、<math><mrow><mn>2</mn><mo>&#x0002B;</mo><mn>1</mn></mrow></math>、<math><mrow><mn>1</mn><mo>&#x0002B;</mo><mn>1</mn><mo>&#x0002B;</mo><mn>1</mn></mrow></math> 三种方式。后两种分别有两个、三个块，因而至少有两个线性无关的特征向量，与题设矛盾。",
          "故只能有一个三阶块。主对角线全为 2，紧贴主对角线的上方两项为 1，其余为 0。"
        ],
        "pts": 4,
        "review": 7,
        "key": 1,
        "sec": "二 填空题",
        "label": "5",
        "type": "填空",
        "cat": "Jordan 形与相似",
        "link": "3-29",
        "summary": "同一根的代数重数看块阶数之和，几何重数看块数，最小多项式看最大块。全部块都为一阶才可对角化。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 29 页"
      },
      {
        "topic": "盖尔圆盘与单纯矩阵",
        "q": "设 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>7</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mo>&#x02212;</mo><mn>1</mn></mtd><mtd><mo>&#x02212;</mo><mn>5</mn></mtd><mtd><mi mathvariant=\"normal\">i</mi></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>6</mn><mi mathvariant=\"normal\">i</mi></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>，则 <math><mrow><mi>A</mi></mrow></math> ____（填“是”或者“不是”）单纯矩阵。",
        "a": "是",
        "steps": [
          "先确认目标。单纯矩阵是指可相似对角化的矩阵。三阶矩阵若有三个不同的特征值，就能取到三个线性无关的特征向量。下面证明这三个根确实互异。",
          "逐行取圆心与半径。对角元保留正负号和虚数单位，非对角元先分别取模再相加。特别地，|i|=1。<div class=\"disc-table\"><table><thead><tr><th>行</th><th>圆心</th><th>半径的计算</th><th>闭圆盘</th></tr></thead><tbody><tr><td>1</td><td>7</td><td>|0| + |1| = 1</td><td>|z−7| ≤ 1</td></tr><tr><td>2</td><td>−5</td><td>|−1| + |i| = 2</td><td>|z+5| ≤ 2</td></tr><tr><td>3</td><td>6i</td><td>|0| + |1| = 1</td><td>|z−6i| ≤ 1</td></tr></tbody></table></div>",
          "令 z=x+iy。把 7、−5 标在实轴上，6i 标在虚轴上，再按半径 1、2、1 作圆。以第三个盘为例，|z−6i|≤1 等价于 x²+(y−6)²≤1。<figure class=\"discs\"><figcaption>行盖尔圆盘 · 三个孤立区域</figcaption><svg viewBox=\"0 0 610 424\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　7，半径 1。D₂　−5，半径 2。D₃　6i，半径 1\"><rect width=\"610\" height=\"424\" fill=\"#fbfdfd\"/><path d=\"M77.0 17 V399\" stroke=\"#dae6eb\"/><text x=\"77.0\" y=\"418\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−6</text><path d=\"M145.0 17 V399\" stroke=\"#dae6eb\"/><text x=\"145.0\" y=\"418\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−4</text><path d=\"M213.0 17 V399\" stroke=\"#dae6eb\"/><text x=\"213.0\" y=\"418\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−2</text><path d=\"M281.0 17 V399\" stroke=\"#dae6eb\"/><text x=\"281.0\" y=\"418\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M349.0 17 V399\" stroke=\"#dae6eb\"/><text x=\"349.0\" y=\"418\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M417.0 17 V399\" stroke=\"#dae6eb\"/><text x=\"417.0\" y=\"418\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M485.0 17 V399\" stroke=\"#dae6eb\"/><text x=\"485.0\" y=\"418\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M553.0 17 V399\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"418\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M32 365.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"371.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 297.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"303.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 229.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"235.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 161.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"167.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M32 93.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"99.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">6</text><path d=\"M31 297.0 H589 l-9 -4 m9 4 l-9 4 M281.0 399 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"287.0\">Re</text><text x=\"290.0\" y=\"22\">Im</text></g><polygon points=\"519.0,297.0 111.0,297.0 281.0,93.0\" stroke=\"#70818c\" fill=\"none\" stroke-width=\"1.9\" stroke-dasharray=\"7,5\"/><circle cx=\"111.0\" cy=\"297.0\" r=\"68.0\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"111.0\" cy=\"297.0\" r=\"4\" fill=\"#365ec0\"/><text x=\"111.0\" y=\"393.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><path d=\"M111.0 297.0 h68.0\" stroke=\"#365ec0\" stroke-width=\"2.5\"/><circle cx=\"519.0\" cy=\"297.0\" r=\"34.0\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"519.0\" cy=\"297.0\" r=\"4\" fill=\"#006d66\"/><text x=\"519.0\" y=\"359.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><path d=\"M519.0 297.0 h34.0\" stroke=\"#006d66\" stroke-width=\"2.5\"/><circle cx=\"281.0\" cy=\"93.0\" r=\"34.0\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"281.0\" cy=\"93.0\" r=\"4\" fill=\"#a44c10\"/><text x=\"281.0\" y=\"47.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><path d=\"M281.0 93.0 h34.0\" stroke=\"#a44c10\" stroke-width=\"2.5\"/><g class=\"eigmarks\"><path d=\"M101.49 293.48l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M278.74 84.31l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M512.77 291.2l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　7，半径 1</span><span style=\"color:#365ec0\">D₂　−5，半径 2</span><span style=\"color:#a44c10\">D₃　6i，半径 1</span></div><p>实轴与虚轴等比例。实心点为圆心，短实线为半径，虚线连接圆心。</p><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 −5.103−0.073i，0.11+6.079i，6.993−0.006i。这些近似值仅用于核对图形。</p></details></figure>",
          "严格检验两两分离。两闭圆盘不相交的条件是圆心距严格大于半径和。对虚轴上的圆心要同时计算横向和纵向距离。<div class=\"disc-table\"><table><thead><tr><th>圆盘</th><th>圆心距</th><th>半径和</th></tr></thead><tbody><tr><td>D₁、D₂</td><td>|7−(−5)| = 12</td><td>1+2 = 3</td></tr><tr><td>D₁、D₃</td><td>|7−6i| = √(7²+6²) = √85</td><td>1+1 = 2</td></tr><tr><td>D₂、D₃</td><td>|−5−6i| = √(5²+6²) = √61</td><td>2+1 = 3</td></tr></tbody></table></div>比较平方可得 144>9、85>4、61>9，所以三对都严格分离。",
          "应用盖尔圆盘定理的计数结论。每个孤立盘各含一个特征值，按代数重数计算。三个盘没有公共点，且两两不相交，因此三个特征值互不相同，每个代数重数都是 1。",
          "分别取非零特征向量 v₁、v₂、v₃。不同特征值对应的特征向量线性无关，故 P=(v₁,v₂,v₃) 可逆，且 P⁻¹AP=diag(λ₁,λ₂,λ₃)。所以 A 是单纯矩阵，应填“是”。",
          "易错点。这里 A 含虚数，不能用实矩阵的共轭根性质。圆心也不等于已求出的特征值，圆盘只给出位置范围。"
        ],
        "pts": 4,
        "review": 7,
        "key": 1,
        "sec": "二 填空题",
        "label": "6",
        "type": "填空",
        "cat": "盖尔圆盘",
        "link": "4-14",
        "summary": "本题只需证明有三个互异的特征值。用盖尔圆盘定位，再用隔离定理计数，可以省去解复系数三次方程的过程。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 14 页",
        "more": [
          "4-15",
          "3-16"
        ]
      },
      {
        "topic": "选取极大无关列作满秩分解",
        "q": "<math><mrow><mi>A</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mo>&#x02212;</mo><mn>1</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mo>&#x02212;</mo><mn>1</mn></mtd><mtd><mn>1</mn></mtd><mtd><mo>&#x02212;</mo><mn>1</mn></mtd><mtd><mo>&#x02212;</mo><mn>1</mn></mtd></mtr><mtr><mtd><mo>&#x02212;</mo><mn>1</mn></mtd><mtd><mo>&#x02212;</mo><mn>1</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd><mtd><mo>&#x02212;</mo><mn>1</mn></mtd><mtd><mo>&#x02212;</mo><mn>1</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>，<math><mrow><mi>A</mi></mrow></math> 的满秩分解为 ____。",
        "a": "一种结果是 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mi>F</mi><mi>G</mi></mrow></math>，其中 <math><mrow><mi>F</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mo>&#x02212;</mo><mn>1</mn></mtd></mtr><mtr><mtd><mo>&#x02212;</mo><mn>1</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mo>&#x02212;</mo><mn>1</mn></mtd><mtd><mo>&#x02212;</mo><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>，<math><mrow><mi>G</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mo>&#x02212;</mo><mn>1</mn></mtd><mtd><mo>&#x02212;</mo><mn>1</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。",
        "steps": [
          "初等行变换保持秩。先做 R₂←R₂+R₁，R₃←R₃+R₁，R₄←R₄−R₁，得到 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>−1</span><span>1</span><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>−2</span><span>2</span><span>2</span><span>0</span><span>2</span><span>−2</span><span>−2</span></span>。",
          "交换第 2、3 行，将新第 2 行除以 −2，得到 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>−1</span><span>1</span><span>1</span><span>0</span><span>1</span><span>−1</span><span>−1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>2</span><span>−2</span><span>−2</span></span>。",
          "再做 R₁←R₁+R₂，R₄←R₄−2R₂。行最简形为 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>1</span><span>−1</span><span>−1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>。有两个主元，所以秩为 2。注意四列都非零，但主元只在第 1、2 列。",
          "回到原矩阵，取第 1、2 列组成 F=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>−1</span><span>−1</span><span>1</span><span>−1</span><span>−1</span><span>1</span><span>1</span></span>。取行最简形的两条非零行组成 G=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>1</span><span>−1</span><span>−1</span></span>。",
          "记原矩阵前两列为 <math><mrow><msub><mi>c</mi><mn>1</mn></msub><mo>&#x0002C;</mo><msub><mi>c</mi><mn>2</mn></msub></mrow></math>。分别用 F 乘 G 的四列。第 1 列为 <math><mrow><mn>1</mn><msub><mi>c</mi><mn>1</mn></msub><mo>&#x0002B;</mo><mn>0</mn><msub><mi>c</mi><mn>2</mn></msub><mo>&#x0003D;</mo><msub><mi>c</mi><mn>1</mn></msub></mrow></math>，第 2 列为 <math><mrow><mn>0</mn><msub><mi>c</mi><mn>1</mn></msub><mo>&#x0002B;</mo><mn>1</mn><msub><mi>c</mi><mn>2</mn></msub><mo>&#x0003D;</mo><msub><mi>c</mi><mn>2</mn></msub></mrow></math>。第 3、4 列都是 <math><mrow><mn>0</mn><msub><mi>c</mi><mn>1</mn></msub><mo>&#x02212;</mo><msub><mi>c</mi><mn>2</mn></msub><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>1</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>1</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>。",
          "因此 FG=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>−1</span><span>−1</span><span>1</span><span>−1</span><span>−1</span><span>1</span><span>1</span></span> <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>1</span><span>−1</span><span>−1</span></span> = <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>−1</span><span>1</span><span>1</span><span>−1</span><span>1</span><span>−1</span><span>−1</span><span>−1</span><span>−1</span><span>1</span><span>1</span><span>1</span><span>1</span><span>−1</span><span>−1</span></span>=A。F 的列线性无关，G 左端是单位阵，故 F 列满秩、G 行满秩。",
          "一般证明也一样。设可逆矩阵 P 记录全部行变换。按主元列号抽取原矩阵的列后，<math><mrow><mi>P</mi><mi>F</mi><mo>&#x0003D;</mo><mo>&#x00028;</mo><mtable><mtr><mtd><msub><mi>I</mi><mi>r</mi></msub></mtd></mtr><mtr><mtd><mn>0</mn></mtd></mtr></mtable><mo>&#x00029;</mo></mrow></math>，所以 <math><mrow><mi>P</mi><mi>F</mi><mi>G</mi><mo>&#x0003D;</mo><mo>&#x00028;</mo><mtable><mtr><mtd><mi>G</mi></mtd></mtr><mtr><mtd><mn>0</mn></mtd></mtr></mtable><mo>&#x00029;</mo><mo>&#x0003D;</mo><mi>P</mi><mi>A</mi></mrow></math>。左乘 <math><mrow><msup><mi>P</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup></mrow></math> 即得 A=FG。若在消元时也做列变换，则要另行还原列变换。",
          "满秩分解并不唯一。对任意二阶可逆矩阵 S，有 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>F</mi><mi>S</mi><mo stretchy=\"false\">&#x00029;</mo><mo stretchy=\"false\">&#x00028;</mo><msup><mi>S</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mi>G</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mi>F</mi><mi>G</mi></mrow></math>，两个因子的秩也不变。"
        ],
        "pts": 4,
        "review": 7,
        "key": 1,
        "sec": "二 填空题",
        "label": "7",
        "type": "填空",
        "cat": "广义逆与满秩分解",
        "link": "3-5",
        "summary": "先在原矩阵中选取 r 个线性无关列作为 B。再把每一列在这些基向量下的坐标依次排成 C，验算 BC=A。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 5 页"
      },
      {
        "topic": "矩阵幂极限与等比数列",
        "q": "设 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mi>a</mi></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>，<math><mrow><mi>a</mi><mo>&#x02208;</mo><mi mathvariant=\"double-struck\">R</mi></mrow></math>，若极限 <math><mrow><msub><mo>lim</mo><mrow><mi>k</mi><mo>&#x02192;</mo><mo>&#x0221E;</mo></mrow></msub><msup><mi>A</mi><mi>k</mi></msup></mrow></math> 存在，则 <math><mrow><mi>a</mi></mrow></math> 的取值范围是 ____。",
        "a": "<math><mrow><mo>&#x02212;</mo><mn>1</mn><mo>&#x0003C;</mo><mi>a</mi><mo>&#x0003C;</mo><mn>1</mn></mrow></math>",
        "steps": [
          "先算 <math><mrow><msup><mi>A</mi><mn>2</mn></msup><mo>&#x0003D;</mo></mrow></math><span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1+a</span><span>0</span><span>a²</span></span>。若 <math><mrow><msup><mi>A</mi><mi>k</mi></msup><mo>&#x0003D;</mo></mrow></math><span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>sₖ</span><span>0</span><span>aᵏ</span></span>，右乘 <math><mrow><mi>A</mi></mrow></math> 得 <math><mrow><msup><mi>A</mi><mrow><mi>k</mi><mo>&#x0002B;</mo><mn>1</mn></mrow></msup><mo>&#x0003D;</mo></mrow></math><span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1+a sₖ</span><span>0</span><span>aᵏ⁺¹</span></span>。所以 <math><mrow><msub><mi>s</mi><mn>1</mn></msub><mo>&#x0003D;</mo><mn>1</mn></mrow></math>，<math><mrow><msub><mi>s</mi><mrow><mi>k</mi><mo>&#x0002B;</mo><mn>1</mn></mrow></msub><mo>&#x0003D;</mo><mn>1</mn><mo>&#x0002B;</mo><mi>a</mi><msub><mi>s</mi><mi>k</mi></msub></mrow></math>。",
          "逐次相乘得 <math><mrow><msup><mi>A</mi><mi>k</mi></msup><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>1</mn><mo>&#x0002B;</mo><mi>a</mi><mo>&#x0002B;</mo><mo>&#x022EF;</mo><mo>&#x0002B;</mo><msup><mi>a</mi><mrow><mi>k</mi><mo>&#x02212;</mo><mn>1</mn></mrow></msup></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><msup><mi>a</mi><mi>k</mi></msup></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。极限存在要求右上角和右下角都收敛。",
          "对 <math><mrow><mi>a</mi><mo>&#x02260;</mo><mn>1</mn></mrow></math>，将 <math><mrow><msub><mi>s</mi><mi>k</mi></msub></mrow></math> 减去 <math><mrow><mi>a</mi><msub><mi>s</mi><mi>k</mi></msub></mrow></math> 得 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x02212;</mo><mi>a</mi><mo stretchy=\"false\">&#x00029;</mo><msub><mi>s</mi><mi>k</mi></msub><mo>&#x0003D;</mo><mn>1</mn><mo>&#x02212;</mo><msup><mi>a</mi><mi>k</mi></msup></mrow></math>，于是 <math><mrow><msub><mi>s</mi><mi>k</mi></msub><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x02212;</mo><msup><mi>a</mi><mi>k</mi></msup><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002F;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x02212;</mo><mi>a</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。当 <math><mrow><mi>a</mi><mo>&#x0003D;</mo><mn>1</mn></mrow></math> 时不能用这个分式，需回到原和式。",
          "若 <math><mrow><mo stretchy=\"false\">&#x0007C;</mo><mi>a</mi><mo stretchy=\"false\">&#x0007C;</mo><mo>&#x0003C;</mo><mn>1</mn></mrow></math>，则 <math><mrow><msup><mi>a</mi><mi>k</mi></msup><mo>&#x02192;</mo><mn>0</mn></mrow></math>，右上角趋于 <math><mrow><mn>1</mn><mo>&#x0002F;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x02212;</mo><mi>a</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math>，故极限存在，且左上角始终为 1。",
          "若 <math><mrow><mo stretchy=\"false\">&#x0007C;</mo><mi>a</mi><mo stretchy=\"false\">&#x0007C;</mo><mo>&#x0003E;</mo><mn>1</mn></mrow></math>，右下角无界。若 <math><mrow><mi>a</mi><mo>&#x0003D;</mo><mo>&#x02212;</mo><mn>1</mn></mrow></math>，右下角振荡。若 <math><mrow><mi>a</mi><mo>&#x0003D;</mo><mn>1</mn></mrow></math>，右上角等于 <math><mrow><mi>k</mi></mrow></math>，同样发散。故只取开区间。"
        ],
        "pts": 4,
        "review": 7,
        "key": 1,
        "sec": "二 填空题",
        "label": "8",
        "type": "填空",
        "cat": "矩阵幂与级数",
        "link": "4-17",
        "summary": "判断幂极限先区分极限为零和极限存在。λ=1 对应的一阶块可保留，其他根须在单位圆内。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 17 页"
      },
      {
        "topic": "矩阵幂张成的空间与最小多项式",
        "q": "设 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>，定义集合 <math><mrow><msub><mi>S</mi><mi>A</mi></msub><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x0007B;</mo><msubsup><mo>&#x02211;</mo><mrow><mi>i</mi><mo>&#x0003D;</mo><mo>&#x02212;</mo><mn>1</mn></mrow><mrow><mo>&#x0221E;</mo></mrow></msubsup><msub><mi>a</mi><mi>i</mi></msub><msup><mi>A</mi><mi>i</mi></msup><mo>&#x0002C;</mo><mo>&#x02200;</mo><msub><mi>a</mi><mi>i</mi></msub><mo>&#x02208;</mo><mi mathvariant=\"double-struck\">R</mi><mo stretchy=\"false\">&#x0007D;</mo></mrow></math>，则 <math><mrow><msub><mi>S</mi><mi>A</mi></msub></mrow></math> ____（填“是”或者“不是”）线性空间，若“是”的话，则 <math><mrow><msub><mi>S</mi><mi>A</mi></msub></mrow></math> 的维数是 ____，若“不是”的话，请给出理由 ____。",
        "a": "是，维数为 <math><mrow><mn>3</mn></mrow></math>。按收敛级数的和理解。",
        "steps": [
          "令 <math><mrow><mi>N</mi><mo>&#x0003D;</mo><mi>A</mi><mo>&#x02212;</mo><mi>I</mi></mrow></math>。直接相乘，<math><mrow><msup><mi>N</mi><mn>2</mn></msup></mrow></math> 仅第 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>3</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math> 项为 1，<math><mrow><msup><mi>N</mi><mn>3</mn></msup><mo>&#x0003D;</mo><mn>0</mn></mrow></math>。由主对角、第一条上副对角和右上角依次比较可知 <math><mrow><mi>I</mi><mo>&#x0002C;</mo><mi>N</mi><mo>&#x0002C;</mo><msup><mi>N</mi><mn>2</mn></msup></mrow></math> 线性无关。",
          "具体写出 <math><mrow><mi>N</mi><mo>&#x0003D;</mo></mrow></math><span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span></span> 和 <math><mrow><msup><mi>N</mi><mn>2</mn></msup><mo>&#x0003D;</mo></mrow></math><span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>。若 <math><mrow><mi>u</mi><mi>I</mi><mo>&#x0002B;</mo><mi>v</mi><mi>N</mi><mo>&#x0002B;</mo><mi>w</mi><msup><mi>N</mi><mn>2</mn></msup><mo>&#x0003D;</mo><mn>0</mn></mrow></math>，则第 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>、<math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>2</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>、<math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>3</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math> 项依次给出 <math><mrow><mi>u</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math>、<math><mrow><mi>v</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math>、<math><mrow><mi>v</mi><mo>&#x0002B;</mo><mi>w</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math>，故 <math><mrow><mi>w</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math>。",
          "对非负整数 <math><mrow><mi>i</mi></mrow></math>，<math><mrow><msup><mi>A</mi><mi>i</mi></msup><mo>&#x0003D;</mo><mi>I</mi><mo>&#x0002B;</mo><mi>i</mi><mi>N</mi><mo>&#x0002B;</mo><mfrac><mrow><mi>i</mi><mo stretchy=\"false\">&#x00028;</mo><mi>i</mi><mo>&#x02212;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo></mrow><mrow><mn>2</mn></mrow></mfrac><msup><mi>N</mi><mn>2</mn></msup></mrow></math>。另外 <math><mrow><msup><mi>A</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mo>&#x0003D;</mo><mi>I</mi><mo>&#x02212;</mo><mi>N</mi><mo>&#x0002B;</mo><msup><mi>N</mi><mn>2</mn></msup></mrow></math>，所以所有部分和均在 <math><mrow><mi>W</mi><mo>&#x0003D;</mo><mo>span</mo><mo stretchy=\"false\">&#x0007B;</mo><mi>I</mi><mo>&#x0002C;</mo><mi>N</mi><mo>&#x0002C;</mo><msup><mi>N</mi><mn>2</mn></msup><mo stretchy=\"false\">&#x0007D;</mo></mrow></math> 内。",
          "这里的幂公式来自 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>I</mi><mo>&#x0002B;</mo><mi>N</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mi>i</mi></msup></mrow></math> 的二项式展开，三次及以上的项全部为零。下标从 <math><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></math> 开始，另验 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>I</mi><mo>&#x0002B;</mo><mi>N</mi><mo stretchy=\"false\">&#x00029;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>I</mi><mo>&#x02212;</mo><mi>N</mi><mo>&#x0002B;</mo><msup><mi>N</mi><mn>2</mn></msup><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mi>I</mi><mo>&#x0002B;</mo><msup><mi>N</mi><mn>3</mn></msup><mo>&#x0003D;</mo><mi>I</mi></mrow></math>，所以负一次幂也在同一空间中。",
          "有限维子空间 <math><mrow><mi>W</mi></mrow></math> 是闭的，收敛级数的和仍在 <math><mrow><mi>W</mi></mrow></math> 内。反过来，<math><mrow><mi>N</mi><mo>&#x0003D;</mo><mi>A</mi><mo>&#x02212;</mo><mi>I</mi></mrow></math>，<math><mrow><msup><mi>N</mi><mn>2</mn></msup><mo>&#x0003D;</mo><msup><mi>A</mi><mn>2</mn></msup><mo>&#x02212;</mo><mn>2</mn><mi>A</mi><mo>&#x0002B;</mo><mi>I</mi></mrow></math>，所以 <math><mrow><mi>W</mi></mrow></math> 中任意元素用有限项便能表示。由此 <math><mrow><msub><mi>S</mi><mi>A</mi></msub><mo>&#x0003D;</mo><mi>W</mi></mrow></math>。",
          "具体到任意 <math><mrow><mi>u</mi><mo>&#x0002C;</mo><mi>v</mi><mo>&#x0002C;</mo><mi>w</mi></mrow></math>，有 <math><mrow><mi>u</mi><mi>I</mi><mo>&#x0002B;</mo><mi>v</mi><mi>N</mi><mo>&#x0002B;</mo><mi>w</mi><msup><mi>N</mi><mn>2</mn></msup><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>u</mi><mo>&#x02212;</mo><mi>v</mi><mo>&#x0002B;</mo><mi>w</mi><mo stretchy=\"false\">&#x00029;</mo><mi>I</mi><mo>&#x0002B;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>v</mi><mo>&#x02212;</mo><mn>2</mn><mi>w</mi><mo stretchy=\"false\">&#x00029;</mo><mi>A</mi><mo>&#x0002B;</mo><mi>w</mi><msup><mi>A</mi><mn>2</mn></msup></mrow></math>。取这三个系数为 <math><mrow><msub><mi>a</mi><mn>0</mn></msub><mo>&#x0002C;</mo><msub><mi>a</mi><mn>1</mn></msub><mo>&#x0002C;</mo><msub><mi>a</mi><mn>2</mn></msub></mrow></math>，其余取零就得到有限和。因此集合对加法和数乘封闭，维数为 3。",
          "原题的任意实系数不保证收敛。例如令每项系数为 1，主对角的部分和就会发散。参考答案将集合解释为所有实际存在的和。"
        ],
        "pts": 4,
        "review": 7,
        "key": 1,
        "sec": "二 填空题",
        "label": "9",
        "type": "填空",
        "cat": "最小多项式",
        "link": "3-15",
        "summary": "最小多项式整除一切零化多项式。若其次数为 d，则 I 到 A 的 d−1 次幂线性无关，更高次幂均可降次。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 15 页"
      },
      {
        "topic": "线性变换的定义与基下矩阵",
        "q": "设 <math><mrow><msup><mi mathvariant=\"double-struck\">R</mi><mn>3</mn></msup></mrow></math> 中的一组基为 <math><mrow><msub><mi>&#x003B1;</mi><mn>1</mn></msub><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>0</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>1</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>，<math><mrow><msub><mi>&#x003B1;</mi><mn>2</mn></msub><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>2</mn><mo>&#x0002C;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>1</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>，<math><mrow><msub><mi>&#x003B1;</mi><mn>3</mn></msub><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>1</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>。对 <math><mrow><msup><mi mathvariant=\"double-struck\">R</mi><mn>3</mn></msup></mrow></math> 中任意的向量 <math><mrow><mi>x</mi><mo>&#x0003D;</mo><msub><mi>k</mi><mn>1</mn></msub><msub><mi>&#x003B1;</mi><mn>1</mn></msub><mo>&#x0002B;</mo><msub><mi>k</mi><mn>2</mn></msub><msub><mi>&#x003B1;</mi><mn>2</mn></msub><mo>&#x0002B;</mo><msub><mi>k</mi><mn>3</mn></msub><msub><mi>&#x003B1;</mi><mn>3</mn></msub></mrow></math>，<math><mrow><msub><mi>k</mi><mi>j</mi></msub><mo>&#x02208;</mo><mi mathvariant=\"double-struck\">R</mi></mrow></math>，<math><mrow><mi>j</mi><mo>&#x0003D;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>2</mn><mo>&#x0002C;</mo><mn>3</mn></mrow></math>，定义变换 <math><mrow><mi>T</mi></mrow></math> 为 <math><mrow><mi>T</mi><mo stretchy=\"false\">&#x00028;</mo><mi>x</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><msub><mi>k</mi><mn>1</mn></msub><mi>T</mi><mo stretchy=\"false\">&#x00028;</mo><msub><mi>&#x003B1;</mi><mn>1</mn></msub><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002B;</mo><msub><mi>k</mi><mn>2</mn></msub><mi>T</mi><mo stretchy=\"false\">&#x00028;</mo><msub><mi>&#x003B1;</mi><mn>2</mn></msub><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002B;</mo><msub><mi>k</mi><mn>3</mn></msub><mi>T</mi><mo stretchy=\"false\">&#x00028;</mo><msub><mi>&#x003B1;</mi><mn>3</mn></msub><mo stretchy=\"false\">&#x00029;</mo></mrow></math>，其中 <math><mrow><mi>T</mi><mo stretchy=\"false\">&#x00028;</mo><msub><mi>&#x003B1;</mi><mn>1</mn></msub><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>0</mn><mo>&#x0002C;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>1</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>，<math><mrow><mi>T</mi><mo stretchy=\"false\">&#x00028;</mo><msub><mi>&#x003B1;</mi><mn>2</mn></msub><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mo>&#x02212;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>0</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>，<math><mrow><mi>T</mi><mo stretchy=\"false\">&#x00028;</mo><msub><mi>&#x003B1;</mi><mn>3</mn></msub><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>2</mn><mo>&#x0002C;</mo><mn>1</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>。<br>（1）证明 <math><mrow><mi>T</mi></mrow></math> 是线性变换。<br>（2）求 <math><mrow><mi>T</mi></mrow></math> 在基 <math><mrow><msub><mi>&#x003B1;</mi><mn>1</mn></msub><mo>&#x0002C;</mo><msub><mi>&#x003B1;</mi><mn>2</mn></msub><mo>&#x0002C;</mo><msub><mi>&#x003B1;</mi><mn>3</mn></msub></mrow></math> 下的矩阵。",
        "a": "<math><mrow><mi>T</mi></mrow></math> 是线性变换，<math><mrow><mo stretchy=\"false\">[</mo><mi>T</mi><msub><mo stretchy=\"false\">]</mo><mrow><mi>&#x003B1;</mi></mrow></msub><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mo>&#x02212;</mo><mn>1</mn></mtd><mtd><mo>&#x02212;</mo><mn>3</mn></mtd><mtd><mo>&#x02212;</mo><mn>2</mn></mtd></mtr><mtr><mtd><mn>2</mn></mtd><mtd><mn>4</mn></mtd><mtd><mn>4</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。",
        "steps": [
          "（1）设 <math><mrow><mi>x</mi><mo>&#x0003D;</mo><mo>&#x02211;</mo><msub><mi>k</mi><mi>j</mi></msub><msub><mi>&#x003B1;</mi><mi>j</mi></msub></mrow></math>，<math><mrow><mi>y</mi><mo>&#x0003D;</mo><mo>&#x02211;</mo><msub><mi>l</mi><mi>j</mi></msub><msub><mi>&#x003B1;</mi><mi>j</mi></msub></mrow></math>。基下坐标唯一，定义良好。对任意实数 <math><mrow><mi>s</mi><mo>&#x0002C;</mo><mi>t</mi></mrow></math>，向量 <math><mrow><mi>s</mi><mi>x</mi><mo>&#x0002B;</mo><mi>t</mi><mi>y</mi></mrow></math> 的第 <math><mrow><mi>j</mi></mrow></math> 个坐标为 <math><mrow><mi>s</mi><msub><mi>k</mi><mi>j</mi></msub><mo>&#x0002B;</mo><mi>t</mi><msub><mi>l</mi><mi>j</mi></msub></mrow></math>。",
          "依定义 <math><mrow><mi>T</mi><mo stretchy=\"false\">&#x00028;</mo><mi>s</mi><mi>x</mi><mo>&#x0002B;</mo><mi>t</mi><mi>y</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mo>&#x02211;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>s</mi><msub><mi>k</mi><mi>j</mi></msub><mo>&#x0002B;</mo><mi>t</mi><msub><mi>l</mi><mi>j</mi></msub><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi><mo stretchy=\"false\">&#x00028;</mo><msub><mi>&#x003B1;</mi><mi>j</mi></msub><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mi>s</mi><mi>T</mi><mo stretchy=\"false\">&#x00028;</mo><mi>x</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002B;</mo><mi>t</mi><mi>T</mi><mo stretchy=\"false\">&#x00028;</mo><mi>y</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math>，同时得到可加性与齐次性。",
          "（2）将基向量及其像分别按列排列。记 <math><mrow><mi>P</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mo>&#x02212;</mo><mn>1</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>，<math><mrow><mi>Y</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>0</mn></mtd><mtd><mo>&#x02212;</mo><mn>1</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。矩阵 <math><mrow><mi>Y</mi></mrow></math> 的列是像的标准坐标，还须换到题设基。",
          "若第 <math><mrow><mi>j</mi></mrow></math> 列是 <math><mrow><msub><mi>c</mi><mi>j</mi></msub></mrow></math>，按坐标定义有 <math><mrow><mi>P</mi><msub><mi>c</mi><mi>j</mi></msub><mo>&#x0003D;</mo><mi>T</mi><mo stretchy=\"false\">&#x00028;</mo><msub><mi>&#x003B1;</mi><mi>j</mi></msub><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。三列合起来就是 <math><mrow><mi>P</mi><mi>C</mi><mo>&#x0003D;</mo><mi>Y</mi></mrow></math>。下面用同一组初等行变换同时解这三个方程组。先写增广矩阵，竖线左边为 <math><mrow><mi>P</mi></mrow></math>，右边为 <math><mrow><mi>Y</mi></mrow></math>。<br><span class=\"pmat\" style=\"grid-template-columns:repeat(7,auto)\"><span>1</span><span>2</span><span>1</span><span>│</span><span>0</span><span>−1</span><span>1</span><span>0</span><span>1</span><span>1</span><span>│</span><span>1</span><span>1</span><span>2</span><span>−1</span><span>1</span><span>1</span><span>│</span><span>1</span><span>0</span><span>1</span></span>",
          "用第三行加第一行，得到第三行 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>0</mn><mo>&#x0002C;</mo><mn>3</mn><mo>&#x0002C;</mo><mn>2</mn><mo>&#x02223;</mo><mn>1</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>2</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。再用第三行减去第二行的 3 倍，得到 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>0</mn><mo>&#x0002C;</mo><mn>0</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>1</mn><mo>&#x02223;</mo><mo>&#x02212;</mo><mn>2</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>4</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>4</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。将这一行变号后得到<br><span class=\"pmat\" style=\"grid-template-columns:repeat(7,auto)\"><span>1</span><span>2</span><span>1</span><span>│</span><span>0</span><span>−1</span><span>1</span><span>0</span><span>1</span><span>1</span><span>│</span><span>1</span><span>1</span><span>2</span><span>0</span><span>0</span><span>1</span><span>│</span><span>2</span><span>4</span><span>4</span></span>。",
          "先用第二行减第三行，右侧变为 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>2</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x02212;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>2</mn><mo>&#x0002C;</mo><mn>4</mn><mo>&#x0002C;</mo><mn>4</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mo>&#x02212;</mo><mn>1</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>3</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>2</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。第一行减第三行后右侧为 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mo>&#x02212;</mo><mn>2</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>5</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>3</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>，再减去更新后第二行的 2 倍，得到 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>0</mn><mo>&#x0002C;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。",
          "此时左侧成为 <math><mrow><mi>I</mi></mrow></math>，右侧就是所求矩阵 <math><mrow><mi>C</mi><mo>&#x0003D;</mo></mrow></math><span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>1</span><span>1</span><span>−1</span><span>−3</span><span>−2</span><span>2</span><span>4</span><span>4</span></span>。读矩阵时按列看，例如第一列说明 <math><mrow><mi>T</mi><mo stretchy=\"false\">&#x00028;</mo><msub><mi>&#x003B1;</mi><mn>1</mn></msub><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mo>&#x02212;</mo><msub><mi>&#x003B1;</mi><mn>2</mn></msub><mo>&#x0002B;</mo><mn>2</mn><msub><mi>&#x003B1;</mi><mn>3</mn></msub><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>0</mn><mo>&#x0002C;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>1</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>。",
          "核对其余两列。第二列给出 <math><mrow><msub><mi>&#x003B1;</mi><mn>1</mn></msub><mo>&#x02212;</mo><mn>3</mn><msub><mi>&#x003B1;</mi><mn>2</mn></msub><mo>&#x0002B;</mo><mn>4</mn><msub><mi>&#x003B1;</mi><mn>3</mn></msub><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mo>&#x02212;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>0</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>，第三列给出 <math><mrow><msub><mi>&#x003B1;</mi><mn>1</mn></msub><mo>&#x02212;</mo><mn>2</mn><msub><mi>&#x003B1;</mi><mn>2</mn></msub><mo>&#x0002B;</mo><mn>4</mn><msub><mi>&#x003B1;</mi><mn>3</mn></msub><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>2</mn><mo>&#x0002C;</mo><mn>1</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>。三列均和题设一致。"
        ],
        "pts": 13,
        "review": 3,
        "key": "1–2",
        "sec": "解答题",
        "label": "三",
        "type": "解答",
        "cat": "坐标与换基",
        "link": "6-3",
        "summary": "把新基在旧基下的坐标按列排成 P。变换矩阵从旧基换到新基用 P⁻¹AP，像向量也必须换到同一组基下。",
        "ref": "历年卷分析 · 第 3 页"
      },
      {
        "topic": "谱分解与矩阵高次幂",
        "q": "设 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>4</mn></mtd><mtd><mn>2</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mo>&#x02212;</mo><mn>3</mn></mtd><mtd><mn>4</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>4</mn></mtd><mtd><mn>3</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>，试求解以下问题。<br>（1）求 <math><mrow><mi>A</mi></mrow></math> 的谱分解。<br>（2）计算 <math><mrow><msup><mi>A</mi><mrow><mn>100</mn></mrow></msup></mrow></math>（用谱阵表示即可）。",
        "a": "<math><mrow><mi>A</mi><mo>&#x0003D;</mo><msub><mi>E</mi><mn>1</mn></msub><mo>&#x0002B;</mo><mn>5</mn><msub><mi>E</mi><mn>5</mn></msub><mo>&#x02212;</mo><mn>5</mn><msub><mi>E</mi><mrow><mo>&#x02212;</mo><mn>5</mn></mrow></msub></mrow></math>，<math><mrow><msup><mi>A</mi><mrow><mn>100</mn></mrow></msup><mo>&#x0003D;</mo><msub><mi>E</mi><mn>1</mn></msub><mo>&#x0002B;</mo><msup><mn>5</mn><mrow><mn>100</mn></mrow></msup><mo stretchy=\"false\">&#x00028;</mo><mi>I</mi><mo>&#x02212;</mo><msub><mi>E</mi><mn>1</mn></msub><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。下标表示对应特征值。",
        "steps": [
          "（1）沿第一列展开，<math><mrow><mo movablelimits=\"true\">det</mo><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mi>I</mi><mo>&#x02212;</mo><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo>&#x02212;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo><mo stretchy=\"false\">[</mo><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo>&#x0002B;</mo><mn>3</mn><mo stretchy=\"false\">&#x00029;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo>&#x02212;</mo><mn>3</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x02212;</mo><mn>16</mn><mo stretchy=\"false\">]</mo></mrow></math>。得到三个互异特征值 <math><mrow><mn>1</mn><mo>&#x0002C;</mo><mn>5</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>5</mn></mrow></math>，所以可对角化。",
          "对每个特征值 <math><mrow><mi>&#x003BB;</mi></mrow></math>，构造 <math><mrow><msub><mi>p</mi><mi>&#x003BB;</mi></msub><mo stretchy=\"false\">&#x00028;</mo><mi>z</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><msub><mo>&#x0220F;</mo><mrow><mi>&#x003BC;</mi><mo>&#x02260;</mo><mi>&#x003BB;</mi></mrow></msub><mo stretchy=\"false\">&#x00028;</mo><mi>z</mi><mo>&#x02212;</mo><mi>&#x003BC;</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002F;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo>&#x02212;</mo><mi>&#x003BC;</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math>，其中 <math><mrow><mi>&#x003BC;</mi></mrow></math> 遍历另外两个特征值。令 <math><mrow><msub><mi>E</mi><mi>&#x003BB;</mi></msub><mo>&#x0003D;</mo><msub><mi>p</mi><mi>&#x003BB;</mi></msub><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。若 <math><mrow><mi>A</mi><mi>v</mi><mo>&#x0003D;</mo><mi>&#x003BD;</mi><mi>v</mi></mrow></math>，则 <math><mrow><msub><mi>E</mi><mi>&#x003BB;</mi></msub><mi>v</mi><mo>&#x0003D;</mo><msub><mi>p</mi><mi>&#x003BB;</mi></msub><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BD;</mi><mo stretchy=\"false\">&#x00029;</mo><mi>v</mi></mrow></math>，所以它保留属于 <math><mrow><mi>&#x003BB;</mi></mrow></math> 的特征向量，消去其余两类。",
          "先算一次 <math><mrow><msup><mi>A</mi><mn>2</mn></msup><mo>&#x0003D;</mo></mrow></math><span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>24</span><span>0</span><span>25</span><span>0</span><span>0</span><span>0</span><span>25</span></span>，三个谱阵都能用它表示。例如第一行第 2 项是 <math><mrow><mn>4</mn><mo>&#x02212;</mo><mn>12</mn><mo>&#x0002B;</mo><mn>8</mn><mo>&#x0003D;</mo><mn>0</mn></mrow></math>，第 3 项是 <math><mrow><mn>2</mn><mo>&#x0002B;</mo><mn>16</mn><mo>&#x0002B;</mo><mn>6</mn><mo>&#x0003D;</mo><mn>24</mn></mrow></math>。右下二阶块平方后，对角元都是 <math><mrow><mn>9</mn><mo>&#x0002B;</mo><mn>16</mn><mo>&#x0003D;</mo><mn>25</mn></mrow></math>，非对角元都是 <math><mrow><mo>&#x02212;</mo><mn>12</mn><mo>&#x0002B;</mo><mn>12</mn><mo>&#x0003D;</mo><mn>0</mn></mrow></math>。",
          "对特征值 1，分母为 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x02212;</mo><mn>5</mn><mo stretchy=\"false\">&#x00029;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002B;</mo><mn>5</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mo>&#x02212;</mo><mn>24</mn></mrow></math>。<br><math><mrow><msub><mi>E</mi><mn>1</mn></msub><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><msup><mi>A</mi><mn>2</mn></msup><mo>&#x02212;</mo><mn>25</mn><mi>I</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002F;</mo><mo stretchy=\"false\">&#x00028;</mo><mo>&#x02212;</mo><mn>24</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo></mrow></math><span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>−1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>。",
          "对特征值 5，分母为 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>5</mn><mo>&#x02212;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>5</mn><mo>&#x0002B;</mo><mn>5</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mn>40</mn></mrow></math>。分子 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mo>&#x02212;</mo><mi>I</mi><mo stretchy=\"false\">&#x00029;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mo>&#x0002B;</mo><mn>5</mn><mi>I</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><msup><mi>A</mi><mn>2</mn></msup><mo>&#x0002B;</mo><mn>4</mn><mi>A</mi><mo>&#x02212;</mo><mn>5</mn><mi>I</mi><mo>&#x0003D;</mo></mrow></math><span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>16</span><span>32</span><span>0</span><span>8</span><span>16</span><span>0</span><span>16</span><span>32</span></span>。<br>因此 <math><mrow><msub><mi>E</mi><mn>5</mn></msub><mo>&#x0003D;</mo><mfrac><mn>1</mn><mn>5</mn></mfrac></mrow></math><span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>2</span><span>4</span><span>0</span><span>1</span><span>2</span><span>0</span><span>2</span><span>4</span></span>。",
          "对特征值 <math><mrow><mo>&#x02212;</mo><mn>5</mn></mrow></math>，分母为 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mo>&#x02212;</mo><mn>5</mn><mo>&#x02212;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo><mo stretchy=\"false\">&#x00028;</mo><mo>&#x02212;</mo><mn>5</mn><mo>&#x02212;</mo><mn>5</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mn>60</mn></mrow></math>。分子 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mo>&#x02212;</mo><mi>I</mi><mo stretchy=\"false\">&#x00029;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mo>&#x02212;</mo><mn>5</mn><mi>I</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><msup><mi>A</mi><mn>2</mn></msup><mo>&#x02212;</mo><mn>6</mn><mi>A</mi><mo>&#x0002B;</mo><mn>5</mn><mi>I</mi><mo>&#x0003D;</mo></mrow></math><span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>−24</span><span>12</span><span>0</span><span>48</span><span>−24</span><span>0</span><span>−24</span><span>12</span></span>。<br>因此 <math><mrow><msub><mi>E</mi><mrow><mo>&#x02212;</mo><mn>5</mn></mrow></msub><mo>&#x0003D;</mo><mfrac><mn>1</mn><mn>5</mn></mfrac></mrow></math><span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>−2</span><span>1</span><span>0</span><span>4</span><span>−2</span><span>0</span><span>−2</span><span>1</span></span>。",
          "三类特征向量合起来构成一组基。在这组基上，<math><mrow><msub><mi>E</mi><mn>1</mn></msub><mo>&#x0002B;</mo><msub><mi>E</mi><mn>5</mn></msub><mo>&#x0002B;</mo><msub><mi>E</mi><mrow><mo>&#x02212;</mo><mn>5</mn></mrow></msub><mo>&#x0003D;</mo><mi>I</mi></mrow></math>，且 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><msub><mi>E</mi><mn>1</mn></msub><mo>&#x0002B;</mo><mn>5</mn><msub><mi>E</mi><mn>5</mn></msub><mo>&#x02212;</mo><mn>5</mn><msub><mi>E</mi><mrow><mo>&#x02212;</mo><mn>5</mn></mrow></msub></mrow></math>，这就是所求谱分解。直接相加可核验第一式，特别是三个矩阵右上角相加得到 <math><mrow><mo>&#x02212;</mo><mn>1</mn><mo>&#x0002B;</mo><mn>4</mn><mo>&#x0002F;</mo><mn>5</mn><mo>&#x0002B;</mo><mn>1</mn><mo>&#x0002F;</mo><mn>5</mn><mo>&#x0003D;</mo><mn>0</mn></mrow></math>。",
          "（2）每个谱阵作用两次和作用一次相同，不同谱阵相乘则为零。所以对谱分解取幂时交叉项全部消失，得到 <math><mrow><msup><mi>A</mi><mrow><mn>100</mn></mrow></msup><mo>&#x0003D;</mo><msub><mi>E</mi><mn>1</mn></msub><mo>&#x0002B;</mo><msup><mn>5</mn><mrow><mn>100</mn></mrow></msup><msub><mi>E</mi><mn>5</mn></msub><mo>&#x0002B;</mo><mo stretchy=\"false\">&#x00028;</mo><mo>&#x02212;</mo><mn>5</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mrow><mn>100</mn></mrow></msup><msub><mi>E</mi><mrow><mo>&#x02212;</mo><mn>5</mn></mrow></msub></mrow></math>。",
          "利用指数为偶数及 <math><mrow><msub><mi>E</mi><mn>5</mn></msub><mo>&#x0002B;</mo><msub><mi>E</mi><mrow><mo>&#x02212;</mo><mn>5</mn></mrow></msub><mo>&#x0003D;</mo><mi>I</mi><mo>&#x02212;</mo><msub><mi>E</mi><mn>1</mn></msub></mrow></math>，得 <math><mrow><msup><mi>A</mi><mrow><mn>100</mn></mrow></msup><mo>&#x0003D;</mo><msub><mi>E</mi><mn>1</mn></msub><mo>&#x0002B;</mo><msup><mn>5</mn><mrow><mn>100</mn></mrow></msup><mo stretchy=\"false\">&#x00028;</mo><mi>I</mi><mo>&#x02212;</mo><msub><mi>E</mi><mn>1</mn></msub><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。题目允许用谱阵表示，到此即可。若展开，令 <math><mrow><mi>c</mi><mo>&#x0003D;</mo><msup><mn>5</mn><mrow><mn>100</mn></mrow></msup></mrow></math>，结果为 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>c−1</span><span>0</span><span>c</span><span>0</span><span>0</span><span>0</span><span>c</span></span>。"
        ],
        "pts": 13,
        "review": 5,
        "key": "2–3",
        "sec": "解答题",
        "label": "四",
        "type": "解答",
        "cat": "谱分解",
        "link": "6-5",
        "summary": "可对角化时 A=∑λⱼEⱼ，谱阵两两相乘为零、和为 I。计算函数只需将系数换成 f(λⱼ)。",
        "ref": "历年卷分析 · 第 5 页"
      },
      {
        "topic": "Jordan 标准形与矩阵指数",
        "q": "已知矩阵 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mo>&#x02212;</mo><mn>1</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mo>&#x02212;</mo><mn>4</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>3</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>，试求解以下问题。<br>（1）求 <math><mrow><mi>A</mi></mrow></math> 的 Jordan 标准形 <math><mrow><mi>J</mi></mrow></math>。<br>（2）求矩阵指数函数 <math><mrow><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup></mrow></math>。",
        "a": "<br>（1）<math><mrow><mi>J</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>2</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。<br>（2）矩阵指数<span style=\"display:block;container-type:inline-size\"><span style=\"font-size:clamp(11px,5.25cqw,1em)\"><math><mrow><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd style=\"padding-inline:.25em\"><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo lspace=\"0.09em\" rspace=\"0.09em\">&#x02212;</mo><mn>2</mn><mi>t</mi><mo stretchy=\"false\">&#x00029;</mo><msup><mi>e</mi><mi>t</mi></msup></mtd><mtd style=\"padding-inline:.25em\"><mn>0</mn></mtd><mtd style=\"padding-inline:.25em\"><mi>t</mi><msup><mi>e</mi><mi>t</mi></msup></mtd></mtr><mtr><mtd style=\"padding-inline:.25em\"><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo lspace=\"0.09em\" rspace=\"0.09em\">&#x0002B;</mo><mn>2</mn><mi>t</mi><mo stretchy=\"false\">&#x00029;</mo><msup><mi>e</mi><mi>t</mi></msup><mo lspace=\"0.09em\" rspace=\"0.09em\">&#x02212;</mo><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup></mtd><mtd style=\"padding-inline:.25em\"><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup></mtd><mtd style=\"padding-inline:.25em\"><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup><mo lspace=\"0.09em\" rspace=\"0.09em\">&#x02212;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo lspace=\"0.09em\" rspace=\"0.09em\">&#x0002B;</mo><mi>t</mi><mo stretchy=\"false\">&#x00029;</mo><msup><mi>e</mi><mi>t</mi></msup></mtd></mtr><mtr><mtd style=\"padding-inline:.25em\"><mo lspace=\"0.09em\" rspace=\"0.09em\">&#x02212;</mo><mn>4</mn><mi>t</mi><msup><mi>e</mi><mi>t</mi></msup></mtd><mtd style=\"padding-inline:.25em\"><mn>0</mn></mtd><mtd style=\"padding-inline:.25em\"><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo lspace=\"0.09em\" rspace=\"0.09em\">&#x0002B;</mo><mn>2</mn><mi>t</mi><mo stretchy=\"false\">&#x00029;</mo><msup><mi>e</mi><mi>t</mi></msup></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math></span></span>",
        "steps": [
          "（1）沿第二列展开，<math><mrow><mo movablelimits=\"true\">det</mo><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mi>I</mi><mo>&#x02212;</mo><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo>&#x02212;</mo><mn>2</mn><mo stretchy=\"false\">&#x00029;</mo><mo stretchy=\"false\">[</mo><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo>&#x0002B;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo>&#x02212;</mo><mn>3</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002B;</mo><mn>4</mn><mo stretchy=\"false\">]</mo><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo>&#x02212;</mo><mn>2</mn><mo stretchy=\"false\">&#x00029;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo>&#x02212;</mo><mn>1</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mn>2</mn></msup></mrow></math>。",
          "令 <math><mrow><mi>B</mi><mo>&#x0003D;</mo><mi>A</mi><mo>&#x02212;</mo><mi>I</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mo>&#x02212;</mo><mn>2</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mo>&#x02212;</mo><mn>4</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>2</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。第三行是第一行的两倍，前两行线性无关，故 <math><mrow><mo>rank</mo><mi>B</mi><mo>&#x0003D;</mo><mn>2</mn></mrow></math>。由 <math><mrow><mi>dim</mi><mi>N</mi><mo stretchy=\"false\">&#x00028;</mo><mi>B</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mn>3</mn><mo>&#x02212;</mo><mn>2</mn><mo>&#x0003D;</mo><mn>1</mn></mrow></math> 知特征值 1 的几何重数为 1，只能有一个二阶块。特征值 2 对应一个一阶块。",
          "取 <math><mrow><mi>J</mi><mo>&#x0003D;</mo></mrow></math><span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>2</span></span>。这里特征值 1 的代数重数为 2，几何重数只有 1，因此必须保留第 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>2</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math> 处的 1，不能直接写成对角阵。",
          "（2）先求 Jordan 链。由 <math><mrow><mi>B</mi><msub><mi>v</mi><mn>1</mn></msub><mo>&#x0003D;</mo><mn>0</mn></mrow></math> 得 <math><mrow><mo>&#x02212;</mo><mn>2</mn><mi>x</mi><mo>&#x0002B;</mo><mi>z</mi><mo>&#x0003D;</mo><mn>0</mn><mo>&#x0002C;</mo><mtext>&#x000A0;</mtext><mi>x</mi><mo>&#x0002B;</mo><mi>y</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math>，取 <math><mrow><mi>x</mi><mo>&#x0003D;</mo><mn>1</mn></mrow></math> 得 <math><mrow><msub><mi>v</mi><mn>1</mn></msub><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>2</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>。再解 <math><mrow><mi>B</mi><msub><mi>v</mi><mn>2</mn></msub><mo>&#x0003D;</mo><msub><mi>v</mi><mn>1</mn></msub></mrow></math>，前两式变成 <math><mrow><mo>&#x02212;</mo><mn>2</mn><mi>x</mi><mo>&#x0002B;</mo><mi>z</mi><mo>&#x0003D;</mo><mn>1</mn><mo>&#x0002C;</mo><mtext>&#x000A0;</mtext><mi>x</mi><mo>&#x0002B;</mo><mi>y</mi><mo>&#x0003D;</mo><mo>&#x02212;</mo><mn>1</mn></mrow></math>，第三式是第一式的两倍。取 <math><mrow><mi>x</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math> 得 <math><mrow><msub><mi>v</mi><mn>2</mn></msub><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>0</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>1</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>。",
          "解 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mo>&#x02212;</mo><mn>2</mn><mi>I</mi><mo stretchy=\"false\">&#x00029;</mo><msub><mi>v</mi><mn>3</mn></msub><mo>&#x0003D;</mo><mn>0</mn></mrow></math>，第二行给 <math><mrow><mi>x</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math>，第一行给 <math><mrow><mi>z</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math>，取 <math><mrow><mi>y</mi><mo>&#x0003D;</mo><mn>1</mn></mrow></math> 即得 <math><mrow><msub><mi>v</mi><mn>3</mn></msub><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>0</mn><mo>&#x0002C;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>0</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>。于是 <math><mrow><mi>P</mi><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><msub><mi>v</mi><mn>1</mn></msub><mo>&#x0002C;</mo><msub><mi>v</mi><mn>2</mn></msub><mo>&#x0002C;</mo><msub><mi>v</mi><mn>3</mn></msub><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo></mrow></math><span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>−1</span><span>−1</span><span>1</span><span>2</span><span>1</span><span>0</span></span>。三列满足 <math><mrow><mi>A</mi><msub><mi>v</mi><mn>1</mn></msub><mo>&#x0003D;</mo><msub><mi>v</mi><mn>1</mn></msub><mo>&#x0002C;</mo><mtext>&#x000A0;</mtext><mi>A</mi><msub><mi>v</mi><mn>2</mn></msub><mo>&#x0003D;</mo><msub><mi>v</mi><mn>1</mn></msub><mo>&#x0002B;</mo><msub><mi>v</mi><mn>2</mn></msub><mo>&#x0002C;</mo><mtext>&#x000A0;</mtext><mi>A</mi><msub><mi>v</mi><mn>3</mn></msub><mo>&#x0003D;</mo><mn>2</mn><msub><mi>v</mi><mn>3</mn></msub></mrow></math>，故 <math><mrow><mi>A</mi><mi>P</mi><mo>&#x0003D;</mo><mi>P</mi><mi>J</mi></mrow></math>。",
          "为求逆，设 <math><mrow><mi>P</mi><mo stretchy=\"false\">&#x00028;</mo><mi>u</mi><mo>&#x0002C;</mo><mi>v</mi><mo>&#x0002C;</mo><mi>w</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>x</mi><mo>&#x0002C;</mo><mi>y</mi><mo>&#x0002C;</mo><mi>z</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>。逐行得到 <math><mrow><mi>u</mi><mo>&#x0003D;</mo><mi>x</mi><mo>&#x0002C;</mo><mtext>&#x000A0;</mtext><mi>v</mi><mo>&#x0003D;</mo><mi>z</mi><mo>&#x02212;</mo><mn>2</mn><mi>x</mi><mo>&#x0002C;</mo><mtext>&#x000A0;</mtext><mi>w</mi><mo>&#x0003D;</mo><mi>y</mi><mo>&#x0002B;</mo><mi>u</mi><mo>&#x0002B;</mo><mi>v</mi><mo>&#x0003D;</mo><mo>&#x02212;</mo><mi>x</mi><mo>&#x0002B;</mo><mi>y</mi><mo>&#x0002B;</mo><mi>z</mi></mrow></math>，故 <math><mrow><msup><mi>P</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mo>&#x0003D;</mo></mrow></math><span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>−2</span><span>0</span><span>1</span><span>−1</span><span>1</span><span>1</span></span>。",
          "二阶块可写成 <math><mrow><msub><mi>I</mi><mn>2</mn></msub><mo>&#x0002B;</mo><mi>K</mi></mrow></math>，其中只有 <math><mrow><msub><mi>K</mi><mrow><mn>12</mn></mrow></msub><mo>&#x0003D;</mo><mn>1</mn></mrow></math> 非零，故 <math><mrow><msup><mi>K</mi><mn>2</mn></msup><mo>&#x0003D;</mo><mn>0</mn></mrow></math>。指数级数只留下 <math><mrow><msup><mi>e</mi><mrow><mi>t</mi><mi>K</mi></mrow></msup><mo>&#x0003D;</mo><msub><mi>I</mi><mn>2</mn></msub><mo>&#x0002B;</mo><mi>t</mi><mi>K</mi></mrow></math>。记 <math><mrow><mi>a</mi><mo>&#x0003D;</mo><msup><mi>e</mi><mi>t</mi></msup><mo>&#x0002C;</mo><mtext>&#x000A0;</mtext><mi>b</mi><mo>&#x0003D;</mo><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup></mrow></math>，则 <math><mrow><msup><mi>e</mi><mrow><mi>J</mi><mi>t</mi></mrow></msup><mo>&#x0003D;</mo></mrow></math><span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>a</span><span>ta</span><span>0</span><span>0</span><span>a</span><span>0</span><span>0</span><span>0</span><span>b</span></span>。",
          "先求 <math><mrow><mi>P</mi><msup><mi>e</mi><mrow><mi>J</mi><mi>t</mi></mrow></msup><mo>&#x0003D;</mo></mrow></math><span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>a</span><span>ta</span><span>0</span><span>−a</span><span>−(1+t)a</span><span>b</span><span>2a</span><span>(1+2t)a</span><span>0</span></span>。右乘 <math><mrow><msup><mi>P</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup></mrow></math> 时，第 1 列等于这个中间矩阵的第 1 列减去第 2 列的两倍再减第 3 列，第 2 列取原第 3 列，第 3 列等于原第 2 列加第 3 列。",
          "所以 <math><mrow><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup><mo>&#x0003D;</mo><mi>P</mi><msup><mi>e</mi><mrow><mi>J</mi><mi>t</mi></mrow></msup><msup><mi>P</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup></mrow></math>，展开得到<br><span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>(1−2t)a</span><span>0</span><span>ta</span><span>(1+2t)a−b</span><span>b</span><span>b−(1+t)a</span><span>−4ta</span><span>0</span><span>(1+2t)a</span></span>。令 <math><mrow><mi>t</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math>，有 <math><mrow><mi>a</mi><mo>&#x0003D;</mo><mi>b</mi><mo>&#x0003D;</mo><mn>1</mn></mrow></math>，矩阵退化为 <math><mrow><mi>I</mi></mrow></math>。在零点逐项求导可复原 <math><mrow><mi>A</mi></mrow></math>。",
          "另一种写法用最小多项式 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>z</mi><mo>&#x02212;</mo><mn>1</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mn>2</mn></msup><mo stretchy=\"false\">&#x00028;</mo><mi>z</mi><mo>&#x02212;</mo><mn>2</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。对二阶块，函数 <math><mrow><mi>f</mi></mrow></math> 的值只取决于 <math><mrow><mi>f</mi><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math> 和 <math><mrow><msup><mi>f</mi><mi>&#x02032;</mi></msup><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>，因为 <math><mrow><msup><mi>K</mi><mn>2</mn></msup><mo>&#x0003D;</mo><mn>0</mn></mrow></math>。对一阶块只需 <math><mrow><mi>f</mi><mo stretchy=\"false\">&#x00028;</mo><mn>2</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。所以可用二次多项式 <math><mrow><mi>p</mi><mo stretchy=\"false\">&#x00028;</mo><mi>z</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mi>u</mi><mo>&#x0002B;</mo><mi>v</mi><mo stretchy=\"false\">&#x00028;</mo><mi>z</mi><mo>&#x02212;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002B;</mo><mi>w</mi><mo stretchy=\"false\">&#x00028;</mo><mi>z</mi><mo>&#x02212;</mo><mn>1</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mn>2</mn></msup></mrow></math> 替代 <math><mrow><mi>f</mi><mo stretchy=\"false\">&#x00028;</mo><mi>z</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><msup><mi>e</mi><mrow><mi>t</mi><mi>z</mi></mrow></msup></mrow></math>，使上述三个量相等。",
          "代入三个条件，得到 <math><mrow><mi>u</mi><mo>&#x0003D;</mo><msup><mi>e</mi><mi>t</mi></msup></mrow></math>，<math><mrow><mi>v</mi><mo>&#x0003D;</mo><mi>t</mi><msup><mi>e</mi><mi>t</mi></msup></mrow></math>，<math><mrow><mi>u</mi><mo>&#x0002B;</mo><mi>v</mi><mo>&#x0002B;</mo><mi>w</mi><mo>&#x0003D;</mo><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup></mrow></math>。因此 <math><mrow><mi>w</mi><mo>&#x0003D;</mo><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup><mo>&#x02212;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002B;</mo><mi>t</mi><mo stretchy=\"false\">&#x00029;</mo><msup><mi>e</mi><mi>t</mi></msup></mrow></math>。再代入 <math><mrow><mi>B</mi><mo>&#x0003D;</mo><mi>A</mi><mo>&#x02212;</mo><mi>I</mi></mrow></math> 及 <math><mrow><msup><mi>B</mi><mn>2</mn></msup><mo>&#x0003D;</mo></mrow></math><span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>0</span><span>0</span><span>−1</span><span>1</span><span>1</span><span>0</span><span>0</span><span>0</span></span>，得到 <math><mrow><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup><mo>&#x0003D;</mo><msup><mi>e</mi><mi>t</mi></msup><mi>I</mi><mo>&#x0002B;</mo><mi>t</mi><msup><mi>e</mi><mi>t</mi></msup><mi>B</mi><mo>&#x0002B;</mo><mo stretchy=\"false\">[</mo><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup><mo>&#x02212;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002B;</mo><mi>t</mi><mo stretchy=\"false\">&#x00029;</mo><msup><mi>e</mi><mi>t</mi></msup><mo stretchy=\"false\">]</mo><msup><mi>B</mi><mn>2</mn></msup></mrow></math>。",
          "第一行与第三行不受 <math><mrow><mi>w</mi><msup><mi>B</mi><mn>2</mn></msup></mrow></math> 影响。把 <math><mrow><msup><mi>e</mi><mi>t</mi></msup><mi>I</mi></mrow></math> 与 <math><mrow><mi>t</mi><msup><mi>e</mi><mi>t</mi></msup><mi>B</mi></mrow></math> 的对应行相加，得到第一行 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x02212;</mo><mn>2</mn><mi>t</mi><mo stretchy=\"false\">&#x00029;</mo><msup><mi>e</mi><mi>t</mi></msup><mo>&#x0002C;</mo><mn>0</mn><mo>&#x0002C;</mo><mi>t</mi><msup><mi>e</mi><mi>t</mi></msup><mo stretchy=\"false\">&#x00029;</mo></mrow></math> 和第三行 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mo>&#x02212;</mo><mn>4</mn><mi>t</mi><msup><mi>e</mi><mi>t</mi></msup><mo>&#x0002C;</mo><mn>0</mn><mo>&#x0002C;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002B;</mo><mn>2</mn><mi>t</mi><mo stretchy=\"false\">&#x00029;</mo><msup><mi>e</mi><mi>t</mi></msup><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。",
          "第二行为 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>0</mn><mo>&#x0002C;</mo><msup><mi>e</mi><mi>t</mi></msup><mo>&#x0002C;</mo><mn>0</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002B;</mo><mi>t</mi><msup><mi>e</mi><mi>t</mi></msup><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>0</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002B;</mo><mi>w</mi><mo stretchy=\"false\">&#x00028;</mo><mo>&#x02212;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。逐项相加得 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>t</mi><msup><mi>e</mi><mi>t</mi></msup><mo>&#x02212;</mo><mi>w</mi><mo>&#x0002C;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002B;</mo><mi>t</mi><mo stretchy=\"false\">&#x00029;</mo><msup><mi>e</mi><mi>t</mi></msup><mo>&#x0002B;</mo><mi>w</mi><mo>&#x0002C;</mo><mi>w</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。其中第一项 <math><mrow><mi>t</mi><msup><mi>e</mi><mi>t</mi></msup><mo>&#x02212;</mo><mi>w</mi><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002B;</mo><mn>2</mn><mi>t</mi><mo stretchy=\"false\">&#x00029;</mo><msup><mi>e</mi><mi>t</mi></msup><mo>&#x02212;</mo><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup></mrow></math>，第二项 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002B;</mo><mi>t</mi><mo stretchy=\"false\">&#x00029;</mo><msup><mi>e</mi><mi>t</mi></msup><mo>&#x0002B;</mo><mi>w</mi><mo>&#x0003D;</mo><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup></mrow></math>。",
          "将三行合并，得到原基下的完整矩阵。<span style=\"display:block;container-type:inline-size\"><span style=\"font-size:clamp(11px,5.25cqw,1em)\"><math><mrow><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd style=\"padding-inline:.25em\"><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo lspace=\"0.09em\" rspace=\"0.09em\">&#x02212;</mo><mn>2</mn><mi>t</mi><mo stretchy=\"false\">&#x00029;</mo><msup><mi>e</mi><mi>t</mi></msup></mtd><mtd style=\"padding-inline:.25em\"><mn>0</mn></mtd><mtd style=\"padding-inline:.25em\"><mi>t</mi><msup><mi>e</mi><mi>t</mi></msup></mtd></mtr><mtr><mtd style=\"padding-inline:.25em\"><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo lspace=\"0.09em\" rspace=\"0.09em\">&#x0002B;</mo><mn>2</mn><mi>t</mi><mo stretchy=\"false\">&#x00029;</mo><msup><mi>e</mi><mi>t</mi></msup><mo lspace=\"0.09em\" rspace=\"0.09em\">&#x02212;</mo><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup></mtd><mtd style=\"padding-inline:.25em\"><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup></mtd><mtd style=\"padding-inline:.25em\"><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup><mo lspace=\"0.09em\" rspace=\"0.09em\">&#x02212;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo lspace=\"0.09em\" rspace=\"0.09em\">&#x0002B;</mo><mi>t</mi><mo stretchy=\"false\">&#x00029;</mo><msup><mi>e</mi><mi>t</mi></msup></mtd></mtr><mtr><mtd style=\"padding-inline:.25em\"><mo lspace=\"0.09em\" rspace=\"0.09em\">&#x02212;</mo><mn>4</mn><mi>t</mi><msup><mi>e</mi><mi>t</mi></msup></mtd><mtd style=\"padding-inline:.25em\"><mn>0</mn></mtd><mtd style=\"padding-inline:.25em\"><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo lspace=\"0.09em\" rspace=\"0.09em\">&#x0002B;</mo><mn>2</mn><mi>t</mi><mo stretchy=\"false\">&#x00029;</mo><msup><mi>e</mi><mi>t</mi></msup></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math></span></span>",
          "检验结果。代入 <math><mrow><mi>t</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math> 得 <math><mrow><mi>I</mi></mrow></math>。逐项求导后再令 <math><mrow><mi>t</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math>，三行分别为 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mo>&#x02212;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>0</mn><mo>&#x0002C;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>、<math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>2</mn><mo>&#x0002C;</mo><mn>0</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math> 和 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mo>&#x02212;</mo><mn>4</mn><mo>&#x0002C;</mo><mn>0</mn><mo>&#x0002C;</mo><mn>3</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>，恰好还原原矩阵 <math><mrow><mi>A</mi></mrow></math>。"
        ],
        "pts": 13,
        "review": 4,
        "key": "3–4",
        "sec": "解答题",
        "label": "五",
        "type": "解答",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页",
        "more": [
          "3-30"
        ]
      },
      {
        "topic": "小范数条件下的逆矩阵估计",
        "q": "设 <math><mrow><mi>A</mi><mo>&#x02208;</mo><msup><mi mathvariant=\"double-struck\">C</mi><mrow><mi>n</mi><mo>&#x000D7;</mo><mi>n</mi></mrow></msup></mrow></math>，<math><mrow><mo stretchy=\"false\">‖</mo><mi>A</mi><mo stretchy=\"false\">‖</mo></mrow></math> 是某一矩阵范数，若 <math><mrow><mo stretchy=\"false\">‖</mo><mi>A</mi><mo stretchy=\"false\">‖</mo><mo>&#x0003C;</mo><mn>1</mn></mrow></math>，证明 <math><mrow><mi>I</mi><mo>&#x02212;</mo><mi>A</mi></mrow></math> 可逆且 <math><mrow><mo stretchy=\"false\">‖</mo><mo stretchy=\"false\">&#x00028;</mo><mi>I</mi><mo>&#x02212;</mo><mi>A</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mo stretchy=\"false\">‖</mo><mo>&#x02264;</mo><mfrac><mrow><mo stretchy=\"false\">‖</mo><mi>I</mi><mo stretchy=\"false\">‖</mo></mrow><mrow><mn>1</mn><mo>&#x02212;</mo><mo stretchy=\"false\">‖</mo><mi>A</mi><mo stretchy=\"false\">‖</mo></mrow></mfrac></mrow></math>。",
        "a": "<math><mrow><mi>I</mi><mo>&#x02212;</mo><mi>A</mi></mrow></math> 可逆，且 <math><mrow><mo stretchy=\"false\">‖</mo><mo stretchy=\"false\">&#x00028;</mo><mi>I</mi><mo>&#x02212;</mo><mi>A</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mo stretchy=\"false\">‖</mo><mo>&#x02264;</mo><mfrac><mrow><mo stretchy=\"false\">‖</mo><mi>I</mi><mo stretchy=\"false\">‖</mo></mrow><mrow><mn>1</mn><mo>&#x02212;</mo><mo stretchy=\"false\">‖</mo><mi>A</mi><mo stretchy=\"false\">‖</mo></mrow></mfrac></mrow></math>。",
        "steps": [
          "先反证可逆性。若 <math><mrow><mi>I</mi><mo>&#x02212;</mo><mi>A</mi></mrow></math> 不可逆，就有非零向量 <math><mrow><mi>x</mi></mrow></math> 满足 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>I</mi><mo>&#x02212;</mo><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo><mi>x</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math>，等价于 <math><mrow><mi>A</mi><mi>x</mi><mo>&#x0003D;</mo><mi>x</mi></mrow></math>。",
          "题目只给了矩阵范数，可把向量方程变为矩阵方程。令 <math><mrow><mi>Y</mi><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>x</mi><mo>&#x0002C;</mo><mn>0</mn><mo>&#x0002C;</mo><mi>&#x02026;</mi><mo>&#x0002C;</mo><mn>0</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>，即以 <math><mrow><mi>x</mi></mrow></math> 为第一列、其余各列为零的方阵。于是 <math><mrow><mi>Y</mi><mo>&#x02260;</mo><mn>0</mn></mrow></math> 且 <math><mrow><mi>A</mi><mi>Y</mi><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mi>x</mi><mo>&#x0002C;</mo><mn>0</mn><mo>&#x0002C;</mo><mi>&#x02026;</mi><mo>&#x0002C;</mo><mn>0</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mi>Y</mi></mrow></math>。",
          "用矩阵范数的次乘性得到 <math><mrow><mo stretchy=\"false\">‖</mo><mi>Y</mi><mo stretchy=\"false\">‖</mo><mo>&#x0003D;</mo><mo stretchy=\"false\">‖</mo><mi>A</mi><mi>Y</mi><mo stretchy=\"false\">‖</mo><mo>&#x02264;</mo><mo stretchy=\"false\">‖</mo><mi>A</mi><mo stretchy=\"false\">‖</mo><mo stretchy=\"false\">‖</mo><mi>Y</mi><mo stretchy=\"false\">‖</mo></mrow></math>。因 <math><mrow><mo stretchy=\"false\">‖</mo><mi>Y</mi><mo stretchy=\"false\">‖</mo><mo>&#x0003E;</mo><mn>0</mn></mrow></math>，两边同除得到 <math><mrow><mn>1</mn><mo>&#x02264;</mo><mo stretchy=\"false\">‖</mo><mi>A</mi><mo stretchy=\"false\">‖</mo></mrow></math>，与条件矛盾。因此 <math><mrow><mi>I</mi><mo>&#x02212;</mo><mi>A</mi></mrow></math> 可逆。",
          "记 <math><mrow><mi>X</mi><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>I</mi><mo>&#x02212;</mo><mi>A</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup></mrow></math>，则 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>I</mi><mo>&#x02212;</mo><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo><mi>X</mi><mo>&#x0003D;</mo><mi>I</mi></mrow></math>，展开并移项得 <math><mrow><mi>X</mi><mo>&#x0003D;</mo><mi>I</mi><mo>&#x0002B;</mo><mi>A</mi><mi>X</mi></mrow></math>。先用三角不等式，再用次乘性，得到<br><math><mrow><mo stretchy=\"false\">‖</mo><mi>X</mi><mo stretchy=\"false\">‖</mo><mo>&#x02264;</mo><mo stretchy=\"false\">‖</mo><mi>I</mi><mo stretchy=\"false\">‖</mo><mo>&#x0002B;</mo><mo stretchy=\"false\">‖</mo><mi>A</mi><mi>X</mi><mo stretchy=\"false\">‖</mo><mo>&#x02264;</mo><mo stretchy=\"false\">‖</mo><mi>I</mi><mo stretchy=\"false\">‖</mo><mo>&#x0002B;</mo><mo stretchy=\"false\">‖</mo><mi>A</mi><mo stretchy=\"false\">‖</mo><mo stretchy=\"false\">‖</mo><mi>X</mi><mo stretchy=\"false\">‖</mo></mrow></math>。",
          "移项并提取公因子，有 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x02212;</mo><mo stretchy=\"false\">‖</mo><mi>A</mi><mo stretchy=\"false\">‖</mo><mo stretchy=\"false\">&#x00029;</mo><mo stretchy=\"false\">‖</mo><mi>X</mi><mo stretchy=\"false\">‖</mo><mo>&#x02264;</mo><mo stretchy=\"false\">‖</mo><mi>I</mi><mo stretchy=\"false\">‖</mo></mrow></math>。由于 <math><mrow><mn>1</mn><mo>&#x02212;</mo><mo stretchy=\"false\">‖</mo><mi>A</mi><mo stretchy=\"false\">‖</mo><mo>&#x0003E;</mo><mn>0</mn></mrow></math>，同除时不等号方向不变。代回 <math><mrow><mi>X</mi></mrow></math> 得 <math><mrow><mo stretchy=\"false\">‖</mo><mo stretchy=\"false\">&#x00028;</mo><mi>I</mi><mo>&#x02212;</mo><mi>A</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mo stretchy=\"false\">‖</mo><mo>&#x02264;</mo><mfrac><mrow><mo stretchy=\"false\">‖</mo><mi>I</mi><mo stretchy=\"false\">‖</mo></mrow><mrow><mn>1</mn><mo>&#x02212;</mo><mo stretchy=\"false\">‖</mo><mi>A</mi><mo stretchy=\"false\">‖</mo></mrow></mfrac></mrow></math>。",
          "这里保留分子 <math><mrow><mo stretchy=\"false\">‖</mo><mi>I</mi><mo stretchy=\"false\">‖</mo></mrow></math>。例如 Frobenius 范数下，单位矩阵有 <math><mrow><mi>n</mi></mrow></math> 个 1，其余为零，故 <math><mrow><msub><mrow><mo stretchy=\"false\">‖</mo><mi>I</mi><mo stretchy=\"false\">‖</mo></mrow><mi>F</mi></msub><mo>&#x0003D;</mo><msqrt><mrow><mspace height=\"0.68em\" width=\"0.06em\"></mspace><mi>n</mi><mspace width=\"0.11em\"></mspace></mrow></msqrt></mrow></math>，并不恒为 1。"
        ],
        "pts": 5,
        "review": 5,
        "key": "4–5",
        "sec": "解答题",
        "label": "六",
        "type": "解答",
        "cat": "Neumann 级数",
        "link": "6-5",
        "summary": "若 ‖C‖<1 则 I−C 可逆。遇到 A+B 时可先提取可逆因子，再对剩余项估计。",
        "ref": "历年卷分析 · 第 5 页",
        "more": [
          "4-19"
        ]
      }
    ],
    "note": "2025 年 1 月 2 日，第一学期期末 A 卷。判断每题 2 分，填空每题 4 分。 对照汇编第 133–157 页。"
  },
  {
    "id": "23s",
    "title": "2023 春 · 6 月 12 日",
    "src": "矩阵理论题目.zip · 2023春矩阵试题",
    "note": "试题原卷，解析按题面推导。",
    "items": [
      {
        "topic": "广义逆定义",
        "q": "减号逆 A⁻ 具有性质 A⁻AA⁻=A⁻。",
        "a": "错",
        "steps": [
          "减号逆只要求 AA⁻A=A。",
          "取 A=diag(1,0)，选 A⁻=I，满足定义。",
          "此时 A⁻AA⁻=A≠I，所述等式还需要第二个 Penrose 条件。"
        ],
        "sec": "一 判断题",
        "label": "1",
        "pts": 2,
        "page": "1",
        "type": "判断",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "线性空间公理",
        "q": "在 ℝ² 中用普通加法，定义数乘 k∘(a,b)ᵀ=(ka,0)ᵀ，构成线性空间。",
        "a": "错",
        "steps": [
          "数乘单位元必须满足 1∘x=x。",
          "取 x=(0,1)ᵀ，则 1∘x=(0,0)ᵀ。",
          "单位元公理不成立。"
        ],
        "sec": "一 判断题",
        "label": "2",
        "pts": 2,
        "page": "1",
        "type": "判断",
        "cat": "线性空间与子空间",
        "link": "7-2",
        "summary": "先核对运算和封闭性。并列各空间的基可求和的维数，两空间交的维数等于维数和减去和空间维数。",
        "ref": "期末复习考点清单 · 第 2 页"
      },
      {
        "topic": "线性判别",
        "q": "α 是 V 中固定非零向量，Tx=x+α 对所有 x∈V 成立，则 T 是线性变换。",
        "a": "错",
        "steps": [
          "线性变换须将零映到零。",
          "代入 x=0 得 T0=α。",
          "已知 α≠0，故平移不线性。"
        ],
        "sec": "一 判断题",
        "label": "3",
        "pts": 2,
        "page": "1",
        "type": "判断",
        "cat": "线性变换",
        "link": "2-4",
        "summary": "判线性可检验 T(sx+ty)=sT(x)+tT(y)。判断特征值 λ 能否出现，可改查 T−λI 是否有非零核。",
        "ref": "第二章 · 线性映射与线性变换 · 第 4 页"
      },
      {
        "topic": "幂零矩阵",
        "q": "三阶方阵 A≠0，Aᵏ=0，k&gt;1，则 A 不能相似对角化。",
        "a": "对",
        "steps": [
          "任一特征值满足 λᵏ=0。",
          "若可对角化，对角形只能为零阵。",
          "与零阵相似的只有零阵，与题设矛盾。"
        ],
        "sec": "一 判断题",
        "label": "4",
        "pts": 2,
        "page": "1",
        "type": "判断",
        "cat": "Jordan 形与相似",
        "link": "3-29",
        "summary": "同一根的代数重数看块阶数之和，几何重数看块数，最小多项式看最大块。全部块都为一阶才可对角化。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 29 页"
      },
      {
        "topic": "谱半径",
        "q": "方阵 A 的特征根 λ 和谱半径 ρ(A) 满足 ｜λ｜≤ρ(A)≤<span class=\"pnorm\">‖A‖<sub>1</sub></span>。",
        "a": "对",
        "steps": [
          "谱半径是最大特征值模。",
          "取特征向量 x，得 ｜λ｜<span class=\"pnorm\">‖x‖<sub>1</sub></span>=<span class=\"pnorm\">‖Ax‖<sub>1</sub></span>≤<span class=\"pnorm\">‖A‖<sub>1</sub></span><span class=\"pnorm\">‖x‖<sub>1</sub></span>。",
          "约去非零范数再取最大值。"
        ],
        "sec": "一 判断题",
        "label": "5",
        "pts": 2,
        "page": "1",
        "type": "判断",
        "cat": "谱半径",
        "link": "4-12",
        "summary": "谱半径等于特征值模的最大值，不超过任何次乘矩阵范数。对矩阵取 k 次幂，谱半径也取 k 次幂。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 12 页"
      },
      {
        "topic": "矩阵余弦",
        "q": "若矩阵 A 可逆，则 cos A 也可逆。",
        "a": "错",
        "steps": [
          "取 A=(π/2)I，它可逆。",
          "代入余弦幂级数得到 cos A=cos(π/2)I=0。",
          "零矩阵不可逆。"
        ],
        "sec": "一 判断题",
        "label": "6",
        "pts": 2,
        "page": "1",
        "type": "判断",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页"
      },
      {
        "topic": "矩阵欧拉公式",
        "q": "若 A 是 n 阶方阵，则 <math><mrow><msup><mi>e</mi><mrow><mi>i</mi><mi>A</mi></mrow></msup><mo>&#x0003D;</mo><mi>cos</mi><mi>A</mi><mo>&#x0002B;</mo><mi>i</mi><mi>sin</mi><mi>A</mi></mrow></math>。",
        "a": "对",
        "steps": [
          "展开指数幂级数，按奇偶次幂分组。",
          "偶次项系数含 i²ᵏ=(−1)ᵏ，和为 cos A。",
          "奇次项恰为 i sin A，绝对收敛允许分组。"
        ],
        "sec": "一 判断题",
        "label": "7",
        "pts": 2,
        "page": "1",
        "type": "判断",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页"
      },
      {
        "topic": "幂等矩阵",
        "q": "A∈ℂⁿˣⁿ 满足 A²=A，则 Aᴴ 和 I−A 均幂等。",
        "a": "对",
        "steps": [
          "对原等式取共轭转置得 (Aᴴ)²=Aᴴ。",
          "展开 (I−A)²=I−2A+A²。",
          "以 A 代 A² 得 I−A。"
        ],
        "sec": "一 判断题",
        "label": "8",
        "pts": 2,
        "page": "1",
        "type": "判断",
        "cat": "投影与幂等矩阵",
        "link": "3-22",
        "summary": "P²=P 表示沿核投影到像。若再有 Pᴴ=P，就是正交投影。特征值仅有 0、1，故秩等于迹。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 22 页"
      },
      {
        "topic": "Hermite 矩阵",
        "q": "n 阶 Hermite 矩阵 A 的特征根全为实数。",
        "a": "对",
        "steps": [
          "设 Ax=λx，x≠0。",
          "xᴴAx 的共轭为 xᴴAᴴx=xᴴAx。",
          "于是 λ=xᴴAx/(xᴴx) 为实数。"
        ],
        "sec": "一 判断题",
        "label": "9",
        "pts": 2,
        "page": "1",
        "type": "判断",
        "cat": "正规矩阵与谱定理",
        "link": "7-9",
        "summary": "复方阵正规当且仅当它可酉对角化。Hermite 阵特征值全实，正定时严格为正。一般方阵只能保证酉相似到上三角形。",
        "ref": "期末复习考点清单 · 第 9 页"
      },
      {
        "topic": "Householder 反射",
        "q": "Householder 矩阵的行列式等于 −1。",
        "a": "对",
        "steps": [
          "写成 H=I−2uuᴴ，<span class=\"pnorm\">‖u‖<sub>2</sub></span>=1。",
          "在 u 方向特征值为 −1，正交补上全为 1。",
          "特征值相乘得 −1。"
        ],
        "sec": "一 判断题",
        "label": "10",
        "pts": 2,
        "page": "1",
        "type": "判断",
        "cat": "反射变换",
        "link": "2-14",
        "summary": "H=I−2vvᴴ/(vᴴv) 在 v 方向取负，在正交补上不变。反射保持长度，构造时先使目标向量等长。",
        "ref": "第二章 · 线性映射与线性变换 · 第 14 页"
      },
      {
        "topic": "矩阵平方根",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>2</span></span>，求主平方根 √A。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1/2</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>√2</span></span>",
        "steps": [
          "左上二阶块为 I+N，N²=0。",
          "令其平方根为 I+cN，平方得到 2c=1。",
          "最后一维取正根 √2。"
        ],
        "sec": "二 填空题",
        "label": "1",
        "pts": 3,
        "page": "1",
        "type": "填空",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页"
      },
      {
        "topic": "解的唯一性",
        "q": "相容方程组 Ax=b 解唯一，当且仅当 A 是____矩阵。",
        "a": "列满秩",
        "steps": [
          "任一解为特解加齐次解。",
          "唯一等价于 N(A)={0}。",
          "由秩与零度之和等于列数可得结论。"
        ],
        "sec": "二 填空题",
        "label": "2",
        "pts": 3,
        "page": "1",
        "type": "填空",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "幂级数边界",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>-1</span><span>1</span><span>0</span><span>0</span><span>-1</span><span>1</span><span>0</span><span>0</span><span>-1</span></span>，判别 <math><mrow><msubsup><mo>&#x02211;</mo><mrow><mi>k</mi><mo>&#x0003D;</mo><mn>1</mn></mrow><mo>&#x0221E;</mo></msubsup><msup><mi>A</mi><mi>k</mi></msup><mo>&#x0002F;</mo><mi>k</mi></mrow></math> 收敛还是发散。",
        "a": "发散",
        "steps": [
          "写 A=−I+N。",
          "N 仅有 (1,2)、(2,3) 两处为 1，N² 仅有 (1,3) 元为 1，N³=0。二项展开得 Aᵏ=(−1)ᵏI+k(−1)ᵏ⁻¹N+[k(k−1)/2](−1)ᵏ⁻²N²。",
          "Aᵏ 的第 (1,2) 元为 k(−1)ᵏ⁻¹。",
          "除以 k 后通项仍不趋于零，所以发散。"
        ],
        "sec": "二 填空题",
        "label": "3",
        "pts": 3,
        "page": "1",
        "type": "填空",
        "cat": "矩阵幂与级数",
        "link": "6-8",
        "summary": "几何级数收敛等价于 ρ(A)<1。一般幂级数在收敛圆边界要考虑 Jordan 块带来的多项式因子，先检查通项。",
        "ref": "历年卷分析 · 第 8 页"
      },
      {
        "topic": "分块伪逆",
        "q": "A 是 n 阶可逆矩阵，求 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>A</span><span>0</span><span>0</span></span> 的伪逆。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>0</span><span>A⁻¹</span><span>0</span></span>",
        "steps": [
          "原变换将第二块映到第一块。",
          "逆向在第一块作用 A⁻¹，其余取零。",
          "两种顺序的积是 diag(I,0) 与 diag(0,I)，可核验四个 Penrose 方程。",
          "显式核验。记 M=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>T</span><span>0</span><span>0</span></span>，X=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>0</span><span>T⁻¹</span><span>0</span></span>，其中 T 取题中的 A。则 MX=diag(I,0)，XM=diag(0,I)，二者均为 Hermite 阵。",
          "再乘一次得 MXM=M，XMX=X。四式成立，故 M⁺=X。这也说明非零块需要转移到左下角。"
        ],
        "sec": "二 填空题",
        "label": "4",
        "pts": 3,
        "page": "1",
        "type": "填空",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "行盖尔圆",
        "q": "写出 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>7i</span><span>0</span><span>1</span><span>1</span><span>7</span><span>0</span><span>i</span><span>1</span><span>15</span></span> 的三个盖尔圆盘。",
        "a": "D(7i,1)，D(7,1)，D(15,2)",
        "steps": [
          "记 D(c,r) 为满足 |z−c|≤r 的闭圆盘。按行读对角元得到 7i、7、15。第一行的圆心为 (0,7)，另外两行的圆心在实轴上。",
          "第一行的半径为 |0|+|1|=1。第二行的半径为 |1|+|0|=1。第三行的半径为 |i|+|1|=2。",
          "分别代入定义，得 |z−7i|≤1，|z−7|≤1，|z−15|≤2。所有特征值都在这三个闭圆盘的并集中。<figure class=\"discs\"><figcaption>行盖尔圆盘 · 注意虚轴上的圆心</figcaption><svg viewBox=\"0 0 610 401\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　7i，半径 1。D₂　7，半径 1。D₃　15，半径 2\"><rect width=\"610\" height=\"401\" fill=\"#fbfdfd\"/><path d=\"M71.33 17 V376\" stroke=\"#dae6eb\"/><text x=\"71.33\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M128.0 17 V376\" stroke=\"#dae6eb\"/><text x=\"128.0\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M184.67 17 V376\" stroke=\"#dae6eb\"/><text x=\"184.67\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M241.33 17 V376\" stroke=\"#dae6eb\"/><text x=\"241.33\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M298.0 17 V376\" stroke=\"#dae6eb\"/><text x=\"298.0\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M354.67 17 V376\" stroke=\"#dae6eb\"/><text x=\"354.67\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">10</text><path d=\"M411.33 17 V376\" stroke=\"#dae6eb\"/><text x=\"411.33\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">12</text><path d=\"M468.0 17 V376\" stroke=\"#dae6eb\"/><text x=\"468.0\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">14</text><path d=\"M524.67 17 V376\" stroke=\"#dae6eb\"/><text x=\"524.67\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">16</text><path d=\"M32 342.17 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"348.17\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 285.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"291.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 228.83 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"234.83\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 172.17 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"178.17\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M32 115.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"121.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">6</text><path d=\"M32 58.83 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"64.83\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">8</text><path d=\"M31 285.5 H589 l-9 -4 m9 4 l-9 4 M71.33 376 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"275.5\">Re</text><text x=\"80.33\" y=\"22\">Im</text></g><circle cx=\"496.33\" cy=\"285.5\" r=\"56.67\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"496.33\" cy=\"285.5\" r=\"4\" fill=\"#a44c10\"/><text x=\"496.33\" y=\"216.82999999999998\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"71.33\" cy=\"87.17\" r=\"28.33\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"71.33\" cy=\"87.17\" r=\"4\" fill=\"#006d66\"/><text x=\"71.33\" y=\"46.84\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"269.67\" cy=\"285.5\" r=\"28.33\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"269.67\" cy=\"285.5\" r=\"4\" fill=\"#365ec0\"/><text x=\"269.67\" y=\"245.17000000000002\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><g class=\"eigmarks\"><path d=\"M66.12 82.56l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M263.41 279.75l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M489.81 277.85l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　7i，半径 1</span><span style=\"color:#365ec0\">D₂　7，半径 1</span><span style=\"color:#a44c10\">D₃　15，半径 2</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 0.028+6.951i，6.991−0.009i，14.981+0.058i。这些近似值仅用于核对图形。</p></details></figure>"
        ],
        "sec": "二 填空题",
        "label": "5",
        "pts": 3,
        "page": "1",
        "type": "填空",
        "cat": "盖尔圆盘",
        "link": "4-14",
        "summary": "复数对角元按实部、虚部确定圆心。半径是非对角项的模之和。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 14 页",
        "more": [
          "4-15"
        ]
      },
      {
        "topic": "张量积",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>a</span><span>1</span><span>0</span><span>b</span></span>，B=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>0</span><span>1</span><span>2</span></span>，求 det(A⊗B)。",
        "a": "16a²b²",
        "steps": [
          "张量积是分块上三角阵，对角块为 aB 与 bB。",
          "det B=4，所以两块行列式分别为 4a²、4b²。",
          "相乘即得。",
          "按 A 的分块写出 A⊗B=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>aB</span><span>B</span><span>0</span><span>bB</span></span>。这是分块上三角阵，故行列式等于 det(aB)det(bB)。",
          "B 是二阶阵且 det B=4，所以 det(aB)=4a²、det(bB)=4b²，乘积为 16a²b²。该推导在 a 或 b 为零时仍成立。"
        ],
        "review": 2,
        "sec": "二 填空题",
        "label": "6",
        "pts": 3,
        "page": "1",
        "type": "填空",
        "cat": "张量积",
        "link": "2-10",
        "summary": "把 A⊗B 看成第 (i,j) 块为 aᵢⱼB 的矩阵。三角化后，特征值按两组根两两相乘。讲义页用于复习分块行列式，张量积另作推导。",
        "ref": "第二章 · 线性映射与线性变换 · 第 10 页"
      },
      {
        "topic": "正交矩阵",
        "q": "对角矩阵为正交矩阵的充要条件是什么？",
        "a": "每个对角元均为 ±1",
        "steps": [
          "实正交矩阵满足 DᵀD=I。",
          "左边对角元为各元素的平方。",
          "逐项解 dⱼ²=1，反向也成立。"
        ],
        "sec": "二 填空题",
        "label": "7",
        "pts": 3,
        "page": "2",
        "type": "填空",
        "cat": "酉矩阵与正交矩阵",
        "link": "2-13",
        "summary": "酉矩阵满足 UᴴU=I，保持内积和长度，因而每个特征值的模都等于 1。实数情形将共轭转置改为转置。",
        "ref": "第二章 · 线性映射与线性变换 · 第 13 页"
      },
      {
        "topic": "Jordan 形",
        "q": "求 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>1</span><span>0</span><span>-1</span><span>2</span><span>0</span><span>-1</span><span>1</span><span>0</span></span> 的 Jordan 标准形。",
        "a": "diag(0,J₂(1))",
        "steps": [
          "求 det(λI−A)。利用第三列或第三行的零元按块展开，得 (λ)(λ²−2λ+1)=(λ)(λ−1)²。所以 1 为二重根，0 为单根。",
          "A−I=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>−1</span><span>1</span><span>0</span><span>−1</span><span>1</span><span>0</span><span>−1</span><span>1</span><span>−1</span></span>。依次做 R₁ ← R₁/(−1)，R₂ ← R₂ + R₁，R₃ ← R₃ + R₁，R₃ ↔ R₂，R₂ ← R₂/(−1)，行最简形为 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>−1</span><span>0</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span></span>。有两个主元，所以 dim N(A−I)=3−2=1。",
          "沿第三列展开得 λ(λ−1)²。",
          "A−I 的秩为 2，故根 1 的几何重数为 1。",
          "二重根只对应一个二阶块。",
          "因此根 1 的两个代数重数必须集中在同一个块中，根 0 对应一个一阶块。可取 J=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span></span>。直接核对 tr J=tr A=2。"
        ],
        "sec": "二 填空题",
        "label": "8",
        "pts": 3,
        "page": "2",
        "type": "填空",
        "cat": "Jordan 形与相似",
        "link": "3-29",
        "summary": "同一根的代数重数看块阶数之和，几何重数看块数，最小多项式看最大块。全部块都为一阶才可对角化。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 29 页"
      },
      {
        "topic": "对称阵谱范数",
        "q": "实对称矩阵 A 满足 A+I≠0，(A+I)(A+3I)=0，求 <span class=\"pnorm\">‖A‖<sub>2</sub></span>。",
        "a": "3",
        "steps": [
          "实对称阵可正交对角化。",
          "根只能为 −1 或 −3，若全为 −1 则 A=−I，矛盾。",
          "谱范数取最大模，等于 3。"
        ],
        "sec": "二 填空题",
        "label": "9",
        "pts": 3,
        "page": "2",
        "type": "填空",
        "cat": "范数与奇异值",
        "link": "7-12",
        "summary": "矩阵 1 范数取最大绝对列和，∞ 范数取最大绝对行和。2 范数取最大奇异值，F 范数取奇异值平方和的平方根。",
        "ref": "期末复习考点清单 · 第 12 页"
      },
      {
        "topic": "Smith 形",
        "q": "求 λ 矩阵 diag(λ²−1,(λ−1)²) 的 Smith 标准形。",
        "a": "diag(λ−1,(λ−1)²(λ+1))",
        "steps": [
          "一阶子式最大公因式为 λ−1。",
          "二阶行列式为 (λ−1)³(λ+1)。",
          "用二阶行列式因子除以一阶的即得第二个不变因子。"
        ],
        "sec": "二 填空题",
        "label": "10",
        "pts": 3,
        "page": "2",
        "type": "填空",
        "cat": "Smith 形与初等因子",
        "link": "6-4",
        "summary": "不变因子按整除关系排列，同一根的初等因子按次数升序靠右对齐。末个不变因子就是最小多项式。",
        "ref": "历年卷分析 · 第 4 页"
      },
      {
        "topic": "换基与核像",
        "q": "T 在基 α₁,α₂,α₃ 下的矩阵为 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>2</span><span>3</span><span>-1</span><span>0</span><span>3</span><span>2</span><span>1</span><span>5</span></span>。求在 β₁=α₁，β₂=α₁+α₂，β₃=α₁+α₂+α₃ 下的矩阵，并求核与值域。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>4</span><span>4</span><span>-3</span><span>-4</span><span>-6</span><span>2</span><span>3</span><span>8</span></span>，核为 {0}，值域为 ℝ³。",
        "steps": [
          "将 β 的 α 坐标按列排成 P=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>1</span><span>0</span><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span></span>。",
          "设 v 的新坐标是 y，则旧坐标为 Py。对 T(v) 按旧坐标算得 APy，按新坐标算得 PCy，所以 PC=AP。",
          "先算 AP=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>3</span><span>6</span><span>−1</span><span>−1</span><span>2</span><span>2</span><span>3</span><span>8</span></span>，三列依次是 A 的第 1 列、前两列之和与全部列之和。再由新旧坐标关系倒推得 P⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>−1</span><span>0</span><span>0</span><span>1</span><span>−1</span><span>0</span><span>0</span><span>1</span></span>。",
          "先算 AP，再左乘 P⁻¹，即第一行减第二行、第二行减第三行。",
          "代入得到 C=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>4</span><span>4</span><span>−3</span><span>−4</span><span>−6</span><span>2</span><span>3</span><span>8</span></span>。验算 PC=AP，且 tr C=tr A=6。",
          "沿 A 的第一行展开，det A=1×(−3)−2×(−5−6)+3×(−1)=16。故 rank A=3，由秩与零度定理 dim N(T)=3−3=0。",
          "det A=16≠0，变换既单射又满射。"
        ],
        "sec": "解答题",
        "label": "三",
        "pts": 10,
        "page": "2",
        "type": "解答",
        "cat": "坐标与换基",
        "link": "6-3",
        "summary": "把新基在旧基下的坐标按列排成 P。变换矩阵从旧基换到新基用 P⁻¹AP，像向量也必须换到同一组基下。",
        "ref": "历年卷分析 · 第 3 页"
      },
      {
        "topic": "简化 SVD",
        "q": "求 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span></span> 的简化奇异值分解。",
        "a": "A=(1,0,0)ᵀ√5 (2,1)/√5",
        "steps": [
          "A 是 3×2 矩阵。选阶数较小的 AᴴA=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>4</span><span>2</span><span>2</span><span>1</span></span>。它的迹为 5，行列式为 0。",
          "因此 det(λI−AᴴA)=λ²−5λ+0。解二次方程得 λ₁=5、λ₂=0。取非负平方根，σ₁=√5、σ₂=0，正奇异值共 1 个。",
          "当 λ=5 时，解 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>−1</span><span>2</span><span>2</span><span>−4</span></span> z=0，可取 z=(2,1)ᵀ。模长为 √5，故 v₁=(2,1)ᵀ/√5。",
          "当 λ=0 时，解 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>4</span><span>2</span><span>2</span><span>1</span></span> z=0，可取 z=(1,−2)ᵀ。模长为 √5，故 v₂=(1,−2)ᵀ/√5。",
          "由 u₁=Av₁/σ₁，先算 Av₁=(√5,0,0)ᵀ，再除以 √5 得 (1,0,0)ᵀ。",
          "为补齐 3 个正交单位向量，解 Aᴴz=0。将核的基正交单位化得 (0,1,0)ᵀ、(0,0,1)ᵀ。这些向量与前面由正奇异值求得的向量正交。",
          "将左奇异向量按编号排成 U 的列，右奇异向量按编号排成 V 的列。取 Σ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>√5</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>。逐列有 AV=UΣ，且 UᴴU=I、VᴴV=I，所以 A=UΣVᴴ。",
          "若只保留正奇异值，取 U、V 各自前 1 列，得简化分解 A=σ₁u₁v₁ᴴ。零空间的标准正交基可有不同选法。同一对左右奇异向量同时乘相同的单位复数不改变分解。"
        ],
        "sec": "解答题",
        "label": "四",
        "pts": 10,
        "page": "2",
        "type": "解答",
        "cat": "奇异值分解",
        "link": "7-10",
        "summary": "这里采用 A=UΣVᴴ。先对 AᴴA 求单位特征向量 v，再取 σ=√λ、u=Av/σ。只对正奇异值作除法，零空间另补基。",
        "ref": "期末复习考点清单 · 第 10 页"
      },
      {
        "topic": "最小范数最小二乘",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>2</span><span>3</span><span>2</span><span>4</span><span>6</span><span>-1</span><span>-2</span><span>-3</span></span>，β=(1,1,1)ᵀ。判断 Ax=β 是否相容并求最佳极小二乘解或极小范数解。",
        "a": "不相容，最优解 (1,2,3)ᵀ/42。",
        "steps": [
          "以下将右端向量 β 记为 b。先对系数矩阵作初等行变换。R₂ ← R₂ − 2R₁，R₃ ← R₃ + R₁。行最简形为 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>2</span><span>3</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>，主元在第 1 列，所以 rank A=1。",
          "选原矩阵主元列得到 F=(1,2,−1)ᵀ。行最简形的非零行构成 G=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>2</span><span>3</span></span>。G 的各列给出原列在 F 下的坐标，故 A=FG，且 F 列满秩、G 行满秩。",
          "写成 A=uvᵀ，u=(1,2,−1)ᵀ，v=(1,2,3)ᵀ。uᵀu=6，vᵀv=14，uᵀb=2。所以 A⁺=vuᵀ/(6×14)=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>2</span><span>−1</span><span>2</span><span>4</span><span>−2</span><span>3</span><span>6</span><span>−3</span></span>/84。",
          "先将 b 投影到列空间。y=F⁺b=1/3，Fy=(1/3,2/3,−1/3)ᵀ。它与 b=(1,1,1)ᵀ 不同，故原方程不相容。",
          "最小二乘解满足正规方程 AᵀAx=Aᵀb，即 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>6</span><span>12</span><span>18</span><span>12</span><span>24</span><span>36</span><span>18</span><span>36</span><span>54</span></span> x=(2,4,6)ᵀ。这等价于要求 Ax=Fy，也就是 Gx=y。",
          "求解 Gx=y 时令 x=Gᵀw，这样 x 与 N(G) 正交。代入得 GGᵀw=y，解得 w=1/42。于是 x₀=Gᵀw=A⁺b=(1/42,1/21,1/14)ᵀ。",
          "验算 Ax₀=(1/3,2/3,−1/3)ᵀ。残差 b−Ax₀=(2/3,1/3,4/3)ᵀ，左乘 Aᵀ 得零，确为最小二乘解。任意其他解都可写成 x₀+h，其中 h∈N(A)=N(G)。于是 <span class=\"pnorm\">‖x₀+h‖<sub>2</sub></span>²=<span class=\"pnorm\">‖x₀‖<sub>2</sub></span>²+<span class=\"pnorm\">‖h‖<sub>2</sub></span>²，故仅 h=0 时范数最小。"
        ],
        "sec": "解答题",
        "label": "五",
        "pts": 12,
        "page": "2",
        "type": "解答",
        "cat": "最小二乘",
        "link": "6-9",
        "summary": "先看 AA⁺b 是否等于 b。A⁺b 始终满足正规方程，并在所有最小二乘解中长度最小。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "矩阵指数",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>0</span><span>0</span><span>1</span><span>1</span><span>1</span><span>1</span><span>-1</span><span>3</span></span>，求实数 t 对应的 <math><mrow><msup><mi>e</mi><mrow><mi>t</mi><mi>A</mi></mrow></msup></mrow></math>。",
        "a": "<math><mrow><msup><mi>e</mi><mrow><mi>t</mi><mi>A</mi></mrow></msup><mo>&#x0003D;</mo><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup></mrow></math><span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>t</span><span>1−t</span><span>t</span><span>t</span><span>−t</span><span>1+t</span></span>",
        "steps": [
          "先求特征值。沿第一行展开行列式，<br><math><mrow><mo movablelimits=\"true\">det</mo><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mi>I</mi><mo>&#x02212;</mo><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo>&#x02212;</mo><mn>2</mn><mo stretchy=\"false\">&#x00029;</mo><mo stretchy=\"false\">[</mo><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo>&#x02212;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo>&#x02212;</mo><mn>3</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002B;</mo><mn>1</mn><mo stretchy=\"false\">]</mo></mrow></math><br><math><mrow><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo>&#x02212;</mo><mn>2</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mn>3</mn></msup></mrow></math>。所以唯一的特征值是 2，代数重数为 3。",
          "检查能否对角化。令<br><math><mrow><mi>N</mi><mo>&#x0003D;</mo><mi>A</mi><mo>&#x02212;</mo><mn>2</mn><mi>I</mi><mo>&#x0003D;</mo></mrow></math><span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>0</span><span>0</span><span>1</span><span>−1</span><span>1</span><span>1</span><span>−1</span><span>1</span></span>。<br>后两行相同且非零，所以 <math><mrow><mrow><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">k</mi></mrow><mo stretchy=\"false\">&#x00028;</mo><mi>N</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mn>1</mn></mrow></math>，特征空间的维数只有 <math><mrow><mn>3</mn><mo>&#x02212;</mo><mn>1</mn><mo>&#x0003D;</mo><mn>2</mn></mrow></math>。缺少第三个线性无关的特征向量，不能直接把 A 换成 <math><mrow><mn>2</mn><mi>I</mi></mrow></math>。",
          "计算 <math><mrow><msup><mi>N</mi><mn>2</mn></msup></mrow></math>。记 N 的三行为 <math><mrow><msub><mi>r</mi><mn>1</mn></msub><mo>&#x0002C;</mo><msub><mi>r</mi><mn>2</mn></msub><mo>&#x0002C;</mo><msub><mi>r</mi><mn>3</mn></msub></mrow></math>。乘积的第一行是零，第二、三行都是 <math><mrow><msub><mi>r</mi><mn>1</mn></msub><mo>&#x02212;</mo><msub><mi>r</mi><mn>2</mn></msub><mo>&#x0002B;</mo><msub><mi>r</mi><mn>3</mn></msub><mo>&#x0003D;</mo><mn>0</mn></mrow></math>。因此 <math><mrow><msup><mi>N</mi><mn>2</mn></msup><mo>&#x0003D;</mo><mn>0</mn></mrow></math>，但 <math><mrow><mi>N</mi><mo>&#x02260;</mo><mn>0</mn></mrow></math>。",
          "因为 <math><mrow><mn>2</mn><mi>I</mi></mrow></math> 与 N 可交换，所以<br><math><mrow><msup><mi>e</mi><mrow><mi>t</mi><mi>A</mi></mrow></msup><mo>&#x0003D;</mo><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi><mi>I</mi></mrow></msup><msup><mi>e</mi><mrow><mi>t</mi><mi>N</mi></mrow></msup><mo>&#x0003D;</mo><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup><msup><mi>e</mi><mrow><mi>t</mi><mi>N</mi></mrow></msup></mrow></math>。<br>展开第二个指数，<br><math><mrow><msup><mi>e</mi><mrow><mi>t</mi><mi>N</mi></mrow></msup><mo>&#x0003D;</mo><mi>I</mi><mo>&#x0002B;</mo><mi>t</mi><mi>N</mi><mo>&#x0002B;</mo><mfrac><mrow><msup><mi>t</mi><mn>2</mn></msup></mrow><mrow><mn>2</mn><mo>&#x00021;</mo></mrow></mfrac><msup><mi>N</mi><mn>2</mn></msup><mo>&#x0002B;</mo><mo>&#x022EF;</mo><mo>&#x0003D;</mo><mi>I</mi><mo>&#x0002B;</mo><mi>t</mi><mi>N</mi></mrow></math>。<br>从二次项起各项都为零，一次项 tN 要保留。",
          "把 tN 加到单位阵上。对角元依次为 1、1−t、1+t，非对角元直接取自 tN。代回得<br><math><mrow><msup><mi>e</mi><mrow><mi>t</mi><mi>A</mi></mrow></msup><mo>&#x0003D;</mo><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup></mrow></math><span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>t</span><span>1−t</span><span>t</span><span>t</span><span>−t</span><span>1+t</span></span>。",
          "验算。令 <math><mrow><mi>F</mi><mo stretchy=\"false\">&#x00028;</mo><mi>t</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup><mo stretchy=\"false\">&#x00028;</mo><mi>I</mi><mo>&#x0002B;</mo><mi>t</mi><mi>N</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math>，则 <math><mrow><mi>F</mi><mo stretchy=\"false\">&#x00028;</mo><mn>0</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mi>I</mi></mrow></math>，且 <math><mrow><msup><mi>F</mi><mi>&#x02032;</mi></msup><mo stretchy=\"false\">&#x00028;</mo><mn>0</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mn>2</mn><mi>I</mi><mo>&#x0002B;</mo><mi>N</mi><mo>&#x0003D;</mo><mi>A</mi></mrow></math>。如果只写 <math><mrow><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup><mi>I</mi></mrow></math>，在零点求导就只得到 <math><mrow><mn>2</mn><mi>I</mi></mrow></math>，漏掉了 N。"
        ],
        "sec": "解答题",
        "label": "六",
        "pts": 12,
        "page": "2",
        "type": "解答",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页"
      },
      {
        "topic": "可逆扰动",
        "q": "A 可逆，若某矩阵范数满足 ‖B‖&lt;1/‖A⁻¹‖，证明 A+B 可逆。",
        "a": "A+B 可逆。",
        "steps": [
          "证明　反设 <math><mrow><mi>A</mi><mo>&#x0002B;</mo><mi>B</mi></mrow></math> 不可逆。由于 <math><mrow><mi>A</mi><mo>&#x0002B;</mo><mi>B</mi></mrow></math> 是方阵，齐次方程组 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mo>&#x0002B;</mo><mi>B</mi><mo stretchy=\"false\">&#x00029;</mo><mi>x</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math> 有非零解。取其中一个解 <math><mrow><mi>x</mi><mo>&#x02260;</mo><mn>0</mn></mrow></math>，则<br><math><mrow><mi>A</mi><mi>x</mi><mo>&#x0002B;</mo><mi>B</mi><mi>x</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math>。",
          "由 <math><mrow><mi>A</mi></mrow></math> 可逆，在等式两边左乘 <math><mrow><msup><mi>A</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup></mrow></math>，得<br><math><mrow><mi>x</mi><mo>&#x0002B;</mo><msup><mi>A</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mi>B</mi><mi>x</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math>，即 <math><mrow><msup><mi>A</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mi>B</mi><mi>x</mi><mo>&#x0003D;</mo><mo>&#x02212;</mo><mi>x</mi></mrow></math>。<br>因为 <math><mrow><mi>x</mi><mo>&#x02260;</mo><mn>0</mn></mrow></math>，所以 <math><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></math> 是 <math><mrow><msup><mi>A</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mi>B</mi></mrow></math> 的一个特征值。由谱半径的定义，<br><math><mrow><mi>&#x003C1;</mi><mo stretchy=\"false\">&#x00028;</mo><msup><mi>A</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mi>B</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x02265;</mo><mo stretchy=\"false\">&#x0007C;</mo><mo>&#x02212;</mo><mn>1</mn><mo stretchy=\"false\">&#x0007C;</mo><mo>&#x0003D;</mo><mn>1</mn></mrow></math>。",
          "另一方面，由谱半径不超过矩阵范数、矩阵范数的次乘性及已知条件，得<br><math><mrow><mi>&#x003C1;</mi><mo stretchy=\"false\">&#x00028;</mo><msup><mi>A</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mi>B</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x02264;</mo><mo fence=\"false\" stretchy=\"false\">&#x02016;</mo><msup><mi>A</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mi>B</mi><mo fence=\"false\" stretchy=\"false\">&#x02016;</mo></mrow></math><br><math><mrow><mspace width=\"2em\" /><mo>&#x02264;</mo><mo fence=\"false\" stretchy=\"false\">&#x02016;</mo><msup><mi>A</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mo fence=\"false\" stretchy=\"false\">&#x02016;</mo><mspace width=\"0.167em\" /><mo fence=\"false\" stretchy=\"false\">&#x02016;</mo><mi>B</mi><mo fence=\"false\" stretchy=\"false\">&#x02016;</mo></mrow></math><br><math><mrow><mspace width=\"2em\" /><mo>&#x0003C;</mo><mo fence=\"false\" stretchy=\"false\">&#x02016;</mo><msup><mi>A</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mo fence=\"false\" stretchy=\"false\">&#x02016;</mo><mo>&#x000B7;</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mo fence=\"false\" stretchy=\"false\">&#x02016;</mo><msup><mi>A</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mo fence=\"false\" stretchy=\"false\">&#x02016;</mo></mrow></mfrac><mo>&#x0003D;</mo><mn>1</mn></mrow></math>。",
          "这与 <math><mrow><mi>&#x003C1;</mi><mo stretchy=\"false\">&#x00028;</mo><msup><mi>A</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mi>B</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x02265;</mo><mn>1</mn></mrow></math> 矛盾。因此 <math><mrow><mi>A</mi><mo>&#x0002B;</mo><mi>B</mi></mrow></math> 可逆。证毕。<details><summary>另一种证法 · 用 Neumann 级数构造逆矩阵</summary><p>把 A 提到左边，令 X=−A⁻¹B，则 A+B=A(I−X)。只需找出 I−X 的双侧逆。</p><p>次乘性给出 ‖X‖≤‖A⁻¹‖‖B‖&lt;1。对 k≥1，‖Xᵏ‖≤‖X‖ᵏ，故由标量几何级数比较，部分和 Sₘ=I+X+⋯+Xᵐ 收敛到某个 S。</p><p>左右两边分别乘 I−X，中间各项抵消，(I−X)Sₘ=Sₘ(I−X)=I−Xᵐ⁺¹。由于 ‖Xᵐ⁺¹‖≤‖X‖ᵐ⁺¹→0，取极限得 (I−X)S=S(I−X)=I。</p><p>于是 A+B 可逆，且 (A+B)⁻¹=S A⁻¹。注意求积的逆时要反序。</p></details>"
        ],
        "sec": "解答题",
        "label": "七",
        "pts": 6,
        "page": "2",
        "type": "解答",
        "cat": "Neumann 级数",
        "link": "4-12",
        "summary": "谱半径等于所有特征值的模的最大值。对任意满足次乘性的矩阵范数，都有 ρ(C) ≤ ‖C‖。若 ‖C‖ &lt; 1，则 −1 不可能是 C 的特征值，因而 I+C 可逆。",
        "ref": "历年卷分析 · 第 5 页",
        "more": [
          "4-19",
          "6-5"
        ]
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "21d",
    "title": "2021–2022 · 矩阵论",
    "src": "往年题.zip · 2021年试题及答案",
    "note": "卷首印 2021.01.13，与学年冲突，按卷名和学年列出。沿用原稿跳号。 对照汇编第 104–110 页。 汇编标为 2021.01.13，保留旧卷标年。",
    "items": [
      {
        "topic": "Jordan 块和因子",
        "q": "A 与 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>2</span></span> 相似，求最小多项式、不变因子和初等因子。",
        "a": "m=(λ−1)²(λ−2)，不变因子 1,1,m，初等因子 (λ−1)²、λ−2。",
        "steps": [
          "前两维为二阶 Jordan 块。",
          "右下角是正 2，对应因子为 λ−2，原解误写成 λ+2。",
          "两因子互素，其乘积是最小多项式。",
          "根 1 有一个二阶块，所以特征因子为 (λ−1)²。根 2 是单根，给 λ−2。两因子没有公因子，排列时均放在最后一列，前两列补 1。",
          "检验可令 λ=2。因为 2 是特征值，最小多项式在 2 处必须为零，因此含 λ+2 的旧答案不能成立。"
        ],
        "sec": "一 填空题",
        "label": "1",
        "pts": 6,
        "page": "1",
        "type": "填空",
        "cat": "Smith 形与初等因子",
        "link": "6-4",
        "summary": "不变因子按整除关系排列，同一根的初等因子按次数升序靠右对齐。末个不变因子就是最小多项式。",
        "ref": "历年卷分析 · 第 4 页"
      },
      {
        "topic": "Jordan 形",
        "q": "三阶 A≠3I，A²−6A+9I=0，求 Jordan 形。",
        "a": "diag(3,J₂(3))",
        "steps": [
          "N=A−3I 非零且 N²=0。",
          "最大块为二阶。",
          "唯一的三阶分拆为 2+1。",
          "因此两个块对应同一特征值 3，拼成 J=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>3</span><span>1</span><span>0</span><span>0</span><span>3</span><span>0</span><span>0</span><span>0</span><span>3</span></span>。核对 J−3I≠0 而 (J−3I)²=0。"
        ],
        "sec": "一 填空题",
        "label": "2",
        "pts": 2,
        "page": "1",
        "type": "填空",
        "cat": "Jordan 形与相似",
        "link": "3-29",
        "summary": "同一根的代数重数看块阶数之和，几何重数看块数，最小多项式看最大块。全部块都为一阶才可对角化。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 29 页"
      },
      {
        "topic": "外积特征式",
        "q": "A=(a₁,…,aₙ)ᵀ，B=(b₁,…,bₙ)，求 AB 的特征多项式。",
        "a": "λⁿ⁻¹(λ−∑aⱼbⱼ)",
        "steps": [
          "秩至多为 1，零根代数重数至少 n−1。",
          "所有特征值之和等于迹 BA。",
          "最后一根就是 BA，允许也为 0。",
          "也可在 λ≠0 时用分块行列式，det(λI−AB)=λⁿdet(I−AB/λ)=λⁿ(1−BA/λ)。标量 BA=∑bⱼaⱼ，化简后是多项式恒等式，故在 λ=0 处也成立。"
        ],
        "sec": "一 填空题",
        "label": "3",
        "pts": 2,
        "page": "1",
        "type": "填空",
        "cat": "特征值与秩",
        "link": "2-10",
        "summary": "相似变换保持特征多项式。外积秩至多为 1，AB 和 BA 的非零根按重数一致，若同阶则特征多项式相同。",
        "ref": "第二章 · 线性映射与线性变换 · 第 10 页"
      },
      {
        "topic": "正交列与伪逆",
        "q": "若 A 各列正交且模长为 1，求 A⁺−Aᴴ。另设 A、B 都是酉矩阵，求 diag(A,B)⁺。",
        "a": "0，diag(Aᴴ,Bᴴ)",
        "steps": [
          "列标准正交时 AᴴA=I，列满秩公式给 A⁺=Aᴴ。",
          "分块酉矩阵仍酉。",
          "其伪逆等于共轭转置。"
        ],
        "sec": "一 填空题",
        "label": "4",
        "pts": 4,
        "page": "1",
        "type": "填空",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "范数与谱半径",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>2</span><span>1</span></span>，Tx=Ax，x=(1,1)ᵀ，y=(2,2)ᵀ。求 <span class=\"pnorm\">‖A‖<sub>2</sub></span>、Tx 与 Ty 的欧氏距离、ρ(A⁵)。",
        "a": "1+√2，√10，1",
        "steps": [
          "AᵀA 的最大根为 3+2√2，开方即得。",
          "A(x−y)=(−1,−3)ᵀ。",
          "A 的对角元全为 1，五次幂仍全为 1。",
          "计算 AᵀA=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>5</span><span>2</span><span>2</span><span>1</span></span>。特征方程为 (λ−5)(λ−1)−4=λ²−6λ+1=0，解得 3±2√2。",
          "较大的根 3+2√2=(1+√2)²，所以 <span class=\"pnorm\">‖A‖<sub>2</sub></span>=1+√2。变换前距离为 √(1²+1²)=√2。变换后 Tx=(1,3)ᵀ、Ty=(2,6)ᵀ，距离为 √(1²+3²)=√10。"
        ],
        "sec": "一 填空题",
        "label": "5",
        "pts": 6,
        "page": "1",
        "type": "填空",
        "cat": "谱半径",
        "link": "4-12",
        "summary": "谱半径等于特征值模的最大值，不超过任何次乘矩阵范数。对矩阵取 k 次幂，谱半径也取 k 次幂。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 12 页"
      },
      {
        "topic": "反对称阵的指数",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>-1</span><span>1</span><span>0</span></span>，求 (exp A)ᴴexp A。",
        "a": "I",
        "steps": [
          "Aᴴ=−A。",
          "指数与共轭转置可交换。",
          "exp(−A)exp(A)=I。"
        ],
        "sec": "一 填空题",
        "label": "6",
        "pts": 2,
        "page": "1",
        "type": "填空",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页"
      },
      {
        "topic": "Penrose 方程",
        "q": "依次写出定义 X=A⁺ 的四个 Moore–Penrose 方程。",
        "a": "AXA=A，XAX=X，(AX)ᴴ=AX，(XA)ᴴ=XA。",
        "steps": [
          "第一式确保 AX 在 A 的像上恒等。",
          "第二式为对应的反向条件。",
          "后两式要求两种乘积都是 Hermite 阵，四式唯一确定伪逆。"
        ],
        "sec": "一 填空题",
        "label": "7",
        "pts": 2,
        "page": "2",
        "type": "填空",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "指数行列式",
        "q": "三阶 A 的特征值为 0,1,−1，求 det(exp A)。",
        "a": "1",
        "steps": [
          "指数特征值为 1,e,e⁻¹。",
          "三者相乘即 1。",
          "也可用 exp(tr A) 验算。"
        ],
        "sec": "一 填空题",
        "label": "8",
        "pts": 2,
        "page": "2",
        "type": "填空",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页"
      },
      {
        "topic": "相容性与通解",
        "q": "填出 Ax=b 相容的充要条件及通解。",
        "a": "AA⁺b=b，x=A⁺b+(I−A⁺A)y，y 任意。",
        "steps": [
          "AA⁺ 投影到列空间。",
          "相容即 b 在此空间中。",
          "特解 A⁺b 加上核投影生成的全部齐次解就是通解。",
          "若 b=Ax₀，则 AA⁺b=AA⁺Ax₀=Ax₀=b。反之，若 AA⁺b=b，取 x₀=A⁺b 即得特解。",
          "任意 y 满足 A(I−A⁺A)y=0。反过来对任意齐次解 h，有 (I−A⁺A)h=h，所以此形式正好给出全部齐次解。特解加上它们即为通解。"
        ],
        "sec": "一 填空题",
        "label": "9",
        "pts": 4,
        "page": "2",
        "type": "填空",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "和与交的基",
        "q": "W₁ 由 α₁=(1,2,1,0)ᵀ、α₂=(−1,1,1,1)ᵀ 张成，W₂ 由 β₁=(2,−1,0,1)ᵀ、β₂=(1,−1,3,7)ᵀ 张成。求和与交。",
        "a": "和为 span{α₁,α₂,β₁}，交为 span{(−5,2,3,4)ᵀ}。",
        "steps": [
          "合并四个列向量，得 C=(α₁,α₂,β₁,β₂)=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>−1</span><span>2</span><span>1</span><span>2</span><span>1</span><span>−1</span><span>−1</span><span>1</span><span>1</span><span>0</span><span>3</span><span>0</span><span>1</span><span>1</span><span>7</span></span>。",
          "依次作 R₂ ← R₂ − 2R₁，R₃ ← R₃ − R₁，R₂ ← R₂/(3)，R₁ ← R₁ + R₂，R₃ ← R₃ − 2R₂，R₄ ← R₄ − R₂，R₃ ← R₃/(4/3)，R₁ ← R₁ − 1/3R₃，R₂ ← R₂ + 5/3R₃，R₄ ← R₄ − 8/3R₃。得到行最简形 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>0</span><span>−1</span><span>0</span><span>1</span><span>0</span><span>4</span><span>0</span><span>0</span><span>1</span><span>3</span><span>0</span><span>0</span><span>0</span><span>0</span></span>。非零行数为 3，对应主元列编号为 1、2、3。",
          "并列消元得 β₂=−α₁+4α₂+3β₁，前三列独立。",
          "两空间各为二维，故交为一维。",
          "取 −α₁+4α₂=β₂−3β₁ 即得公共基向量。",
          "把公共向量分两种方式写出，得 −α₁+4α₂=(−5,2,3,4)ᵀ=β₂−3β₁。它非零且交空间是一维，所以一个向量就足够构成基。"
        ],
        "sec": "二 计算题",
        "label": "1",
        "pts": 8,
        "page": "2",
        "type": "解答",
        "cat": "线性空间与子空间",
        "link": "7-2",
        "summary": "先核对运算和封闭性。并列各空间的基可求和的维数，两空间交的维数等于维数和减去和空间维数。",
        "ref": "期末复习考点清单 · 第 2 页"
      },
      {
        "topic": "值域正交补",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>2</span><span>1</span><span>-1</span><span>1</span><span>-3</span><span>1</span><span>1</span><span>-1</span><span>0</span><span>1</span></span> ᵀ，求 R(A)⊥。",
        "a": "span{(0,1,1,0,0)ᵀ,(−1,1,0,1,0)ᵀ,(4,−5,0,0,1)ᵀ}",
        "steps": [
          "x 与 A 的每一列正交的条件是 Aᵀx=0。系数矩阵 Aᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>2</span><span>1</span><span>−1</span><span>1</span><span>−3</span><span>1</span><span>1</span><span>−1</span><span>0</span><span>1</span></span>。",
          "依次作 R₁ ← R₁/(2)，R₂ ← R₂ − R₁，R₂ ← R₂/(1/2)，R₁ ← R₁ − 1/2R₂。得到行最简形 <span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>1</span><span>0</span><span>0</span><span>1</span><span>−4</span><span>0</span><span>1</span><span>−1</span><span>−1</span><span>5</span></span>。非零行数为 2，对应主元列编号为 1、2。",
          "求解 Aᵀx=0。",
          "消去前两元得到 x₁=−x₄+4x₅，x₂=x₃+x₄−5x₅。",
          "让三个自由变量依次取标准单位向量即可。"
        ],
        "sec": "二 计算题",
        "label": "2",
        "pts": 8,
        "page": "3",
        "type": "解答",
        "cat": "内积与正交化",
        "link": "6-10",
        "summary": "先写题目规定的内积。求正交补要逐个令内积为零，正交化要先减投影再单位化。",
        "ref": "历年卷分析 · 第 10 页"
      },
      {
        "topic": "八阶 Smith 形",
        "q": "复八阶 λI−A 等价于 diag(λ²+1,1,λ²−2,1,λ²,λ,λ+1,1)。求初等因子、不变因子、Smith 形、Jordan 形及最小多项式。",
        "a": "J=diag(i,−i,√2,−√2,J₂(0),0,−1)。m=(λ²+1)(λ²−2)λ²(λ+1)。",
        "steps": [
          "分解得到 λ−i、λ+i、λ−√2、λ+√2、λ²、λ、λ+1。",
          "仅根 0 有两个块，将 λ 留给倒数第二项。",
          "Smith 形的对角线即不变因子，为六个 1、λ、m。",
          "同根因子按次数递增并右对齐。根 0 有两项 λ、λ²，放在第 7、8 列。根 i、−i、√2、−√2、−1 各只有一项，均放在第 8 列。",
          "逐列相乘得 d₁=⋯=d₆=1，d₇=λ，d₈=λ²(λ²+1)(λ²−2)(λ+1)。Smith 形是 diag(1,1,1,1,1,1,λ,d₈)，且 d₈ 是最小多项式。",
          "每个一次因子给一个一阶块，λ² 给 J₂(0)。总阶数为 6+2=8，且 d₇d₈ 的次数也为 8，可相互核对。"
        ],
        "sec": "二 计算题",
        "label": "3",
        "pts": 8,
        "page": "3",
        "type": "解答",
        "cat": "Smith 形与初等因子",
        "link": "6-4",
        "summary": "不变因子按整除关系排列，同一根的初等因子按次数升序靠右对齐。末个不变因子就是最小多项式。",
        "ref": "历年卷分析 · 第 4 页"
      },
      {
        "topic": "盖尔圆隔离",
        "q": "用盖尔圆隔离 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span><span>9</span><span>1.3</span><span>-2</span><span>1</span><span>0</span><span>15</span><span>1.4</span><span>0</span><span>-1</span><span>0</span><span>4</span></span> 的特征值，画图表示。",
        "a": "D=diag(1.8,1,1,1)，画 DAD⁻¹ 对应圆，圆心 1,9,15,4，半径 1.8,3.3+5/9,1.4+5/9,1。",
        "steps": [
          "按行得圆心 1、9、15、4，半径分别为 1、1+1.3+2=4.3、1+1.4=2.4、1。第二盘与第三盘的圆心距为 6，而 4.3+2.4=6.7，两盘重叠。第二盘与第四盘也重叠。<figure class=\"discs\"><figcaption>变换前 · 有圆盘接触或重叠</figcaption><svg viewBox=\"0 0 610 354\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　1，半径 1。D₂　9，半径 4.3。D₃　15，半径 2.4。D₄　4，半径 1\"><rect width=\"610\" height=\"354\" fill=\"#fbfdfd\"/><path d=\"M16.16 17 V329\" stroke=\"#dae6eb\"/><text x=\"16.16\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−2</text><path d=\"M69.84 17 V329\" stroke=\"#dae6eb\"/><text x=\"69.84\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M123.53 17 V329\" stroke=\"#dae6eb\"/><text x=\"123.53\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M177.21 17 V329\" stroke=\"#dae6eb\"/><text x=\"177.21\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M230.89 17 V329\" stroke=\"#dae6eb\"/><text x=\"230.89\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M284.58 17 V329\" stroke=\"#dae6eb\"/><text x=\"284.58\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M338.26 17 V329\" stroke=\"#dae6eb\"/><text x=\"338.26\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">10</text><path d=\"M391.95 17 V329\" stroke=\"#dae6eb\"/><text x=\"391.95\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">12</text><path d=\"M445.63 17 V329\" stroke=\"#dae6eb\"/><text x=\"445.63\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">14</text><path d=\"M499.32 17 V329\" stroke=\"#dae6eb\"/><text x=\"499.32\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">16</text><path d=\"M553.0 17 V329\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">18</text><path d=\"M32 284.37 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"290.37\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−4</text><path d=\"M32 230.68 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"236.68\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 177.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"183.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 123.32 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"129.32\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 69.63 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"75.63\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M31 177.0 H589 l-9 -4 m9 4 l-9 4 M69.84 329 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"167.0\">Re</text><text x=\"78.84\" y=\"22\">Im</text></g><circle cx=\"311.42\" cy=\"177.0\" r=\"115.42\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"311.42\" cy=\"177.0\" r=\"4\" fill=\"#365ec0\"/><text x=\"311.42\" y=\"49.58\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"472.47\" cy=\"177.0\" r=\"64.42\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"472.47\" cy=\"177.0\" r=\"4\" fill=\"#a44c10\"/><text x=\"472.47\" y=\"100.58\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"96.68\" cy=\"177.0\" r=\"26.84\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"96.68\" cy=\"177.0\" r=\"4\" fill=\"#006d66\"/><text x=\"96.68\" y=\"138.16\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"177.21\" cy=\"177.0\" r=\"26.84\" fill=\"#814298\" fill-opacity=\".11\" stroke=\"#814298\" stroke-width=\"2.6\"/><circle cx=\"177.21\" cy=\"177.0\" r=\"4\" fill=\"#814298\"/><text x=\"177.21\" y=\"138.16\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#814298\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₄</text><g class=\"eigmarks\"><path d=\"M87.41 171.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M161.07 171.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M319.18 171.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M466.13 171.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　1，半径 1</span><span style=\"color:#365ec0\">D₂　9，半径 4.3</span><span style=\"color:#a44c10\">D₃　15，半径 2.4</span><span style=\"color:#814298\">D₄　4，半径 1</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 0.878，3.622，9.513，14.987。这些近似值仅用于核对图形。</p></details></figure>",
          "令 D=diag(t,1,1,1)，t>0。对 B=DAD⁻¹，元素 bᵢⱼ=dᵢaᵢⱼ/dⱼ，故第一行非对角元乘 t，第一列其余元素除以 t。圆心不变，新半径依次为 t、3.3+1/t、1.4+1/t、1。",
          "按圆心 1、4、9、15 排序。相邻圆盘要分离，须 t+1<3、1+3.3+1/t<5、3.3+1.4+2/t<6。解得 20/13<t<2。取 t=9/5，故 1/t=5/9。",
          "于是 B=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>9/5</span><span>0</span><span>0</span><span>5/9</span><span>9</span><span>1.3</span><span>-2</span><span>5/9</span><span>0</span><span>15</span><span>1.4</span><span>0</span><span>-1</span><span>0</span><span>4</span></span>。按原行序分别作 D(1,1.8)、D(9,3.3+5/9)、D(15,1.4+5/9)、D(4,1)。<figure class=\"discs\"><figcaption>隔离后 · 每盘恰有一个根</figcaption><svg viewBox=\"0 0 610 354\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　1，半径 1.8。D₂　9，半径 3.3+5/9。D₃　15，半径 1.4+5/9。D₄　4，半径 1\"><rect width=\"610\" height=\"354\" fill=\"#fbfdfd\"/><path d=\"M16.16 17 V329\" stroke=\"#dae6eb\"/><text x=\"16.16\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−2</text><path d=\"M69.84 17 V329\" stroke=\"#dae6eb\"/><text x=\"69.84\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M123.53 17 V329\" stroke=\"#dae6eb\"/><text x=\"123.53\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M177.21 17 V329\" stroke=\"#dae6eb\"/><text x=\"177.21\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M230.89 17 V329\" stroke=\"#dae6eb\"/><text x=\"230.89\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M284.58 17 V329\" stroke=\"#dae6eb\"/><text x=\"284.58\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M338.26 17 V329\" stroke=\"#dae6eb\"/><text x=\"338.26\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">10</text><path d=\"M391.95 17 V329\" stroke=\"#dae6eb\"/><text x=\"391.95\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">12</text><path d=\"M445.63 17 V329\" stroke=\"#dae6eb\"/><text x=\"445.63\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">14</text><path d=\"M499.32 17 V329\" stroke=\"#dae6eb\"/><text x=\"499.32\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">16</text><path d=\"M553.0 17 V329\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">18</text><path d=\"M32 284.37 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"290.37\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−4</text><path d=\"M32 230.68 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"236.68\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 177.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"183.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 123.32 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"129.32\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 69.63 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"75.63\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M31 177.0 H589 l-9 -4 m9 4 l-9 4 M69.84 329 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"167.0\">Re</text><text x=\"78.84\" y=\"22\">Im</text></g><circle cx=\"311.42\" cy=\"177.0\" r=\"103.49\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"311.42\" cy=\"177.0\" r=\"4\" fill=\"#365ec0\"/><text x=\"311.42\" y=\"61.510000000000005\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"472.47\" cy=\"177.0\" r=\"52.49\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"472.47\" cy=\"177.0\" r=\"4\" fill=\"#a44c10\"/><text x=\"472.47\" y=\"112.50999999999999\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"96.68\" cy=\"177.0\" r=\"48.32\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"96.68\" cy=\"177.0\" r=\"4\" fill=\"#006d66\"/><text x=\"96.68\" y=\"116.68\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"177.21\" cy=\"177.0\" r=\"26.84\" fill=\"#814298\" fill-opacity=\".11\" stroke=\"#814298\" stroke-width=\"2.6\"/><circle cx=\"177.21\" cy=\"177.0\" r=\"4\" fill=\"#814298\"/><text x=\"177.21\" y=\"138.16\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#814298\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₄</text><g class=\"eigmarks\"><path d=\"M87.41 171.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M161.07 171.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M319.18 171.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M466.13 171.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　1，半径 1.8</span><span style=\"color:#365ec0\">D₂　9，半径 3.3+5/9</span><span style=\"color:#a44c10\">D₃　15，半径 1.4+5/9</span><span style=\"color:#814298\">D₄　4，半径 1</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 0.878，3.622，9.513，14.987。这些近似值仅用于核对图形。</p></details></figure>",
          "从左到右相邻三对的半径和约为 2.800、4.856、5.811，分别小于圆心距 3、5、6。它们在实轴上的投影区间已经互不相交，圆盘也就两两分离。",
          "每个孤立盘按代数重数恰含一根。矩阵为实矩阵，若其中有非实根，其共轭根必落在同一盘内，矛盾。四个盘各含原矩阵的一个互异实特征值。"
        ],
        "sec": "二 计算题",
        "label": "4",
        "pts": 8,
        "page": "4",
        "type": "解答",
        "cat": "盖尔圆盘",
        "link": "4-14",
        "summary": "先找出相交或相切的圆盘，再用对角相似变换调整半径。相似变换保持特征值，分离后的区域同样适用于原矩阵。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 14 页",
        "more": [
          "4-15"
        ]
      },
      {
        "topic": "满秩分解",
        "q": "求 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>1</span><span>1</span><span>1</span><span>1</span><span>1</span><span>3</span><span>2</span><span>1</span><span>1</span><span>-3</span><span>0</span><span>1</span><span>2</span><span>2</span><span>6</span><span>5</span><span>4</span><span>3</span><span>3</span><span>-1</span></span> 的满秩分解。",
        "a": "F 取前两列，G=<span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>1</span><span>0</span><span>-1</span><span>-1</span><span>-5</span><span>0</span><span>1</span><span>2</span><span>2</span><span>6</span></span>。",
        "steps": [
          "对 A 做行消元。R₂ ← R₂ − 3R₁，R₄ ← R₄ − 5R₁，R₂ ← R₂/(−1)，R₁ ← R₁ − R₂，R₃ ← R₃ − R₂，R₄ ← R₄ + R₂。得到 <span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>1</span><span>0</span><span>−1</span><span>−1</span><span>−5</span><span>0</span><span>1</span><span>2</span><span>2</span><span>6</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>，有两个主元，第 1、2 列是主元列。",
          "回到原矩阵取 F=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>3</span><span>2</span><span>0</span><span>1</span><span>5</span><span>4</span></span>，取非零行组成 G=<span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>1</span><span>0</span><span>−1</span><span>−1</span><span>−5</span><span>0</span><span>1</span><span>2</span><span>2</span><span>6</span></span>。由于 G 的前两列构成 I₂，rank G=2。直接按列相乘得到 FG=<span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>1</span><span>1</span><span>1</span><span>1</span><span>1</span><span>3</span><span>2</span><span>1</span><span>1</span><span>−3</span><span>0</span><span>1</span><span>2</span><span>2</span><span>6</span><span>5</span><span>4</span><span>3</span><span>3</span><span>−1</span></span>，与原矩阵相同。",
          "第三、四列为负首列加两倍第二列，末列为负五倍首列加六倍第二列。",
          "一般证明也一样。设可逆矩阵 P 记录全部行变换。按主元列号抽取原矩阵的列后，<math><mrow><mi>P</mi><mi>F</mi><mo>&#x0003D;</mo><mo>&#x00028;</mo><mtable><mtr><mtd><msub><mi>I</mi><mi>r</mi></msub></mtd></mtr><mtr><mtd><mn>0</mn></mtd></mtr></mtable><mo>&#x00029;</mo></mrow></math>，所以 <math><mrow><mi>P</mi><mi>F</mi><mi>G</mi><mo>&#x0003D;</mo><mo>&#x00028;</mo><mtable><mtr><mtd><mi>G</mi></mtd></mtr><mtr><mtd><mn>0</mn></mtd></mtr></mtable><mo>&#x00029;</mo><mo>&#x0003D;</mo><mi>P</mi><mi>A</mi></mrow></math>。左乘 <math><mrow><msup><mi>P</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup></mrow></math> 即得 A=FG。若在消元时也做列变换，则要另行还原列变换。"
        ],
        "sec": "二 计算题",
        "label": "5",
        "pts": 8,
        "page": "5",
        "type": "解答",
        "cat": "广义逆与满秩分解",
        "link": "3-5",
        "summary": "先在原矩阵中选取 r 个线性无关列作为 B。再把每一列在这些基向量下的坐标依次排成 C，验算 BC=A。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 5 页"
      },
      {
        "topic": "极小范数最小二乘",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>1</span><span>1</span><span>2</span><span>1</span><span>2</span><span>1</span><span>2</span><span>0</span><span>2</span><span>2</span><span>4</span><span>2</span><span>4</span><span>2</span></span>，b=(0,1,0,1)ᵀ，求最小范数最小二乘解。",
        "a": "(3,9,3,−6)ᵀ/25",
        "steps": [
          "先对系数矩阵作初等行变换。R₂ ← R₂ − 2R₁，R₃ ← R₃ − 2R₁，R₄ ← R₄ − 4R₁，R₄ ← R₄ − 2R₂。行最简形为 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>1</span><span>1</span><span>0</span><span>1</span><span>0</span><span>−1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>，主元在第 1、2 列，所以 rank A=2。",
          "选原矩阵主元列得到 F=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>2</span><span>1</span><span>2</span><span>0</span><span>4</span><span>2</span></span>。行最简形的非零行构成 G=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>1</span><span>1</span><span>0</span><span>1</span><span>0</span><span>−1</span></span>。G 的各列给出原列在 F 下的坐标，故 A=FG，且 F 列满秩、G 行满秩。",
          "计算两个可逆的 Gram 矩阵。FᵀF=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>25</span><span>10</span><span>10</span><span>5</span></span>，GGᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3</span><span>−1</span><span>−1</span><span>2</span></span>。它们的行列式分别为 25、5。用二阶伴随矩阵公式，得 (FᵀF)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>−2</span><span>−2</span><span>5</span></span>/5，(GGᵀ)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>1</span><span>1</span><span>3</span></span>/5。",
          "先求两个单侧逆。F⁺=(FᵀF)⁻¹Fᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>2</span><span>0</span><span>−2</span><span>1</span><span>−4</span><span>2</span></span>/5，G⁺=Gᵀ(GGᵀ)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>1</span><span>1</span><span>3</span><span>2</span><span>1</span><span>1</span><span>−2</span></span>/5。满秩分解允许反序相乘，故 A⁺=G⁺F⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>0</span><span>1</span><span>0</span><span>2</span><span>−5</span><span>3</span><span>−10</span><span>6</span><span>0</span><span>1</span><span>0</span><span>2</span><span>5</span><span>−2</span><span>10</span><span>−4</span></span>/25。",
          "先将 b 投影到列空间。y=F⁺b=(0,3/5)ᵀ，Fy=(0,3/5,0,6/5)ᵀ。它与 b=(0,1,0,1)ᵀ 不同，故原方程不相容。",
          "最小二乘解满足正规方程 AᵀAx=Aᵀb，即 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>25</span><span>10</span><span>25</span><span>15</span><span>10</span><span>5</span><span>10</span><span>5</span><span>25</span><span>10</span><span>25</span><span>15</span><span>15</span><span>5</span><span>15</span><span>10</span></span> x=(6,3,6,3)ᵀ。这等价于要求 Ax=Fy，也就是 Gx=y。",
          "求解 Gx=y 时令 x=Gᵀw，这样 x 与 N(G) 正交。代入得 GGᵀw=y，解得 w=(3/25,9/25)ᵀ。于是 x₀=Gᵀw=A⁺b=(3/25,9/25,3/25,−6/25)ᵀ。",
          "验算 Ax₀=(0,3/5,0,6/5)ᵀ。残差 b−Ax₀=(0,2/5,0,−1/5)ᵀ，左乘 Aᵀ 得零，确为最小二乘解。任意其他解都可写成 x₀+h，其中 h∈N(A)=N(G)。于是 <span class=\"pnorm\">‖x₀+h‖<sub>2</sub></span>²=<span class=\"pnorm\">‖x₀‖<sub>2</sub></span>²+<span class=\"pnorm\">‖h‖<sub>2</sub></span>²，故仅 h=0 时范数最小。"
        ],
        "sec": "解答题",
        "label": "四",
        "pts": 10,
        "page": "5",
        "type": "解答",
        "cat": "最小二乘",
        "link": "6-9",
        "summary": "先看 AA⁺b 是否等于 b。A⁺b 始终满足正规方程，并在所有最小二乘解中长度最小。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "基础解系",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>-1</span><span>1</span><span>2</span><span>1</span><span>-1</span><span>0</span><span>1</span></span>，b=e²ᵗ(−1,0,1)ᵀ。求 x′=Ax 的基础解系，并解 x′=Ax+b，x(0)=(0,1,0)ᵀ。",
        "a": "取 I+(e²ᵗ−1)A/2 的三列，非齐次解为 e²ᵗ(−t,1,t)ᵀ。",
        "steps": [
          "先计算 A²=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>0</span><span>−2</span><span>2</span><span>4</span><span>2</span><span>−2</span><span>0</span><span>2</span></span>=2A。再乘 A 可知每次幂都会多一个因子 2。归纳得 k≥1 时 Aᵏ=2ᵏ⁻¹A。",
          "把常数项和其余项分开，Φ(t)=exp(tA)=I+[t+2t²/2!+2²t³/3!+⋯]A=I+(e²ᵗ−1)A/2。",
          "具体写出基础解矩阵。令 h=(e²ᵗ−1)/2，则 Φ(t)=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1+h</span><span>0</span><span>−h</span><span>h</span><span>1+2h</span><span>h</span><span>−h</span><span>0</span><span>1+h</span></span>。Φ′=AΦ 且 Φ(0)=I，故这三列组成基础解系。",
          "令初值 c=(0,1,0)ᵀ，外力方向 u=(−1,0,1)ᵀ。直接相乘有 Ac=(0,2,0)ᵀ=2c，Au=(−2,0,2)ᵀ=2u。故 Φ(t)c=e²ᵗc，Φ(t)u=e²ᵗu。",
          "常数变易公式给出 <math><mrow><mi>x</mi><mo stretchy=\"false\">&#x00028;</mo><mi>t</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mi>&#x003A6;</mi><mo stretchy=\"false\">&#x00028;</mo><mi>t</mi><mo stretchy=\"false\">&#x00029;</mo><mi>c</mi><mo>&#x0002B;</mo><msubsup><mo>&#x0222B;</mo><mn>0</mn><mi>t</mi></msubsup><mi>&#x003A6;</mi><mo stretchy=\"false\">&#x00028;</mo><mi>t</mi><mo>&#x02212;</mo><mi>s</mi><mo stretchy=\"false\">&#x00029;</mo><mi>b</mi><mo stretchy=\"false\">&#x00028;</mo><mi>s</mi><mo stretchy=\"false\">&#x00029;</mo><mspace width=\"0.167em\" /><mi>d</mi><mi>s</mi></mrow></math>。其中 <math><mrow><mi>&#x003A6;</mi><mo stretchy=\"false\">&#x00028;</mo><mi>t</mi><mo>&#x02212;</mo><mi>s</mi><mo stretchy=\"false\">&#x00029;</mo><mi>b</mi><mo stretchy=\"false\">&#x00028;</mo><mi>s</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><msup><mi>e</mi><mrow><mn>2</mn><mo stretchy=\"false\">&#x00028;</mo><mi>t</mi><mo>&#x02212;</mo><mi>s</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></msup><msup><mi>e</mi><mrow><mn>2</mn><mi>s</mi></mrow></msup><mi>u</mi><mo>&#x0003D;</mo><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup><mi>u</mi></mrow></math>，被积函数与 s 无关，积分等于 te²ᵗu。",
          "故 x(t)=e²ᵗ(c+tu)=e²ᵗ(−t,1,t)ᵀ。代 t=0 得 c，求导得 x′=2x+e²ᵗu，又 Ax=2x，两边一致。"
        ],
        "sec": "解答题",
        "label": "五",
        "pts": 10,
        "page": "6",
        "type": "解答",
        "cat": "常系数微分方程",
        "link": "6-10",
        "summary": "齐次系统的基础解矩阵可取 exp(tA)。非齐次时再加从 0 到 t 的 exp((t−s)A)b(s) 积分。",
        "ref": "历年卷分析 · 第 10 页"
      },
      {
        "topic": "多项式空间",
        "q": "W=span{1+t³,t+t²,1+t²,t+t³}。f=∑ⱼ₌₀³aⱼtʲ，Tf=(a₀+a₁−a₂−a₃)+a₁t+(a₂−a₃)t²+(a₀+2a₁−2a₂)t³。求 W 的基及 T 在该基下的矩阵。",
        "a": "取前三个多项式为基，矩阵为 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>-1</span><span>0</span><span>1</span><span>0</span><span>-1</span><span>0</span><span>1</span></span>。",
        "steps": [
          "按顺序记为 f₁ 至 f₄，f₄=f₁+f₂−f₃。",
          "验证独立性。设 af₁+bf₂+cf₃=0，依次比较 t³、t 和常数项得 a=0、b=0、a+c=0，故 c=0。",
          "把系数列 (1,0,0,1)、(0,1,1,0)、(1,0,1,0) 分别代入 T 的定义，得到 −t²+t³、t+t²、t²−t³。",
          "比较系数得前三个独立。",
          "逐个代入得 Tf₁=f₁−f₃，Tf₂=f₂，Tf₃=−f₁+f₃，按列写坐标。",
          "三列坐标依次为 (1,0,−1)ᵀ、(0,1,0)ᵀ、(−1,0,1)ᵀ，因此表示矩阵为 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>−1</span><span>0</span><span>1</span><span>0</span><span>−1</span><span>0</span><span>1</span></span>。三像均属于 W，所以限制在 W 上确实是 W 到自身的变换。"
        ],
        "sec": "解答题",
        "label": "六",
        "pts": 10,
        "page": "7",
        "type": "解答",
        "cat": "坐标与换基",
        "link": "6-3",
        "summary": "把新基在旧基下的坐标按列排成 P。变换矩阵从旧基换到新基用 P⁻¹AP，像向量也必须换到同一组基下。",
        "ref": "历年卷分析 · 第 3 页"
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "21jan",
    "title": "2021.01.11 · 矩阵理论 2 班",
    "src": "V",
    "note": "2021 年 1 月 11 日 B 卷。配套答案到第六题为止，第七题沿用汇编及推导。填空按共 39 分分配练习分。 对照汇编第 99–103 页。",
    "items": [
      {
        "topic": "Schur 分解",
        "q": "A=(aᵢⱼ) 的特征值为 λ₁,…,λₙ，则 ∑｜λₖ｜²≤∑ᵢⱼ｜aᵢⱼ｜²。",
        "a": "对",
        "steps": [
          "酉相似化为上三角矩阵。",
          "F 范数不变，其平方包含全部对角元的模平方和。",
          "其余项非负，得到不等式。",
          "设 T=UᴴAU，则 tr(TᴴT)=tr(UᴴAᴴAU)=tr(AᴴA)。左边为 ∑ᵢ∣λᵢ∣²+∑ᵢ&lt;ⱼ∣tᵢⱼ∣²，右边是全部 aᵢⱼ 的模平方和。舍去左边第二项即得结论。"
        ],
        "sec": "一 判断与选择",
        "label": "1",
        "pts": 1,
        "page": "74",
        "type": "判断",
        "cat": "正规矩阵与谱定理",
        "link": "7-9",
        "summary": "复方阵正规当且仅当它可酉对角化。Hermite 阵特征值全实，正定时严格为正。一般方阵只能保证酉相似到上三角形。",
        "ref": "期末复习考点清单 · 第 9 页"
      },
      {
        "topic": "单位阵范数",
        "q": "对某种矩阵范数，可能有 ‖I‖&lt;1。",
        "a": "错",
        "steps": [
          "I²=I。",
          "由次乘性 ‖I‖≤‖I‖²。",
          "除以正数 ‖I‖ 得 ‖I‖≥1。"
        ],
        "sec": "一 判断与选择",
        "label": "2",
        "pts": 1,
        "page": "74",
        "type": "判断",
        "cat": "相容范数",
        "link": "7-12",
        "summary": "相容性给出 ‖Ax‖≤‖A‖‖x‖，从属范数是单位向量上 ‖Ax‖ 的最大值。矩阵范数还须满足次乘性。",
        "ref": "期末复习考点清单 · 第 12 页"
      },
      {
        "topic": "幂等阵",
        "q": "A²=A，则 tr(A)=r(A)。",
        "a": "对",
        "steps": [
          "零化式 λ(λ−1) 无重根。",
          "A 相似于对角元为 0 或 1 的对角阵。",
          "迹和秩都等于 1 的个数。"
        ],
        "sec": "一 判断与选择",
        "label": "3",
        "pts": 1,
        "page": "74",
        "type": "判断",
        "cat": "投影与幂等矩阵",
        "link": "3-22",
        "summary": "P²=P 表示沿核投影到像。若再有 Pᴴ=P，就是正交投影。特征值仅有 0、1，故秩等于迹。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 22 页"
      },
      {
        "topic": "正定性",
        "q": "复矩阵 A 的齐次方程 Ax=0 有唯一解，则 AᴴA 正定。",
        "a": "对",
        "steps": [
          "对每个非零 x，Ax≠0。",
          "二次型 xᴴAᴴAx=<span class=\"pnorm\">‖Ax‖<sub>2</sub></span>²&gt;0。",
          "又 AᴴA 自共轭，满足正定定义。"
        ],
        "sec": "一 判断与选择",
        "label": "4",
        "pts": 1,
        "page": "74",
        "type": "判断",
        "cat": "正规矩阵与谱定理",
        "link": "1-9",
        "summary": "正定 Hermite 矩阵的特征值全为正。对其酉对角化后，把对角元逐个取正平方根再变换回去，即得唯一正定平方根。",
        "ref": "第一章 · 线性空间与内积空间 · 第 9 页"
      },
      {
        "topic": "张量积",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>a</span><span>1</span><span>0</span><span>b</span></span>，B=diag(2,3)，则 A⊗B 的全部特征值是 2a、3b。",
        "a": "错",
        "steps": [
          "展开为分块上三角阵。",
          "对角块 aB 和 bB 各给两个根。",
          "还缺少 3a 与 2b。"
        ],
        "review": 2,
        "sec": "一 判断与选择",
        "label": "5",
        "pts": 1,
        "page": "74",
        "type": "判断",
        "cat": "张量积",
        "link": "2-10",
        "summary": "把 A⊗B 看成第 (i,j) 块为 aᵢⱼB 的矩阵。三角化后，特征值按两组根两两相乘。讲义页用于复习分块行列式，张量积另作推导。",
        "ref": "第二章 · 线性映射与线性变换 · 第 10 页"
      },
      {
        "topic": "正交投影",
        "q": "若 A 是 Hermite 幂等矩阵，则 A⁺=A。",
        "a": "对",
        "steps": [
          "A 可酉对角化。",
          "对角元仅为 0、1。",
          "伪逆保持零并把 1 取倒数，矩阵不变。"
        ],
        "sec": "一 判断与选择",
        "label": "6",
        "pts": 1,
        "page": "74",
        "type": "判断",
        "cat": "投影与幂等矩阵",
        "link": "3-22",
        "summary": "P²=P 表示沿核投影到像。若再有 Pᴴ=P，就是正交投影。特征值仅有 0、1，故秩等于迹。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 22 页"
      },
      {
        "topic": "正规方程",
        "q": "若 AᴴAX=0，则有可能 AX≠0。",
        "a": "错",
        "steps": [
          "左乘 Xᴴ 得 (AX)ᴴAX=0。",
          "取迹得到 ‖AX‖²_F=0。",
          "故 AX 必为零。"
        ],
        "sec": "一 判断与选择",
        "label": "7",
        "pts": 1,
        "page": "74",
        "type": "判断",
        "cat": "像与核",
        "link": "4-28",
        "summary": "AᴴA 与 A 的零空间相同，秩也相同。A 列满秩时，AᴴA 正定可逆。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 28 页"
      },
      {
        "topic": "单侧逆",
        "q": "B 列满秩，C 行满秩，则 B⁺=(BᴴB)⁻¹Bᴴ 且 C⁺=Cᴴ(CCᴴ)⁻¹。",
        "a": "对",
        "steps": [
          "两个 Gram 阵均可逆。",
          "前式给左逆，后式给右逆。",
          "另一方向相乘均为正交投影，符合四个条件。",
          "以 B 为例，x≠0 时 xᴴBᴴBx=<span class=\"pnorm\">‖Bx‖<sub>2</sub></span>²&gt;0。令 L=(BᴴB)⁻¹Bᴴ，则 LB=I、BL=B(BᴴB)⁻¹Bᴴ 自伴，BLB=B、LBL=L。故 L=B⁺。对 Cᴴ 使用同一结论再取共轭转置，得 C⁺=Cᴴ(CCᴴ)⁻¹。"
        ],
        "sec": "一 判断与选择",
        "label": "8",
        "pts": 1,
        "page": "74",
        "type": "判断",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "张量积的共轭转置",
        "q": "选择正确公式。<br>A. (A⊗B)ᴴ=Aᴴ⊗Bᴴ<br>B. (A⊗B)ᴴ=Bᴴ⊗Aᴴ",
        "a": "A",
        "steps": [
          "原第 (i,j) 块为 aᵢⱼB。",
          "转置后换到 (j,i) 块并变成 aᵢⱼ 的共轭乘 Bᴴ。",
          "因此张量积的两个因子次序保留。"
        ],
        "review": 2,
        "sec": "一 判断与选择",
        "label": "9",
        "pts": 1,
        "page": "74",
        "type": "选择",
        "cat": "张量积",
        "link": "2-10",
        "summary": "把 A⊗B 看成第 (i,j) 块为 aᵢⱼB 的矩阵。三角化后，特征值按两组根两两相乘。讲义页用于复习分块行列式，张量积另作推导。",
        "ref": "第二章 · 线性映射与线性变换 · 第 10 页"
      },
      {
        "topic": "齐次通解",
        "q": "A⁻ 为减号逆。请选择 AX=0 的通解，Y 任意。<br>A. X=(I−A⁻A)Y<br>B. X=(I−AA⁻)Y",
        "a": "A",
        "steps": [
          "左乘 A 得 A−AA⁻A=0。",
          "反之若 AX=0，取 Y=X 就有 (I−A⁻A)X=X。",
          "B 的维数一般都不匹配。"
        ],
        "sec": "一 判断与选择",
        "label": "10",
        "pts": 1,
        "page": "74",
        "type": "选择",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "满秩分解",
        "q": "若 A=BC 是满秩分解，求 (BC)⁺−C⁺B⁺。",
        "a": "0",
        "steps": [
          "B⁺B=I，CC⁺=I。",
          "令 X=C⁺B⁺，则 AX=BB⁺，XA=C⁺C。",
          "均为正交投影且 AXA=A、XAX=X，故 X=A⁺。"
        ],
        "sec": "二 填空题",
        "label": "1",
        "pts": 4,
        "page": "74",
        "type": "填空",
        "cat": "广义逆与满秩分解",
        "link": "3-5",
        "summary": "先在原矩阵中选取 r 个线性无关列作为 B。再把每一列在这些基向量下的坐标依次排成 C，验算 BC=A。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 5 页"
      },
      {
        "topic": "Cayley–Hamilton 定理",
        "q": "A 的特征多项式为 x²+x+1，求 A²+A+I。",
        "a": "零矩阵",
        "steps": [
          "方阵满足自己的特征方程。",
          "代入 A 时常数 1 要换成单位阵。",
          "故原式为 0。"
        ],
        "sec": "二 填空题",
        "label": "2",
        "pts": 4,
        "page": "74",
        "type": "填空",
        "cat": "最小多项式",
        "link": "3-15",
        "summary": "最小多项式整除一切零化多项式。若其次数为 d，则 I 到 A 的 d−1 次幂线性无关，更高次幂均可降次。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 15 页"
      },
      {
        "topic": "幂与级数",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1/5</span><span>1/6</span><span>1/10</span><span>1/8</span><span>0</span><span>1/4</span><span>1/10</span><span>1/6</span><span>1/5</span></span>。求 Aᵏ 的极限，并判别 ∑ₖ₌₁^∞ Aᵏ。",
        "a": "极限为 0，级数收敛。",
        "steps": [
          "三行的绝对值和依次为 1/5+1/6+1/10=7/15，1/8+1/4=3/8，1/10+1/6+1/5=7/15。",
          "最大行和为 7/15。",
          "故 ρ(A)≤7/15&lt;1。",
          "由矩阵幂判据和几何级数公式，极限为零，级数和为 (I−A)⁻¹−I。",
          "也可直接估计 <span class=\"pnorm\">‖Aᵏ‖<sub>∞</sub></span>≤(7/15)ᵏ→0。由 (I−A)(A+⋯+Aᵐ)=A−Aᵐ⁺¹ 可得级数和为 (I−A)⁻¹A。由于从 1 开始求和，须扣除常数项 I。"
        ],
        "sec": "二 填空题",
        "label": "3",
        "pts": 6,
        "page": "74",
        "type": "填空",
        "cat": "矩阵幂与级数",
        "link": "6-8",
        "summary": "几何级数收敛等价于 ρ(A)<1。一般幂级数在收敛圆边界要考虑 Jordan 块带来的多项式因子，先检查通项。",
        "ref": "历年卷分析 · 第 8 页"
      },
      {
        "topic": "指数逆矩阵",
        "q": "已知 det(exp A)=exp(tr A)，求 exp(−A)exp(A)。",
        "a": "I",
        "steps": [
          "A 与 −A 交换。",
          "指数可按指数的和合并。",
          "exp(0)=I。"
        ],
        "sec": "二 填空题",
        "label": "4",
        "pts": 3,
        "page": "74",
        "type": "填空",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页"
      },
      {
        "topic": "旋转矩阵",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>1</span><span>-1</span><span>0</span></span>，已知 exp(tA)=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>cos t</span><span>sin t</span><span>−sin t</span><span>cos t</span></span>，求 exp(2tA)。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>cos 2t</span><span>sin 2t</span><span>−sin 2t</span><span>cos 2t</span></span>",
        "steps": [
          "A²=−I。",
          "奇偶幂分组给出 exp(sA)=cos s I+sin s A。",
          "代 s=2t 即可。"
        ],
        "sec": "二 填空题",
        "label": "5",
        "pts": 4,
        "page": "74",
        "type": "填空",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页"
      },
      {
        "topic": "Neumann 级数",
        "q": "若 <span class=\"pnorm\">‖A‖<sub>1</sub></span>&lt;1，求 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>I</mi><mo>&#x02212;</mo><mi>A</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mn>2</mn></msup><mo stretchy=\"false\">&#x00028;</mo><msubsup><mo>&#x02211;</mo><mrow><mi>k</mi><mo>&#x0003D;</mo><mn>0</mn></mrow><mrow><mo>&#x0221E;</mo></mrow></msubsup><msup><mi>A</mi><mi>k</mi></msup><msup><mo stretchy=\"false\">&#x00029;</mo><mn>2</mn></msup></mrow></math>。",
        "a": "I",
        "steps": [
          "谱半径小于 1。",
          "括号内为 (I−A)⁻¹。",
          "逆矩阵与原矩阵可换，平方后相消。"
        ],
        "sec": "二 填空题",
        "label": "6",
        "pts": 3,
        "page": "74",
        "type": "填空",
        "cat": "矩阵幂与级数",
        "link": "4-19",
        "summary": "先检查 A 的谱半径，再用部分和乘以 I−A，化成 I−Aⁿ⁺¹。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 19 页"
      },
      {
        "topic": "分块伪逆",
        "q": "A 可逆，求 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>A</span><span>0</span><span>0</span></span> 的伪逆。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>0</span><span>A⁻¹</span><span>0</span></span>",
        "steps": [
          "该矩阵把第二个分量映入第一个。",
          "对第一个分量作用 A⁻¹，输出到第二个。",
          "正反乘积均为自伴幂等阵，满足伪逆条件。",
          "显式核验。记 M=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>T</span><span>0</span><span>0</span></span>，X=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>0</span><span>T⁻¹</span><span>0</span></span>，其中 T 取题中的 A。则 MX=diag(I,0)，XM=diag(0,I)，二者均为 Hermite 阵。",
          "再乘一次得 MXM=M，XMX=X。四式成立，故 M⁺=X。这也说明非零块需要转移到左下角。"
        ],
        "sec": "二 填空题",
        "label": "7",
        "pts": 4,
        "page": "74",
        "type": "填空",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "指数截断",
        "q": "若 (A+I)²=0，求 exp(t(A+I))。",
        "a": "I+t(A+I)",
        "steps": [
          "令 B=A+I。",
          "B 的二次及更高次幂均为零。",
          "幂级数只剩常数和一次项。"
        ],
        "sec": "二 填空题",
        "label": "8",
        "pts": 3,
        "page": "74",
        "type": "填空",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页"
      },
      {
        "topic": "随机矩阵",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1/4</span><span>1/4</span><span>1/4</span><span>1/4</span><span>1/5</span><span>2/5</span><span>1/5</span><span>1/5</span><span>1/6</span><span>1/6</span><span>3/6</span><span>1/6</span><span>1/7</span><span>1/7</span><span>1/7</span><span>4/7</span></span>，x=(1,1,1,1)ᵀ，求 <span class=\"pnorm\">‖A‖<sub>∞</sub></span>、<span class=\"pnorm\">‖Ax‖<sub>1</sub></span>、ρ(A)。",
        "a": "1，4，1",
        "steps": [
          "所有元素非负且每行和为 1。",
          "Ax=x，故 1 是特征值且 <span class=\"pnorm\">‖Ax‖<sub>1</sub></span>=4。",
          "用最大行和给谱半径上界 1，得到等号。"
        ],
        "sec": "二 填空题",
        "label": "9",
        "pts": 6,
        "page": "74",
        "type": "填空",
        "cat": "谱半径",
        "link": "4-12",
        "summary": "谱半径等于特征值模的最大值，不超过任何次乘矩阵范数。对矩阵取 k 次幂，谱半径也取 k 次幂。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 12 页"
      },
      {
        "topic": "盖尔圆盘",
        "q": "写出 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>6i</span><span>0</span><span>-1</span><span>1</span><span>6</span><span>0</span><span>i</span><span>1</span><span>10</span></span> 的行盖尔圆盘。",
        "a": "D(6i,1)，D(6,1)，D(10,2)",
        "steps": [
          "记 D(c,r) 为满足 |z−c|≤r 的闭圆盘。按行读对角元得到 6i、6、10。第一行的圆心为 (0,6)，另外两行的圆心在实轴上。",
          "第一行的半径为 |0|+|-1|=1。第二行的半径为 |1|+|0|=1。第三行的半径为 |i|+|1|=2。",
          "分别代入定义，得 |z−6i|≤1，|z−6|≤1，|z−10|≤2。所有特征值都在这三个闭圆盘的并集中。<figure class=\"discs\"><figcaption>行盖尔圆盘 · 注意虚轴上的圆心</figcaption><svg viewBox=\"0 0 610 471\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　6i，半径 1。D₂　6，半径 1。D₃　10，半径 2\"><rect width=\"610\" height=\"471\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V446\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"465\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−1</text><path d=\"M82.23 17 V446\" stroke=\"#dae6eb\"/><text x=\"82.23\" y=\"465\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M121.46 17 V446\" stroke=\"#dae6eb\"/><text x=\"121.46\" y=\"465\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1</text><path d=\"M160.69 17 V446\" stroke=\"#dae6eb\"/><text x=\"160.69\" y=\"465\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M199.92 17 V446\" stroke=\"#dae6eb\"/><text x=\"199.92\" y=\"465\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M239.15 17 V446\" stroke=\"#dae6eb\"/><text x=\"239.15\" y=\"465\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M278.38 17 V446\" stroke=\"#dae6eb\"/><text x=\"278.38\" y=\"465\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">5</text><path d=\"M317.62 17 V446\" stroke=\"#dae6eb\"/><text x=\"317.62\" y=\"465\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M356.85 17 V446\" stroke=\"#dae6eb\"/><text x=\"356.85\" y=\"465\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">7</text><path d=\"M396.08 17 V446\" stroke=\"#dae6eb\"/><text x=\"396.08\" y=\"465\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M435.31 17 V446\" stroke=\"#dae6eb\"/><text x=\"435.31\" y=\"465\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">9</text><path d=\"M474.54 17 V446\" stroke=\"#dae6eb\"/><text x=\"474.54\" y=\"465\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">10</text><path d=\"M513.77 17 V446\" stroke=\"#dae6eb\"/><text x=\"513.77\" y=\"465\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">11</text><path d=\"M553.0 17 V446\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"465\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">12</text><path d=\"M32 412.04 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"418.04\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 372.81 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"378.81\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1</text><path d=\"M32 333.58 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"339.58\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 294.35 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"300.35\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1</text><path d=\"M32 255.12 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"261.12\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 215.88 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"221.88\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">3</text><path d=\"M32 176.65 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"182.65\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M32 137.42 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"143.42\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">5</text><path d=\"M32 98.19 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"104.19\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">6</text><path d=\"M32 58.96 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"64.96000000000001\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">7</text><path d=\"M31 333.58 H589 l-9 -4 m9 4 l-9 4 M82.23 446 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"323.58\">Re</text><text x=\"91.23\" y=\"22\">Im</text></g><circle cx=\"474.54\" cy=\"333.58\" r=\"78.46\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"474.54\" cy=\"333.58\" r=\"4\" fill=\"#a44c10\"/><text x=\"474.54\" y=\"243.12\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"82.23\" cy=\"98.19\" r=\"39.23\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"82.23\" cy=\"98.19\" r=\"4\" fill=\"#006d66\"/><text x=\"82.23\" y=\"46.96\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"317.62\" cy=\"333.58\" r=\"39.23\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"317.62\" cy=\"333.58\" r=\"4\" fill=\"#365ec0\"/><text x=\"317.62\" y=\"282.34999999999997\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><g class=\"eigmarks\"><path d=\"M74.41 89.71l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M312.4 326.75l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M469.57 330.88l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　6i，半径 1</span><span style=\"color:#365ec0\">D₂　6，半径 1</span><span style=\"color:#a44c10\">D₃　10，半径 2</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 −0.046+6.063i，6.02+0.021i，10.026−0.084i。这些近似值仅用于核对图形。</p></details></figure>"
        ],
        "sec": "二 填空题",
        "label": "10",
        "pts": 2,
        "page": "75",
        "type": "填空",
        "cat": "盖尔圆盘",
        "link": "4-14",
        "summary": "复数对角元按实部、虚部确定圆心。半径是非对角项的模之和。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 14 页",
        "more": [
          "4-15"
        ]
      },
      {
        "topic": "简化 SVD",
        "q": "求 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span><span>-1</span></span> 的奇异值分解或简化奇异值分解。",
        "a": "U=A/√2，Σ=√2 I₂，V=I₂。",
        "steps": [
          "A 是 3×2 矩阵。选阶数较小的 AᴴA=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>0</span><span>0</span><span>2</span></span>。它的迹为 4，行列式为 4。",
          "因此 det(λI−AᴴA)=λ²−4λ+4。解二次方程得 λ₁=2、λ₂=2。取非负平方根，σ₁=√2、σ₂=√2，正奇异值共 2 个。",
          "当 λ=2 时，解 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>0</span><span>0</span><span>0</span></span> z=0，可取 z=(1,0)ᵀ。模长为 1，故 v₁=(1,0)ᵀ/1。",
          "当 λ=2 时，解 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>0</span><span>0</span><span>0</span></span> z=0，可取 z=(0,1)ᵀ。模长为 1，故 v₂=(0,1)ᵀ/1。",
          "由 u₁=Av₁/σ₁，先算 Av₁=(1,0,1)ᵀ，再除以 √2 得 (1,0,1)ᵀ/√2。",
          "由 u₂=Av₂/σ₂，先算 Av₂=(1,0,−1)ᵀ，再除以 √2 得 (1,0,−1)ᵀ/√2。",
          "为补齐 3 个正交单位向量，解 Aᴴz=0。将核的基正交单位化得 (0,1,0)ᵀ。这些向量与前面由正奇异值求得的向量正交。",
          "将左奇异向量按编号排成 U 的列，右奇异向量按编号排成 V 的列。取 Σ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>√2</span><span>0</span><span>0</span><span>√2</span><span>0</span><span>0</span></span>。逐列有 AV=UΣ，且 UᴴU=I、VᴴV=I，所以 A=UΣVᴴ。",
          "若只保留正奇异值，取 U、V 各自前 2 列，得简化分解 A=σ₁u₁v₁ᴴ + σ₂u₂v₂ᴴ。零空间的标准正交基可有不同选法。同一对左右奇异向量同时乘相同的单位复数不改变分解。"
        ],
        "sec": "解答题",
        "label": "三",
        "pts": 10,
        "page": "75",
        "type": "解答",
        "cat": "奇异值分解",
        "link": "7-10",
        "summary": "这里采用 A=UΣVᴴ。先对 AᴴA 求单位特征向量 v，再取 σ=√λ、u=Av/σ。只对正奇异值作除法，零空间另补基。",
        "ref": "期末复习考点清单 · 第 10 页"
      },
      {
        "topic": "谱阵",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>7</span><span>4</span><span>-1</span><span>4</span><span>7</span><span>-1</span><span>-4</span><span>-4</span><span>4</span></span>，B=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>4</span><span>4</span><span>-1</span><span>4</span><span>4</span><span>-1</span><span>-4</span><span>-4</span><span>1</span></span>。求 B 的特征值，证明 A 相似于对角阵并求谱分解。",
        "a": "B 的根为 9,0,0。令 P=B/9，则 A=12P+3(I−P)。",
        "steps": [
          "B 的行成比例且迹为 9，写为秩一外积得 B²=9B。",
          "故 P²=P，特征值 1 的重数为 1。",
          "A=3I+B 在像和核上分别等于 12I 和 3I，因而可对角化。",
          "按不同特征值分别计算谱投影。对根 λ，取多项式在 λ 点为 1、其余各根处为 0，即 <math><mrow><msub><mi>P</mi><mi>&#x003BB;</mi></msub><mo>&#x0003D;</mo><msub><mo>&#x0220F;</mo><mrow><mi>&#x003BC;</mi><mo>&#x02260;</mo><mi>&#x003BB;</mi></mrow></msub><mfrac><mrow><mi>A</mi><mo>&#x02212;</mo><mi>&#x003BC;</mi><mi>I</mi></mrow><mrow><mi>&#x003BB;</mi><mo>&#x02212;</mo><mi>&#x003BC;</mi></mrow></mfrac></mrow></math>。",
          "λ=3 时，P(3)=(A−(12)I)/(−9)=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>5</span><span>−4</span><span>1</span><span>−4</span><span>5</span><span>1</span><span>4</span><span>4</span><span>8</span></span>/9。",
          "λ=12 时，P(12)=(A−(3)I)/(9)=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>4</span><span>4</span><span>−1</span><span>4</span><span>4</span><span>−1</span><span>−4</span><span>−4</span><span>1</span></span>/9。",
          "核对各投影之和为 I，且 AP(λ)=λP(λ)。因此 A=A∑P(λ)=(3)P(3) + (12)P(12)。不同投影相乘为零，同一个投影的正整数次幂保持不变。"
        ],
        "sec": "解答题",
        "label": "四",
        "pts": 10,
        "page": "75",
        "type": "解答",
        "cat": "谱分解",
        "link": "6-5",
        "summary": "可对角化时 A=∑λⱼEⱼ，谱阵两两相乘为零、和为 I。计算函数只需将系数换成 f(λⱼ)。",
        "ref": "历年卷分析 · 第 5 页"
      },
      {
        "topic": "满秩分解及最小二乘",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>-1</span><span>2</span><span>1</span><span>-1</span><span>2</span><span>1</span><span>0</span><span>3</span><span>2</span></span>，b=(−1,1,1)ᵀ。用满秩分解求 A⁺，判断相容性并求最优解。",
        "a": "A⁺= <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>-13</span><span>-13</span><span>16</span><span>2</span><span>2</span><span>4</span><span>-3</span><span>-3</span><span>8</span></span> /28，不相容，最优解 (4,1,2)ᵀ/7。",
        "steps": [
          "先对系数矩阵作初等行变换。R₁ ← R₁/(−1)，R₂ ← R₂ + R₁，R₃ ↔ R₂，R₂ ← R₂/(3)，R₁ ← R₁ + 2R₂。行最简形为 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>3</span><span>0</span><span>1</span><span>0</span><span>3</span><span>2</span><span>0</span><span>0</span><span>0</span></span>/3，主元在第 1、2 列，所以 rank A=2。",
          "选原矩阵主元列得到 F=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>−1</span><span>2</span><span>−1</span><span>2</span><span>0</span><span>3</span></span>。行最简形的非零行构成 G=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>3</span><span>0</span><span>1</span><span>0</span><span>3</span><span>2</span></span>/3。G 的各列给出原列在 F 下的坐标，故 A=FG，且 F 列满秩、G 行满秩。",
          "计算两个可逆的 Gram 矩阵。FᵀF=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>−4</span><span>−4</span><span>17</span></span>，GGᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>10</span><span>2</span><span>2</span><span>13</span></span>/9。它们的行列式分别为 18、14/9。用二阶伴随矩阵公式，得 (FᵀF)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>17</span><span>4</span><span>4</span><span>2</span></span>/18，(GGᵀ)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>13</span><span>−2</span><span>−2</span><span>10</span></span>/14。",
          "先求两个单侧逆。F⁺=(FᵀF)⁻¹Fᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>−3</span><span>−3</span><span>4</span><span>0</span><span>0</span><span>2</span></span>/6，G⁺=Gᵀ(GGᵀ)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>13</span><span>−2</span><span>−2</span><span>10</span><span>3</span><span>6</span></span>/14。满秩分解允许反序相乘，故 A⁺=G⁺F⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>−13</span><span>−13</span><span>16</span><span>2</span><span>2</span><span>4</span><span>−3</span><span>−3</span><span>8</span></span>/28。",
          "先将 b 投影到列空间。y=F⁺b=(2/3,1/3)ᵀ，Fy=(0,0,1)ᵀ。它与 b=(−1,1,1)ᵀ 不同，故原方程不相容。",
          "最小二乘解满足正规方程 AᵀAx=Aᵀb，即 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>−4</span><span>−2</span><span>−4</span><span>17</span><span>10</span><span>−2</span><span>10</span><span>6</span></span> x=(0,3,2)ᵀ。这等价于要求 Ax=Fy，也就是 Gx=y。",
          "求解 Gx=y 时令 x=Gᵀw，这样 x 与 N(G) 正交。代入得 GGᵀw=y，解得 w=(4/7,1/7)ᵀ。于是 x₀=Gᵀw=A⁺b=(4/7,1/7,2/7)ᵀ。",
          "验算 Ax₀=(0,0,1)ᵀ。残差 b−Ax₀=(−1,1,0)ᵀ，左乘 Aᵀ 得零，确为最小二乘解。任意其他解都可写成 x₀+h，其中 h∈N(A)=N(G)。于是 <span class=\"pnorm\">‖x₀+h‖<sub>2</sub></span>²=<span class=\"pnorm\">‖x₀‖<sub>2</sub></span>²+<span class=\"pnorm\">‖h‖<sub>2</sub></span>²，故仅 h=0 时范数最小。"
        ],
        "sec": "解答题",
        "label": "五",
        "pts": 10,
        "page": "75",
        "type": "解答",
        "cat": "最小二乘",
        "link": "6-9",
        "summary": "先看 AA⁺b 是否等于 b。A⁺b 始终满足正规方程，并在所有最小二乘解中长度最小。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "重根插值",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>3</span><span>1</span><span>-1</span><span>1</span><span>2</span><span>-1</span><span>2</span><span>1</span><span>0</span></span>。求不变因子、初等因子、Jordan 形、sin A。",
        "a": "1,1,(λ−1)(λ−2)²。初等因子 λ−1、(λ−2)²。J=diag(1,J₂(2))。<br>记 <math><mrow><msub><mi>s</mi><mn>1</mn></msub><mo>&#x0003D;</mo><mi>sin</mi><mn>1</mn></mrow></math>，<math><mrow><msub><mi>s</mi><mn>2</mn></msub><mo>&#x0003D;</mo><mi>sin</mi><mn>2</mn></mrow></math>，<math><mrow><msub><mi>c</mi><mn>2</mn></msub><mo>&#x0003D;</mo><mi>cos</mi><mn>2</mn></mrow></math>。<br><math><mrow><mi>sin</mi><mi>A</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><msub><mi>s</mi><mn>2</mn></msub><mo>&#x0002B;</mo><msub><mi>c</mi><mn>2</mn></msub></mtd><mtd><msub><mi>c</mi><mn>2</mn></msub></mtd><mtd><mo>&#x02212;</mo><msub><mi>c</mi><mn>2</mn></msub></mtd></mtr><mtr><mtd><msub><mi>s</mi><mn>2</mn></msub><mo>&#x02212;</mo><msub><mi>s</mi><mn>1</mn></msub></mtd><mtd><msub><mi>s</mi><mn>2</mn></msub></mtd><mtd><msub><mi>s</mi><mn>1</mn></msub><mo>&#x02212;</mo><msub><mi>s</mi><mn>2</mn></msub></mtd></mtr><mtr><mtd><msub><mi>s</mi><mn>2</mn></msub><mo>&#x0002B;</mo><msub><mi>c</mi><mn>2</mn></msub><mo>&#x02212;</mo><msub><mi>s</mi><mn>1</mn></msub></mtd><mtd><msub><mi>c</mi><mn>2</mn></msub></mtd><mtd><msub><mi>s</mi><mn>1</mn></msub><mo>&#x02212;</mo><msub><mi>c</mi><mn>2</mn></msub></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。",
        "steps": [
          "沿第一行展开，特征式为 (λ−3)[λ(λ−2)+1]+(2−λ)+1+2(λ−2)。化简得 λ³−5λ²+8λ−4。",
          "展开特征式得 (λ−1)(λ−2)²，A−2I 秩为 2，故根 2 只有一个块。",
          "A−2I=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>−1</span><span>1</span><span>0</span><span>−1</span><span>2</span><span>1</span><span>−2</span></span>，其第 1、2 行和第 1、2 列交出的子式为 −1，行列式为零，故秩正好为 2。各块阶数合计为 3，其中 2 对应一个二阶块，1 对应一个一阶块。",
          "最大不变因子为三次最小多项式，其余为 1。",
          "令 B=A−2I，在 2 处匹配函数值和导数，在 1 处匹配值。",
          "于是 sin A=sin 2 I+cos 2 B+(sin 1−sin 2+cos 2)B²。",
          "列出系数方程。令 p(z)=u+v(z−2)+w(z−2)²，则 u=sin 2，v=cos 2，u−v+w=sin 1。所以 w=sin 1−sin 2+cos 2。",
          "计算 B²=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>0</span><span>0</span><span>−1</span><span>0</span><span>1</span><span>−1</span><span>0</span><span>1</span></span>。代入 sin A=uI+vB+wB² 即得所求，无需再求 Jordan 基。",
          "按对应位置相加。记 <math><mrow><msub><mi>s</mi><mn>1</mn></msub><mo>&#x0003D;</mo><mi>sin</mi><mn>1</mn></mrow></math>，<math><mrow><msub><mi>s</mi><mn>2</mn></msub><mo>&#x0003D;</mo><mi>sin</mi><mn>2</mn></mrow></math>，<math><mrow><msub><mi>c</mi><mn>2</mn></msub><mo>&#x0003D;</mo><mi>cos</mi><mn>2</mn></mrow></math>。<br><math><mrow><mi>sin</mi><mi>A</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><msub><mi>s</mi><mn>2</mn></msub><mo>&#x0002B;</mo><msub><mi>c</mi><mn>2</mn></msub></mtd><mtd><msub><mi>c</mi><mn>2</mn></msub></mtd><mtd><mo>&#x02212;</mo><msub><mi>c</mi><mn>2</mn></msub></mtd></mtr><mtr><mtd><msub><mi>s</mi><mn>2</mn></msub><mo>&#x02212;</mo><msub><mi>s</mi><mn>1</mn></msub></mtd><mtd><msub><mi>s</mi><mn>2</mn></msub></mtd><mtd><msub><mi>s</mi><mn>1</mn></msub><mo>&#x02212;</mo><msub><mi>s</mi><mn>2</mn></msub></mtd></mtr><mtr><mtd><msub><mi>s</mi><mn>2</mn></msub><mo>&#x0002B;</mo><msub><mi>c</mi><mn>2</mn></msub><mo>&#x02212;</mo><msub><mi>s</mi><mn>1</mn></msub></mtd><mtd><msub><mi>c</mi><mn>2</mn></msub></mtd><mtd><msub><mi>s</mi><mn>1</mn></msub><mo>&#x02212;</mo><msub><mi>c</mi><mn>2</mn></msub></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。"
        ],
        "sec": "解答题",
        "label": "六",
        "pts": 11,
        "page": "76",
        "type": "解答",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页"
      },
      {
        "topic": "Hermite 谱与广义逆",
        "q": "证明 Hermite 阵的特征值全实。若 A 列满秩，证明其 {1,3} 逆唯一且等于 A⁺。",
        "a": "两命题均成立。",
        "steps": [
          "对 Hermite 阵取特征向量，λ=xᴴAx/(xᴴx)，分子等于自身共轭，故为实数。",
          "设 X 满足 AXA=A 和 (AX)ᴴ=AX，从列满秩得 XA=I。",
          "于是 AᴴAX=AᴴXᴴAᴴ=(XA)ᴴAᴴ=Aᴴ。",
          "解得 X=(AᴴA)⁻¹Aᴴ=A⁺。",
          "唯一性还要检查存在性。令 X₀=(AᴴA)⁻¹Aᴴ，则 X₀A=I，从而 AX₀A=A。且 AᴴA 的逆是 Hermite 阵，所以 AX₀=A(AᴴA)⁻¹Aᴴ 自伴。故 X₀ 确实是满足要求的 {1,3} 逆。"
        ],
        "sec": "解答题",
        "label": "七",
        "pts": 10,
        "page": "77",
        "type": "解答",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "20d",
    "title": "2020–2021 · 矩阵论",
    "src": "往年题.zip · 2020年试题及答案",
    "note": "沿用原稿跳号。部分答案有印刷冲突，解析以题干为准。 对照汇编第 111–118 页。 不同版本见「2021、2025 · 汇编异题对照」。",
    "items": [
      {
        "topic": "Jordan 块和因子",
        "q": "B 与 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>2</span></span> 相似，求最小多项式、不变因子和初等因子。",
        "a": "m=(λ−1)²(λ−2)，不变因子 1,1,m，初等因子 (λ−1)²、λ−2。",
        "steps": [
          "前两维为二阶 Jordan 块。",
          "右下角是正 2，对应因子为 λ−2，原解误写成 λ+2。",
          "两因子互素，其乘积是最小多项式。",
          "根 1 有一个二阶块，所以特征因子为 (λ−1)²。根 2 是单根，给 λ−2。两因子没有公因子，排列时均放在最后一列，前两列补 1。",
          "检验可令 λ=2。因为 2 是特征值，最小多项式在 2 处必须为零，因此含 λ+2 的旧答案不能成立。"
        ],
        "sec": "一 填空题",
        "label": "1",
        "pts": 6,
        "page": "1",
        "type": "填空",
        "cat": "Smith 形与初等因子",
        "link": "6-4",
        "summary": "不变因子按整除关系排列，同一根的初等因子按次数升序靠右对齐。末个不变因子就是最小多项式。",
        "ref": "历年卷分析 · 第 4 页"
      },
      {
        "topic": "幂零指数",
        "q": "三阶 A≠2I，A²−4A+4I=0，求 Jordan 形。",
        "a": "diag(2,J₂(2))",
        "steps": [
          "N=A−2I 非零。",
          "N²=0，故最大块恰为二阶。",
          "总阶数为 3，余下一个一阶块。"
        ],
        "sec": "一 填空题",
        "label": "2",
        "pts": 2,
        "page": "1",
        "type": "填空",
        "cat": "Jordan 形与相似",
        "link": "3-29",
        "summary": "幂零指数是让 Nᵏ=0 成立的最小正整数 k，等于零特征值对应的最大 Jordan 块阶数。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 29 页"
      },
      {
        "topic": "正交列与伪逆",
        "q": "若 A 各列正交且模长为 1，求 A⁺−Aᴴ。另设 A、B 都是酉矩阵，求 diag(A,B)⁺。",
        "a": "0，diag(Aᴴ,Bᴴ)",
        "steps": [
          "列标准正交时 AᴴA=I，列满秩公式给 A⁺=Aᴴ。",
          "分块酉矩阵仍酉。",
          "其伪逆等于共轭转置。"
        ],
        "sec": "一 填空题",
        "label": "3",
        "pts": 4,
        "page": "1",
        "type": "填空",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "子空间的交",
        "q": "V₁ 由 (1,0,0,1)、(0,1,0,1) 张成，V₂ 由 (1,1,1,0)、(0,0,0,1) 张成。求交的维数。",
        "a": "0",
        "steps": [
          "令 (a,b,0,a+b)=(c,c,c,d)。",
          "第三项给出 c=0，从而 a=b=0。",
          "最后 d=0，交只有零向量。"
        ],
        "sec": "一 填空题",
        "label": "4",
        "pts": 2,
        "page": "1",
        "type": "填空",
        "cat": "线性空间与子空间",
        "link": "7-2",
        "summary": "先核对运算和封闭性。并列各空间的基可求和的维数，两空间交的维数等于维数和减去和空间维数。",
        "ref": "期末复习考点清单 · 第 2 页"
      },
      {
        "topic": "谱范数与距离",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>2</span><span>1</span></span>，Tx=Ax，x=(1,1)ᵀ，y=(2,2)ᵀ，求 <span class=\"pnorm\">‖A‖<sub>2</sub></span> 和 Tx、Ty 的欧氏距离。",
        "a": "1+√2，√10",
        "steps": [
          "AᴴA=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>5</span><span>2</span><span>2</span><span>1</span></span>。",
          "最大根为 3+2√2，开方即谱范数。",
          "Tx=(1,3)ᵀ，Ty=(2,6)ᵀ，距离为 √10。",
          "计算 AᵀA=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>5</span><span>2</span><span>2</span><span>1</span></span>。特征方程为 (λ−5)(λ−1)−4=λ²−6λ+1=0，解得 3±2√2。",
          "较大的根 3+2√2=(1+√2)²，所以 <span class=\"pnorm\">‖A‖<sub>2</sub></span>=1+√2。变换前距离为 √(1²+1²)=√2。变换后 Tx=(1,3)ᵀ、Ty=(2,6)ᵀ，距离为 √(1²+3²)=√10。"
        ],
        "sec": "一 填空题",
        "label": "5",
        "pts": 4,
        "page": "1",
        "type": "填空",
        "cat": "范数与奇异值",
        "link": "7-12",
        "summary": "矩阵 1 范数取最大绝对列和，∞ 范数取最大绝对行和。2 范数取最大奇异值，F 范数取奇异值平方和的平方根。",
        "ref": "期末复习考点清单 · 第 12 页"
      },
      {
        "topic": "反对称阵的指数",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>-1</span><span>1</span><span>0</span></span>，求 (exp A)ᴴexp A。",
        "a": "I",
        "steps": [
          "Aᴴ=−A。",
          "指数与共轭转置可交换。",
          "exp(−A)exp(A)=I。"
        ],
        "sec": "一 填空题",
        "label": "6",
        "pts": 2,
        "page": "2",
        "type": "填空",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页"
      },
      {
        "topic": "奇异值",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>1</span><span>0</span><span>1</span><span>1</span><span>0</span><span>0</span><span>0</span></span>，求奇异值。",
        "a": "√3，1，0",
        "steps": [
          "AAᵀ 的左上块为 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>1</span><span>1</span><span>2</span></span>，其余为零。",
          "根为 3,1,0。",
          "分别开非负平方根即可。"
        ],
        "sec": "一 填空题",
        "label": "7",
        "pts": 2,
        "page": "2",
        "type": "填空",
        "cat": "奇异值分解",
        "link": "7-10",
        "summary": "这里采用 A=UΣVᴴ。先对 AᴴA 求单位特征向量 v，再取 σ=√λ、u=Av/σ。只对正奇异值作除法，零空间另补基。",
        "ref": "期末复习考点清单 · 第 10 页"
      },
      {
        "topic": "分块满秩分解",
        "q": "设 B 可逆，原稿写 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>B</span><span>0</span><span>0</span></span> ⁺。求 A 的满秩分解与 A⁺，并考虑右上角 ⁺ 为排印误差时的结果。",
        "a": "按题面 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>0</span><span>B⁻¹</span></span> (I　0)，A⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>B</span><span>0</span><span>0</span></span>。",
        "steps": [
          "令 M 为原分块矩阵，M⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>0</span><span>B⁻¹</span><span>0</span></span>，可由两投影验证。",
          "伪逆再取伪逆还原 M。",
          "原答案实际按 A=M 作答，此时 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>B</span><span>0</span></span> (0　I)，A⁺=M⁺。",
          "显式核验。记 M=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>T</span><span>0</span><span>0</span></span>，X=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>0</span><span>T⁻¹</span><span>0</span></span>，其中 T 取题中的 B。则 MX=diag(I,0)，XM=diag(0,I)，二者均为 Hermite 阵。",
          "再乘一次得 MXM=M，XMX=X。四式成立，故 M⁺=X。这也说明非零块需要转移到左下角。"
        ],
        "sec": "一 填空题",
        "label": "8",
        "pts": 4,
        "page": "2",
        "type": "填空",
        "cat": "广义逆与满秩分解",
        "link": "3-5",
        "summary": "先在原矩阵中选取 r 个线性无关列作为 B。再把每一列在这些基向量下的坐标依次排成 C，验算 BC=A。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 5 页"
      },
      {
        "topic": "相容性与通解",
        "q": "填出 Ax=b 相容的充要条件及通解。",
        "a": "AA⁺b=b，x=A⁺b+(I−A⁺A)y，y 任意。",
        "steps": [
          "AA⁺ 投影到列空间。",
          "相容即 b 在此空间中。",
          "特解 A⁺b 加上核投影生成的全部齐次解就是通解。",
          "若 b=Ax₀，则 AA⁺b=AA⁺Ax₀=Ax₀=b。反之，若 AA⁺b=b，取 x₀=A⁺b 即得特解。",
          "任意 y 满足 A(I−A⁺A)y=0。反过来对任意齐次解 h，有 (I−A⁺A)h=h，所以此形式正好给出全部齐次解。特解加上它们即为通解。"
        ],
        "sec": "一 填空题",
        "label": "9",
        "pts": 4,
        "page": "2",
        "type": "填空",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "积分内积",
        "q": "次数小于 3 的实多项式空间，内积为 <math><mrow><msubsup><mo>&#x0222B;</mo><mrow><mo>&#x02212;</mo><mn>1</mn></mrow><mrow><mn>1</mn></mrow></msubsup><mi>f</mi><mo stretchy=\"false\">&#x00028;</mo><mi>x</mi><mo stretchy=\"false\">&#x00029;</mo><mi>g</mi><mo stretchy=\"false\">&#x00028;</mo><mi>x</mi><mo stretchy=\"false\">&#x00029;</mo><mspace width=\"0.167em\" /><mi>d</mi><mi>x</mi></mrow></math>，求一组标准正交基。",
        "a": "1/√2，√(3/2)x，√(5/8)(3x²−1)。",
        "steps": [
          "以 1,x,x² 为初始基。区间 [−1,1] 关于 0 对称，所有奇次幂积分为零。偶次幂的积分为 <math><mrow><msubsup><mo>&#x0222B;</mo><mrow><mo>&#x02212;</mo><mn>1</mn></mrow><mn>1</mn></msubsup><msup><mi>x</mi><mrow><mn>2</mn><mi>k</mi></mrow></msup><mi>d</mi><mi>x</mi><mo>&#x0003D;</mo><mn>2</mn><mo>&#x0002F;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>2</mn><mi>k</mi><mo>&#x0002B;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。",
          "取 u₁=1，模平方为 2，所以 q₁=1/√2。第二个向量 x 与常数正交，取 u₂=x，模平方为 2/3，所以 q₂=√(3/2)x。",
          "第三个向量 x² 在 u₁ 上的投影系数为 (2/3)/2=1/3，在 u₂ 上的投影系数为 0。减去投影得 u₃=x²−1/3。",
          "计算 <math><mrow><msubsup><mo>&#x0222B;</mo><mrow><mo>&#x02212;</mo><mn>1</mn></mrow><mn>1</mn></msubsup><mo stretchy=\"false\">&#x00028;</mo><msup><mi>x</mi><mn>2</mn></msup><mo>&#x02212;</mo><mn>1</mn><mo>&#x0002F;</mo><mn>3</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mn>2</mn></msup><mi>d</mi><mi>x</mi><mo>&#x0003D;</mo><mn>2</mn><mo>&#x0002F;</mo><mn>5</mn><mo>&#x02212;</mo><mn>4</mn><mo>&#x0002F;</mo><mn>9</mn><mo>&#x0002B;</mo><mn>2</mn><mo>&#x0002F;</mo><mn>9</mn><mo>&#x0003D;</mo><mn>8</mn><mo>&#x0002F;</mo><mn>45</mn></mrow></math>，故 q₃=√(45/8)(x²−1/3)=√(5/8)(3x²−1)。",
          "三者已经单位化且相互正交，数量等于空间维数 3，所以 (q₁,q₂,q₃) 为所求标准正交基。"
        ],
        "sec": "二 计算题",
        "label": "1",
        "pts": 8,
        "page": "2",
        "type": "解答",
        "cat": "内积与正交化",
        "link": "6-10",
        "summary": "先写题目规定的内积。求正交补要逐个令内积为零，正交化要先减投影再单位化。",
        "ref": "历年卷分析 · 第 10 页"
      },
      {
        "topic": "多项式矩阵",
        "q": "四阶 A 的 λI−A 等价于 diag(λ−1,λ−2,(λ−2)²,1)（原行公式重叠，按答案等价复原）。求各类因子、最小多项式及 Jordan 形。",
        "a": "初等因子 λ−1、λ−2、(λ−2)²。J=diag(1,2,J₂(2))。",
        "steps": [
          "特征根 1 占一维，根 2 占三维。",
          "按同根因子靠右排列。",
          "不变因子 1,1,λ−2,(λ−1)(λ−2)²，最后一个即最小多项式。",
          "根 2 对应两个初等因子 λ−2 与 (λ−2)²，由小到大分别放在倒数第二列和最后一列。其余根各只有一个一次因子，全部放在最后一列。空列补 1。",
          "逐列乘积按整除关系给出 Smith 形对角元。由 (λ−2)² 读出二阶块 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>1</span><span>0</span><span>2</span></span>，另一个 λ−2 单独给出一阶块，不能把两者合成三阶块。",
          "行列式因子由不变因子累乘得到 D₁=D₂=1、D₃=λ−2、D₄=(λ−1)(λ−2)³。特征多项式是 D₄，最小多项式是 D₄/D₃。"
        ],
        "sec": "二 计算题",
        "label": "2",
        "pts": 8,
        "page": "3",
        "type": "解答",
        "cat": "Smith 形与初等因子",
        "link": "6-4",
        "summary": "不变因子按整除关系排列，同一根的初等因子按次数升序靠右对齐。末个不变因子就是最小多项式。",
        "ref": "历年卷分析 · 第 4 页"
      },
      {
        "topic": "加权正交补",
        "q": "内积为 ∑ⱼ₌₁⁴ j xⱼyⱼ，求 (1,1,1,1)ᵀ 和 (−1,−1,1,1)ᵀ 张成空间的正交补。",
        "a": "span{(−2,1,0,0)ᵀ,(0,0,−4,3)ᵀ}",
        "steps": [
          "分别令两内积为零。",
          "按权重 1、2、3、4 展开，得 x₁+2x₂+3x₃+4x₄=0 和 −x₁−2x₂+3x₃+4x₄=0。",
          "相加给出 3x₃+4x₄=0，相减给出 x₁+2x₂=0。",
          "两组自由量各给一个基向量。",
          "取 x₂=s，x₄=3t，则 x₁=−2s、x₃=−4t。因此 x=s(−2,1,0,0)ᵀ+t(0,0,−4,3)ᵀ。两向量独立，构成正交补的基。"
        ],
        "sec": "二 计算题",
        "label": "3",
        "pts": 8,
        "page": "4",
        "type": "解答",
        "cat": "内积与正交化",
        "link": "6-10",
        "summary": "先写题目规定的内积。求正交补要逐个令内积为零，正交化要先减投影再单位化。",
        "ref": "历年卷分析 · 第 10 页"
      },
      {
        "topic": "盖尔圆隔离",
        "q": "用盖尔圆隔离 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span><span>9</span><span>1.3</span><span>-2</span><span>1</span><span>0</span><span>15</span><span>1.4</span><span>0</span><span>-1</span><span>0</span><span>4</span></span> 的特征值，画图表示。",
        "a": "D=diag(1.8,1,1,1)，画 DAD⁻¹ 对应圆，圆心 1,9,15,4，半径 1.8,3.3+5/9,1.4+5/9,1。",
        "steps": [
          "按行得圆心 1、9、15、4，半径分别为 1、1+1.3+2=4.3、1+1.4=2.4、1。第二盘与第三盘的圆心距为 6，而 4.3+2.4=6.7，两盘重叠。第二盘与第四盘也重叠。<figure class=\"discs\"><figcaption>变换前 · 有圆盘接触或重叠</figcaption><svg viewBox=\"0 0 610 354\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　1，半径 1。D₂　9，半径 4.3。D₃　15，半径 2.4。D₄　4，半径 1\"><rect width=\"610\" height=\"354\" fill=\"#fbfdfd\"/><path d=\"M16.16 17 V329\" stroke=\"#dae6eb\"/><text x=\"16.16\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−2</text><path d=\"M69.84 17 V329\" stroke=\"#dae6eb\"/><text x=\"69.84\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M123.53 17 V329\" stroke=\"#dae6eb\"/><text x=\"123.53\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M177.21 17 V329\" stroke=\"#dae6eb\"/><text x=\"177.21\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M230.89 17 V329\" stroke=\"#dae6eb\"/><text x=\"230.89\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M284.58 17 V329\" stroke=\"#dae6eb\"/><text x=\"284.58\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M338.26 17 V329\" stroke=\"#dae6eb\"/><text x=\"338.26\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">10</text><path d=\"M391.95 17 V329\" stroke=\"#dae6eb\"/><text x=\"391.95\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">12</text><path d=\"M445.63 17 V329\" stroke=\"#dae6eb\"/><text x=\"445.63\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">14</text><path d=\"M499.32 17 V329\" stroke=\"#dae6eb\"/><text x=\"499.32\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">16</text><path d=\"M553.0 17 V329\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">18</text><path d=\"M32 284.37 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"290.37\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−4</text><path d=\"M32 230.68 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"236.68\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 177.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"183.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 123.32 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"129.32\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 69.63 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"75.63\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M31 177.0 H589 l-9 -4 m9 4 l-9 4 M69.84 329 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"167.0\">Re</text><text x=\"78.84\" y=\"22\">Im</text></g><circle cx=\"311.42\" cy=\"177.0\" r=\"115.42\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"311.42\" cy=\"177.0\" r=\"4\" fill=\"#365ec0\"/><text x=\"311.42\" y=\"49.58\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"472.47\" cy=\"177.0\" r=\"64.42\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"472.47\" cy=\"177.0\" r=\"4\" fill=\"#a44c10\"/><text x=\"472.47\" y=\"100.58\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"96.68\" cy=\"177.0\" r=\"26.84\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"96.68\" cy=\"177.0\" r=\"4\" fill=\"#006d66\"/><text x=\"96.68\" y=\"138.16\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"177.21\" cy=\"177.0\" r=\"26.84\" fill=\"#814298\" fill-opacity=\".11\" stroke=\"#814298\" stroke-width=\"2.6\"/><circle cx=\"177.21\" cy=\"177.0\" r=\"4\" fill=\"#814298\"/><text x=\"177.21\" y=\"138.16\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#814298\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₄</text><g class=\"eigmarks\"><path d=\"M87.41 171.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M161.07 171.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M319.18 171.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M466.13 171.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　1，半径 1</span><span style=\"color:#365ec0\">D₂　9，半径 4.3</span><span style=\"color:#a44c10\">D₃　15，半径 2.4</span><span style=\"color:#814298\">D₄　4，半径 1</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 0.878，3.622，9.513，14.987。这些近似值仅用于核对图形。</p></details></figure>",
          "令 D=diag(t,1,1,1)，t>0。对 B=DAD⁻¹，元素 bᵢⱼ=dᵢaᵢⱼ/dⱼ，故第一行非对角元乘 t，第一列其余元素除以 t。圆心不变，新半径依次为 t、3.3+1/t、1.4+1/t、1。",
          "按圆心 1、4、9、15 排序。相邻圆盘要分离，须 t+1<3、1+3.3+1/t<5、3.3+1.4+2/t<6。解得 20/13<t<2。取 t=9/5，故 1/t=5/9。",
          "于是 B=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>9/5</span><span>0</span><span>0</span><span>5/9</span><span>9</span><span>1.3</span><span>-2</span><span>5/9</span><span>0</span><span>15</span><span>1.4</span><span>0</span><span>-1</span><span>0</span><span>4</span></span>。按原行序分别作 D(1,1.8)、D(9,3.3+5/9)、D(15,1.4+5/9)、D(4,1)。<figure class=\"discs\"><figcaption>隔离后 · 每盘恰有一个根</figcaption><svg viewBox=\"0 0 610 354\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　1，半径 1.8。D₂　9，半径 3.3+5/9。D₃　15，半径 1.4+5/9。D₄　4，半径 1\"><rect width=\"610\" height=\"354\" fill=\"#fbfdfd\"/><path d=\"M16.16 17 V329\" stroke=\"#dae6eb\"/><text x=\"16.16\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−2</text><path d=\"M69.84 17 V329\" stroke=\"#dae6eb\"/><text x=\"69.84\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M123.53 17 V329\" stroke=\"#dae6eb\"/><text x=\"123.53\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M177.21 17 V329\" stroke=\"#dae6eb\"/><text x=\"177.21\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M230.89 17 V329\" stroke=\"#dae6eb\"/><text x=\"230.89\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M284.58 17 V329\" stroke=\"#dae6eb\"/><text x=\"284.58\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M338.26 17 V329\" stroke=\"#dae6eb\"/><text x=\"338.26\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">10</text><path d=\"M391.95 17 V329\" stroke=\"#dae6eb\"/><text x=\"391.95\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">12</text><path d=\"M445.63 17 V329\" stroke=\"#dae6eb\"/><text x=\"445.63\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">14</text><path d=\"M499.32 17 V329\" stroke=\"#dae6eb\"/><text x=\"499.32\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">16</text><path d=\"M553.0 17 V329\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">18</text><path d=\"M32 284.37 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"290.37\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−4</text><path d=\"M32 230.68 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"236.68\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 177.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"183.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 123.32 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"129.32\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 69.63 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"75.63\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M31 177.0 H589 l-9 -4 m9 4 l-9 4 M69.84 329 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"167.0\">Re</text><text x=\"78.84\" y=\"22\">Im</text></g><circle cx=\"311.42\" cy=\"177.0\" r=\"103.49\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"311.42\" cy=\"177.0\" r=\"4\" fill=\"#365ec0\"/><text x=\"311.42\" y=\"61.510000000000005\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"472.47\" cy=\"177.0\" r=\"52.49\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"472.47\" cy=\"177.0\" r=\"4\" fill=\"#a44c10\"/><text x=\"472.47\" y=\"112.50999999999999\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"96.68\" cy=\"177.0\" r=\"48.32\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"96.68\" cy=\"177.0\" r=\"4\" fill=\"#006d66\"/><text x=\"96.68\" y=\"116.68\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"177.21\" cy=\"177.0\" r=\"26.84\" fill=\"#814298\" fill-opacity=\".11\" stroke=\"#814298\" stroke-width=\"2.6\"/><circle cx=\"177.21\" cy=\"177.0\" r=\"4\" fill=\"#814298\"/><text x=\"177.21\" y=\"138.16\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#814298\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₄</text><g class=\"eigmarks\"><path d=\"M87.41 171.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M161.07 171.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M319.18 171.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M466.13 171.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　1，半径 1.8</span><span style=\"color:#365ec0\">D₂　9，半径 3.3+5/9</span><span style=\"color:#a44c10\">D₃　15，半径 1.4+5/9</span><span style=\"color:#814298\">D₄　4，半径 1</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 0.878，3.622，9.513，14.987。这些近似值仅用于核对图形。</p></details></figure>",
          "从左到右相邻三对的半径和约为 2.800、4.856、5.811，分别小于圆心距 3、5、6。它们在实轴上的投影区间已经互不相交，圆盘也就两两分离。",
          "每个孤立盘按代数重数恰含一根。矩阵为实矩阵，若其中有非实根，其共轭根必落在同一盘内，矛盾。四个盘各含原矩阵的一个互异实特征值。"
        ],
        "sec": "二 计算题",
        "label": "4",
        "pts": 8,
        "page": "4",
        "type": "解答",
        "cat": "盖尔圆盘",
        "link": "4-14",
        "summary": "先找出相交或相切的圆盘，再用对角相似变换调整半径。相似变换保持特征值，分离后的区域同样适用于原矩阵。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 14 页",
        "more": [
          "4-15"
        ]
      },
      {
        "topic": "线性变换的像和核",
        "q": "V 的基为 x₁,x₂,x₃,x₄。T 将前三个都映到 x₁，将 x₄ 映到 x₂。求像和核各一组基。",
        "a": "像的基 x₁,x₂，核的基 x₂−x₁,x₃−x₁。",
        "steps": [
          "任意向量的像为 (c₁+c₂+c₃)x₁+c₄x₂。",
          "两项系数可独立变化。",
          "令其均为零，取 c₂,c₃ 自由即得核的基。",
          "解得 c₄=0，c₁=−c₂−c₃。故原向量为 c₂(x₂−x₁)+c₃(x₃−x₁)。令 (c₂,c₃) 分别为 (1,0)、(0,1)，得到两条独立的核向量。像与核的维数之和为 2+2=4。"
        ],
        "sec": "二 计算题",
        "label": "5",
        "pts": 8,
        "page": "5",
        "type": "解答",
        "cat": "像与核",
        "link": "2-6",
        "summary": "核由齐次方程得到，像由变换矩阵的主元列张成。核的维数加秩等于定义域维数。",
        "ref": "第二章 · 线性映射与线性变换 · 第 6 页"
      },
      {
        "topic": "指数的谱分解",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3</span><span>2</span><span>1</span><span>4</span></span>，求 exp A 的谱分解与谱半径。",
        "a": "exp A=e²(5I−A)/3+e⁵(A−2I)/3，谱半径 e⁵。",
        "steps": [
          "特征方程 (λ−2)(λ−5)=0。",
          "插值得 E₂=(5I−A)/3，E₅=(A−2I)/3。",
          "对两个根取指数，保留谱阵，较大模为 e⁵。",
          "按不同特征值分别计算谱投影。对根 λ，取多项式在 λ 点为 1、其余各根处为 0，即 <math><mrow><msub><mi>P</mi><mi>&#x003BB;</mi></msub><mo>&#x0003D;</mo><msub><mo>&#x0220F;</mo><mrow><mi>&#x003BC;</mi><mo>&#x02260;</mo><mi>&#x003BB;</mi></mrow></msub><mfrac><mrow><mi>A</mi><mo>&#x02212;</mo><mi>&#x003BC;</mi><mi>I</mi></mrow><mrow><mi>&#x003BB;</mi><mo>&#x02212;</mo><mi>&#x003BC;</mi></mrow></mfrac></mrow></math>。",
          "λ=2 时，P(2)=(A−(5)I)/(−3)=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>−2</span><span>−1</span><span>1</span></span>/3。",
          "λ=5 时，P(5)=(A−(2)I)/(3)=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>2</span><span>1</span><span>2</span></span>/3。",
          "核对各投影之和为 I，且 AP(λ)=λP(λ)。因此 A=A∑P(λ)=(2)P(2) + (5)P(5)。不同投影相乘为零，同一个投影的正整数次幂保持不变。",
          "矩阵指数按谱分解给出 eᴬ=e²P(2)+e⁵P(5)，特征值为 e² 和 e⁵，两者均为正数，谱半径是 e⁵。"
        ],
        "sec": "解答题",
        "label": "四",
        "pts": 10,
        "page": "6",
        "type": "解答",
        "cat": "谱分解",
        "link": "6-5",
        "summary": "可对角化时 A=∑λⱼEⱼ，谱阵两两相乘为零、和为 I。计算函数只需将系数换成 f(λⱼ)。",
        "ref": "历年卷分析 · 第 5 页"
      },
      {
        "topic": "满秩分解与方程",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>0</span><span>3</span><span>0</span><span>2</span><span>-4</span><span>0</span><span>2</span><span>0</span><span>0</span><span>6</span><span>0</span><span>-3</span><span>6</span><span>0</span></span>，b=(1,2,2,−3)ᵀ。求满秩分解、伪逆，判断 Ax=b 是否相容并求最优解。",
        "a": "A⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>13</span><span>0</span><span>26</span><span>0</span><span>0</span><span>20</span><span>0</span><span>-30</span><span>0</span><span>-40</span><span>0</span><span>60</span><span>39</span><span>0</span><span>78</span><span>0</span></span> /650。相容，最短解 (1,2,−4,3)ᵀ/10。",
        "steps": [
          "先对系数矩阵作初等行变换。R₃ ← R₃ − 2R₁，R₂ ← R₂/(2)，R₄ ← R₄ + 3R₂。行最简形为 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>0</span><span>3</span><span>0</span><span>1</span><span>−2</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>，主元在第 1、2 列，所以 rank A=2。",
          "选原矩阵主元列得到 F=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>2</span><span>2</span><span>0</span><span>0</span><span>−3</span></span>。行最简形的非零行构成 G=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>0</span><span>3</span><span>0</span><span>1</span><span>−2</span><span>0</span></span>。G 的各列给出原列在 F 下的坐标，故 A=FG，且 F 列满秩、G 行满秩。",
          "计算两个可逆的 Gram 矩阵。FᵀF=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>5</span><span>0</span><span>0</span><span>13</span></span>，GGᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>10</span><span>0</span><span>0</span><span>5</span></span>。它们的行列式分别为 65、50。用二阶伴随矩阵公式，得 (FᵀF)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>13</span><span>0</span><span>0</span><span>5</span></span>/65，(GGᵀ)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>2</span></span>/10。",
          "先求两个单侧逆。F⁺=(FᵀF)⁻¹Fᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>13</span><span>0</span><span>26</span><span>0</span><span>0</span><span>10</span><span>0</span><span>−15</span></span>/65，G⁺=Gᵀ(GGᵀ)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>2</span><span>0</span><span>−4</span><span>3</span><span>0</span></span>/10。满秩分解允许反序相乘，故 A⁺=G⁺F⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>13</span><span>0</span><span>26</span><span>0</span><span>0</span><span>20</span><span>0</span><span>−30</span><span>0</span><span>−40</span><span>0</span><span>60</span><span>39</span><span>0</span><span>78</span><span>0</span></span>/650。",
          "先将 b 投影到列空间。y=F⁺b=(1,1)ᵀ，Fy=(1,2,2,−3)ᵀ。这恰好是 b，故方程相容。",
          "求解 Gx=y 时令 x=Gᵀw，这样 x 与 N(G) 正交。代入得 GGᵀw=y，解得 w=(1/10,1/5)ᵀ。于是 x₀=Gᵀw=A⁺b=(1/10,1/5,−2/5,3/10)ᵀ。",
          "验算 Ax₀=(1,2,2,−3)ᵀ。代回满足原方程。任意其他解都可写成 x₀+h，其中 h∈N(A)=N(G)。于是 <span class=\"pnorm\">‖x₀+h‖<sub>2</sub></span>²=<span class=\"pnorm\">‖x₀‖<sub>2</sub></span>²+<span class=\"pnorm\">‖h‖<sub>2</sub></span>²，故仅 h=0 时范数最小。"
        ],
        "sec": "解答题",
        "label": "五",
        "pts": 10,
        "page": "8",
        "type": "解答",
        "cat": "最小二乘",
        "link": "6-9",
        "summary": "先看 AA⁺b 是否等于 b。A⁺b 始终满足正规方程，并在所有最小二乘解中长度最小。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "常系数系统",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>-1</span><span>1</span><span>2</span><span>1</span><span>-1</span><span>0</span><span>1</span></span>，b(t)=e²ᵗ(−1,0,1)ᵀ，初值 (0,1,0)ᵀ。求 exp(At) 及 x′=Ax+b(t) 的解。",
        "a": "exp(At)=I+(e²ᵗ−1)A/2，x=e²ᵗ(−t,1,t)ᵀ。",
        "steps": [
          "先计算 A²=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>0</span><span>−2</span><span>2</span><span>4</span><span>2</span><span>−2</span><span>0</span><span>2</span></span>=2A。再乘 A 可知每次幂都会多一个因子 2。归纳得 k≥1 时 Aᵏ=2ᵏ⁻¹A。",
          "把常数项和其余项分开，Φ(t)=exp(tA)=I+[t+2t²/2!+2²t³/3!+⋯]A=I+(e²ᵗ−1)A/2。",
          "具体写出基础解矩阵。令 h=(e²ᵗ−1)/2，则 Φ(t)=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1+h</span><span>0</span><span>−h</span><span>h</span><span>1+2h</span><span>h</span><span>−h</span><span>0</span><span>1+h</span></span>。Φ′=AΦ 且 Φ(0)=I，故这三列组成基础解系。",
          "令初值 c=(0,1,0)ᵀ，外力方向 u=(−1,0,1)ᵀ。直接相乘有 Ac=(0,2,0)ᵀ=2c，Au=(−2,0,2)ᵀ=2u。故 Φ(t)c=e²ᵗc，Φ(t)u=e²ᵗu。",
          "常数变易公式给出 <math><mrow><mi>x</mi><mo stretchy=\"false\">&#x00028;</mo><mi>t</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mi>&#x003A6;</mi><mo stretchy=\"false\">&#x00028;</mo><mi>t</mi><mo stretchy=\"false\">&#x00029;</mo><mi>c</mi><mo>&#x0002B;</mo><msubsup><mo>&#x0222B;</mo><mn>0</mn><mi>t</mi></msubsup><mi>&#x003A6;</mi><mo stretchy=\"false\">&#x00028;</mo><mi>t</mi><mo>&#x02212;</mo><mi>s</mi><mo stretchy=\"false\">&#x00029;</mo><mi>b</mi><mo stretchy=\"false\">&#x00028;</mo><mi>s</mi><mo stretchy=\"false\">&#x00029;</mo><mspace width=\"0.167em\" /><mi>d</mi><mi>s</mi></mrow></math>。其中 <math><mrow><mi>&#x003A6;</mi><mo stretchy=\"false\">&#x00028;</mo><mi>t</mi><mo>&#x02212;</mo><mi>s</mi><mo stretchy=\"false\">&#x00029;</mo><mi>b</mi><mo stretchy=\"false\">&#x00028;</mo><mi>s</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><msup><mi>e</mi><mrow><mn>2</mn><mo stretchy=\"false\">&#x00028;</mo><mi>t</mi><mo>&#x02212;</mo><mi>s</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></msup><msup><mi>e</mi><mrow><mn>2</mn><mi>s</mi></mrow></msup><mi>u</mi><mo>&#x0003D;</mo><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup><mi>u</mi></mrow></math>，被积函数与 s 无关，积分等于 te²ᵗu。",
          "故 x(t)=e²ᵗ(c+tu)=e²ᵗ(−t,1,t)ᵀ。代 t=0 得 c，求导得 x′=2x+e²ᵗu，又 Ax=2x，两边一致。"
        ],
        "sec": "解答题",
        "label": "六",
        "pts": 10,
        "page": "9",
        "type": "解答",
        "cat": "常系数微分方程",
        "link": "6-10",
        "summary": "齐次系统的基础解矩阵可取 exp(tA)。非齐次时再加从 0 到 t 的 exp((t−s)A)b(s) 积分。",
        "ref": "历年卷分析 · 第 10 页"
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "20jan",
    "title": "2020.01.08 · 第一学期 B 卷",
    "src": "V",
    "note": "2020 年 1 月 8 日，2019–2020 学年第一学期。已核对合卷，第一大题按每空 3 分。 对照汇编第 89–92 页。",
    "items": [
      {
        "topic": "子空间的和与交",
        "q": "V₁ 由 (1,2,1,0)ᵀ、(−1,1,1,1)ᵀ 张成，V₂ 由 (2,−1,0,1)ᵀ、(1,−1,3,7)ᵀ 张成。求和、交的维数。",
        "a": "3，1",
        "steps": [
          "两组各自线性无关。",
          "合并四列为 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>−1</span><span>2</span><span>1</span><span>2</span><span>1</span><span>−1</span><span>−1</span><span>1</span><span>1</span><span>0</span><span>3</span><span>0</span><span>1</span><span>1</span><span>7</span></span>。用第一列对应的主元消去下方元素，接着用第 4 行消第二列，可化为 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>0</span><span>−1</span><span>0</span><span>1</span><span>0</span><span>4</span><span>0</span><span>0</span><span>1</span><span>3</span><span>0</span><span>0</span><span>0</span><span>0</span></span>。",
          "这说明第四列等于负第一列加四倍第二列再加三倍第三列，前三列独立。",
          "将四个向量并列，行化简得到三个主元，故和为 3 维。",
          "交的维数为 2+2−3=1。"
        ],
        "sec": "一 填空题",
        "label": "1",
        "pts": 6,
        "page": "52",
        "type": "填空",
        "cat": "线性空间与子空间",
        "link": "7-2",
        "summary": "先核对运算和封闭性。并列各空间的基可求和的维数，两空间交的维数等于维数和减去和空间维数。",
        "ref": "期末复习考点清单 · 第 2 页"
      },
      {
        "topic": "Smith 标准形",
        "q": "求 diag(λ²+λ,λ,(λ+1)²) 的 Smith 形。",
        "a": "diag(1,λ(λ+1),λ(λ+1)²)",
        "steps": [
          "一阶最大公因式为 1。",
          "两两乘积的最大公因式为 λ(λ+1)。",
          "行列式为 λ²(λ+1)³，相邻行列式因子相除即得。",
          "三个非零二阶子式分别为 λ²(λ+1)、λ(λ+1)³ 和 λ(λ+1)²。公共项只剩一份 λ 和一份 λ+1。故 d₂=D₂/D₁=λ(λ+1)，d₃=D₃/D₂=λ(λ+1)²，满足 d₂ 整除 d₃。"
        ],
        "sec": "一 填空题",
        "label": "2",
        "pts": 3,
        "page": "52",
        "type": "填空",
        "cat": "Smith 形与初等因子",
        "link": "6-4",
        "summary": "不变因子按整除关系排列，同一根的初等因子按次数升序靠右对齐。末个不变因子就是最小多项式。",
        "ref": "历年卷分析 · 第 4 页"
      },
      {
        "topic": "级数边界",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>0</span><span>-1</span><span>1</span><span>0</span><span>0</span><span>-1</span></span>，判断 ∑ₖ₌₁^∞ Aᵏ/k² 收敛还是发散。",
        "a": "收敛但不绝对收敛",
        "steps": [
          "单独看二阶块 J=−I+N，其中 N=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>1</span><span>0</span><span>0</span></span>，N²=0。二项展开只有前两项，Jᵏ=(−1)ᵏI+k(−1)ᵏ⁻¹N。",
          "将 Jᵏ 除以 k²，主对角线上的级数由收敛的 ∑1/k² 控制，右上角则多出系数 k。",
          "对角项的模为 1/k²。",
          "(2,3) 项为 (−1)ᵏ⁻¹/k，交错收敛。",
          "逐元素判定收敛，调和级数发散排除绝对收敛。",
          "具体地，矩阵项的最大元素模至少为 1/k，而 ∑1/k 发散。因此矩阵级数只有条件收敛性。"
        ],
        "sec": "一 填空题",
        "label": "3",
        "pts": 3,
        "page": "52",
        "type": "填空",
        "cat": "矩阵幂与级数",
        "link": "6-8",
        "summary": "几何级数收敛等价于 ρ(A)<1。一般幂级数在收敛圆边界要考虑 Jordan 块带来的多项式因子，先检查通项。",
        "ref": "历年卷分析 · 第 8 页"
      },
      {
        "topic": "Jordan 形",
        "q": "求 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>1</span><span>1</span><span>1</span><span>2</span><span>0</span><span>0</span><span>3</span></span> 的 Jordan 形。",
        "a": "diag(J₂(1),3)",
        "steps": [
          "求 det(λI−A)。利用第三列或第三行的零元按块展开，得 (λ−3)(λ²−2λ+1)=(λ−3)(λ−1)²。所以 1 为二重根，3 为单根。",
          "A−I=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>0</span><span>1</span><span>1</span><span>0</span><span>2</span><span>0</span><span>0</span><span>2</span></span>。依次做 R₂ ↔ R₁，R₁ ← R₁ − 2R₂，R₃ ← R₃ − 2R₂，行最简形为 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span></span>。有两个主元，所以 dim N(A−I)=3−2=1。",
          "分块三角阵的根为 1,1,3。",
          "A−I 有两个独立列。",
          "根 1 只有一个独立特征向量，所以对应二阶块。",
          "因此根 1 的两个代数重数必须集中在同一个块中，根 3 对应一个一阶块。可取 J=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>3</span></span>。直接核对 tr J=tr A=5。"
        ],
        "sec": "一 填空题",
        "label": "4",
        "pts": 3,
        "page": "52",
        "type": "填空",
        "cat": "Jordan 形与相似",
        "link": "3-29",
        "summary": "同一根的代数重数看块阶数之和，几何重数看块数，最小多项式看最大块。全部块都为一阶才可对角化。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 29 页"
      },
      {
        "topic": "相容方程",
        "q": "A∈ℂᵐˣⁿ，Ax=b 相容。写出通解及解唯一的充要条件。",
        "a": "x=A⁺b+(I−A⁺A)y，y∈ℂⁿ。A 列满秩时且仅此时唯一。",
        "steps": [
          "相容说明 AA⁺b=b。",
          "I−A⁺A 是到核的正交投影，生成全部齐次解。",
          "核为零等价于列满秩。",
          "若 b=Ax₀，则 AA⁺b=AA⁺Ax₀=Ax₀=b。反之，若 AA⁺b=b，取 x₀=A⁺b 即得特解。",
          "任意 y 满足 A(I−A⁺A)y=0。反过来对任意齐次解 h，有 (I−A⁺A)h=h，所以此形式正好给出全部齐次解。特解加上它们即为通解。"
        ],
        "sec": "一 填空题",
        "label": "5",
        "pts": 6,
        "page": "52",
        "type": "填空",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "内积公理",
        "q": "对 ℝ² 中向量 x,y，f(x,y)=x₁y₁−x₂y₂ 能否构成内积？",
        "a": "否",
        "steps": [
          "取 x=(0,1)ᵀ。",
          "代入得 f(x,x)=−1。",
          "它不满足正定性。"
        ],
        "sec": "一 填空题",
        "label": "6",
        "pts": 3,
        "page": "52",
        "type": "填空",
        "cat": "内积与正交化",
        "link": "1-8",
        "summary": "内积必须正定且满足共轭对称和线性。欧氏距离由差向量的 2 范数给出。",
        "ref": "第一章 · 线性空间与内积空间 · 第 8 页"
      },
      {
        "topic": "重复分块的伪逆",
        "q": "A 可逆，求 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>A</span><span>A</span><span>A</span><span>A</span></span> 的伪逆。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>A⁻¹</span><span>A⁻¹</span><span>A⁻¹</span><span>A⁻¹</span></span> /4",
        "steps": [
          "全 1 二阶矩阵为 2P，P 是到 (1,1)ᵀ 的正交投影。",
          "因此其伪逆为 P/2。",
          "与 A⁻¹ 作张量积，得到系数 1/4。",
          "直接验证系数。设 X 的四个块都为 cA⁻¹，则原矩阵与 X 两个方向的乘积均为各块都是 2cI 的矩阵。再乘原矩阵得原矩阵的 4c 倍，所以 c=1/4。",
          "取该值后两乘积均为正交投影，且 X 在该投影下保持不变，四个 Penrose 条件全部满足。"
        ],
        "sec": "一 填空题",
        "label": "7",
        "pts": 3,
        "page": "52",
        "type": "填空",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "谱分解反求矩阵",
        "q": "三阶实对称阵秩为 2，根 1、2 对应向量分别为 (1,−1,1)ᵀ、(2,b,−1)ᵀ，求 A。",
        "a": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>5</span><span>1</span><span>-1</span><span>1</span><span>2</span><span>-2</span><span>-1</span><span>-2</span><span>2</span></span> /3",
        "steps": [
          "不同根的特征向量正交得 2−b−1=0，故 b=1。",
          "两向量 u,v 的模平方为 3 和 6。",
          "第三根为零，故 A=uuᵀ/3+2vvᵀ/6。",
          "把特征向量单位化，每个投影为向量与自身转置的外积除以模平方。因此 A=(<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>−1</span><span>1</span><span>−1</span><span>1</span><span>−1</span><span>1</span><span>−1</span><span>1</span></span> + <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>4</span><span>2</span><span>−2</span><span>2</span><span>1</span><span>−1</span><span>−2</span><span>−1</span><span>1</span></span>)/3。合并后得到参考矩阵。",
          "检验 Au=u、Av=2v，迹为 3，且与 u、v 都正交的向量被映为零，符合秩 2。"
        ],
        "sec": "一 填空题",
        "label": "8",
        "pts": 3,
        "page": "52",
        "type": "填空",
        "cat": "谱分解",
        "link": "6-5",
        "summary": "可对角化时 A=∑λⱼEⱼ，谱阵两两相乘为零、和为 I。计算函数只需将系数换成 f(λⱼ)。",
        "ref": "历年卷分析 · 第 5 页"
      },
      {
        "topic": "三种范数",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>-2</span><span>0</span><span>0</span><span>2</span><span>-2</span><span>0</span><span>0</span><span>3</span><span>-5</span><span>3</span><span>8</span><span>4</span><span>-6</span><span>7</span><span>4</span></span>，x=(1,−1,1,−1)ᵀ，求 <span class=\"pnorm\">‖A‖<sub>1</sub></span>、<span class=\"pnorm\">‖A‖<sub>F</sub></span>、<span class=\"pnorm\">‖Ax‖<sub>∞</sub></span>。",
        "a": "15，√237，13",
        "steps": [
          "列绝对和为 10,15,10,12。",
          "各行平方和为 5,8,107,117。",
          "Ax=(3,4,3,13)ᵀ，取最大模。",
          "第一列例如有 1+2+3+4=10。第三行模平方和为 9+25+9+64=107，第四行为 16+36+49+16=117。故 F 范数为 √(5+8+107+117)=√237。",
          "相乘时按 x 的符号对列交替加减，末分量为 4+6+7−4=13，确实是输出中绝对值最大的分量。"
        ],
        "sec": "一 填空题",
        "label": "9",
        "pts": 9,
        "page": "53",
        "type": "填空",
        "cat": "范数与奇异值",
        "link": "7-12",
        "summary": "矩阵 1 范数取最大绝对列和，∞ 范数取最大绝对行和。2 范数取最大奇异值，F 范数取奇异值平方和的平方根。",
        "ref": "期末复习考点清单 · 第 12 页"
      },
      {
        "topic": "酉矩阵",
        "q": "若 A 为 Hermite 矩阵，则 exp(iA) 是酉矩阵。",
        "a": "对",
        "steps": [
          "取共轭转置得 exp(−iAᴴ)。",
          "用 Aᴴ=A 化为 exp(−iA)。",
          "它和原矩阵相乘为 I。"
        ],
        "sec": "一 填空题",
        "label": "10",
        "pts": 3,
        "page": "53",
        "type": "判断",
        "cat": "酉矩阵与正交矩阵",
        "link": "2-13",
        "summary": "酉矩阵满足 UᴴU=I，保持内积和长度，因而每个特征值的模都等于 1。实数情形将共轭转置改为转置。",
        "ref": "第二章 · 线性映射与线性变换 · 第 13 页"
      },
      {
        "topic": "复矩阵 SVD",
        "q": "求 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>i</span><span>0</span><span>0</span><span>0</span><span>0</span></span> 的奇异值分解。",
        "a": "U=I₃，Σ 仅 (1,1) 元为 √5，V=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>-i</span><span>-i</span><span>2</span></span> /√5。",
        "steps": [
          "A 是 3×2 矩阵。选阶数较小的 AᴴA=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>4</span><span>2i</span><span>−2i</span><span>1</span></span>。它的迹为 5，行列式为 0。",
          "因此 det(λI−AᴴA)=λ²−5λ+0。解二次方程得 λ₁=5、λ₂=0。取非负平方根，σ₁=√5、σ₂=0，正奇异值共 1 个。",
          "当 λ=5 时，解 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>−1</span><span>2i</span><span>−2i</span><span>−4</span></span> z=0，可取 z=(2,−i)ᵀ。模长为 √5，故 v₁=(2,−i)ᵀ/√5。",
          "当 λ=0 时，解 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>4</span><span>2i</span><span>−2i</span><span>1</span></span> z=0，可取 z=(−i,2)ᵀ。模长为 √5，故 v₂=(−i,2)ᵀ/√5。",
          "由 u₁=Av₁/σ₁，先算 Av₁=(√5,0,0)ᵀ，再除以 √5 得 (1,0,0)ᵀ。",
          "为补齐 3 个正交单位向量，解 Aᴴz=0。将核的基正交单位化得 (0,1,0)ᵀ、(0,0,1)ᵀ。这些向量与前面由正奇异值求得的向量正交。",
          "将左奇异向量按编号排成 U 的列，右奇异向量按编号排成 V 的列。取 Σ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>√5</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>。逐列有 AV=UΣ，且 UᴴU=I、VᴴV=I，所以 A=UΣVᴴ。",
          "若只保留正奇异值，取 U、V 各自前 1 列，得简化分解 A=σ₁u₁v₁ᴴ。零空间的标准正交基可有不同选法。同一对左右奇异向量同时乘相同的单位复数不改变分解。"
        ],
        "sec": "解答题",
        "label": "二",
        "pts": 15,
        "page": "53",
        "type": "解答",
        "cat": "奇异值分解",
        "link": "7-10",
        "summary": "这里采用 A=UΣVᴴ。先对 AᴴA 求单位特征向量 v，再取 σ=√λ、u=Av/σ。只对正奇异值作除法，零空间另补基。",
        "ref": "期末复习考点清单 · 第 10 页"
      },
      {
        "topic": "盖尔圆隔离",
        "q": "实矩阵 A 的 aᵢᵢ=i，上三角 i&lt;j 时 aᵢⱼ=1/3ʲ⁻¹，下三角 i&gt;j 时 aᵢⱼ=−1/3ʲ。证明它可对角化且特征值全实。",
        "a": "有 n 个互异实特征值。",
        "steps": [
          "第 i 行以 i 为圆心。左边各项的模为 1/3 至 1/3ⁱ⁻¹，右边各项的模为 1/3ⁱ 至 1/3ⁿ⁻¹。两段正好接起来，首末行缺的一段视为空和。",
          "因此每一行的半径相同。<math><mrow><msub><mi>r</mi><mi>i</mi></msub><mo>&#x0003D;</mo><msubsup><mo>&#x02211;</mo><mrow><mi>j</mi><mo>&#x0003D;</mo><mn>1</mn></mrow><mrow><mi>n</mi><mo>&#x02212;</mo><mn>1</mn></mrow></msubsup><msup><mn>3</mn><mrow><mo>&#x02212;</mo><mi>j</mi></mrow></msup><mo>&#x0003D;</mo><mfrac><mrow><mn>1</mn><mo>&#x02212;</mo><msup><mn>3</mn><mrow><mn>1</mn><mo>&#x02212;</mo><mi>n</mi></mrow></msup></mrow><mrow><mn>2</mn></mrow></mfrac><mo>&#x0003C;</mo><mfrac><mn>1</mn><mn>2</mn></mfrac></mrow></math>。",
          "任意两个不同圆心 i、j 的距离 |i−j|≥1，而 rᵢ+rⱼ=1−3¹⁻ⁿ<1。故 n 个圆盘两两分离，按代数重数各含一个根。<figure class=\"discs\"><figcaption>取 n=4 示意 · 每个半径均为 13/27</figcaption><svg viewBox=\"0 0 610 228\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　1，半径 13/27。D₂　2，半径 13/27。D₃　3，半径 13/27。D₄　4，半径 13/27\"><rect width=\"610\" height=\"228\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V203\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"222\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M99.9 17 V203\" stroke=\"#dae6eb\"/><text x=\"99.9\" y=\"222\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0.5</text><path d=\"M156.8 17 V203\" stroke=\"#dae6eb\"/><text x=\"156.8\" y=\"222\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1</text><path d=\"M213.7 17 V203\" stroke=\"#dae6eb\"/><text x=\"213.7\" y=\"222\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1.5</text><path d=\"M270.6 17 V203\" stroke=\"#dae6eb\"/><text x=\"270.6\" y=\"222\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M327.5 17 V203\" stroke=\"#dae6eb\"/><text x=\"327.5\" y=\"222\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2.5</text><path d=\"M384.4 17 V203\" stroke=\"#dae6eb\"/><text x=\"384.4\" y=\"222\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M441.31 17 V203\" stroke=\"#dae6eb\"/><text x=\"441.31\" y=\"222\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3.5</text><path d=\"M498.21 17 V203\" stroke=\"#dae6eb\"/><text x=\"498.21\" y=\"222\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M555.11 17 V203\" stroke=\"#dae6eb\"/><text x=\"555.11\" y=\"222\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4.5</text><path d=\"M32 170.9 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"176.9\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−0.5</text><path d=\"M32 114.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"120.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 57.1 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"63.1\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0.5</text><path d=\"M31 114.0 H589 l-9 -4 m9 4 l-9 4 M43.0 203 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"104.0\">Re</text><text x=\"52.0\" y=\"22\">Im</text></g><circle cx=\"156.8\" cy=\"114.0\" r=\"54.79\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"156.8\" cy=\"114.0\" r=\"4\" fill=\"#006d66\"/><text x=\"156.8\" y=\"47.21\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"270.6\" cy=\"114.0\" r=\"54.79\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"270.6\" cy=\"114.0\" r=\"4\" fill=\"#365ec0\"/><text x=\"270.6\" y=\"47.21\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"384.4\" cy=\"114.0\" r=\"54.79\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"384.4\" cy=\"114.0\" r=\"4\" fill=\"#a44c10\"/><text x=\"384.4\" y=\"47.21\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"498.21\" cy=\"114.0\" r=\"54.79\" fill=\"#814298\" fill-opacity=\".11\" stroke=\"#814298\" stroke-width=\"2.6\"/><circle cx=\"498.21\" cy=\"114.0\" r=\"4\" fill=\"#814298\"/><text x=\"498.21\" y=\"47.21\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#814298\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₄</text><g class=\"eigmarks\"><path d=\"M167.49 108.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M252.51 108.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M374.75 108.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M491.27 108.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　1，半径 13/27</span><span style=\"color:#365ec0\">D₂　2，半径 13/27</span><span style=\"color:#a44c10\">D₃　3，半径 13/27</span><span style=\"color:#814298\">D₄　4，半径 13/27</span></div><p>图取四阶帮助观察，证明适用于任意正整数 n。</p><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 1.147，1.894，2.968，3.992。这些近似值仅用于核对图形。</p></details></figure>",
          "若某根非实，实系数特征多项式还须有它的共轭根。两根到圆心 i 的距离相同，因此同在一个孤立盘中，不可能。故全部根为实数。",
          "n 个不同的实特征值给出 n 个线性无关的实特征向量。以它们为列作可逆矩阵 P，就有 P⁻¹AP 为实对角阵。"
        ],
        "sec": "解答题",
        "label": "三",
        "pts": 10,
        "page": "54",
        "type": "解答",
        "cat": "盖尔圆盘",
        "link": "4-14",
        "summary": "相邻圆心的间距恒为 1。只要把半径严格控制在 1/2 以下，就能逐盘隔离。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 14 页",
        "more": [
          "4-15"
        ]
      },
      {
        "topic": "满秩分解与伪逆",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>1</span><span>0</span><span>1</span><span>1</span><span>2</span><span>1</span><span>2</span><span>1</span><span>0</span><span>-1</span><span>0</span><span>0</span><span>1</span><span>1</span><span>1</span></span>，b=(1,0,2,−1)ᵀ。用满秩分解求 A⁺，判断 Ax=b 是否相容并求最优解。",
        "a": "A⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>3</span><span>1</span><span>5</span><span>-2</span><span>1</span><span>2</span><span>0</span><span>1</span><span>-2</span><span>1</span><span>-5</span><span>3</span><span>1</span><span>2</span><span>0</span><span>1</span></span> /15，相容，最短解 (1,0,−1,0)ᵀ。",
        "steps": [
          "先对系数矩阵作初等行变换。R₂ ← R₂ − R₁，R₃ ← R₃ − R₁，R₁ ← R₁ − R₂，R₃ ← R₃ + R₂，R₄ ← R₄ − R₂。行最简形为 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>−1</span><span>0</span><span>0</span><span>1</span><span>1</span><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>，主元在第 1、2 列，所以 rank A=2。",
          "选原矩阵主元列得到 F=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>1</span><span>2</span><span>1</span><span>0</span><span>0</span><span>1</span></span>。行最简形的非零行构成 G=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>−1</span><span>0</span><span>0</span><span>1</span><span>1</span><span>1</span></span>。G 的各列给出原列在 F 下的坐标，故 A=FG，且 F 列满秩、G 行满秩。",
          "计算两个可逆的 Gram 矩阵。FᵀF=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3</span><span>3</span><span>3</span><span>6</span></span>，GGᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>−1</span><span>−1</span><span>3</span></span>。它们的行列式分别为 9、5。用二阶伴随矩阵公式，得 (FᵀF)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>−1</span><span>−1</span><span>1</span></span>/3，(GGᵀ)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3</span><span>1</span><span>1</span><span>2</span></span>/5。",
          "先求两个单侧逆。F⁺=(FᵀF)⁻¹Fᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>2</span><span>−1</span><span>0</span><span>1</span><span>−1</span><span>1</span></span>/3，G⁺=Gᵀ(GGᵀ)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3</span><span>1</span><span>1</span><span>2</span><span>−2</span><span>1</span><span>1</span><span>2</span></span>/5。满秩分解允许反序相乘，故 A⁺=G⁺F⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>3</span><span>1</span><span>5</span><span>−2</span><span>1</span><span>2</span><span>0</span><span>1</span><span>−2</span><span>1</span><span>−5</span><span>3</span><span>1</span><span>2</span><span>0</span><span>1</span></span>/15。",
          "先将 b 投影到列空间。y=F⁺b=(2,−1)ᵀ，Fy=(1,0,2,−1)ᵀ。这恰好是 b，故方程相容。",
          "求解 Gx=y 时令 x=Gᵀw，这样 x 与 N(G) 正交。代入得 GGᵀw=y，解得 w=(1,0)ᵀ。于是 x₀=Gᵀw=A⁺b=(1,0,−1,0)ᵀ。",
          "验算 Ax₀=(1,0,2,−1)ᵀ。代回满足原方程。任意其他解都可写成 x₀+h，其中 h∈N(A)=N(G)。于是 <span class=\"pnorm\">‖x₀+h‖<sub>2</sub></span>²=<span class=\"pnorm\">‖x₀‖<sub>2</sub></span>²+<span class=\"pnorm\">‖h‖<sub>2</sub></span>²，故仅 h=0 时范数最小。"
        ],
        "sec": "解答题",
        "label": "四",
        "pts": 18,
        "page": "54",
        "type": "解答",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "谱上一致多项式",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>0</span><span>0</span><span>1</span><span>1</span><span>1</span><span>1</span><span>-1</span><span>3</span></span>，用谱上一致多项式求 sin A。",
        "a": "<math><mrow><mi>sin</mi><mi>A</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mi>sin</mi><mn>2</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mi>cos</mi><mn>2</mn></mtd><mtd><mi>sin</mi><mn>2</mn><mo>&#x02212;</mo><mi>cos</mi><mn>2</mn></mtd><mtd><mi>cos</mi><mn>2</mn></mtd></mtr><mtr><mtd><mi>cos</mi><mn>2</mn></mtd><mtd><mo>&#x02212;</mo><mi>cos</mi><mn>2</mn></mtd><mtd><mi>sin</mi><mn>2</mn><mo>&#x0002B;</mo><mi>cos</mi><mn>2</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。",
        "steps": [
          "把唯一可能的特征值 2 从对角线上减去。N=A−2I=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>0</span><span>0</span><span>1</span><span>−1</span><span>1</span><span>1</span><span>−1</span><span>1</span></span>。可写成列向量 u=(0,1,1)ᵀ 与行向量 vᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>−1</span><span>1</span></span> 的乘积。",
          "vᵀu=(1)×(0)+(−1)×(1)+(1)×(1)=0，因此 N²=u(vᵀu)vᵀ=0。又因 u、v 非零，rank N=1。",
          "N=A−2I 非零且 N²=0。",
          "因此最小多项式为 (λ−2)²。",
          "一次插值只需在 2 处取值 sin 2、斜率 cos 2，代回即可。",
          "令 p(z)=a+b(z−2)。由 p(2)=sin 2、p′(2)=cos 2，解得 a=sin 2，b=cos 2。",
          "因 N²=0，sin(2I+N) 的泰勒展开从二次起全部消失，故 sin A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>sin 2</span><span>0</span><span>0</span><span>cos 2</span><span>sin 2−cos 2</span><span>cos 2</span><span>cos 2</span><span>−cos 2</span><span>sin 2+cos 2</span></span>。"
        ],
        "sec": "解答题",
        "label": "五",
        "pts": 15,
        "page": "55",
        "type": "解答",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页"
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "19d",
    "title": "2019.12.27 · 矩阵论",
    "src": "往年题.zip · 2019试题及答案",
    "note": "按原稿题号和小空计分。 对照汇编第 93–98 页。",
    "items": [
      {
        "topic": "Jordan 块",
        "q": "三阶方阵 A 的三重根为 4，且只有一个线性无关的特征向量，写出 Jordan 形。",
        "a": "J₃(4)",
        "steps": [
          "重数为 3，块阶数之和为 3。",
          "几何重数为 1，只有一块。",
          "因此主对角全为 4，第一条上副对角全为 1。"
        ],
        "sec": "一 填空题",
        "label": "1",
        "pts": 2,
        "page": "1",
        "type": "填空",
        "cat": "Jordan 形与相似",
        "link": "3-29",
        "summary": "同一根的代数重数看块阶数之和，几何重数看块数，最小多项式看最大块。全部块都为一阶才可对角化。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 29 页"
      },
      {
        "topic": "相似不变量",
        "q": "B=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>4</span><span>6</span><span>0</span><span>-3</span><span>-5</span><span>0</span><span>-3</span><span>-6</span><span>1</span></span> 与 diag(1,1,−2) 相似。求最小多项式、不变因子及初等因子。",
        "a": "最小多项式 (λ−1)(λ+2)。不变因子 1,λ−1,(λ−1)(λ+2)。",
        "steps": [
          "可对角化，故所有初等因子均为一次。",
          "读出 λ−1 两次，λ+2 一次。",
          "右对齐相乘得不变因子，最后一项即最小多项式。"
        ],
        "sec": "一 填空题",
        "label": "2",
        "pts": 6,
        "page": "1",
        "type": "填空",
        "cat": "Jordan 形与相似",
        "link": "3-29",
        "summary": "同一根的代数重数看块阶数之和，几何重数看块数，最小多项式看最大块。全部块都为一阶才可对角化。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 29 页"
      },
      {
        "topic": "对角阵函数",
        "q": "A=diag(1/2,2/5,1/4)，f(x)=1/(1−x)，｜x｜&lt;1。求 <span class=\"pnorm\">‖A‖<sub>1</sub></span> 与 f(A)。",
        "a": "1/2，diag(2,5/3,4/3)",
        "steps": [
          "最大列和是 1/2。",
          "所有特征值模小于 1。",
          "对角元逐个代入 f 即可。"
        ],
        "sec": "一 填空题",
        "label": "3",
        "pts": 4,
        "page": "1",
        "type": "填空",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页"
      },
      {
        "topic": "逐项求导",
        "q": "A(t)=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>t cos t</span><span>eᵗ sin t</span><span>t²+1</span><span>ln(1+t)</span></span>，求 A′(t)。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>cos t−t sin t</span><span>eᵗ(sin t+cos t)</span><span>2t</span><span>1/(1+t)</span></span>",
        "steps": [
          "矩阵求导逐元素进行。",
          "首行两项都用乘积法则。",
          "末项用对数求导，实定义域 t&gt;−1。"
        ],
        "sec": "一 填空题",
        "label": "4",
        "pts": 2,
        "page": "1",
        "type": "填空",
        "cat": "矩阵求导",
        "link": "7-15",
        "summary": "逐元素求导时先明确自变量是标量还是矩阵。对矩阵变量可先把迹展开到各元素，再按约定排列偏导数。",
        "ref": "期末复习考点清单 · 第 15 页"
      },
      {
        "topic": "Penrose 方程",
        "q": "依次写出定义 X=A⁺ 的四个 Moore–Penrose 方程。",
        "a": "AXA=A，XAX=X，(AX)ᴴ=AX，(XA)ᴴ=XA。",
        "steps": [
          "第一式确保 AX 在 A 的像上恒等。",
          "第二式为对应的反向条件。",
          "后两式要求两种乘积都是 Hermite 阵，四式唯一确定伪逆。"
        ],
        "sec": "一 填空题",
        "label": "5",
        "pts": 2,
        "page": "1",
        "type": "填空",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "秩一外积",
        "q": "A=(a₁,…,aₙ)，B=(b₁,…,bₙ)，ABᵀ=10。求 BᵀA 的特征多项式和行列式。",
        "a": "λⁿ⁻¹(λ−10)，n&gt;1 时行列式为 0，n=1 时为 10。",
        "steps": [
          "BᵀA 是列向量与行向量的外积，秩为 1。它作用在 Bᵀ 上，得到 (BᵀA)Bᵀ=Bᵀ(ABᵀ)=10Bᵀ。另一方面，任何 Ax=0 的向量都被映成零，给出 n−1 个独立的零特征向量。",
          "外积秩为 1。",
          "Bᵀ 是对应 10 的特征向量，核为 n−1 维。",
          "全部特征值相乘得行列式。"
        ],
        "sec": "一 填空题",
        "label": "6",
        "pts": 4,
        "page": "2",
        "type": "填空",
        "cat": "特征值与秩",
        "link": "2-10",
        "summary": "相似变换保持特征多项式。外积秩至多为 1，AB 和 BA 的非零根按重数一致，若同阶则特征多项式相同。",
        "ref": "第二章 · 线性映射与线性变换 · 第 10 页"
      },
      {
        "topic": "范数辨析",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>1</span><span>1</span><span>1</span><span>2</span><span>1</span><span>1</span><span>1</span><span>2</span></span>，x=(1,0,1)ᵀ，求 <span class=\"pnorm\">‖x‖<sub>1</sub></span>、<span class=\"pnorm\">‖Ax‖<sub>∞</sub></span>、<span class=\"pnorm\">‖A‖<sub>∞</sub></span>。",
        "a": "2，3，4",
        "steps": [
          "x 有两个 1。",
          "Ax=(3,2,3)ᵀ，最大绝对分量为 3。",
          "A 三行绝对和都为 4。"
        ],
        "sec": "一 填空题",
        "label": "7",
        "pts": 6,
        "page": "2",
        "type": "填空",
        "cat": "范数与奇异值",
        "link": "7-12",
        "summary": "矩阵 1 范数取最大绝对列和，∞ 范数取最大绝对行和。2 范数取最大奇异值，F 范数取奇异值平方和的平方根。",
        "ref": "期末复习考点清单 · 第 12 页"
      },
      {
        "topic": "奇异值",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>1</span><span>0</span><span>1</span><span>1</span><span>0</span><span>0</span><span>0</span></span>，已知 AᵀA 特征值为 3,1,0，求 A 的奇异值。",
        "a": "√3，1，0",
        "steps": [
          "奇异值平方是 Gram 阵的根。",
          "取非负平方根。",
          "降序排列并保留零。"
        ],
        "sec": "一 填空题",
        "label": "8",
        "pts": 2,
        "page": "2",
        "type": "填空",
        "cat": "奇异值分解",
        "link": "7-10",
        "summary": "这里采用 A=UΣVᴴ。先对 AᴴA 求单位特征向量 v，再取 σ=√λ、u=Av/σ。只对正奇异值作除法，零空间另补基。",
        "ref": "期末复习考点清单 · 第 10 页"
      },
      {
        "topic": "谱值",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>2</span><span>2</span><span>2</span><span>1</span><span>2</span><span>2</span><span>2</span><span>1</span></span>，求谱分解中的谱值。",
        "a": "5 和 −1",
        "steps": [
          "令 u=(1,1,1)ᵀ，写 A=2uuᵀ−I。",
          "u 方向的根是 2×3−1。",
          "与 u 垂直的平面上根为 −1。"
        ],
        "sec": "一 填空题",
        "label": "9",
        "pts": 2,
        "page": "2",
        "type": "填空",
        "cat": "谱分解",
        "link": "6-5",
        "summary": "可对角化时 A=∑λⱼEⱼ，谱阵两两相乘为零、和为 I。计算函数只需将系数换成 f(λⱼ)。",
        "ref": "历年卷分析 · 第 5 页"
      },
      {
        "topic": "八阶 Smith 形",
        "q": "复八阶 λI−A 等价于 diag(λ²+1,1,λ²−2,1,λ²,λ,λ+1,1)。求初等因子、不变因子、Smith 形、Jordan 形及最小多项式。",
        "a": "J=diag(i,−i,√2,−√2,J₂(0),0,−1)。m=(λ²+1)(λ²−2)λ²(λ+1)。",
        "steps": [
          "分解得到 λ−i、λ+i、λ−√2、λ+√2、λ²、λ、λ+1。",
          "仅根 0 有两个块，将 λ 留给倒数第二项。",
          "Smith 形的对角线即不变因子，为六个 1、λ、m。",
          "同根因子按次数递增并右对齐。根 0 有两项 λ、λ²，放在第 7、8 列。根 i、−i、√2、−√2、−1 各只有一项，均放在第 8 列。",
          "逐列相乘得 d₁=⋯=d₆=1，d₇=λ，d₈=λ²(λ²+1)(λ²−2)(λ+1)。Smith 形是 diag(1,1,1,1,1,1,λ,d₈)，且 d₈ 是最小多项式。",
          "每个一次因子给一个一阶块，λ² 给 J₂(0)。总阶数为 6+2=8，且 d₇d₈ 的次数也为 8，可相互核对。"
        ],
        "sec": "二 计算题",
        "label": "1",
        "pts": 8,
        "page": "3",
        "type": "解答",
        "cat": "Smith 形与初等因子",
        "link": "6-4",
        "summary": "不变因子按整除关系排列，同一根的初等因子按次数升序靠右对齐。末个不变因子就是最小多项式。",
        "ref": "历年卷分析 · 第 4 页"
      },
      {
        "topic": "线性变换的像和核",
        "q": "V 的基为 x₁,x₂,x₃,x₄。T 将前三个都映到 x₁，将 x₄ 映到 x₂。求像和核各一组基。",
        "a": "像的基 x₁,x₂，核的基 x₂−x₁,x₃−x₁。",
        "steps": [
          "任意向量的像为 (c₁+c₂+c₃)x₁+c₄x₂。",
          "两项系数可独立变化。",
          "令其均为零，取 c₂,c₃ 自由即得核的基。",
          "解得 c₄=0，c₁=−c₂−c₃。故原向量为 c₂(x₂−x₁)+c₃(x₃−x₁)。令 (c₂,c₃) 分别为 (1,0)、(0,1)，得到两条独立的核向量。像与核的维数之和为 2+2=4。"
        ],
        "sec": "二 计算题",
        "label": "2",
        "pts": 8,
        "page": "4",
        "type": "解答",
        "cat": "像与核",
        "link": "2-6",
        "summary": "核由齐次方程得到，像由变换矩阵的主元列张成。核的维数加秩等于定义域维数。",
        "ref": "第二章 · 线性映射与线性变换 · 第 6 页"
      },
      {
        "topic": "隔离实特征值",
        "q": "画盖尔圆隔离 B=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>9</span><span>1</span><span>-2</span><span>1</span><span>0</span><span>15</span><span>1</span><span>1</span><span>-1</span><span>0</span><span>4</span><span>0</span><span>1</span><span>0</span><span>0</span><span>1</span></span> 的根，并利用实矩阵性质改进。",
        "a": "可分别限定在 [5.4,12.6]、[13,17]、[4−10/9,4+10/9]、[1−10/9,1+10/9]。",
        "steps": [
          "四行圆心为 9、15、4、1，半径为 1+2+1=4、1+1=2、1、1。圆心为 9 的盘与 15、4 对应的盘都外切。闭圆盘包含边界，相切也不算隔离。<figure class=\"discs\"><figcaption>变换前 · 有圆盘接触或重叠</figcaption><svg viewBox=\"0 0 610 333\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　9，半径 4。D₂　15，半径 2。D₃　4，半径 1。D₄　1，半径 1\"><rect width=\"610\" height=\"333\" fill=\"#fbfdfd\"/><path d=\"M16.16 17 V308\" stroke=\"#dae6eb\"/><text x=\"16.16\" y=\"327\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−2</text><path d=\"M69.84 17 V308\" stroke=\"#dae6eb\"/><text x=\"69.84\" y=\"327\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M123.53 17 V308\" stroke=\"#dae6eb\"/><text x=\"123.53\" y=\"327\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M177.21 17 V308\" stroke=\"#dae6eb\"/><text x=\"177.21\" y=\"327\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M230.89 17 V308\" stroke=\"#dae6eb\"/><text x=\"230.89\" y=\"327\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M284.58 17 V308\" stroke=\"#dae6eb\"/><text x=\"284.58\" y=\"327\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M338.26 17 V308\" stroke=\"#dae6eb\"/><text x=\"338.26\" y=\"327\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">10</text><path d=\"M391.95 17 V308\" stroke=\"#dae6eb\"/><text x=\"391.95\" y=\"327\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">12</text><path d=\"M445.63 17 V308\" stroke=\"#dae6eb\"/><text x=\"445.63\" y=\"327\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">14</text><path d=\"M499.32 17 V308\" stroke=\"#dae6eb\"/><text x=\"499.32\" y=\"327\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">16</text><path d=\"M553.0 17 V308\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"327\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">18</text><path d=\"M32 273.87 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"279.87\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−4</text><path d=\"M32 220.18 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"226.18\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 166.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"172.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 112.82 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"118.82\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 59.13 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"65.13\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M31 166.5 H589 l-9 -4 m9 4 l-9 4 M69.84 308 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"156.5\">Re</text><text x=\"78.84\" y=\"22\">Im</text></g><circle cx=\"311.42\" cy=\"166.5\" r=\"107.37\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"311.42\" cy=\"166.5\" r=\"4\" fill=\"#006d66\"/><text x=\"311.42\" y=\"47.129999999999995\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"472.47\" cy=\"166.5\" r=\"53.68\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"472.47\" cy=\"166.5\" r=\"4\" fill=\"#365ec0\"/><text x=\"472.47\" y=\"100.82\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"177.21\" cy=\"166.5\" r=\"26.84\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"177.21\" cy=\"166.5\" r=\"4\" fill=\"#a44c10\"/><text x=\"177.21\" y=\"127.66\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"96.68\" cy=\"166.5\" r=\"26.84\" fill=\"#814298\" fill-opacity=\".11\" stroke=\"#814298\" stroke-width=\"2.6\"/><circle cx=\"96.68\" cy=\"166.5\" r=\"4\" fill=\"#814298\"/><text x=\"96.68\" y=\"127.66\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#814298\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₄</text><g class=\"eigmarks\"><path d=\"M87.34 160.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M161.4 160.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M318.67 160.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M466.38 160.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　9，半径 4</span><span style=\"color:#365ec0\">D₂　15，半径 2</span><span style=\"color:#a44c10\">D₃　4，半径 1</span><span style=\"color:#814298\">D₄　1，半径 1</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 0.875，3.634，9.493，14.997。这些近似值仅用于核对图形。</p></details></figure>",
          "令 D=diag(t,1,1,1)，t>0。变换 DBD⁻¹ 保持对角元不变，第一行非对角元乘 t，第一列非对角元除以 t。四个新半径为 4t、2、1/t、1/t。",
          "按圆心 1、4、9、15 从左至右检验。需要 2/t<3、1/t+4t<5、4t+2<6，合起来为 2/3<t<1。可取 t=9/10。",
          "新半径依原题顺序为 3.6、2、10/9、10/9。相邻半径和约 2.222、4.711、5.600，分别小于 3、5、6。由隔离定理每盘一根。<figure class=\"discs\"><figcaption>隔离后 · 每盘恰有一个根</figcaption><svg viewBox=\"0 0 610 333\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　9，半径 3.6。D₂　15，半径 2。D₃　4，半径 10/9。D₄　1，半径 10/9\"><rect width=\"610\" height=\"333\" fill=\"#fbfdfd\"/><path d=\"M16.16 17 V308\" stroke=\"#dae6eb\"/><text x=\"16.16\" y=\"327\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−2</text><path d=\"M69.84 17 V308\" stroke=\"#dae6eb\"/><text x=\"69.84\" y=\"327\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M123.53 17 V308\" stroke=\"#dae6eb\"/><text x=\"123.53\" y=\"327\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M177.21 17 V308\" stroke=\"#dae6eb\"/><text x=\"177.21\" y=\"327\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M230.89 17 V308\" stroke=\"#dae6eb\"/><text x=\"230.89\" y=\"327\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M284.58 17 V308\" stroke=\"#dae6eb\"/><text x=\"284.58\" y=\"327\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M338.26 17 V308\" stroke=\"#dae6eb\"/><text x=\"338.26\" y=\"327\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">10</text><path d=\"M391.95 17 V308\" stroke=\"#dae6eb\"/><text x=\"391.95\" y=\"327\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">12</text><path d=\"M445.63 17 V308\" stroke=\"#dae6eb\"/><text x=\"445.63\" y=\"327\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">14</text><path d=\"M499.32 17 V308\" stroke=\"#dae6eb\"/><text x=\"499.32\" y=\"327\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">16</text><path d=\"M553.0 17 V308\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"327\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">18</text><path d=\"M32 273.87 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"279.87\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−4</text><path d=\"M32 220.18 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"226.18\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 166.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"172.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 112.82 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"118.82\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 59.13 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"65.13\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M31 166.5 H589 l-9 -4 m9 4 l-9 4 M69.84 308 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"156.5\">Re</text><text x=\"78.84\" y=\"22\">Im</text></g><circle cx=\"311.42\" cy=\"166.5\" r=\"96.63\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"311.42\" cy=\"166.5\" r=\"4\" fill=\"#006d66\"/><text x=\"311.42\" y=\"57.870000000000005\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"472.47\" cy=\"166.5\" r=\"53.68\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"472.47\" cy=\"166.5\" r=\"4\" fill=\"#365ec0\"/><text x=\"472.47\" y=\"100.82\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"177.21\" cy=\"166.5\" r=\"29.82\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"177.21\" cy=\"166.5\" r=\"4\" fill=\"#a44c10\"/><text x=\"177.21\" y=\"124.68\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"96.68\" cy=\"166.5\" r=\"29.82\" fill=\"#814298\" fill-opacity=\".11\" stroke=\"#814298\" stroke-width=\"2.6\"/><circle cx=\"96.68\" cy=\"166.5\" r=\"4\" fill=\"#814298\"/><text x=\"96.68\" y=\"124.68\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#814298\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₄</text><g class=\"eigmarks\"><path d=\"M87.34 160.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M161.4 160.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M318.67 160.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M466.38 160.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　9，半径 3.6</span><span style=\"color:#365ec0\">D₂　15，半径 2</span><span style=\"color:#a44c10\">D₃　4，半径 10/9</span><span style=\"color:#814298\">D₄　1，半径 10/9</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 0.875，3.634，9.493，14.997。这些近似值仅用于核对图形。</p></details></figure>",
          "B 是实矩阵，非实特征值成共轭对，必在同一个实轴圆心的盘里出现，这与每盘一根矛盾。故四个特征值全实。",
          "将每个圆盘与实轴相交，得到四段定位区间 [5.4,12.6]、[13,17]、[4−10/9,4+10/9]、[1−10/9,1+10/9]，各含一根。"
        ],
        "sec": "二 计算题",
        "label": "3",
        "pts": 8,
        "page": "5",
        "type": "解答",
        "cat": "盖尔圆盘",
        "link": "4-14",
        "summary": "先找出相交或相切的圆盘，再用对角相似变换调整半径。相似变换保持特征值，分离后的区域同样适用于原矩阵。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 14 页",
        "more": [
          "4-15"
        ]
      },
      {
        "topic": "由伪逆反求矩阵",
        "q": "已知 A⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>3</span><span>-2</span><span>-3/2</span><span>-3</span><span>5/2</span><span>1</span><span>1</span><span>-1</span></span>，求 A。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>2</span><span>3</span><span>2</span><span>2</span><span>1</span><span>3</span><span>4</span><span>3</span></span>",
        "steps": [
          "记 M=A⁺。展开行列式得 det M=1/2≠0，所以 A=(M⁺)=M⁻¹。",
          "在增广矩阵 [M　I] 上作以下行变换。R₂ ← R₂ + 3/2R₁，R₃ ← R₃ − R₁，R₂ ← R₂/(3/2)，R₁ ← R₁ − 3R₂，R₃ ← R₃ + 2R₂，R₃ ← R₃/(1/3)，R₁ ← R₁ + R₃，R₂ ← R₂ + 1/3R₃。得到 <span class=\"pmat\" style=\"grid-template-columns:repeat(6,auto)\"><span>1</span><span>0</span><span>0</span><span>1</span><span>2</span><span>3</span><span>0</span><span>1</span><span>0</span><span>2</span><span>2</span><span>1</span><span>0</span><span>0</span><span>1</span><span>3</span><span>4</span><span>3</span></span>，右边三列即为所求 A。",
          "把右端读出的矩阵记为 X。相乘得 MX=XM=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>1</span></span>。由伪逆的对合性，A=(A⁺)⁺=M⁻¹=X。"
        ],
        "sec": "二 计算题",
        "label": "4",
        "pts": 8,
        "page": "7",
        "type": "解答",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "齐次微分系统",
        "q": "求 x′=Ax 的通解，A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>3</span><span>1</span><span>-3</span><span>-6</span><span>-2</span><span>9</span><span>-2</span><span>-1</span><span>4</span></span>。",
        "a": "x=eᵗ[c₁(−1,2,0)ᵀ+c₂(3,0,2)ᵀ]+c₃e³ᵗ(−1,3,1)ᵀ。",
        "steps": [
          "沿第一行展开 det(λI−A)，得 (λ−3)[(λ+2)(λ−4)+9]+6(λ−4)+18+3[6−2(λ+2)]。后两部分正好抵消，得到 (λ−3)(λ−1)²。",
          "展开特征式得 (λ−1)²(λ−3)。",
          "当 λ=1 时，A−I 三行成比例，方程化成 2x+y−3z=0。分别取 (y,z)=(2,0)、(0,2)，得 (−1,2,0)ᵀ、(3,0,2)ᵀ。",
          "当 λ=3 时，首行给 y=3z，第三行给 −2x−y+z=0，所以 x=−z。令 z=1，得到 (−1,3,1)ᵀ。",
          "解 (A−I)x=0 得两个独立向量，解 (A−3I)x=0 得第三个。",
          "各特征向量配以相应指数再线性组合。",
          "对每一对特征值和特征向量，(exp(λt) v)′=λexp(λt) v=A(exp(λt) v)。三个向量线性无关，故其指数解构成基础解系，通解即参考答案中的线性组合，三个常数任意。"
        ],
        "sec": "二 计算题",
        "label": "5",
        "pts": 8,
        "page": "8",
        "type": "解答",
        "cat": "常系数微分方程",
        "link": "6-10",
        "summary": "齐次系统的基础解矩阵可取 exp(tA)。非齐次时再加从 0 到 t 的 exp((t−s)A)b(s) 积分。",
        "ref": "历年卷分析 · 第 10 页"
      },
      {
        "topic": "最小二乘",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>2</span><span>2</span><span>1</span><span>1</span><span>1</span></span>，b=(1,0,0)ᵀ，判断相容性，若不相容列出正规方程并求最小范数最小二乘解。",
        "a": "不相容，x=(−4,7)ᵀ/11。",
        "steps": [
          "先对系数矩阵作初等行变换。R₂ ← R₂ − 2R₁，R₃ ← R₃ − R₁，R₂ ← R₂/(−3)，R₁ ← R₁ − 2R₂，R₃ ← R₃ + R₂。行最简形为 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span></span>，主元在第 1、2 列，所以 rank A=2。",
          "选原矩阵主元列得到 F=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>2</span><span>2</span><span>1</span><span>1</span><span>1</span></span>。行最简形的非零行构成 G=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>1</span></span>。G 的各列给出原列在 F 下的坐标，故 A=FG，且 F 列满秩、G 行满秩。",
          "计算两个可逆的 Gram 矩阵。FᵀF=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>6</span><span>5</span><span>5</span><span>6</span></span>，GGᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>1</span></span>。它们的行列式分别为 11、1。用二阶伴随矩阵公式，得 (FᵀF)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>6</span><span>−5</span><span>−5</span><span>6</span></span>/11，(GGᵀ)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>1</span></span>。",
          "先求两个单侧逆。F⁺=(FᵀF)⁻¹Fᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>−4</span><span>7</span><span>1</span><span>7</span><span>−4</span><span>1</span></span>/11，G⁺=Gᵀ(GGᵀ)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>1</span></span>。满秩分解允许反序相乘，故 A⁺=G⁺F⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>−4</span><span>7</span><span>1</span><span>7</span><span>−4</span><span>1</span></span>/11。",
          "先将 b 投影到列空间。y=F⁺b=(−4/11,7/11)ᵀ，Fy=(10/11,−1/11,3/11)ᵀ。它与 b=(1,0,0)ᵀ 不同，故原方程不相容。",
          "最小二乘解满足正规方程 AᵀAx=Aᵀb，即 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>6</span><span>5</span><span>5</span><span>6</span></span> x=(1,2)ᵀ。这等价于要求 Ax=Fy，也就是 Gx=y。",
          "求解 Gx=y 时令 x=Gᵀw，这样 x 与 N(G) 正交。代入得 GGᵀw=y，解得 w=(−4/11,7/11)ᵀ。于是 x₀=Gᵀw=A⁺b=(−4/11,7/11)ᵀ。",
          "验算 Ax₀=(10/11,−1/11,3/11)ᵀ。残差 b−Ax₀=(1/11,1/11,−3/11)ᵀ，左乘 Aᵀ 得零，确为最小二乘解。任意其他解都可写成 x₀+h，其中 h∈N(A)=N(G)。于是 <span class=\"pnorm\">‖x₀+h‖<sub>2</sub></span>²=<span class=\"pnorm\">‖x₀‖<sub>2</sub></span>²+<span class=\"pnorm\">‖h‖<sub>2</sub></span>²，故仅 h=0 时范数最小。"
        ],
        "sec": "解答题",
        "label": "三",
        "pts": 10,
        "page": "10",
        "type": "解答",
        "cat": "最小二乘",
        "link": "6-9",
        "summary": "先看 AA⁺b 是否等于 b。A⁺b 始终满足正规方程，并在所有最小二乘解中长度最小。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "范数定义和计算",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>2</span><span>1</span></span>，Tx=Ax。写向量、矩阵范数定义；在 2 范数下求 x=(1,1)ᵀ 与 y=(2,2)ᵀ 以及 Tx 与 Ty 的距离，并求 <span class=\"pnorm\">‖A‖<sub>2</sub></span>。",
        "a": "两距离 √2、√10，谱范数 1+√2。",
        "steps": [
          "向量范数非负且仅零向量取零，满足绝对齐次性 ‖cx‖=｜c｜‖x‖ 和三角不等式。",
          "矩阵范数还要求 ‖AB‖≤‖A‖‖B‖。",
          "两差为 (−1,−1)ᵀ、(−1,−3)ᵀ。",
          "AᵀA=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>5</span><span>2</span><span>2</span><span>1</span></span> 的最大根为 3+2√2，开方即得。",
          "计算 AᵀA=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>5</span><span>2</span><span>2</span><span>1</span></span>。特征方程为 (λ−5)(λ−1)−4=λ²−6λ+1=0，解得 3±2√2。",
          "较大的根 3+2√2=(1+√2)²，所以 <span class=\"pnorm\">‖A‖<sub>2</sub></span>=1+√2。变换前距离为 √(1²+1²)=√2。变换后 Tx=(1,3)ᵀ、Ty=(2,6)ᵀ，距离为 √(1²+3²)=√10。",
          "完整地说，对向量要求 ‖x‖≥0 且等号当且仅当 x=0，‖αx‖=∣α∣‖x‖，‖x+y‖≤‖x‖+‖y‖。同一组公理用于矩阵空间，并增加乘积的次乘性，即得本题采用的矩阵范数定义。"
        ],
        "sec": "解答题",
        "label": "四",
        "pts": 10,
        "page": "11",
        "type": "解答",
        "cat": "范数与奇异值",
        "link": "7-12",
        "summary": "矩阵 1 范数取最大绝对列和，∞ 范数取最大绝对行和。2 范数取最大奇异值，F 范数取奇异值平方和的平方根。",
        "ref": "期末复习考点清单 · 第 12 页"
      },
      {
        "topic": "标准正交基",
        "q": "W 为 <span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>2</span><span>1</span><span>-1</span><span>1</span><span>-3</span><span>1</span><span>1</span><span>-1</span><span>0</span><span>1</span></span> x=0 的解空间。求 W、一组标准正交基与 W⊥。",
        "a": "W 的标准正交基为 (0,1,1,0,0)ᵀ/√2、(−2,1,−1,2,0)ᵀ/√10、(7,−6,6,13,5)ᵀ/√315。",
        "steps": [
          "令 C 为给出的系数矩阵。用第二行作主元消去第一列，再消第二列，得行最简形 <span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>1</span><span>0</span><span>0</span><span>1</span><span>−4</span><span>0</span><span>1</span><span>−1</span><span>−1</span><span>5</span></span>。所以 x₁=−x₄+4x₅，x₂=x₃+x₄−5x₅。",
          "令 (x₃,x₄,x₅) 分别为三个标准基向量，得到 b₁=(0,1,1,0,0)ᵀ，b₂=(−1,1,0,1,0)ᵀ，b₃=(4,−5,0,0,1)ᵀ。故 W=span{b₁,b₂,b₃}。",
          "作 Gram–Schmidt 正交化。取 u₁=b₁。因 b₂ᵀu₁=1、u₁ᵀu₁=2，故 b₂−u₁/2 与 u₁ 正交。乘 2 去分母，取 u₂=(−2,1,−1,2,0)ᵀ。",
          "计算 b₃ᵀu₁=−5、b₃ᵀu₂=−13、u₂ᵀu₂=10。于是 b₃+(5/2)u₁+(13/10)u₂=(7,−6,6,13,5)ᵀ/5。取 u₃=(7,−6,6,13,5)ᵀ。",
          "三向量的模平方依次为 2、10、315，故标准正交基为 u₁/√2、u₂/√10、u₃/√315。各向量仍在 W 中，且内积两两为 0。",
          "由 N(C)⊥=R(Cᵀ)，W⊥=span{(2,1,−1,1,−3)ᵀ,(1,1,−1,0,1)ᵀ}。两行不成比例，维数为 2，与 dim W=3 相加恰为 5。"
        ],
        "sec": "解答题",
        "label": "五",
        "pts": 10,
        "page": "12",
        "type": "解答",
        "cat": "内积与正交化",
        "link": "6-10",
        "summary": "先写题目规定的内积。求正交补要逐个令内积为零，正交化要先减投影再单位化。",
        "ref": "历年卷分析 · 第 10 页"
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "19b",
    "title": "2019.06.18 · 第二学期 B 卷",
    "src": "V",
    "note": "2018–2019 学年。第 1 题第 9 小题按原式给出必要结果并标注矛盾。 对照汇编第 85–88 页。",
    "items": [
      {
        "topic": "线性无关",
        "q": "α₁,α₂,α₃ 线性无关。若 α₁+α₂，α₂+α₃，α₃+kα₁ 也线性无关，k 满足什么条件？",
        "a": "k≠−1",
        "steps": [
          "按原基写出坐标列。",
          "所得矩阵 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>k</span><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span><span>1</span></span> 的行列式是 1+k。",
          "令其非零即可。",
          "也可直接设三个新向量的系数为 a,b,c。按原组比较，得 a+kc=0、a+b=0、b+c=0。故 c=a、b=−a，剩下 (1+k)a=0。仅当 k≠−1 时只能取零解。"
        ],
        "sec": "一 填空题",
        "label": "1",
        "pts": 3,
        "page": "34",
        "type": "填空",
        "cat": "线性空间与子空间",
        "link": "7-2",
        "summary": "先核对运算和封闭性。并列各空间的基可求和的维数，两空间交的维数等于维数和减去和空间维数。",
        "ref": "期末复习考点清单 · 第 2 页"
      },
      {
        "topic": "非普通运算",
        "q": "在正实数集上定义 a⊕b=ab、k∘a=aᵏ，求零向量及 a 的负向量。",
        "a": "1 和 1/a",
        "steps": [
          "零向量 e 满足 ae=a。",
          "故 e=1。",
          "负向量 b 满足 ab=e，解得 b=1/a。"
        ],
        "sec": "一 填空题",
        "label": "2",
        "pts": 6,
        "page": "34",
        "type": "填空",
        "cat": "线性空间与子空间",
        "link": "7-2",
        "summary": "先核对运算和封闭性。并列各空间的基可求和的维数，两空间交的维数等于维数和减去和空间维数。",
        "ref": "期末复习考点清单 · 第 2 页"
      },
      {
        "topic": "直和",
        "q": "若 V=V₁+V₂+V₃，且不同两个子空间交均为零空间，是否必为直和？",
        "a": "错",
        "steps": [
          "取平面中由 e₁、e₂、e₁+e₂ 分别张成的三条直线。",
          "两两交为零且和是全平面。",
          "但 e₁+e₂ 有不同分解，故非直和。",
          "具体取 ℝ² 中的三条直线 span{e₁}、span{e₂}、span{e₁+e₂}。任意两条仅交于原点，且前两条已经张成全空间。",
          "但 0=e₁+e₂−(e₁+e₂) 是一个非平凡分解，违反直和分解唯一性。"
        ],
        "sec": "一 填空题",
        "label": "3",
        "pts": 3,
        "page": "34",
        "type": "判断",
        "cat": "线性空间与子空间",
        "link": "7-2",
        "summary": "先核对运算和封闭性。并列各空间的基可求和的维数，两空间交的维数等于维数和减去和空间维数。",
        "ref": "期末复习考点清单 · 第 2 页"
      },
      {
        "topic": "盖尔圆与实根",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>1/2</span><span>0</span><span>3</span><span>1</span><span>2</span><span>0</span><span>-7</span></span>，写全部行盖尔圆及实特征值个数。",
        "a": "D(1,1/2)、D(3,1)、D(−7,2)，3 个实根。",
        "steps": [
          "第 1 行圆心为 1，半径 0+1/2=1/2。第 2 行圆心为 3，半径 0+1=1。第 3 行圆心为 −7，半径 2+0=2。",
          "三个闭盘为 |z−1|≤1/2、|z−3|≤1、|z+7|≤2。其在实轴上的投影分别为 [1/2,3/2]、[2,4]、[−9,−5]。<figure class=\"discs\"><figcaption>三个孤立盘 · 实根所在的三个区间</figcaption><svg viewBox=\"0 0 610 275\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　1，半径 0.5。D₂　3，半径 1。D₃　−7，半径 2\"><rect width=\"610\" height=\"275\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V250\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"269\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−9</text><path d=\"M82.23 17 V250\" stroke=\"#dae6eb\"/><text x=\"82.23\" y=\"269\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−8</text><path d=\"M121.46 17 V250\" stroke=\"#dae6eb\"/><text x=\"121.46\" y=\"269\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−7</text><path d=\"M160.69 17 V250\" stroke=\"#dae6eb\"/><text x=\"160.69\" y=\"269\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−6</text><path d=\"M199.92 17 V250\" stroke=\"#dae6eb\"/><text x=\"199.92\" y=\"269\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−5</text><path d=\"M239.15 17 V250\" stroke=\"#dae6eb\"/><text x=\"239.15\" y=\"269\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−4</text><path d=\"M278.38 17 V250\" stroke=\"#dae6eb\"/><text x=\"278.38\" y=\"269\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−3</text><path d=\"M317.62 17 V250\" stroke=\"#dae6eb\"/><text x=\"317.62\" y=\"269\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−2</text><path d=\"M356.85 17 V250\" stroke=\"#dae6eb\"/><text x=\"356.85\" y=\"269\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−1</text><path d=\"M396.08 17 V250\" stroke=\"#dae6eb\"/><text x=\"396.08\" y=\"269\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M435.31 17 V250\" stroke=\"#dae6eb\"/><text x=\"435.31\" y=\"269\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1</text><path d=\"M474.54 17 V250\" stroke=\"#dae6eb\"/><text x=\"474.54\" y=\"269\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M513.77 17 V250\" stroke=\"#dae6eb\"/><text x=\"513.77\" y=\"269\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M553.0 17 V250\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"269\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M32 215.96 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"221.96\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 176.73 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"182.73\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1</text><path d=\"M32 137.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"143.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 98.27 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"104.27\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1</text><path d=\"M32 59.04 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"65.03999999999999\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M31 137.5 H589 l-9 -4 m9 4 l-9 4 M396.08 250 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"127.5\">Re</text><text x=\"405.08\" y=\"22\">Im</text></g><circle cx=\"121.46\" cy=\"137.5\" r=\"78.46\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"121.46\" cy=\"137.5\" r=\"4\" fill=\"#a44c10\"/><text x=\"121.46\" y=\"47.040000000000006\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"513.77\" cy=\"137.5\" r=\"39.23\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"513.77\" cy=\"137.5\" r=\"4\" fill=\"#365ec0\"/><text x=\"513.77\" y=\"86.27000000000001\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"435.31\" cy=\"137.5\" r=\"19.62\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"435.31\" cy=\"137.5\" r=\"4\" fill=\"#006d66\"/><text x=\"435.31\" y=\"105.88\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><g class=\"eigmarks\"><path d=\"M110.63 131.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M434.14 131.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M507.77 131.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　1，半径 0.5</span><span style=\"color:#365ec0\">D₂　3，半径 1</span><span style=\"color:#a44c10\">D₃　−7，半径 2</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 −7.123，1.123，3。这些近似值仅用于核对图形。</p></details></figure>",
          "三个区间没有交点，故三盘两两分离。每个孤立盘含一个根，按代数重数计。",
          "若有非实根 λ，由于 A 为实矩阵，其共轭也是根。两者到同一实圆心等距，必同在一盘，与每盘仅一根矛盾。所以共有三个不同的实特征值。"
        ],
        "sec": "一 填空题",
        "label": "4",
        "pts": 6,
        "page": "34",
        "type": "填空",
        "cat": "盖尔圆盘",
        "link": "4-14",
        "summary": "先分离圆盘，再用实矩阵的共轭根性质判实根。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 14 页",
        "more": [
          "4-15"
        ]
      },
      {
        "topic": "换基",
        "q": "T 在基 α₁,α₂,α₃ 下矩阵为 A=(aᵢⱼ)，求在 α₃,α₁+α₂,2α₁ 下的矩阵。",
        "a": "P⁻¹AP，其中 P=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>1</span><span>2</span><span>0</span><span>1</span><span>0</span><span>1</span><span>0</span><span>0</span></span>。",
        "steps": [
          "新基向量的旧坐标依次作 P 的列。",
          "P 把输入新坐标转到旧坐标，A 作变换。",
          "输出再左乘 P⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>0</span><span>1</span><span>0</span><span>1</span><span>0</span><span>1/2</span><span>-1/2</span><span>0</span></span>。",
          "若旧坐标为 (x₁,x₂,x₃)ᵀ、新坐标为 (y₁,y₂,y₃)ᵀ，则 x₁=y₂+2y₃、x₂=y₂、x₃=y₁。反解得 y₁=x₃、y₂=x₂、y₃=(x₁−x₂)/2，这正是上式 P⁻¹ 的三行。",
          "因此 AP 的列为原矩阵第 3 列、第 1 与第 2 列之和、第 1 列的两倍。再按刚才的坐标变换逐列处理，就得到 P⁻¹AP。"
        ],
        "sec": "一 填空题",
        "label": "5",
        "pts": 3,
        "page": "34",
        "type": "填空",
        "cat": "坐标与换基",
        "link": "6-3",
        "summary": "把新基在旧基下的坐标按列排成 P。变换矩阵从旧基换到新基用 P⁻¹AP，像向量也必须换到同一组基下。",
        "ref": "历年卷分析 · 第 3 页"
      },
      {
        "topic": "级数必要条件",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>0</span><span>1</span></span>，判断 <math><mrow><msubsup><mo>&#x02211;</mo><mrow><mi>k</mi><mo>&#x0003D;</mo><mn>1</mn></mrow><mrow><mo>&#x0221E;</mo></mrow></msubsup><mo stretchy=\"false\">&#x00028;</mo><mo>&#x02212;</mo><mn>1</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>k</mi></msup><msup><mi>A</mi><mi>k</mi></msup><mo>&#x0002F;</mo><mn>6</mn></mrow></math> 的敛散性。",
        "a": "发散",
        "steps": [
          "Aᵏ 的对角元恒为 1。",
          "题面分母是常数 6。",
          "对角项模恒为 1/6，通项不趋零。"
        ],
        "sec": "一 填空题",
        "label": "6",
        "pts": 3,
        "page": "34",
        "type": "填空",
        "cat": "矩阵幂与级数",
        "link": "6-8",
        "summary": "几何级数收敛等价于 ρ(A)<1。一般幂级数在收敛圆边界要考虑 Jordan 块带来的多项式因子，先检查通项。",
        "ref": "历年卷分析 · 第 8 页"
      },
      {
        "topic": "Jordan 形",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>1</span><span>1</span><span>0</span><span>2</span><span>3</span><span>2</span></span>，求 Jordan 形。",
        "a": "diag(J₂(1),2)",
        "steps": [
          "求 det(λI−A)。利用第三列或第三行的零元按块展开，得 (λ−2)(λ²−2λ+1)=(λ−2)(λ−1)²。所以 1 为二重根，2 为单根。",
          "A−I=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>2</span><span>3</span><span>1</span></span>。依次做 R₂ ↔ R₁，R₃ ← R₃ − 2R₁，R₃ ↔ R₂，R₂ ← R₂/(3)，行最简形为 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>3</span><span>0</span><span>0</span><span>0</span><span>3</span><span>1</span><span>0</span><span>0</span><span>0</span></span>/3。有两个主元，所以 dim N(A−I)=3−2=1。",
          "三角阵给根 1,1,2。",
          "A−I 有两个独立行，核维数为 1。",
          "根 1 只对应一个二阶块。",
          "因此根 1 的两个代数重数必须集中在同一个块中，根 2 对应一个一阶块。可取 J=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>2</span></span>。直接核对 tr J=tr A=4。"
        ],
        "sec": "一 填空题",
        "label": "7",
        "pts": 3,
        "page": "34",
        "type": "填空",
        "cat": "Jordan 形与相似",
        "link": "3-29",
        "summary": "同一根的代数重数看块阶数之和，几何重数看块数，最小多项式看最大块。全部块都为一阶才可对角化。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 29 页"
      },
      {
        "topic": "秩一伪逆",
        "q": "求 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>i</span><span>i</span><span>i</span><span>1</span><span>1</span><span>1</span></span> 的伪逆。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>-i</span><span>1</span><span>-i</span><span>1</span><span>-i</span><span>1</span></span> /6",
        "steps": [
          "各列相同，秩为 1。",
          "写 A=(i,1)ᵀ(1,1,1)。",
          "两个模平方相乘为 6，故 A⁺=Aᴴ/6。",
          "把秩一分解写成 A=FG，其中 F=(i,1)ᵀ，G=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>1</span></span>。FᴴF=2，GGᴴ=3。故 A⁺=Gᴴ(GGᴴ)⁻¹(FᴴF)⁻¹Fᴴ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>−i</span><span>1</span><span>−i</span><span>1</span><span>−i</span><span>1</span></span>/6。",
          "相乘验算，AA⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>i</span><span>−i</span><span>1</span></span>/2、A⁺A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>1</span><span>1</span><span>1</span><span>1</span><span>1</span><span>1</span><span>1</span></span>/3。两者自伴且分别固定 A 的列空间和 Aᴴ 的列空间。"
        ],
        "sec": "一 填空题",
        "label": "8",
        "pts": 3,
        "page": "34",
        "type": "填空",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "正弦零点求导",
        "q": "原式 sin(At)=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>s+r</span><span>2s+r</span><span>3s+r</span><span>s+2r</span><span>2s+2r</span><span>3s+2r</span><span>s+3r</span><span>2s+3r</span><span>3s+3r</span></span>，其中 s=sin(2t)，r=sin t。求 A。",
        "a": "按零点求导得候选 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>3</span><span>5</span><span>7</span><span>4</span><span>6</span><span>8</span><span>5</span><span>7</span><span>9</span></span>。若要求对所有 t 成立，原式无解。",
        "steps": [
          "由 sin(At)=tA−t³A³/6+⋯，右端在 t=0 的一阶导数必须等于 A，三阶导数必须等于 −A³。",
          "一次求导时 s′(0)=2、r′(0)=1。逐项代入，唯一候选为 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>3</span><span>5</span><span>7</span><span>4</span><span>6</span><span>8</span><span>5</span><span>7</span><span>9</span></span>。",
          "检查 (1,1) 元。右端 sin(2t)+sin t 的三阶导数在零点为 −8−1=−9。",
          "候选矩阵的平方首行为 (64,94,124)，故 (A³)₁₁=64×3+94×4+124×5=1188。左端三阶导数为 −1188，与 −9 矛盾。",
          "按所给系数，无矩阵可使原恒等式成立。只比较一阶导数会漏掉这个矛盾。"
        ],
        "sec": "一 填空题",
        "label": "9",
        "pts": 3,
        "page": "34",
        "type": "填空",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页",
        "more": [
          "4-26"
        ]
      },
      {
        "topic": "Hermite 阵范数",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>i</span><span>0</span><span>1</span><span>2</span><span>-i</span><span>2</span><span>5</span></span>，求 <span class=\"pnorm\">‖A‖<sub>1</sub></span>、<span class=\"pnorm\">‖A‖<sub>2</sub></span>、<span class=\"pnorm\">‖A‖<sub>F</sub></span>。",
        "a": "8，6，√37",
        "steps": [
          "按列取模求和得最大值 8，所有元素模平方和为 37。",
          "展开特征式得到 λ(λ−1)(λ−6)。",
          "自伴阵的谱范数取根的最大模。",
          "具体计算时，三列的绝对值和为 2、3、8。各行模平方和为 2、5、30，故 F 范数为 √(2+5+30)=√37。",
          "展开 det(λI−A)=(λ−1)[(λ−1)(λ−5)−4]−(λ−1)=(λ−1)λ(λ−6)。因为 Aᴴ=A，奇异值为特征值的模，所以最大奇异值为 6。"
        ],
        "sec": "一 填空题",
        "label": "10",
        "pts": 9,
        "page": "35",
        "type": "填空",
        "cat": "范数与奇异值",
        "link": "7-12",
        "summary": "矩阵 1 范数取最大绝对列和，∞ 范数取最大绝对行和。2 范数取最大奇异值，F 范数取奇异值平方和的平方根。",
        "ref": "期末复习考点清单 · 第 12 页"
      },
      {
        "topic": "正规矩阵谱分解",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>-2</span><span>0</span><span>0</span><span>0</span><span>-2</span><span>0</span><span>4</span></span>，证明正规并求谱分解。",
        "a": "A=5P+0(I−P)，P=A/5",
        "steps": [
          "令 u=(1,0,−2)ᵀ，则 A=uuᵀ 是实对称阵，故正规。",
          "uᵀu=5，u 为根 5 的向量。",
          "正交补被映为零，因此 P=uuᵀ/5。",
          "按不同特征值分别计算谱投影。对根 λ，取多项式在 λ 点为 1、其余各根处为 0，即 <math><mrow><msub><mi>P</mi><mi>&#x003BB;</mi></msub><mo>&#x0003D;</mo><msub><mo>&#x0220F;</mo><mrow><mi>&#x003BC;</mi><mo>&#x02260;</mo><mi>&#x003BB;</mi></mrow></msub><mfrac><mrow><mi>A</mi><mo>&#x02212;</mo><mi>&#x003BC;</mi><mi>I</mi></mrow><mrow><mi>&#x003BB;</mi><mo>&#x02212;</mo><mi>&#x003BC;</mi></mrow></mfrac></mrow></math>。",
          "λ=0 时，P(0)=(A−(5)I)/(−5)=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>4</span><span>0</span><span>2</span><span>0</span><span>5</span><span>0</span><span>2</span><span>0</span><span>1</span></span>/5。",
          "λ=5 时，P(5)=A/(5)=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>−2</span><span>0</span><span>0</span><span>0</span><span>−2</span><span>0</span><span>4</span></span>/5。",
          "核对各投影之和为 I，且 AP(λ)=λP(λ)。因此 A=A∑P(λ)=(0)P(0) + (5)P(5)。不同投影相乘为零，同一个投影的正整数次幂保持不变。"
        ],
        "sec": "解答题",
        "label": "二",
        "pts": 15,
        "page": "35",
        "type": "解答",
        "cat": "谱分解",
        "link": "6-5",
        "summary": "可对角化时 A=∑λⱼEⱼ，谱阵两两相乘为零、和为 I。计算函数只需将系数换成 f(λⱼ)。",
        "ref": "历年卷分析 · 第 5 页"
      },
      {
        "topic": "秩一幂零矩阵",
        "q": "非零实列向量 a,b 正交，A=abᵀ。求 A²、特征值与特征向量。",
        "a": "A²=0，唯一特征值 0，特征向量是 b⊥ 内全部非零向量。",
        "steps": [
          "由正交性 bᵀa=0。",
          "故 A²=a(bᵀa)bᵀ=0，根的平方必为 0。",
          "Ax=a(bᵀx)=0 等价于 bᵀx=0。",
          "反过来，任何 bᵀx=0 且 x≠0 的向量都满足 Ax=0。例如 a 本身就满足。由于 b≠0，方程 bᵀx=0 只有一条独立约束，特征子空间维数为 n−1。"
        ],
        "sec": "解答题",
        "label": "三",
        "pts": 10,
        "page": "36",
        "type": "解答",
        "cat": "Jordan 形与相似",
        "link": "3-29",
        "summary": "同一根的代数重数看块阶数之和，几何重数看块数，最小多项式看最大块。全部块都为一阶才可对角化。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 29 页"
      },
      {
        "topic": "最小范数最小二乘",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>-1</span><span>1</span><span>0</span><span>2</span><span>2</span><span>2</span><span>-1</span><span>4</span><span>5</span><span>3</span></span>，b=(4,2,−2)ᵀ。用满秩分解求 A⁺，判断 Ax=b 是否相容并求最优解。",
        "a": "A⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>5</span><span>2</span><span>-1</span><span>1</span><span>1</span><span>1</span><span>-4</span><span>-1</span><span>2</span><span>6</span><span>3</span><span>0</span></span> /18。不相容，最优解 (13,2,−11,15)ᵀ/9。",
        "steps": [
          "先对系数矩阵作初等行变换。R₃ ← R₃ + R₁，R₂ ← R₂/(2)，R₃ ← R₃ − 4R₂。行最简形为 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>−1</span><span>1</span><span>0</span><span>1</span><span>1</span><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span></span>，主元在第 1、2 列，所以 rank A=2。",
          "选原矩阵主元列得到 F=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>2</span><span>−1</span><span>4</span></span>。行最简形的非零行构成 G=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>−1</span><span>1</span><span>0</span><span>1</span><span>1</span><span>1</span></span>。G 的各列给出原列在 F 下的坐标，故 A=FG，且 F 列满秩、G 行满秩。",
          "计算两个可逆的 Gram 矩阵。FᵀF=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>−4</span><span>−4</span><span>20</span></span>，GGᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3</span><span>0</span><span>0</span><span>3</span></span>。它们的行列式分别为 24、9。用二阶伴随矩阵公式，得 (FᵀF)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>10</span><span>2</span><span>2</span><span>1</span></span>/12，(GGᵀ)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>1</span></span>/3。",
          "先求两个单侧逆。F⁺=(FᵀF)⁻¹Fᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>5</span><span>2</span><span>−1</span><span>1</span><span>1</span><span>1</span></span>/6，G⁺=Gᵀ(GGᵀ)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>1</span><span>−1</span><span>1</span><span>1</span><span>1</span></span>/3。满秩分解允许反序相乘，故 A⁺=G⁺F⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>5</span><span>2</span><span>−1</span><span>1</span><span>1</span><span>1</span><span>−4</span><span>−1</span><span>2</span><span>6</span><span>3</span><span>0</span></span>/18。",
          "先将 b 投影到列空间。y=F⁺b=(13/3,2/3)ᵀ，Fy=(13/3,4/3,−5/3)ᵀ。它与 b=(4,2,−2)ᵀ 不同，故原方程不相容。",
          "最小二乘解满足正规方程 AᵀAx=Aᵀb，即 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>2</span><span>−4</span><span>−6</span><span>−2</span><span>−4</span><span>20</span><span>24</span><span>16</span><span>−6</span><span>24</span><span>30</span><span>18</span><span>−2</span><span>16</span><span>18</span><span>14</span></span> x=(6,−4,−10,2)ᵀ。这等价于要求 Ax=Fy，也就是 Gx=y。",
          "求解 Gx=y 时令 x=Gᵀw，这样 x 与 N(G) 正交。代入得 GGᵀw=y，解得 w=(13/9,2/9)ᵀ。于是 x₀=Gᵀw=A⁺b=(13/9,2/9,−11/9,5/3)ᵀ。",
          "验算 Ax₀=(13/3,4/3,−5/3)ᵀ。残差 b−Ax₀=(−1/3,2/3,−1/3)ᵀ，左乘 Aᵀ 得零，确为最小二乘解。任意其他解都可写成 x₀+h，其中 h∈N(A)=N(G)。于是 <span class=\"pnorm\">‖x₀+h‖<sub>2</sub></span>²=<span class=\"pnorm\">‖x₀‖<sub>2</sub></span>²+<span class=\"pnorm\">‖h‖<sub>2</sub></span>²，故仅 h=0 时范数最小。"
        ],
        "sec": "解答题",
        "label": "四",
        "pts": 18,
        "page": "37",
        "type": "解答",
        "cat": "最小二乘",
        "link": "6-9",
        "summary": "先看 AA⁺b 是否等于 b。A⁺b 始终满足正规方程，并在所有最小二乘解中长度最小。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "幂零截断",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>-1</span><span>-2</span><span>6</span><span>-1</span><span>0</span><span>3</span><span>-1</span><span>-1</span><span>4</span></span>，求 exp(At)。",
        "a": "eᵗ[I+t(A−I)]",
        "steps": [
          "把唯一可能的特征值 1 从对角线上减去。N=A−I=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>−2</span><span>−2</span><span>6</span><span>−1</span><span>−1</span><span>3</span><span>−1</span><span>−1</span><span>3</span></span>。可写成列向量 u=(−2,−1,−1)ᵀ 与行向量 vᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>−3</span></span> 的乘积。",
          "vᵀu=(1)×(−2)+(1)×(−1)+(−3)×(−1)=0，因此 N²=u(vᵀu)vᵀ=0。又因 u、v 非零，rank N=1。",
          "令 N=A−I，各行都是 (−1,−1,3) 的倍数。",
          "验算 N²=0。",
          "利用 I 与 N 对易，展开 exp(tN) 后仅余前两项。",
          "具体展开 exp(tN)=I+tN+t²N²/2!+⋯=I+tN。故 exp(tA)=eᵗ<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1 − 2t</span><span>−2t</span><span>6t</span><span>−t</span><span>1 − t</span><span>3t</span><span>−t</span><span>−t</span><span>3t + 1</span></span>。",
          "代入 t=0 得单位阵，求导得 Φ′(t)=eᵗ[1(I+tN)+N]，利用 N²=0 可知右边就是 AΦ(t)。"
        ],
        "sec": "解答题",
        "label": "五",
        "pts": 15,
        "page": "38",
        "type": "解答",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页"
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "18d",
    "title": "2018.12.27 · 矩阵论",
    "src": "往年题.zip · 2018试题及答案",
    "note": "原稿从第二题跳到第四题，沿用原题号。 对照汇编第 79–80 页。",
    "items": [
      {
        "topic": "幂等阵",
        "q": "四阶幂等阵 A 的迹为 2，A 相似于何矩阵？",
        "a": "diag(1,1,0,0)",
        "steps": [
          "λ(λ−1) 为无重根零化式。",
          "A 可对角化，根只可能是 0 和 1。",
          "迹为 2 表明有两个 1。"
        ],
        "sec": "一 填空题",
        "label": "1",
        "pts": 2,
        "page": "1",
        "type": "填空",
        "cat": "投影与幂等矩阵",
        "link": "3-22",
        "summary": "P²=P 表示沿核投影到像。若再有 Pᴴ=P，就是正交投影。特征值仅有 0、1，故秩等于迹。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 22 页"
      },
      {
        "topic": "不变因子",
        "q": "七阶 λI−A 等价于 diag(λ−2,λ+1,λ²−1,λ−2,(λ−2)²,1,1)。求初等因子、不变因子、最小多项式和 Jordan 形。",
        "a": "J=diag(2,2,J₂(2),−1,−1,1)。最小多项式 (λ−2)²(λ²−1)。",
        "steps": [
          "初等因子为两个 λ−2、一个 (λ−2)²、两个 λ+1 和一个 λ−1。",
          "按同根幂次升序右对齐。",
          "前四个不变因子为 1，后三个为 λ−2、(λ−2)(λ+1)、(λ−2)²(λ²−1)。",
          "把 λ²−1 拆为 (λ−1)(λ+1)。λ−2 的三个幂次为 1、1、2，放在第 5、6、7 列。λ+1 的两个一次因子放第 6、7 列，λ−1 放第 7 列。",
          "逐列相乘便得到上面的不变因子，且相邻两项满足整除关系。最大的那个是最小多项式。根 2 的块阶数之和为 4，根 −1 为 2，根 1 为 1，共 7 维。"
        ],
        "sec": "一 填空题",
        "label": "2",
        "pts": 8,
        "page": "1",
        "type": "填空",
        "cat": "Smith 形与初等因子",
        "link": "6-4",
        "summary": "不变因子按整除关系排列，同一根的初等因子按次数升序靠右对齐。末个不变因子就是最小多项式。",
        "ref": "历年卷分析 · 第 4 页"
      },
      {
        "topic": "向量范数",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>1</span><span>1</span><span>1</span><span>2</span><span>1</span><span>1</span><span>1</span><span>2</span></span>，x=(1,0,1)ᵀ，求 Ax 的 1、2、∞ 范数。",
        "a": "8，√22，3",
        "steps": [
          "Ax=(3,2,3)ᵀ。",
          "绝对值之和为 8，平方和为 22。",
          "最大分量为 3。"
        ],
        "sec": "一 填空题",
        "label": "3",
        "pts": 6,
        "page": "1",
        "type": "填空",
        "cat": "向量范数",
        "link": "4-3",
        "summary": "先取各分量的模，1 范数求和，2 范数求平方和再开根，∞ 范数取最大模。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 3 页"
      },
      {
        "topic": "谱半径与矩阵幂",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>1</span><span>0</span><span>3</span></span>，求从属于向量 1 范数的矩阵范数、ρ(A)、ρ(A⁵)。",
        "a": "4，3，243",
        "steps": [
          "最大绝对列和为 4。",
          "三角阵的根为 2、3。",
          "取五次幂后根为 2⁵、3⁵，故应为 243，旧稿的 15 将乘方误作数乘。"
        ],
        "sec": "一 填空题",
        "label": "4",
        "pts": 6,
        "page": "1",
        "type": "填空",
        "cat": "谱半径",
        "link": "4-12",
        "summary": "谱半径等于特征值模的最大值，不超过任何次乘矩阵范数。对矩阵取 k 次幂，谱半径也取 k 次幂。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 12 页"
      },
      {
        "topic": "Penrose 方程",
        "q": "依次写出定义 X=A⁺ 的四个 Moore–Penrose 方程。",
        "a": "AXA=A，XAX=X，(AX)ᴴ=AX，(XA)ᴴ=XA。",
        "steps": [
          "第一式确保 AX 在 A 的像上恒等。",
          "第二式为对应的反向条件。",
          "后两式要求两种乘积都是 Hermite 阵，四式唯一确定伪逆。"
        ],
        "sec": "一 填空题",
        "label": "5",
        "pts": 2,
        "page": "2",
        "type": "填空",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "列满秩伪逆",
        "q": "A 是 n 阶可逆矩阵，B=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>A</span><span>A</span></span>，求 B⁺。",
        "a": "(A⁻¹　A⁻¹)/2",
        "steps": [
          "B 列满秩，故 B⁺=(BᴴB)⁻¹Bᴴ。",
          "代入 BᴴB=2AᴴA 并化简。",
          "旧稿给出的 (I　I)/2 左乘 B 得 A，一般不等于 I。"
        ],
        "sec": "一 填空题",
        "label": "6",
        "pts": 2,
        "page": "2",
        "type": "填空",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "矩阵函数求导",
        "q": "已知 sin(At)=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>6sin2t</span><span>4sin2t−2sin t</span><span>2sin2t−4sin t</span><span>0</span><span>0</span><span>6sin t</span><span>0</span><span>6sin t</span><span>0</span></span> /6，求 A。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>1</span><span>0</span><span>0</span><span>0</span><span>1</span><span>0</span><span>1</span><span>0</span></span>",
        "steps": [
          "由幂级数，一次项的系数恰为 A。",
          "在零点对每一项求导。",
          "首行得 (12,6,0)/6，其余非零导数均为 1。",
          "具体地，(4sin 2t−2sin t)′ 在零点为 8−2=6，(2sin 2t−4sin t)′ 为 4−4=0。故 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>12</span><span>6</span><span>0</span><span>0</span><span>0</span><span>6</span><span>0</span><span>6</span><span>0</span></span>/6=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>1</span><span>0</span><span>0</span><span>0</span><span>1</span><span>0</span><span>1</span><span>0</span></span>。"
        ],
        "sec": "一 填空题",
        "label": "7",
        "pts": 2,
        "page": "2",
        "type": "填空",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页",
        "more": [
          "4-26"
        ]
      },
      {
        "topic": "级数收敛",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0.5</span><span>0.2</span><span>0.3</span><span>1</span></span>，判断 <math><mrow><msubsup><mo>&#x02211;</mo><mrow><mi>k</mi><mo>&#x0003D;</mo><mn>0</mn></mrow><mrow><mo>&#x0221E;</mo></mrow></msubsup><mi>k</mi><msup><mi>A</mi><mi>k</mi></msup><mo>&#x0002F;</mo><msup><mn>2</mn><mi>k</mi></msup></mrow></math> 的敛散性。",
        "a": "收敛",
        "steps": [
          "按行求绝对值和，分别为 0.5+0.2=0.7 和 0.3+1=1.3，取两者中较大值。",
          "<span class=\"pnorm\">‖A‖<sub>∞</sub></span>=1.3。",
          "各项范数不超过 k(0.65)ᵏ。",
          "右侧标量级数收敛，故绝对收敛。",
          "所用的比较级数可用比值判别法验证。相邻两项之比为 0.65(k+1)/k，极限是 0.65&lt;1。"
        ],
        "sec": "一 填空题",
        "label": "8",
        "pts": 2,
        "page": "2",
        "type": "填空",
        "cat": "矩阵幂与级数",
        "link": "6-8",
        "summary": "几何级数收敛等价于 ρ(A)<1。一般幂级数在收敛圆边界要考虑 Jordan 块带来的多项式因子，先检查通项。",
        "ref": "历年卷分析 · 第 8 页"
      },
      {
        "topic": "欧氏距离",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>2</span><span>1</span></span>，Tx=Ax，x=(1,1)ᵀ，y=(2,2)ᵀ。求变换前后的 2 范数距离。",
        "a": "√2，√10",
        "steps": [
          "x−y=(−1,−1)ᵀ。",
          "T(x−y)=(−1,−3)ᵀ。",
          "取两向量的模即得。",
          "所以 d(x,y)=√(1+1)=√2，d(Tx,Ty)=√(1+9)=√10。"
        ],
        "sec": "二 计算题",
        "label": "1",
        "pts": 10,
        "page": "3",
        "type": "解答",
        "cat": "内积与正交化",
        "link": "1-8",
        "summary": "内积必须正定且满足共轭对称和线性。欧氏距离由差向量的 2 范数给出。",
        "ref": "第一章 · 线性空间与内积空间 · 第 8 页"
      },
      {
        "topic": "加权正交补",
        "q": "内积为 ∑ⱼ₌₁⁴ j xⱼyⱼ，求 (1,1,1,1)ᵀ 和 (−1,−1,1,1)ᵀ 张成空间的正交补。",
        "a": "span{(−2,1,0,0)ᵀ,(0,0,−4,3)ᵀ}",
        "steps": [
          "分别令两内积为零。",
          "按权重 1、2、3、4 展开，得 x₁+2x₂+3x₃+4x₄=0 和 −x₁−2x₂+3x₃+4x₄=0。",
          "相加给出 3x₃+4x₄=0，相减给出 x₁+2x₂=0。",
          "两组自由量各给一个基向量。",
          "取 x₂=s，x₄=3t，则 x₁=−2s、x₃=−4t。因此 x=s(−2,1,0,0)ᵀ+t(0,0,−4,3)ᵀ。两向量独立，构成正交补的基。"
        ],
        "sec": "二 计算题",
        "label": "2",
        "pts": 10,
        "page": "4",
        "type": "解答",
        "cat": "内积与正交化",
        "link": "6-10",
        "summary": "先写题目规定的内积。求正交补要逐个令内积为零，正交化要先减投影再单位化。",
        "ref": "历年卷分析 · 第 10 页"
      },
      {
        "topic": "盖尔圆隔离",
        "q": "用盖尔圆隔离 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span><span>9</span><span>1.3</span><span>-2</span><span>1</span><span>0</span><span>15</span><span>1.4</span><span>0</span><span>-1</span><span>0</span><span>4</span></span> 的特征值，画图表示。",
        "a": "D=diag(1.8,1,1,1)，画 DAD⁻¹ 对应圆，圆心 1,9,15,4，半径 1.8,3.3+5/9,1.4+5/9,1。",
        "steps": [
          "按行得圆心 1、9、15、4，半径分别为 1、1+1.3+2=4.3、1+1.4=2.4、1。第二盘与第三盘的圆心距为 6，而 4.3+2.4=6.7，两盘重叠。第二盘与第四盘也重叠。<figure class=\"discs\"><figcaption>变换前 · 有圆盘接触或重叠</figcaption><svg viewBox=\"0 0 610 354\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　1，半径 1。D₂　9，半径 4.3。D₃　15，半径 2.4。D₄　4，半径 1\"><rect width=\"610\" height=\"354\" fill=\"#fbfdfd\"/><path d=\"M16.16 17 V329\" stroke=\"#dae6eb\"/><text x=\"16.16\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−2</text><path d=\"M69.84 17 V329\" stroke=\"#dae6eb\"/><text x=\"69.84\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M123.53 17 V329\" stroke=\"#dae6eb\"/><text x=\"123.53\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M177.21 17 V329\" stroke=\"#dae6eb\"/><text x=\"177.21\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M230.89 17 V329\" stroke=\"#dae6eb\"/><text x=\"230.89\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M284.58 17 V329\" stroke=\"#dae6eb\"/><text x=\"284.58\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M338.26 17 V329\" stroke=\"#dae6eb\"/><text x=\"338.26\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">10</text><path d=\"M391.95 17 V329\" stroke=\"#dae6eb\"/><text x=\"391.95\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">12</text><path d=\"M445.63 17 V329\" stroke=\"#dae6eb\"/><text x=\"445.63\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">14</text><path d=\"M499.32 17 V329\" stroke=\"#dae6eb\"/><text x=\"499.32\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">16</text><path d=\"M553.0 17 V329\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">18</text><path d=\"M32 284.37 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"290.37\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−4</text><path d=\"M32 230.68 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"236.68\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 177.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"183.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 123.32 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"129.32\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 69.63 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"75.63\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M31 177.0 H589 l-9 -4 m9 4 l-9 4 M69.84 329 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"167.0\">Re</text><text x=\"78.84\" y=\"22\">Im</text></g><circle cx=\"311.42\" cy=\"177.0\" r=\"115.42\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"311.42\" cy=\"177.0\" r=\"4\" fill=\"#365ec0\"/><text x=\"311.42\" y=\"49.58\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"472.47\" cy=\"177.0\" r=\"64.42\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"472.47\" cy=\"177.0\" r=\"4\" fill=\"#a44c10\"/><text x=\"472.47\" y=\"100.58\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"96.68\" cy=\"177.0\" r=\"26.84\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"96.68\" cy=\"177.0\" r=\"4\" fill=\"#006d66\"/><text x=\"96.68\" y=\"138.16\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"177.21\" cy=\"177.0\" r=\"26.84\" fill=\"#814298\" fill-opacity=\".11\" stroke=\"#814298\" stroke-width=\"2.6\"/><circle cx=\"177.21\" cy=\"177.0\" r=\"4\" fill=\"#814298\"/><text x=\"177.21\" y=\"138.16\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#814298\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₄</text><g class=\"eigmarks\"><path d=\"M87.41 171.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M161.07 171.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M319.18 171.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M466.13 171.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　1，半径 1</span><span style=\"color:#365ec0\">D₂　9，半径 4.3</span><span style=\"color:#a44c10\">D₃　15，半径 2.4</span><span style=\"color:#814298\">D₄　4，半径 1</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 0.878，3.622，9.513，14.987。这些近似值仅用于核对图形。</p></details></figure>",
          "令 D=diag(t,1,1,1)，t>0。对 B=DAD⁻¹，元素 bᵢⱼ=dᵢaᵢⱼ/dⱼ，故第一行非对角元乘 t，第一列其余元素除以 t。圆心不变，新半径依次为 t、3.3+1/t、1.4+1/t、1。",
          "按圆心 1、4、9、15 排序。相邻圆盘要分离，须 t+1<3、1+3.3+1/t<5、3.3+1.4+2/t<6。解得 20/13<t<2。取 t=9/5，故 1/t=5/9。",
          "于是 B=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>9/5</span><span>0</span><span>0</span><span>5/9</span><span>9</span><span>1.3</span><span>-2</span><span>5/9</span><span>0</span><span>15</span><span>1.4</span><span>0</span><span>-1</span><span>0</span><span>4</span></span>。按原行序分别作 D(1,1.8)、D(9,3.3+5/9)、D(15,1.4+5/9)、D(4,1)。<figure class=\"discs\"><figcaption>隔离后 · 每盘恰有一个根</figcaption><svg viewBox=\"0 0 610 354\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　1，半径 1.8。D₂　9，半径 3.3+5/9。D₃　15，半径 1.4+5/9。D₄　4，半径 1\"><rect width=\"610\" height=\"354\" fill=\"#fbfdfd\"/><path d=\"M16.16 17 V329\" stroke=\"#dae6eb\"/><text x=\"16.16\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−2</text><path d=\"M69.84 17 V329\" stroke=\"#dae6eb\"/><text x=\"69.84\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M123.53 17 V329\" stroke=\"#dae6eb\"/><text x=\"123.53\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M177.21 17 V329\" stroke=\"#dae6eb\"/><text x=\"177.21\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M230.89 17 V329\" stroke=\"#dae6eb\"/><text x=\"230.89\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M284.58 17 V329\" stroke=\"#dae6eb\"/><text x=\"284.58\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M338.26 17 V329\" stroke=\"#dae6eb\"/><text x=\"338.26\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">10</text><path d=\"M391.95 17 V329\" stroke=\"#dae6eb\"/><text x=\"391.95\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">12</text><path d=\"M445.63 17 V329\" stroke=\"#dae6eb\"/><text x=\"445.63\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">14</text><path d=\"M499.32 17 V329\" stroke=\"#dae6eb\"/><text x=\"499.32\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">16</text><path d=\"M553.0 17 V329\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"348\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">18</text><path d=\"M32 284.37 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"290.37\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−4</text><path d=\"M32 230.68 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"236.68\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 177.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"183.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 123.32 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"129.32\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 69.63 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"75.63\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M31 177.0 H589 l-9 -4 m9 4 l-9 4 M69.84 329 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"167.0\">Re</text><text x=\"78.84\" y=\"22\">Im</text></g><circle cx=\"311.42\" cy=\"177.0\" r=\"103.49\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"311.42\" cy=\"177.0\" r=\"4\" fill=\"#365ec0\"/><text x=\"311.42\" y=\"61.510000000000005\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"472.47\" cy=\"177.0\" r=\"52.49\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"472.47\" cy=\"177.0\" r=\"4\" fill=\"#a44c10\"/><text x=\"472.47\" y=\"112.50999999999999\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"96.68\" cy=\"177.0\" r=\"48.32\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"96.68\" cy=\"177.0\" r=\"4\" fill=\"#006d66\"/><text x=\"96.68\" y=\"116.68\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"177.21\" cy=\"177.0\" r=\"26.84\" fill=\"#814298\" fill-opacity=\".11\" stroke=\"#814298\" stroke-width=\"2.6\"/><circle cx=\"177.21\" cy=\"177.0\" r=\"4\" fill=\"#814298\"/><text x=\"177.21\" y=\"138.16\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#814298\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₄</text><g class=\"eigmarks\"><path d=\"M87.41 171.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M161.07 171.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M319.18 171.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M466.13 171.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　1，半径 1.8</span><span style=\"color:#365ec0\">D₂　9，半径 3.3+5/9</span><span style=\"color:#a44c10\">D₃　15，半径 1.4+5/9</span><span style=\"color:#814298\">D₄　4，半径 1</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 0.878，3.622，9.513，14.987。这些近似值仅用于核对图形。</p></details></figure>",
          "从左到右相邻三对的半径和约为 2.800、4.856、5.811，分别小于圆心距 3、5、6。它们在实轴上的投影区间已经互不相交，圆盘也就两两分离。",
          "每个孤立盘按代数重数恰含一根。矩阵为实矩阵，若其中有非实根，其共轭根必落在同一盘内，矛盾。四个盘各含原矩阵的一个互异实特征值。"
        ],
        "sec": "二 计算题",
        "label": "3",
        "pts": 10,
        "page": "5",
        "type": "解答",
        "cat": "盖尔圆盘",
        "link": "4-14",
        "summary": "先找出相交或相切的圆盘，再用对角相似变换调整半径。相似变换保持特征值，分离后的区域同样适用于原矩阵。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 14 页",
        "more": [
          "4-15"
        ]
      },
      {
        "topic": "谱分解",
        "q": "求 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>2</span><span>-1</span><span>4</span></span> 的谱分解。",
        "a": "A=2E₂+3E₃，E₂=3I−A，E₃=A−2I。",
        "steps": [
          "特征多项式 λ²−5λ+6。",
          "两个不同特征值为 2、3。",
          "解 E₂+E₃=I 与 2E₂+3E₃=A 得谱阵。",
          "按不同特征值分别计算谱投影。对根 λ，取多项式在 λ 点为 1、其余各根处为 0，即 <math><mrow><msub><mi>P</mi><mi>&#x003BB;</mi></msub><mo>&#x0003D;</mo><msub><mo>&#x0220F;</mo><mrow><mi>&#x003BC;</mi><mo>&#x02260;</mo><mi>&#x003BB;</mi></mrow></msub><mfrac><mrow><mi>A</mi><mo>&#x02212;</mo><mi>&#x003BC;</mi><mi>I</mi></mrow><mrow><mi>&#x003BB;</mi><mo>&#x02212;</mo><mi>&#x003BC;</mi></mrow></mfrac></mrow></math>。",
          "λ=2 时，P(2)=(A−(3)I)/(−1)=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>−2</span><span>1</span><span>−1</span></span>。",
          "λ=3 时，P(3)=(A−(2)I)/(1)=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>−1</span><span>2</span><span>−1</span><span>2</span></span>。",
          "核对各投影之和为 I，且 AP(λ)=λP(λ)。因此 A=A∑P(λ)=(2)P(2) + (3)P(3)。不同投影相乘为零，同一个投影的正整数次幂保持不变。"
        ],
        "sec": "二 计算题",
        "label": "4",
        "pts": 10,
        "page": "6",
        "type": "解答",
        "cat": "谱分解",
        "link": "6-5",
        "summary": "可对角化时 A=∑λⱼEⱼ，谱阵两两相乘为零、和为 I。计算函数只需将系数换成 f(λⱼ)。",
        "ref": "历年卷分析 · 第 5 页"
      },
      {
        "topic": "最小二乘",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>1</span><span>1</span><span>2</span><span>1</span><span>2</span><span>1</span><span>2</span><span>0</span><span>2</span><span>2</span><span>4</span><span>2</span><span>4</span><span>2</span></span>，b=(0,1,0,1)ᵀ。判断相容性，若相容求最短解，否则列最小二乘的线性方程组并求最短最小二乘解。",
        "a": "不相容，x=(3,9,3,−6)ᵀ/25。",
        "steps": [
          "先对系数矩阵作初等行变换。R₂ ← R₂ − 2R₁，R₃ ← R₃ − 2R₁，R₄ ← R₄ − 4R₁，R₄ ← R₄ − 2R₂。行最简形为 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>1</span><span>1</span><span>0</span><span>1</span><span>0</span><span>−1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>，主元在第 1、2 列，所以 rank A=2。",
          "选原矩阵主元列得到 F=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>2</span><span>1</span><span>2</span><span>0</span><span>4</span><span>2</span></span>。行最简形的非零行构成 G=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>1</span><span>1</span><span>0</span><span>1</span><span>0</span><span>−1</span></span>。G 的各列给出原列在 F 下的坐标，故 A=FG，且 F 列满秩、G 行满秩。",
          "计算两个可逆的 Gram 矩阵。FᵀF=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>25</span><span>10</span><span>10</span><span>5</span></span>，GGᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3</span><span>−1</span><span>−1</span><span>2</span></span>。它们的行列式分别为 25、5。用二阶伴随矩阵公式，得 (FᵀF)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>−2</span><span>−2</span><span>5</span></span>/5，(GGᵀ)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>1</span><span>1</span><span>3</span></span>/5。",
          "先求两个单侧逆。F⁺=(FᵀF)⁻¹Fᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>2</span><span>0</span><span>−2</span><span>1</span><span>−4</span><span>2</span></span>/5，G⁺=Gᵀ(GGᵀ)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>1</span><span>1</span><span>3</span><span>2</span><span>1</span><span>1</span><span>−2</span></span>/5。满秩分解允许反序相乘，故 A⁺=G⁺F⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>0</span><span>1</span><span>0</span><span>2</span><span>−5</span><span>3</span><span>−10</span><span>6</span><span>0</span><span>1</span><span>0</span><span>2</span><span>5</span><span>−2</span><span>10</span><span>−4</span></span>/25。",
          "先将 b 投影到列空间。y=F⁺b=(0,3/5)ᵀ，Fy=(0,3/5,0,6/5)ᵀ。它与 b=(0,1,0,1)ᵀ 不同，故原方程不相容。",
          "最小二乘解满足正规方程 AᵀAx=Aᵀb，即 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>25</span><span>10</span><span>25</span><span>15</span><span>10</span><span>5</span><span>10</span><span>5</span><span>25</span><span>10</span><span>25</span><span>15</span><span>15</span><span>5</span><span>15</span><span>10</span></span> x=(6,3,6,3)ᵀ。这等价于要求 Ax=Fy，也就是 Gx=y。",
          "求解 Gx=y 时令 x=Gᵀw，这样 x 与 N(G) 正交。代入得 GGᵀw=y，解得 w=(3/25,9/25)ᵀ。于是 x₀=Gᵀw=A⁺b=(3/25,9/25,3/25,−6/25)ᵀ。",
          "验算 Ax₀=(0,3/5,0,6/5)ᵀ。残差 b−Ax₀=(0,2/5,0,−1/5)ᵀ，左乘 Aᵀ 得零，确为最小二乘解。任意其他解都可写成 x₀+h，其中 h∈N(A)=N(G)。于是 <span class=\"pnorm\">‖x₀+h‖<sub>2</sub></span>²=<span class=\"pnorm\">‖x₀‖<sub>2</sub></span>²+<span class=\"pnorm\">‖h‖<sub>2</sub></span>²，故仅 h=0 时范数最小。"
        ],
        "sec": "解答题",
        "label": "四",
        "pts": 15,
        "page": "7",
        "type": "解答",
        "cat": "最小二乘",
        "link": "6-9",
        "summary": "先看 AA⁺b 是否等于 b。A⁺b 始终满足正规方程，并在所有最小二乘解中长度最小。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "常系数系统",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>-1</span><span>1</span><span>2</span><span>1</span><span>-1</span><span>0</span><span>1</span></span>，b(t)=e²ᵗ(−1,0,1)ᵀ，初值 (0,1,0)ᵀ。求 exp(At) 及 x′=Ax+b(t) 的解。",
        "a": "exp(At)=I+(e²ᵗ−1)A/2，x=e²ᵗ(−t,1,t)ᵀ。",
        "steps": [
          "先计算 A²=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>0</span><span>−2</span><span>2</span><span>4</span><span>2</span><span>−2</span><span>0</span><span>2</span></span>=2A。再乘 A 可知每次幂都会多一个因子 2。归纳得 k≥1 时 Aᵏ=2ᵏ⁻¹A。",
          "把常数项和其余项分开，Φ(t)=exp(tA)=I+[t+2t²/2!+2²t³/3!+⋯]A=I+(e²ᵗ−1)A/2。",
          "具体写出基础解矩阵。令 h=(e²ᵗ−1)/2，则 Φ(t)=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1+h</span><span>0</span><span>−h</span><span>h</span><span>1+2h</span><span>h</span><span>−h</span><span>0</span><span>1+h</span></span>。Φ′=AΦ 且 Φ(0)=I，故这三列组成基础解系。",
          "令初值 c=(0,1,0)ᵀ，外力方向 u=(−1,0,1)ᵀ。直接相乘有 Ac=(0,2,0)ᵀ=2c，Au=(−2,0,2)ᵀ=2u。故 Φ(t)c=e²ᵗc，Φ(t)u=e²ᵗu。",
          "常数变易公式给出 <math><mrow><mi>x</mi><mo stretchy=\"false\">&#x00028;</mo><mi>t</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mi>&#x003A6;</mi><mo stretchy=\"false\">&#x00028;</mo><mi>t</mi><mo stretchy=\"false\">&#x00029;</mo><mi>c</mi><mo>&#x0002B;</mo><msubsup><mo>&#x0222B;</mo><mn>0</mn><mi>t</mi></msubsup><mi>&#x003A6;</mi><mo stretchy=\"false\">&#x00028;</mo><mi>t</mi><mo>&#x02212;</mo><mi>s</mi><mo stretchy=\"false\">&#x00029;</mo><mi>b</mi><mo stretchy=\"false\">&#x00028;</mo><mi>s</mi><mo stretchy=\"false\">&#x00029;</mo><mspace width=\"0.167em\" /><mi>d</mi><mi>s</mi></mrow></math>。其中 <math><mrow><mi>&#x003A6;</mi><mo stretchy=\"false\">&#x00028;</mo><mi>t</mi><mo>&#x02212;</mo><mi>s</mi><mo stretchy=\"false\">&#x00029;</mo><mi>b</mi><mo stretchy=\"false\">&#x00028;</mo><mi>s</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><msup><mi>e</mi><mrow><mn>2</mn><mo stretchy=\"false\">&#x00028;</mo><mi>t</mi><mo>&#x02212;</mo><mi>s</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></msup><msup><mi>e</mi><mrow><mn>2</mn><mi>s</mi></mrow></msup><mi>u</mi><mo>&#x0003D;</mo><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup><mi>u</mi></mrow></math>，被积函数与 s 无关，积分等于 te²ᵗu。",
          "故 x(t)=e²ᵗ(c+tu)=e²ᵗ(−t,1,t)ᵀ。代 t=0 得 c，求导得 x′=2x+e²ᵗu，又 Ax=2x，两边一致。"
        ],
        "sec": "解答题",
        "label": "五",
        "pts": 15,
        "page": "8",
        "type": "解答",
        "cat": "常系数微分方程",
        "link": "6-10",
        "summary": "齐次系统的基础解矩阵可取 exp(tA)。非齐次时再加从 0 到 t 的 exp((t−s)A)b(s) 积分。",
        "ref": "历年卷分析 · 第 10 页"
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "18b",
    "title": "2019.01.11 · 第一学期 B 卷",
    "src": "V",
    "note": "2018–2019 学年，汇编第 45–48 页有解答。 对照汇编第 81–84 页。",
    "items": [
      {
        "topic": "正交基坐标",
        "q": "在基 (1,1,1,1)ᵀ、(1,1,−1,−1)ᵀ、(1,−1,1,−1)ᵀ、(1,−1,−1,1)ᵀ 下，求 (1,2,1,1)ᵀ 的坐标。",
        "a": "(5,1,−1,−1)ᵀ/4",
        "steps": [
          "依次记四个基向量为 u₁ 到 u₄。它们两两正交，且 uⱼᵀuⱼ=4。由 x=∑cⱼuⱼ，左乘 uₖᵀ，只有第 k 项保留，故 cₖ=uₖᵀx/4。",
          "四向量两两垂直，模平方都为 4。",
          "分别与目标内积得 5,1,−1,−1。",
          "除以各基向量模平方。",
          "四个分子分别为 1+2+1+1=5、1+2−1−1=1、1−2+1−1=−1、1−2−1+1=−1。将它们按原基顺序排列并同除以 4。"
        ],
        "sec": "一 填空题",
        "label": "1",
        "pts": 3,
        "page": "40",
        "type": "填空",
        "cat": "坐标与换基",
        "link": "1-12",
        "summary": "正交基下第 j 个系数取内积后还要除以该基向量的模平方。只有单位向量才可略去分母。",
        "ref": "第一章 · 线性空间与内积空间 · 第 12 页"
      },
      {
        "topic": "多项式空间维数",
        "q": "求 1+4x−2x²+x³，−1+9x−3x²+2x³，−5+6x+x³，5+7x−5x²+2x³ 张成空间的维数。",
        "a": "2",
        "steps": [
          "用基 1,x,x²,x³ 写出四个多项式的坐标，按列组成 C=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>−1</span><span>−5</span><span>5</span><span>4</span><span>9</span><span>6</span><span>7</span><span>−2</span><span>−3</span><span>0</span><span>−5</span><span>1</span><span>2</span><span>1</span><span>2</span></span>。",
          "依次作 R₂ ← R₂ − 4R₁，R₃ ← R₃ + 2R₁，R₄ ← R₄ − R₁，R₂ ← R₂/(13)，R₁ ← R₁ + R₂，R₃ ← R₃ + 5R₂，R₄ ← R₄ − 3R₂。得到行最简形 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>−3</span><span>4</span><span>0</span><span>1</span><span>2</span><span>−1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>。非零行数为 2，对应主元列编号为 1、2。",
          "记为 f₁,…,f₄。",
          "比较系数得 f₃=−3f₁+2f₂，f₄=4f₁−f₂。",
          "前两个不成比例，故维数为 2。"
        ],
        "sec": "一 填空题",
        "label": "2",
        "pts": 3,
        "page": "40",
        "type": "填空",
        "cat": "线性空间与子空间",
        "link": "7-2",
        "summary": "先核对运算和封闭性。并列各空间的基可求和的维数，两空间交的维数等于维数和减去和空间维数。",
        "ref": "期末复习考点清单 · 第 2 页"
      },
      {
        "topic": "相似条件",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>2</span><span>3</span><span>0</span><span>2</span><span>4</span><span>0</span><span>0</span><span>1</span></span>，B=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>5</span><span>2</span><span>0</span><span>6</span><span>a</span><span>1</span></span>，何时相似？",
        "a": "a≠6/5",
        "steps": [
          "两阵均有二重根 1 和单根 2。",
          "A−I 秩为 2，故 B−I 也须有秩 2。",
          "其左下二阶子式为 5a−6，非零时两阵都有 J₂(1) 和单块 2。",
          "展开 A−I 的第 1、2 行和第 2、3 列交出的子式，得 2×4−3×1=5，所以根 1 的几何重数是 1。",
          "B−I=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>0</span><span>0</span><span>5</span><span>1</span><span>0</span><span>6</span><span>a</span><span>0</span></span>。若 5a−6=0，后两行成比例，它只有一个主元，根 1 就有两个一阶块。若 5a−6≠0，根 1 则只有一个二阶块，与 A 完全一致。故充要条件为 a≠6/5。"
        ],
        "sec": "一 填空题",
        "label": "3",
        "pts": 3,
        "page": "40",
        "type": "填空",
        "cat": "Jordan 形与相似",
        "link": "3-29",
        "summary": "同一根的代数重数看块阶数之和，几何重数看块数，最小多项式看最大块。全部块都为一阶才可对角化。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 29 页"
      },
      {
        "topic": "盖尔圆",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>5</span><span>0</span><span>2</span><span>0</span><span>3</span><span>1</span><span>2</span><span>1</span><span>-7</span></span>，写出行盖尔圆并判断可逆性。",
        "a": "D(5,2)、D(3,1)、D(−7,3)，可逆。",
        "steps": [
          "圆心就是每行的对角元。半径为同一行除对角元以外的元素取模后相加。<div class=\"disc-table\"><table><thead><tr><th>行</th><th>圆心</th><th>半径</th></tr></thead><tbody><tr><td>1</td><td>5</td><td>0+2 = 2</td></tr><tr><td>2</td><td>3</td><td>0+1 = 1</td></tr><tr><td>3</td><td>−7</td><td>2+1 = 3</td></tr></tbody></table></div>",
          "代入 |z−c|≤r 得到 D(5,2)、D(3,1)、D(−7,3)。图中原点位于所有闭圆盘之外。<figure class=\"discs\"><figcaption>排除原点 · 无需各盘两两分离</figcaption><svg viewBox=\"0 0 610 298\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　5，半径 2。D₂　3，半径 1。D₃　−7，半径 3\"><rect width=\"610\" height=\"298\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V273\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"292\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−10</text><path d=\"M103.0 17 V273\" stroke=\"#dae6eb\"/><text x=\"103.0\" y=\"292\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−8</text><path d=\"M163.0 17 V273\" stroke=\"#dae6eb\"/><text x=\"163.0\" y=\"292\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−6</text><path d=\"M223.0 17 V273\" stroke=\"#dae6eb\"/><text x=\"223.0\" y=\"292\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−4</text><path d=\"M283.0 17 V273\" stroke=\"#dae6eb\"/><text x=\"283.0\" y=\"292\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−2</text><path d=\"M343.0 17 V273\" stroke=\"#dae6eb\"/><text x=\"343.0\" y=\"292\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M403.0 17 V273\" stroke=\"#dae6eb\"/><text x=\"403.0\" y=\"292\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M463.0 17 V273\" stroke=\"#dae6eb\"/><text x=\"463.0\" y=\"292\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M523.0 17 V273\" stroke=\"#dae6eb\"/><text x=\"523.0\" y=\"292\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M32 269.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"275.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−4</text><path d=\"M32 209.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"215.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 149.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"155.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 89.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"95.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 29.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"35.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M31 149.0 H589 l-9 -4 m9 4 l-9 4 M343.0 273 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"139.0\">Re</text><text x=\"352.0\" y=\"22\">Im</text></g><circle cx=\"133.0\" cy=\"149.0\" r=\"90.0\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"133.0\" cy=\"149.0\" r=\"4\" fill=\"#a44c10\"/><text x=\"133.0\" y=\"47.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"493.0\" cy=\"149.0\" r=\"60.0\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"493.0\" cy=\"149.0\" r=\"4\" fill=\"#006d66\"/><text x=\"493.0\" y=\"77.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"433.0\" cy=\"149.0\" r=\"30.0\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"433.0\" cy=\"149.0\" r=\"4\" fill=\"#365ec0\"/><text x=\"433.0\" y=\"107.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><g class=\"eigmarks\"><path d=\"M114.46 143.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M429.47 143.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M497.08 143.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　5，半径 2</span><span style=\"color:#365ec0\">D₂　3，半径 1</span><span style=\"color:#a44c10\">D₃　−7，半径 3</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 −7.418，3.082，5.336。这些近似值仅用于核对图形。</p></details></figure>",
          "逐一比较原点到圆心的距离 |c| 与对应半径，有 5>2、3>1、7>3。均为严格大于，所以 0 不在任一盘内。",
          "盖尔圆盘覆盖全部特征值，故 0 不是 A 的特征值。因此 det A≠0，A 可逆。"
        ],
        "sec": "一 填空题",
        "label": "4",
        "pts": 6,
        "page": "40",
        "type": "填空",
        "cat": "盖尔圆盘",
        "link": "4-14",
        "summary": "要证可逆，只需把 0 排除在全部盖尔圆盘之外。即使有两个盘相交，这一方法仍然有效。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 14 页",
        "more": [
          "4-15"
        ]
      },
      {
        "topic": "列满秩",
        "q": "A 为秩 n 的 m×n 复矩阵，问正奇异值个数及是否存在 BA=Iₙ。",
        "a": "n 个，存在。",
        "steps": [
          "正奇异值个数等于秩。",
          "A 列满秩使 AᴴA 可逆。",
          "取 B=(AᴴA)⁻¹Aᴴ。"
        ],
        "sec": "一 填空题",
        "label": "5",
        "pts": 6,
        "page": "40",
        "type": "填空",
        "cat": "像与核",
        "link": "4-28",
        "summary": "AᴴA 与 A 的零空间相同，秩也相同。A 列满秩时，AᴴA 正定可逆。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 28 页"
      },
      {
        "topic": "几何级数",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0.2</span><span>0.5</span><span>0.7</span><span>0.4</span></span>，求从 k=0 开始的 ∑ Aᵏ。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>6</span><span>5</span><span>7</span><span>8</span></span> ×10/13",
        "steps": [
          "两列元素的绝对值和分别是 0.2+0.7=0.9 和 0.5+0.4=0.9。故 <span class=\"pnorm\">‖A‖<sub>1</sub></span>=0.9&lt;1，Aᵏ→0。",
          "令 Sₘ=I+A+⋯+Aᵐ。由 (I−A)Sₘ=I−Aᵐ⁺¹，取极限得所求和为 (I−A)⁻¹。",
          "I−A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0.8</span><span>−0.5</span><span>−0.7</span><span>0.6</span></span>，行列式为 0.8×0.6−0.5×0.7=0.13。",
          "交换主对角元，非对角元取负，再除以行列式，得 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0.6</span><span>0.5</span><span>0.7</span><span>0.8</span></span>/0.13=(10/13)<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>6</span><span>5</span><span>7</span><span>8</span></span>。"
        ],
        "sec": "一 填空题",
        "label": "6",
        "pts": 3,
        "page": "40",
        "type": "填空",
        "cat": "矩阵幂与级数",
        "link": "4-19",
        "summary": "先检查 A 的谱半径，再用部分和乘以 I−A，化成 I−Aⁿ⁺¹。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 19 页"
      },
      {
        "topic": "Jordan 标准形",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>-1</span><span>1</span><span>0</span><span>-4</span><span>3</span><span>0</span><span>1</span><span>0</span><span>2</span></span>，求 Jordan 形。",
        "a": "diag(J₂(1),2)",
        "steps": [
          "求 det(λI−A)。利用第三列或第三行的零元按块展开，得 (λ−2)(λ²−2λ+1)=(λ−2)(λ−1)²。所以 1 为二重根，2 为单根。",
          "A−I=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>−2</span><span>1</span><span>0</span><span>−4</span><span>2</span><span>0</span><span>1</span><span>0</span><span>1</span></span>。依次做 R₁ ← R₁/(−2)，R₂ ← R₂ + 4R₁，R₃ ← R₃ − R₁，R₃ ↔ R₂，R₂ ← R₂/(1/2)，R₁ ← R₁ + 1/2R₂，行最简形为 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>1</span><span>0</span><span>1</span><span>2</span><span>0</span><span>0</span><span>0</span></span>。有两个主元，所以 dim N(A−I)=3−2=1。",
          "左上块特征多项式为 (λ−1)²。",
          "A−I 的秩为 2。",
          "根 1 只有一个块，另一根为 2。",
          "因此根 1 的两个代数重数必须集中在同一个块中，根 2 对应一个一阶块。可取 J=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>2</span></span>。直接核对 tr J=tr A=4。"
        ],
        "sec": "一 填空题",
        "label": "7",
        "pts": 3,
        "page": "40",
        "type": "填空",
        "cat": "Jordan 形与相似",
        "link": "3-29",
        "summary": "同一根的代数重数看块阶数之和，几何重数看块数，最小多项式看最大块。全部块都为一阶才可对角化。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 29 页"
      },
      {
        "topic": "复矩阵伪逆",
        "q": "求 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>i</span><span>0</span><span>0</span><span>2</span><span>2i</span></span> 的伪逆。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>2</span><span>-i</span><span>0</span><span>-2i</span></span> /10",
        "steps": [
          "A 为 (1,0,2)ᵀ 与 (1,i) 的外积。",
          "两向量模平方为 5 和 2。",
          "秩一伪逆取 Aᴴ/10。",
          "把秩一分解写成 A=FG，其中 F=(1,0,2)ᵀ，G=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>i</span></span>。FᴴF=5，GGᴴ=2。故 A⁺=Gᴴ(GGᴴ)⁻¹(FᴴF)⁻¹Fᴴ=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>2</span><span>−i</span><span>0</span><span>−2i</span></span>/10。",
          "相乘验算，AA⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>2</span><span>0</span><span>0</span><span>0</span><span>2</span><span>0</span><span>4</span></span>/5、A⁺A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>i</span><span>−i</span><span>1</span></span>/2。两者自伴且分别固定 A 的列空间和 Aᴴ 的列空间。"
        ],
        "sec": "一 填空题",
        "label": "8",
        "pts": 3,
        "page": "40",
        "type": "填空",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "幂等阵函数",
        "q": "四阶 A²=A，秩为 2，求 det(A−2I) 及 tr(sin A)。",
        "a": "4，2sin 1",
        "steps": [
          "A 相似于 diag(1,1,0,0)。",
          "减去 2I 后根为 −1,−1,−2,−2，相乘为 4。",
          "对原根取正弦后求和。"
        ],
        "sec": "一 填空题",
        "label": "9",
        "pts": 6,
        "page": "40",
        "type": "填空",
        "cat": "投影与幂等矩阵",
        "link": "3-22",
        "summary": "P²=P 表示沿核投影到像。若再有 Pᴴ=P，就是正交投影。特征值仅有 0、1，故秩等于迹。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 22 页"
      },
      {
        "topic": "复矩阵范数",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>0</span><span>i</span><span>2</span><span>3</span><span>3</span><span>0</span><span>i</span><span>2</span><span>2</span><span>3</span><span>0</span><span>i</span></span>，求 <span class=\"pnorm\">‖A‖<sub>1</sub></span>、<span class=\"pnorm\">‖A‖<sub>F</sub></span>。",
        "a": "6，√42",
        "steps": [
          "四列模之和为 5、4、3、6。",
          "每行模平方和为 14。",
          "共三行，平方和开根号。",
          "最大列和为 6。每行的模平方和均为 0+1+4+9=14，故 <span class=\"pnorm\">‖A‖<sub>F</sub></span>=√(3×14)=√42。"
        ],
        "sec": "一 填空题",
        "label": "10",
        "pts": 6,
        "page": "40",
        "type": "填空",
        "cat": "范数与奇异值",
        "link": "7-12",
        "summary": "矩阵 1 范数取最大绝对列和，∞ 范数取最大绝对行和。2 范数取最大奇异值，F 范数取奇异值平方和的平方根。",
        "ref": "期末复习考点清单 · 第 12 页"
      },
      {
        "topic": "SVD",
        "q": "求 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>-1</span><span>3</span><span>-3</span><span>-3</span><span>3</span></span> 的奇异值分解。",
        "a": "唯一正奇异值 √38。U 的列为 (1,3,−3)ᵀ/√19、(0,1,1)ᵀ/√2、(−6,1,−1)ᵀ/√38。V 的列为 (1,−1)ᵀ/√2、(1,1)ᵀ/√2。",
        "steps": [
          "A 是 3×2 矩阵。选阶数较小的 AᴴA=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>19</span><span>−19</span><span>−19</span><span>19</span></span>。它的迹为 38，行列式为 0。",
          "因此 det(λI−AᴴA)=λ²−38λ+0。解二次方程得 λ₁=38、λ₂=0。取非负平方根，σ₁=√38、σ₂=0，正奇异值共 1 个。",
          "当 λ=38 时，解 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>−19</span><span>−19</span><span>−19</span><span>−19</span></span> z=0，可取 z=(1,−1)ᵀ。模长为 √2，故 v₁=(1,−1)ᵀ/√2。",
          "当 λ=0 时，解 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>19</span><span>−19</span><span>−19</span><span>19</span></span> z=0，可取 z=(1,1)ᵀ。模长为 √2，故 v₂=(1,1)ᵀ/√2。",
          "由 u₁=Av₁/σ₁，先算 Av₁=(√2,3√2,−3√2)ᵀ，再除以 √38 得 (1,3,−3)ᵀ/√19。",
          "为补齐 3 个正交单位向量，解 Aᴴz=0。将核的基正交单位化得 (0,1,1)ᵀ/√2、(−6,1,−1)ᵀ/√38。这些向量与前面由正奇异值求得的向量正交。",
          "将左奇异向量按编号排成 U 的列，右奇异向量按编号排成 V 的列。取 Σ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>√38</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>。逐列有 AV=UΣ，且 UᴴU=I、VᴴV=I，所以 A=UΣVᴴ。",
          "若只保留正奇异值，取 U、V 各自前 1 列，得简化分解 A=σ₁u₁v₁ᴴ。零空间的标准正交基可有不同选法。同一对左右奇异向量同时乘相同的单位复数不改变分解。"
        ],
        "sec": "解答题",
        "label": "二",
        "pts": 15,
        "page": "41",
        "type": "解答",
        "cat": "奇异值分解",
        "link": "7-10",
        "summary": "这里采用 A=UΣVᴴ。先对 AᴴA 求单位特征向量 v，再取 σ=√λ、u=Av/σ。只对正奇异值作除法，零空间另补基。",
        "ref": "期末复习考点清单 · 第 10 页"
      },
      {
        "topic": "正交阵的谱",
        "q": "证明实正交矩阵 A 的每个特征值 λ 都满足 ｜λ｜=1。",
        "a": "全部特征值在单位圆上。",
        "steps": [
          "任取特征值 λ，在复数域取非零 x 使 Ax=λx。正交阵可能有非实特征值，计算长度时要使用共轭转置。",
          "即使特征向量为复向量也有 AᴴA=I。",
          "故 <span class=\"pnorm\">‖Ax‖<sub>2</sub></span>²=xᴴAᴴAx=<span class=\"pnorm\">‖x‖<sub>2</sub></span>²。",
          "代入 Ax=λx，约去非零模平方。",
          "具体地，∣λ∣²<span class=\"pnorm\">‖x‖<sub>2</sub></span>²=<span class=\"pnorm\">‖Ax‖<sub>2</sub></span>²=<span class=\"pnorm\">‖x‖<sub>2</sub></span>²。因 x≠0，故 ∣λ∣²=1，取非负平方根得 ∣λ∣=1。"
        ],
        "sec": "解答题",
        "label": "三",
        "pts": 10,
        "page": "42",
        "type": "解答",
        "cat": "酉矩阵与正交矩阵",
        "link": "2-13",
        "summary": "酉矩阵满足 UᴴU=I，保持内积和长度，因而每个特征值的模都等于 1。实数情形将共轭转置改为转置。",
        "ref": "第二章 · 线性映射与线性变换 · 第 13 页"
      },
      {
        "topic": "伪逆和最优解",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>-1</span><span>1</span><span>2</span><span>-2</span><span>2</span><span>1</span><span>-1</span><span>-2</span><span>0</span><span>1</span><span>1</span><span>-2</span></span>，b=(0,0,154)ᵀ。用满秩分解求 A⁺，判断 Ax=b 是否相容并求最优解。",
        "a": "A⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>-18</span><span>33</span><span>-1</span><span>8</span><span>11</span><span>9</span><span>26</span><span>-22</span><span>10</span><span>-16</span><span>-22</span><span>-18</span></span> /154。不相容，最优解 (−1,9,10,−18)ᵀ。",
        "steps": [
          "先对系数矩阵作初等行变换。R₁ ← R₁/(−1)，R₂ ← R₂ − 2R₁，R₂ ← R₂/(3)，R₁ ← R₁ + R₂，R₃ ← R₃ − R₂。行最简形为 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>−1</span><span>0</span><span>0</span><span>1</span><span>1</span><span>−2</span><span>0</span><span>0</span><span>0</span><span>0</span></span>，主元在第 1、2 列，所以 rank A=2。",
          "选原矩阵主元列得到 F=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>−1</span><span>1</span><span>2</span><span>1</span><span>0</span><span>1</span></span>。行最简形的非零行构成 G=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>−1</span><span>0</span><span>0</span><span>1</span><span>1</span><span>−2</span></span>。G 的各列给出原列在 F 下的坐标，故 A=FG，且 F 列满秩、G 行满秩。",
          "计算两个可逆的 Gram 矩阵。FᵀF=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>5</span><span>1</span><span>1</span><span>3</span></span>，GGᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>−1</span><span>−1</span><span>6</span></span>。它们的行列式分别为 14、11。用二阶伴随矩阵公式，得 (FᵀF)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3</span><span>−1</span><span>−1</span><span>5</span></span>/14，(GGᵀ)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>6</span><span>1</span><span>1</span><span>2</span></span>/11。",
          "先求两个单侧逆。F⁺=(FᵀF)⁻¹Fᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>−4</span><span>5</span><span>−1</span><span>6</span><span>3</span><span>5</span></span>/14，G⁺=Gᵀ(GGᵀ)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>6</span><span>1</span><span>1</span><span>2</span><span>−5</span><span>1</span><span>−2</span><span>−4</span></span>/11。满秩分解允许反序相乘，故 A⁺=G⁺F⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>−18</span><span>33</span><span>−1</span><span>8</span><span>11</span><span>9</span><span>26</span><span>−22</span><span>10</span><span>−16</span><span>−22</span><span>−18</span></span>/154。",
          "先将 b 投影到列空间。y=F⁺b=(−11,55)ᵀ，Fy=(66,33,55)ᵀ。它与 b=(0,0,154)ᵀ 不同，故原方程不相容。",
          "最小二乘解满足正规方程 AᵀAx=Aᵀb，即 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>5</span><span>1</span><span>−4</span><span>−2</span><span>1</span><span>3</span><span>2</span><span>−6</span><span>−4</span><span>2</span><span>6</span><span>−4</span><span>−2</span><span>−6</span><span>−4</span><span>12</span></span> x=(0,154,154,−308)ᵀ。这等价于要求 Ax=Fy，也就是 Gx=y。",
          "求解 Gx=y 时令 x=Gᵀw，这样 x 与 N(G) 正交。代入得 GGᵀw=y，解得 w=(−1,9)ᵀ。于是 x₀=Gᵀw=A⁺b=(−1,9,10,−18)ᵀ。",
          "验算 Ax₀=(66,33,55)ᵀ。残差 b−Ax₀=(−66,−33,99)ᵀ，左乘 Aᵀ 得零，确为最小二乘解。任意其他解都可写成 x₀+h，其中 h∈N(A)=N(G)。于是 <span class=\"pnorm\">‖x₀+h‖<sub>2</sub></span>²=<span class=\"pnorm\">‖x₀‖<sub>2</sub></span>²+<span class=\"pnorm\">‖h‖<sub>2</sub></span>²，故仅 h=0 时范数最小。"
        ],
        "sec": "解答题",
        "label": "四",
        "pts": 18,
        "page": "43",
        "type": "解答",
        "cat": "最小二乘",
        "link": "6-9",
        "summary": "先看 AA⁺b 是否等于 b。A⁺b 始终满足正规方程，并在所有最小二乘解中长度最小。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "矩阵指数",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>-2</span><span>1</span><span>0</span><span>-4</span><span>2</span><span>0</span><span>1</span><span>0</span><span>1</span></span>，另给 b(t)=(1,2,eᵗ−1)ᵀ，求 exp(At)。",
        "a": "I+tA+(eᵗ−1−t)A²",
        "steps": [
          "特征多项式为 λ²(λ−1)。",
          "左上二阶块的特征式为 (λ+2)(λ−2)+4=λ²。由于 A 的秩为 2，零特征值的几何重数为 1，故对应二阶块，需匹配一阶导数。",
          "二次插值在 0 处须匹配值 1 和导数 t，在 1 处取 eᵗ。",
          "解得二次项系数 eᵗ−1−t，题给 b 不参与计算。",
          "令 p(z)=a+bz+cz²，有 p(0)=a=1，p′(0)=b=t，p(1)=1+t+c=eᵗ，解得 c=eᵗ−1−t。",
          "A²=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>−1</span><span>1</span><span>1</span></span>。故 exp(tA)=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1−2t</span><span>t</span><span>0</span><span>−4t</span><span>1+2t</span><span>0</span><span>2t+1−eᵗ</span><span>eᵗ−1−t</span><span>eᵗ</span></span>。"
        ],
        "sec": "解答题",
        "label": "五",
        "pts": 15,
        "page": "44",
        "type": "解答",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页"
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "18s",
    "title": "2018.06.26 · 第二学期 B 卷",
    "src": "V",
    "note": "2017–2018 学年，120 分钟。汇编第 10–16 页附手写解答。 对照汇编第 74–78 页。",
    "items": [
      {
        "topic": "Jordan 形",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>1</span><span>1</span><span>0</span><span>2</span><span>3</span><span>2</span></span>，求 Jordan 形。",
        "a": "diag(J₂(1),2)",
        "steps": [
          "求 det(λI−A)。利用第三列或第三行的零元按块展开，得 (λ−2)(λ²−2λ+1)=(λ−2)(λ−1)²。所以 1 为二重根，2 为单根。",
          "A−I=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>2</span><span>3</span><span>1</span></span>。依次做 R₂ ↔ R₁，R₃ ← R₃ − 2R₁，R₃ ↔ R₂，R₂ ← R₂/(3)，行最简形为 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>3</span><span>0</span><span>0</span><span>0</span><span>3</span><span>1</span><span>0</span><span>0</span><span>0</span></span>/3。有两个主元，所以 dim N(A−I)=3−2=1。",
          "三角阵给根 1,1,2。",
          "A−I 有两个独立行，核维数为 1。",
          "根 1 只对应一个二阶块。",
          "因此根 1 的两个代数重数必须集中在同一个块中，根 2 对应一个一阶块。可取 J=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>2</span></span>。直接核对 tr J=tr A=4。"
        ],
        "sec": "一 填空题",
        "label": "1",
        "pts": 3,
        "page": "2",
        "type": "填空",
        "cat": "Jordan 形与相似",
        "link": "3-29",
        "summary": "同一根的代数重数看块阶数之和，几何重数看块数，最小多项式看最大块。全部块都为一阶才可对角化。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 29 页"
      },
      {
        "topic": "秩一伪逆",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>i</span><span>0</span><span>3i</span><span>1</span><span>0</span><span>3</span></span>，求 A⁺。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>-i</span><span>1</span><span>0</span><span>0</span><span>-3i</span><span>3</span></span> /20",
        "steps": [
          "写成 (i,1)ᵀ(1,0,3)。",
          "两向量模平方为 2 与 10。",
          "故 A⁺=Aᴴ/20。",
          "把秩一分解写成 A=FG，其中 F=(i,1)ᵀ，G=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>3</span></span>。FᴴF=2，GGᴴ=10。故 A⁺=Gᴴ(GGᴴ)⁻¹(FᴴF)⁻¹Fᴴ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>−i</span><span>1</span><span>0</span><span>0</span><span>−3i</span><span>3</span></span>/20。",
          "相乘验算，AA⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>i</span><span>−i</span><span>1</span></span>/2、A⁺A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>3</span><span>0</span><span>0</span><span>0</span><span>3</span><span>0</span><span>9</span></span>/10。两者自伴且分别固定 A 的列空间和 Aᴴ 的列空间。"
        ],
        "sec": "一 填空题",
        "label": "2",
        "pts": 3,
        "page": "2",
        "type": "填空",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "相容方程",
        "q": "A 为 m×n 复矩阵，Ax=b 相容，求通解公式。",
        "a": "x=A⁺b+(I−A⁺A)y，y∈ℂⁿ",
        "steps": [
          "A⁺b 为特解。",
          "I−A⁺A 将任意 y 投影到零空间。",
          "反之每个齐次解在此投影下保持不变，故无遗漏。",
          "若 b=Ax₀，则 AA⁺b=AA⁺Ax₀=Ax₀=b。反之，若 AA⁺b=b，取 x₀=A⁺b 即得特解。",
          "任意 y 满足 A(I−A⁺A)y=0。反过来对任意齐次解 h，有 (I−A⁺A)h=h，所以此形式正好给出全部齐次解。特解加上它们即为通解。"
        ],
        "sec": "一 填空题",
        "label": "3",
        "pts": 3,
        "page": "2",
        "type": "填空",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "复矩阵范数",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>i</span><span>0</span><span>1</span><span>2</span><span>-i</span><span>2</span><span>5</span></span>，求 <span class=\"pnorm\">‖A‖<sub>1</sub></span>、<span class=\"pnorm\">‖A‖<sub>∞</sub></span>、<span class=\"pnorm\">‖A‖<sub>F</sub></span>。",
        "a": "8，8，√37",
        "steps": [
          "按模求列和为 2、3、8。",
          "因为 A 自伴，行绝对和相同。",
          "各行模平方和为 2、5、30。",
          "所以 <span class=\"pnorm\">‖A‖<sub>1</sub></span>=<span class=\"pnorm\">‖A‖<sub>∞</sub></span>=max{2,3,8}=8。由平方和开根号得 <span class=\"pnorm\">‖A‖<sub>F</sub></span>=√(2+5+30)=√37。"
        ],
        "sec": "一 填空题",
        "label": "4",
        "pts": 3,
        "page": "2",
        "type": "填空",
        "cat": "范数与奇异值",
        "link": "7-12",
        "summary": "矩阵 1 范数取最大绝对列和，∞ 范数取最大绝对行和。2 范数取最大奇异值，F 范数取奇异值平方和的平方根。",
        "ref": "期末复习考点清单 · 第 12 页"
      },
      {
        "topic": "条件收敛",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>-1</span><span>1</span><span>0</span><span>-1</span></span>，判断 ∑ₖ₌₁^∞ Aᵏ/k² 收敛还是发散。",
        "a": "收敛",
        "steps": [
          "单独看二阶块 J=−I+N，其中 N=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>1</span><span>0</span><span>0</span></span>，N²=0。二项展开只有前两项，Jᵏ=(−1)ᵏI+k(−1)ᵏ⁻¹N。",
          "将 Jᵏ 除以 k²，主对角线上的级数由收敛的 ∑1/k² 控制，右上角则多出系数 k。",
          "对角元为 (−1)ᵏ/k²。",
          "上副对角元为 (−1)ᵏ⁻¹/k，交错收敛。",
          "各项均收敛但后者不绝对收敛。",
          "具体地，矩阵项的最大元素模至少为 1/k，而 ∑1/k 发散。因此矩阵级数只有条件收敛性。"
        ],
        "sec": "一 填空题",
        "label": "5",
        "pts": 3,
        "page": "2",
        "type": "填空",
        "cat": "矩阵幂与级数",
        "link": "6-8",
        "summary": "几何级数收敛等价于 ρ(A)<1。一般幂级数在收敛圆边界要考虑 Jordan 块带来的多项式因子，先检查通项。",
        "ref": "历年卷分析 · 第 8 页"
      },
      {
        "topic": "零空间",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>-1</span><span>0</span><span>1</span><span>2</span></span>，求核空间维数。",
        "a": "1",
        "steps": [
          "前两列组成行列式为 1 的子阵。",
          "秩为 2。",
          "核的维数为列数 3 减秩 2。",
          "也可直接解。令 x₃=t，则 x₂=−2t，x₁=x₃−x₂=3t，故 N(A)=span{(3,−2,1)ᵀ}，维数为 1。"
        ],
        "sec": "一 填空题",
        "label": "6",
        "pts": 3,
        "page": "2",
        "type": "填空",
        "cat": "像与核",
        "link": "2-6",
        "summary": "核由齐次方程得到，像由变换矩阵的主元列张成。核的维数加秩等于定义域维数。",
        "ref": "第二章 · 线性映射与线性变换 · 第 6 页"
      },
      {
        "topic": "盖尔圆与可逆性",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>3</span><span>1</span><span>0</span><span>0</span><span>-2</span><span>-7</span><span>0</span><span>i</span><span>0</span><span>1</span><span>4</span><span>1</span><span>0</span><span>1</span><span>-i</span><span>10</span></span>。写出全部行盖尔圆并证明 A 可逆。",
        "a": "D(3,1)，D(−7,3)，D(4,2)，D(10,2)。",
        "steps": [
          "圆心就是每行的对角元。半径为同一行除对角元以外的元素取模后相加。<div class=\"disc-table\"><table><thead><tr><th>行</th><th>圆心</th><th>半径</th></tr></thead><tbody><tr><td>1</td><td>3</td><td>1+0+0 = 1</td></tr><tr><td>2</td><td>−7</td><td>2+0+1 = 3</td></tr><tr><td>3</td><td>4</td><td>0+1+1 = 2</td></tr><tr><td>4</td><td>10</td><td>0+1+1 = 2</td></tr></tbody></table></div>",
          "代入 |z−c|≤r 得到 D(3,1)、D(−7,3)、D(4,2)、D(10,2)。图中原点位于所有闭圆盘之外。<figure class=\"discs\"><figcaption>排除原点 · 无需各盘两两分离</figcaption><svg viewBox=\"0 0 610 257\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　3，半径 1。D₂　−7，半径 3。D₃　4，半径 2。D₄　10，半径 2\"><rect width=\"610\" height=\"257\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V232\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"251\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−10</text><path d=\"M89.36 17 V232\" stroke=\"#dae6eb\"/><text x=\"89.36\" y=\"251\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−8</text><path d=\"M135.73 17 V232\" stroke=\"#dae6eb\"/><text x=\"135.73\" y=\"251\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−6</text><path d=\"M182.09 17 V232\" stroke=\"#dae6eb\"/><text x=\"182.09\" y=\"251\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−4</text><path d=\"M228.45 17 V232\" stroke=\"#dae6eb\"/><text x=\"228.45\" y=\"251\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−2</text><path d=\"M274.82 17 V232\" stroke=\"#dae6eb\"/><text x=\"274.82\" y=\"251\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M321.18 17 V232\" stroke=\"#dae6eb\"/><text x=\"321.18\" y=\"251\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M367.55 17 V232\" stroke=\"#dae6eb\"/><text x=\"367.55\" y=\"251\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M413.91 17 V232\" stroke=\"#dae6eb\"/><text x=\"413.91\" y=\"251\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M460.27 17 V232\" stroke=\"#dae6eb\"/><text x=\"460.27\" y=\"251\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M506.64 17 V232\" stroke=\"#dae6eb\"/><text x=\"506.64\" y=\"251\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">10</text><path d=\"M553.0 17 V232\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"251\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">12</text><path d=\"M32 221.23 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"227.23\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−4</text><path d=\"M32 174.86 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"180.86\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 128.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"134.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 82.14 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"88.14\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 35.77 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"41.77\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M31 128.5 H589 l-9 -4 m9 4 l-9 4 M274.82 232 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"118.5\">Re</text><text x=\"283.82\" y=\"22\">Im</text></g><circle cx=\"112.55\" cy=\"128.5\" r=\"69.55\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"112.55\" cy=\"128.5\" r=\"4\" fill=\"#365ec0\"/><text x=\"112.55\" y=\"46.95\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"367.55\" cy=\"128.5\" r=\"46.36\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"367.55\" cy=\"128.5\" r=\"4\" fill=\"#a44c10\"/><text x=\"367.55\" y=\"202.86\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"506.64\" cy=\"128.5\" r=\"46.36\" fill=\"#814298\" fill-opacity=\".11\" stroke=\"#814298\" stroke-width=\"2.6\"/><circle cx=\"506.64\" cy=\"128.5\" r=\"4\" fill=\"#814298\"/><text x=\"506.64\" y=\"70.14\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#814298\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₄</text><circle cx=\"344.36\" cy=\"128.5\" r=\"23.18\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"344.36\" cy=\"128.5\" r=\"4\" fill=\"#006d66\"/><text x=\"344.36\" y=\"179.68\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><g class=\"eigmarks\"><path d=\"M111.4 123.91l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M333.58 122.41999999999999l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M361.19 118.65l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M500.92 125.00999999999999l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　3，半径 1</span><span style=\"color:#365ec0\">D₂　−7，半径 3</span><span style=\"color:#a44c10\">D₃　4，半径 2</span><span style=\"color:#814298\">D₄　10，半径 2</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 −6.791−0.061i，2.794+0.003i，3.985+0.166i，10.012−0.108i。这些近似值仅用于核对图形。</p></details></figure>",
          "逐一比较原点到圆心的距离 |c| 与对应半径，有 3>1、7>3、4>2、10>2。均为严格大于，所以 0 不在任一盘内。",
          "盖尔圆盘覆盖全部特征值，故 0 不是 A 的特征值。因此 det A≠0，A 可逆。"
        ],
        "sec": "解答题",
        "label": "二",
        "pts": 10,
        "page": "3",
        "type": "解答",
        "cat": "盖尔圆盘",
        "link": "4-14",
        "summary": "要证可逆，只需把 0 排除在全部盖尔圆盘之外。即使有两个盘相交，这一方法仍然有效。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 14 页",
        "more": [
          "4-15"
        ]
      },
      {
        "topic": "矩阵几何级数",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>c</span><span>c</span><span>c</span><span>0</span><span>c</span><span>c</span><span>c</span><span>0</span></span>。讨论 c 何时使 ∑ₖ₌₁^∞ Aᵏ 收敛。",
        "a": "｜c｜&lt;1/2",
        "steps": [
          "令 e=(1,1,1)ᵀ，则 A=c(eeᵀ−I)。由于 eᵀe=3，Ae=2ce。",
          "对任意 x⊥e，均有 eᵀx=0，故 Ax=−cx。这一空间为二维，三个特征值按重数为 2c、−c、−c。",
          "若级数收敛则 Aᵏ→0。作用到 e 得 (2c)ᵏe→0，故必须 ∣2c∣&lt;1。",
          "反之若 ∣c∣&lt;1/2，则 <span class=\"pnorm\">‖A‖<sub>∞</sub></span>=2∣c∣&lt;1，利用 <span class=\"pnorm\">‖Aᵏ‖<sub>∞</sub></span>≤(2∣c∣)ᵏ 与几何级数比较可知绝对收敛。边界处通项不趋零。"
        ],
        "sec": "解答题",
        "label": "三",
        "pts": 10,
        "page": "4",
        "type": "解答",
        "cat": "矩阵幂与级数",
        "link": "4-19",
        "summary": "先检查 A 的谱半径，再用部分和乘以 I−A，化成 I−Aⁿ⁺¹。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 19 页"
      },
      {
        "topic": "奇异值分解",
        "q": "求 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>0</span><span>1</span><span>1</span><span>2</span><span>0</span></span> 的奇异值分解。",
        "a": "U 列为 (1,1)ᵀ/√2、(1,−1)ᵀ/√2。Σ 为 2×3，正对角元 √7、√3。V 列为 (3,2,1)ᵀ/√14、(1,−2,1)ᵀ/√6、(2,−1,−4)ᵀ/√21。",
        "steps": [
          "A 是 2×3 矩阵。选阶数较小的 AAᴴ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>5</span><span>2</span><span>2</span><span>5</span></span>。它的迹为 10，行列式为 21。",
          "因此 det(λI−AAᴴ)=λ²−10λ+21。解二次方程得 λ₁=7、λ₂=3。取非负平方根，σ₁=√7、σ₂=√3，正奇异值共 2 个。",
          "当 λ=7 时，解 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>−2</span><span>2</span><span>2</span><span>−2</span></span> z=0，可取 z=(1,1)ᵀ。模长为 √2，故 u₁=(1,1)ᵀ/√2。",
          "当 λ=3 时，解 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>2</span><span>2</span><span>2</span></span> z=0，可取 z=(1,−1)ᵀ。模长为 √2，故 u₂=(1,−1)ᵀ/√2。",
          "由 v₁=Aᴴu₁/σ₁，先算 Aᴴu₁=(3√2/2,√2,√2/2)ᵀ，再除以 √7 得 (3,2,1)ᵀ/√14。",
          "由 v₂=Aᴴu₂/σ₂，先算 Aᴴu₂=(√2/2,−√2,√2/2)ᵀ，再除以 √3 得 (1,−2,1)ᵀ/√6。",
          "为补齐 3 个正交单位向量，解 Az=0。将核的基正交单位化得 (−2,1,4)ᵀ/√21。这些向量与前面由正奇异值求得的向量正交。",
          "将左奇异向量按编号排成 U 的列，右奇异向量按编号排成 V 的列。取 Σ=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>√7</span><span>0</span><span>0</span><span>0</span><span>√3</span><span>0</span></span>。逐列有 AV=UΣ，且 UᴴU=I、VᴴV=I，所以 A=UΣVᴴ。",
          "若只保留正奇异值，取 U、V 各自前 2 列，得简化分解 A=σ₁u₁v₁ᴴ + σ₂u₂v₂ᴴ。零空间的标准正交基可有不同选法。同一对左右奇异向量同时乘相同的单位复数不改变分解。"
        ],
        "sec": "解答题",
        "label": "四",
        "pts": 10,
        "page": "5",
        "type": "解答",
        "cat": "奇异值分解",
        "link": "7-10",
        "summary": "这里采用 A=UΣVᴴ。先对 AᴴA 求单位特征向量 v，再取 σ=√λ、u=Av/σ。只对正奇异值作除法，零空间另补基。",
        "ref": "期末复习考点清单 · 第 10 页"
      },
      {
        "topic": "正规阵谱分解",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>3</span><span>-1</span><span>0</span><span>-1</span><span>2</span><span>-1</span><span>0</span><span>-1</span><span>3</span></span>，证明正规，求谱分解及 A¹⁰⁰。",
        "a": "A=P₁+3P₃+4P₄，A¹⁰⁰=P₁+3¹⁰⁰P₃+4¹⁰⁰P₄。",
        "steps": [
          "A 实对称，故正规。",
          "沿首行展开得 (λ−3)[(λ−2)(λ−3)−1]−(λ−3)=(λ−3)(λ−1)(λ−4)。",
          "对根 1，方程给 y=2x、z=x。对根 3，得 y=0、x=−z。对根 4，得 y=−x、z=x。分别选取一组非零解。",
          "分别对 1、3、4 可取向量 (1,2,1)ᵀ、(−1,0,1)ᵀ、(1,−1,1)ᵀ。",
          "令 Pⱼ=vⱼvⱼᵀ/(vⱼᵀvⱼ)，三者两两乘积为零，幂只作用于系数。",
          "按不同特征值分别计算谱投影。对根 λ，取多项式在 λ 点为 1、其余各根处为 0，即 <math><mrow><msub><mi>P</mi><mi>&#x003BB;</mi></msub><mo>&#x0003D;</mo><msub><mo>&#x0220F;</mo><mrow><mi>&#x003BC;</mi><mo>&#x02260;</mo><mi>&#x003BB;</mi></mrow></msub><mfrac><mrow><mi>A</mi><mo>&#x02212;</mo><mi>&#x003BC;</mi><mi>I</mi></mrow><mrow><mi>&#x003BB;</mi><mo>&#x02212;</mo><mi>&#x003BC;</mi></mrow></mfrac></mrow></math>。",
          "λ=1 时，P(1)=(A−(3)I)·(A−(4)I)/(6)=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>2</span><span>1</span><span>2</span><span>4</span><span>2</span><span>1</span><span>2</span><span>1</span></span>/6。",
          "λ=3 时，P(3)=(A−(1)I)·(A−(4)I)/(−2)=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>−1</span><span>0</span><span>0</span><span>0</span><span>−1</span><span>0</span><span>1</span></span>/2。",
          "λ=4 时，P(4)=(A−(1)I)·(A−(3)I)/(3)=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>−1</span><span>1</span><span>−1</span><span>1</span><span>−1</span><span>1</span><span>−1</span><span>1</span></span>/3。",
          "核对各投影之和为 I，且 AP(λ)=λP(λ)。因此 A=A∑P(λ)=(1)P(1) + (3)P(3) + (4)P(4)。不同投影相乘为零，同一个投影的正整数次幂保持不变。",
          "所以 100 次幂展开后所有混合项消失，A¹⁰⁰=(1)¹⁰⁰P(1) + (3)¹⁰⁰P(3) + (4)¹⁰⁰P(4)。"
        ],
        "sec": "解答题",
        "label": "五",
        "pts": 15,
        "page": "6",
        "type": "解答",
        "cat": "谱分解",
        "link": "6-5",
        "summary": "可对角化时 A=∑λⱼEⱼ，谱阵两两相乘为零、和为 I。计算函数只需将系数换成 f(λⱼ)。",
        "ref": "历年卷分析 · 第 5 页"
      },
      {
        "topic": "满秩分解与方程",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>1</span><span>-1</span><span>1</span><span>0</span><span>0</span><span>2</span><span>1</span><span>-1</span><span>1</span><span>0</span><span>0</span></span>，b=(1,−2,−3,−2)ᵀ。用满秩分解求 A⁺，判断 Ax=b 相容性并求最优解。",
        "a": "A⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>-2</span><span>2</span><span>2</span><span>2</span><span>3</span><span>-1</span><span>1</span><span>-1</span><span>-3</span><span>1</span><span>-1</span><span>1</span></span> /8，相容，最短解 (−2,1/2,−1/2)ᵀ。",
        "steps": [
          "先对系数矩阵作初等行变换。R₂ ↔ R₁，R₃ ← R₃ − 2R₁，R₄ ← R₄ − R₁，R₃ ← R₃ − R₂。行最简形为 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>0</span><span>1</span><span>−1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>，主元在第 1、2 列，所以 rank A=2。",
          "选原矩阵主元列得到 F=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>1</span><span>1</span><span>0</span><span>2</span><span>1</span><span>1</span><span>0</span></span>。行最简形的非零行构成 G=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>0</span><span>1</span><span>−1</span></span>。G 的各列给出原列在 F 下的坐标，故 A=FG，且 F 列满秩、G 行满秩。",
          "计算两个可逆的 Gram 矩阵。FᵀF=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>6</span><span>2</span><span>2</span><span>2</span></span>，GGᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>2</span></span>。它们的行列式分别为 8、2。用二阶伴随矩阵公式，得 (FᵀF)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>−1</span><span>−1</span><span>3</span></span>/4，(GGᵀ)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>0</span><span>0</span><span>1</span></span>/2。",
          "先求两个单侧逆。F⁺=(FᵀF)⁻¹Fᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>−1</span><span>1</span><span>1</span><span>1</span><span>3</span><span>−1</span><span>1</span><span>−1</span></span>/4，G⁺=Gᵀ(GGᵀ)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>0</span><span>0</span><span>1</span><span>0</span><span>−1</span></span>/2。满秩分解允许反序相乘，故 A⁺=G⁺F⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>−2</span><span>2</span><span>2</span><span>2</span><span>3</span><span>−1</span><span>1</span><span>−1</span><span>−3</span><span>1</span><span>−1</span><span>1</span></span>/8。",
          "先将 b 投影到列空间。y=F⁺b=(−2,1)ᵀ，Fy=(1,−2,−3,−2)ᵀ。这恰好是 b，故方程相容。",
          "求解 Gx=y 时令 x=Gᵀw，这样 x 与 N(G) 正交。代入得 GGᵀw=y，解得 w=(−2,1/2)ᵀ。于是 x₀=Gᵀw=A⁺b=(−2,1/2,−1/2)ᵀ。",
          "验算 Ax₀=(1,−2,−3,−2)ᵀ。代回满足原方程。任意其他解都可写成 x₀+h，其中 h∈N(A)=N(G)。于是 <span class=\"pnorm\">‖x₀+h‖<sub>2</sub></span>²=<span class=\"pnorm\">‖x₀‖<sub>2</sub></span>²+<span class=\"pnorm\">‖h‖<sub>2</sub></span>²，故仅 h=0 时范数最小。"
        ],
        "sec": "解答题",
        "label": "六",
        "pts": 15,
        "page": "7",
        "type": "解答",
        "cat": "最小二乘",
        "link": "6-9",
        "summary": "先看 AA⁺b 是否等于 b。A⁺b 始终满足正规方程，并在所有最小二乘解中长度最小。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "Cayley 变换",
        "q": "U 酉且 U−I 可逆，A=(U−I)⁻¹(U+I)，证明 A 为反 Hermite 矩阵。",
        "a": "Aᴴ=−A",
        "steps": [
          "酉性给出 Uᴴ=U⁻¹。利用 (XY)ᴴ=YᴴXᴴ 及 (X⁻¹)ᴴ=(Xᴴ)⁻¹，得 Aᴴ=(U⁻¹+I)(U⁻¹−I)⁻¹。",
          "分别写成 U⁻¹+I=(I+U)U⁻¹ 和 U⁻¹−I=(I−U)U⁻¹，故 (U⁻¹−I)⁻¹=U(I−U)⁻¹。",
          "代回得到 Aᴴ=(I+U)U⁻¹U(I−U)⁻¹=−(I+U)(U−I)⁻¹。",
          "I+U 与 U−I 都是 U 的多项式，故可交换。在交换等式两边分别左、右乘 (U−I)⁻¹，可知其逆也与 I+U 交换。于是 Aᴴ=−(U−I)⁻¹(U+I)=−A。"
        ],
        "sec": "解答题",
        "label": "七",
        "pts": 7,
        "page": "8",
        "type": "解答",
        "cat": "酉矩阵与正交矩阵",
        "link": "2-13",
        "summary": "酉矩阵满足 UᴴU=I，保持内积和长度，因而每个特征值的模都等于 1。实数情形将共轭转置改为转置。",
        "ref": "第二章 · 线性映射与线性变换 · 第 13 页"
      },
      {
        "topic": "矩阵正弦",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>1</span><span>0</span><span>0</span><span>0</span><span>1</span><span>0</span><span>1</span><span>0</span></span>，求 sin A。",
        "a": "sin 1 A+(sin 2−2sin 1)(A²−I)/3",
        "steps": [
          "分块三角阵的根为 2、1、−1。",
          "展开 det(λI−A)=(λ−2)(λ²−1)，无重根，因此二次插值多项式在这三个点分别与 sin z 相等即可。",
          "一次项 sin 1 z 已匹配 ±1 处的值。",
          "添加 c(z²−1)，在 2 处代入得 c=(sin 2−2sin 1)/3。",
          "代入 2 有 2sin 1+3c=sin 2。计算 A²−I=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>3</span><span>2</span><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>，故结果等于 sin 1 乘原矩阵，再加上 c 乘这个矩阵。对 λ=±1，第二项消失，对 λ=2 则恰好得 sin 2。"
        ],
        "sec": "解答题",
        "label": "八",
        "pts": 15,
        "page": "9",
        "type": "解答",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页"
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "17d",
    "title": "2017.12.26 · 矩阵论",
    "src": "往年题.zip · 2017试题及答案",
    "note": "末两道标有“作业”的题沿用原稿位置，第八题附另一道矩阵方程。 对照汇编第 61–68 页。",
    "items": [
      {
        "topic": "无重根零化式",
        "q": "若 A²−3A+2I=0，则 A 相似于什么矩阵？",
        "a": "diag(Iᵣ,2Iₙ₋ᵣ)，允许某一块为空。",
        "steps": [
          "零化式 (λ−1)(λ−2) 无重根，故可对角化。",
          "根只能为 1、2，但不要求两者同时出现。",
          "旧稿列出的 diag(1,2) 是二阶且两根均出现的情形。"
        ],
        "sec": "一 填空题",
        "label": "1",
        "pts": 2,
        "page": "1",
        "type": "填空",
        "cat": "Jordan 形与相似",
        "link": "3-29",
        "summary": "同一根的代数重数看块阶数之和，几何重数看块数，最小多项式看最大块。全部块都为一阶才可对角化。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 29 页"
      },
      {
        "topic": "张量积",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3</span><span>1</span><span>0</span><span>3</span></span>，B=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>a</span><span>1</span><span>2</span><span>0</span><span>b</span><span>1</span><span>0</span><span>0</span><span>c</span></span>，写出 A⊗B 及其特征值。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3B</span><span>B</span><span>0</span><span>3B</span></span>，3a、3b、3c 各列两次。",
        "steps": [
          "按 A 的每个元素乘 B 排块。",
          "B 上三角，整个矩阵也上三角。",
          "两块 3B 的对角元即全部六个根。",
          "展开得到 <span class=\"pmat\" style=\"grid-template-columns:repeat(6,auto)\"><span>3a</span><span>3</span><span>6</span><span>a</span><span>1</span><span>2</span><span>0</span><span>3b</span><span>3</span><span>0</span><span>b</span><span>1</span><span>0</span><span>0</span><span>3c</span><span>0</span><span>0</span><span>c</span><span>0</span><span>0</span><span>0</span><span>3a</span><span>3</span><span>6</span><span>0</span><span>0</span><span>0</span><span>0</span><span>3b</span><span>3</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>3c</span></span>。这是上三角阵，按顺序读出对角元即可，若数值重合则合并重数。"
        ],
        "review": 2,
        "sec": "一 填空题",
        "label": "2",
        "pts": 4,
        "page": "1",
        "type": "填空",
        "cat": "张量积",
        "link": "2-10",
        "summary": "把 A⊗B 看成第 (i,j) 块为 aᵢⱼB 的矩阵。三角化后，特征值按两组根两两相乘。讲义页用于复习分块行列式，张量积另作推导。",
        "ref": "第二章 · 线性映射与线性变换 · 第 10 页"
      },
      {
        "topic": "复向量范数",
        "q": "X=(1,8,9,3−4i)，求 1、2、∞ 范数。",
        "a": "23，√171，9",
        "steps": [
          "末项模为 5。",
          "模之和 1+8+9+5=23。",
          "平方和 1+64+81+25=171，最大模为 9。"
        ],
        "sec": "一 填空题",
        "label": "3",
        "pts": 6,
        "page": "1",
        "type": "填空",
        "cat": "向量范数",
        "link": "4-3",
        "summary": "先取各分量的模，1 范数求和，2 范数求平方和再开根，∞ 范数取最大模。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 3 页"
      },
      {
        "topic": "诱导范数",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>1</span><span>1</span><span>3</span></span>，求 1、2、∞ 范数。",
        "a": "4，(5+√5)/2，4",
        "steps": [
          "1 范数看最大列绝对值和，∞ 范数看最大行绝对值和，2 范数则看最大奇异值。",
          "两列模之和为 2+1=3、1+3=4。又 A=Aᵀ，行和相同。",
          "谱范数需另算。特征方程 (λ−2)(λ−3)−1=λ²−5λ+5=0，给出 (5±√5)/2。实对称阵的最大特征值模为 (5+√5)/2。"
        ],
        "sec": "一 填空题",
        "label": "4",
        "pts": 6,
        "page": "1",
        "type": "填空",
        "cat": "范数与奇异值",
        "link": "7-12",
        "summary": "矩阵 1 范数取最大绝对列和，∞ 范数取最大绝对行和。2 范数取最大奇异值，F 范数取奇异值平方和的平方根。",
        "ref": "期末复习考点清单 · 第 12 页"
      },
      {
        "topic": "子空间之和",
        "q": "V₁ 由 (1,0,0,1)、(0,1,0,1) 张成，V₂ 由 (1,1,1,0)、(0,0,0,1) 张成。求 dim(V₁+V₂)。",
        "a": "4（旧稿误标 3）",
        "steps": [
          "第四向量为 e₄。",
          "从前两向量分别减去 e₄ 得 e₁、e₂。",
          "第三个向量再减这两个得到 e₃，四个标准基均在和空间中。"
        ],
        "sec": "一 填空题",
        "label": "5",
        "pts": 2,
        "page": "1",
        "type": "填空",
        "cat": "线性空间与子空间",
        "link": "7-2",
        "summary": "先核对运算和封闭性。并列各空间的基可求和的维数，两空间交的维数等于维数和减去和空间维数。",
        "ref": "期末复习考点清单 · 第 2 页"
      },
      {
        "topic": "初等因子",
        "q": "五阶矩阵的 λI−A 等价于 diag(λ²−1,λ−2,(λ−2)²,1,1)。求初等因子、不变因子、最小多项式及 Jordan 形。",
        "a": "初等因子 λ−1,λ+1,λ−2,(λ−2)²。J=diag(1,−1,2,J₂(2))。",
        "steps": [
          "将 λ²−1 分解为互素一次式。",
          "每种因子的幂次升序靠右排列，逐列相乘。",
          "不变因子为 1,1,1,λ−2,(λ²−1)(λ−2)²，末项即最小多项式。",
          "根 2 对应两个初等因子 λ−2 与 (λ−2)²，由小到大分别放在倒数第二列和最后一列。其余根各只有一个一次因子，全部放在最后一列。空列补 1。",
          "逐列乘积按整除关系给出 Smith 形对角元。由 (λ−2)² 读出二阶块 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>1</span><span>0</span><span>2</span></span>，另一个 λ−2 单独给出一阶块，不能把两者合成三阶块。",
          "对应行列式因子为 D₁=D₂=D₃=1、D₄=λ−2、D₅=(λ²−1)(λ−2)³。最后一个不变因子 d₅=D₅/D₄，正是最小多项式。"
        ],
        "sec": "解答题",
        "label": "二",
        "pts": 10,
        "page": "2",
        "type": "解答",
        "cat": "Smith 形与初等因子",
        "link": "6-4",
        "summary": "不变因子按整除关系排列，同一根的初等因子按次数升序靠右对齐。末个不变因子就是最小多项式。",
        "ref": "历年卷分析 · 第 4 页"
      },
      {
        "topic": "盖尔圆隔离",
        "q": "用盖尔定理隔离 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>2</span><span>-1</span><span>1</span><span>10</span><span>-1</span><span>8</span><span>2</span><span>20</span></span> 的特征值，画图表示。",
        "a": "画实轴圆心 2、10、20，半径 6、3/2、6 的圆盘，各一根。",
        "steps": [
          "按行取圆心 2、10、20，原半径为 2+1=3、1+1=2、8+2=10。第二、三盘的圆心距是 10，半径和是 12，不能直接隔离。<figure class=\"discs\"><figcaption>变换前 · 有圆盘接触或重叠</figcaption><svg viewBox=\"0 0 610 401\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　2，半径 3。D₂　10，半径 2。D₃　20，半径 10\"><rect width=\"610\" height=\"401\" fill=\"#fbfdfd\"/><path d=\"M28.83 17 V376\" stroke=\"#dae6eb\"/><text x=\"28.83\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−6</text><path d=\"M71.33 17 V376\" stroke=\"#dae6eb\"/><text x=\"71.33\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−3</text><path d=\"M113.83 17 V376\" stroke=\"#dae6eb\"/><text x=\"113.83\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M156.33 17 V376\" stroke=\"#dae6eb\"/><text x=\"156.33\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M198.83 17 V376\" stroke=\"#dae6eb\"/><text x=\"198.83\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M241.33 17 V376\" stroke=\"#dae6eb\"/><text x=\"241.33\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">9</text><path d=\"M283.83 17 V376\" stroke=\"#dae6eb\"/><text x=\"283.83\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">12</text><path d=\"M326.33 17 V376\" stroke=\"#dae6eb\"/><text x=\"326.33\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">15</text><path d=\"M368.83 17 V376\" stroke=\"#dae6eb\"/><text x=\"368.83\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">18</text><path d=\"M411.33 17 V376\" stroke=\"#dae6eb\"/><text x=\"411.33\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">21</text><path d=\"M453.83 17 V376\" stroke=\"#dae6eb\"/><text x=\"453.83\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">24</text><path d=\"M496.33 17 V376\" stroke=\"#dae6eb\"/><text x=\"496.33\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">27</text><path d=\"M538.83 17 V376\" stroke=\"#dae6eb\"/><text x=\"538.83\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">30</text><path d=\"M32 370.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"376.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−12</text><path d=\"M32 328.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"334.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−9</text><path d=\"M32 285.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"291.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−6</text><path d=\"M32 243.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"249.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−3</text><path d=\"M32 200.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"206.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 158.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"164.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">3</text><path d=\"M32 115.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"121.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">6</text><path d=\"M32 73.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"79.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">9</text><path d=\"M32 30.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"36.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">12</text><path d=\"M31 200.5 H589 l-9 -4 m9 4 l-9 4 M113.83 376 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"190.5\">Re</text><text x=\"122.83\" y=\"22\">Im</text></g><circle cx=\"397.17\" cy=\"200.5\" r=\"141.67\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"397.17\" cy=\"200.5\" r=\"4\" fill=\"#a44c10\"/><text x=\"397.17\" y=\"46.83000000000001\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"142.17\" cy=\"200.5\" r=\"42.5\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"142.17\" cy=\"200.5\" r=\"4\" fill=\"#006d66\"/><text x=\"142.17\" y=\"146.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"255.5\" cy=\"200.5\" r=\"28.33\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"255.5\" cy=\"200.5\" r=\"4\" fill=\"#365ec0\"/><text x=\"255.5\" y=\"160.17000000000002\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><g class=\"eigmarks\"><path d=\"M137.11 194.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M259.99 194.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M379.73 194.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　2，半径 3</span><span style=\"color:#365ec0\">D₂　10，半径 2</span><span style=\"color:#a44c10\">D₃　20，半径 10</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 2.067，10.74，19.193。这些近似值仅用于核对图形。</p></details></figure>",
          "第三行的 8 对半径贡献最大。令 D=diag(t,1,1)，t>0，使第一列其余元素除以 t。代价是第一行非对角元乘 t。新半径为 3t、1+1/t、2+8/t。",
          "相邻圆盘分离只需 3t+1+1/t<8 和 3+9/t<10。取 t=2 时两边的半径和都是 7.5，两个不等式均成立。",
          "计算 DAD⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>4</span><span>-2</span><span>1/2</span><span>10</span><span>-1</span><span>4</span><span>2</span><span>20</span></span>。按行作 D(2,6)、D(10,3/2)、D(20,6)。<figure class=\"discs\"><figcaption>隔离后 · 每盘恰有一个根</figcaption><svg viewBox=\"0 0 610 401\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　2，半径 6。D₂　10，半径 3/2。D₃　20，半径 6\"><rect width=\"610\" height=\"401\" fill=\"#fbfdfd\"/><path d=\"M28.83 17 V376\" stroke=\"#dae6eb\"/><text x=\"28.83\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−6</text><path d=\"M71.33 17 V376\" stroke=\"#dae6eb\"/><text x=\"71.33\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−3</text><path d=\"M113.83 17 V376\" stroke=\"#dae6eb\"/><text x=\"113.83\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M156.33 17 V376\" stroke=\"#dae6eb\"/><text x=\"156.33\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M198.83 17 V376\" stroke=\"#dae6eb\"/><text x=\"198.83\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M241.33 17 V376\" stroke=\"#dae6eb\"/><text x=\"241.33\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">9</text><path d=\"M283.83 17 V376\" stroke=\"#dae6eb\"/><text x=\"283.83\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">12</text><path d=\"M326.33 17 V376\" stroke=\"#dae6eb\"/><text x=\"326.33\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">15</text><path d=\"M368.83 17 V376\" stroke=\"#dae6eb\"/><text x=\"368.83\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">18</text><path d=\"M411.33 17 V376\" stroke=\"#dae6eb\"/><text x=\"411.33\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">21</text><path d=\"M453.83 17 V376\" stroke=\"#dae6eb\"/><text x=\"453.83\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">24</text><path d=\"M496.33 17 V376\" stroke=\"#dae6eb\"/><text x=\"496.33\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">27</text><path d=\"M538.83 17 V376\" stroke=\"#dae6eb\"/><text x=\"538.83\" y=\"395\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">30</text><path d=\"M32 370.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"376.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−12</text><path d=\"M32 328.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"334.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−9</text><path d=\"M32 285.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"291.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−6</text><path d=\"M32 243.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"249.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−3</text><path d=\"M32 200.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"206.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 158.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"164.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">3</text><path d=\"M32 115.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"121.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">6</text><path d=\"M32 73.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"79.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">9</text><path d=\"M32 30.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"36.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">12</text><path d=\"M31 200.5 H589 l-9 -4 m9 4 l-9 4 M113.83 376 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"190.5\">Re</text><text x=\"122.83\" y=\"22\">Im</text></g><circle cx=\"142.17\" cy=\"200.5\" r=\"85.0\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"142.17\" cy=\"200.5\" r=\"4\" fill=\"#006d66\"/><text x=\"142.17\" y=\"103.5\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"397.17\" cy=\"200.5\" r=\"85.0\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"397.17\" cy=\"200.5\" r=\"4\" fill=\"#a44c10\"/><text x=\"397.17\" y=\"103.5\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"255.5\" cy=\"200.5\" r=\"21.25\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"255.5\" cy=\"200.5\" r=\"4\" fill=\"#365ec0\"/><text x=\"255.5\" y=\"167.25\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><g class=\"eigmarks\"><path d=\"M137.11 194.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M259.99 194.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M379.73 194.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　2，半径 6</span><span style=\"color:#365ec0\">D₂　10，半径 3/2</span><span style=\"color:#a44c10\">D₃　20，半径 6</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 2.067，10.74，19.193。这些近似值仅用于核对图形。</p></details></figure>",
          "实轴上三个投影区间为 [−4,8]、[8.5,11.5]、[14,26]，两两无交，故每盘各有一根。",
          "DAD⁻¹ 与 A 相似，所得定位对 A 有效。由于 A 为实矩阵，非实根必与共轭根同盘，所以这三个特征值都为实数。"
        ],
        "sec": "解答题",
        "label": "三",
        "pts": 10,
        "page": "3",
        "type": "解答",
        "cat": "盖尔圆盘",
        "link": "4-14",
        "summary": "先找出相交或相切的圆盘，再用对角相似变换调整半径。相似变换保持特征值，分离后的区域同样适用于原矩阵。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 14 页",
        "more": [
          "4-15"
        ]
      },
      {
        "topic": "核与像",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>2</span><span>-1</span><span>-1</span><span>1</span><span>2</span><span>1</span><span>1</span><span>-2</span><span>1</span><span>4</span><span>4</span><span>-6</span><span>2</span><span>-2</span><span>4</span><span>3</span><span>6</span><span>-9</span><span>7</span><span>9</span></span>，求值域维数及核。",
        "a": "值域 3 维，核由 (1,1,1,0,0)ᵀ、(−4,−3,0,3,1)ᵀ 张成。",
        "steps": [
          "求像和核都可以从原矩阵的行消元开始。A=<span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>2</span><span>−1</span><span>−1</span><span>1</span><span>2</span><span>1</span><span>1</span><span>−2</span><span>1</span><span>4</span><span>4</span><span>−6</span><span>2</span><span>−2</span><span>4</span><span>3</span><span>6</span><span>−9</span><span>7</span><span>9</span></span>。",
          "依次作 R₁ ← R₁/(2)，R₂ ← R₂ − R₁，R₃ ← R₃ − 4R₁，R₄ ← R₄ − 3R₁，R₂ ← R₂/(3/2)，R₁ ← R₁ + 1/2R₂，R₃ ← R₃ + 4R₂，R₄ ← R₄ − 15/2R₂，R₃ ← R₃/(−8/3)，R₁ ← R₁ − 2/3R₃，R₂ ← R₂ − 1/3R₃，R₄ ← R₄ − 3R₃。得到行最简形 <span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>1</span><span>0</span><span>−1</span><span>0</span><span>4</span><span>0</span><span>1</span><span>−1</span><span>0</span><span>3</span><span>0</span><span>0</span><span>0</span><span>1</span><span>−3</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>。非零行数为 3，对应主元列编号为 1、2、4。",
          "行化简后主元在第 1、2、4 列。",
          "令 x₃=s，x₅=t，得到 x₁=s−4t，x₂=s−3t，x₄=3t。",
          "分别取 (s,t)=(1,0),(0,1) 得基。",
          "核的这两个向量的第 3、5 个分量分别是 (1,0) 和 (0,1)，所以线性无关。由秩与零度定理还可复核 3+2=5。"
        ],
        "sec": "解答题",
        "label": "四",
        "pts": 10,
        "page": "4",
        "type": "解答",
        "cat": "像与核",
        "link": "2-6",
        "summary": "核由齐次方程得到，像由变换矩阵的主元列张成。核的维数加秩等于定义域维数。",
        "ref": "第二章 · 线性映射与线性变换 · 第 6 页"
      },
      {
        "topic": "QR 分解",
        "q": "求 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>2</span><span>1</span><span>0</span><span>2</span><span>2</span><span>2</span><span>1</span><span>2</span></span> 的 QR 分解。",
        "a": "Q 的列依次为 (1,0,1)ᵀ/√2、(1,4,−1)ᵀ/(3√2)、(−2,1,2)ᵀ/3。R=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2√2</span><span>3/√2</span><span>3/√2</span><span>0</span><span>3/√2</span><span>7/(3√2)</span><span>0</span><span>0</span><span>4/3</span></span>。",
        "steps": [
          "以 a₁,a₂,a₃ 表示原矩阵三列。r₁₁=<span class=\"pnorm\">‖a₁‖<sub>2</sub></span>=√8=2√2，所以 q₁=(1,0,1)ᵀ/√2。",
          "r₁₂=q₁ᵀa₂=(2+1)/√2=3/√2。消去投影，v₂=a₂−r₁₂q₁=(1/2,2,−1/2)ᵀ。于是 r₂₂=√(1/4+4+1/4)=3/√2，q₂=(1,4,−1)ᵀ/(3√2)。",
          "第三列的两个投影系数为 r₁₃=(1+2)/√2=3/√2，r₂₃=(1+8−2)/(3√2)=7/(3√2)。",
          "v₃=a₃−(3/2)(1,0,1)ᵀ−(7/18)(1,4,−1)ᵀ=(−8,4,8)ᵀ/9。故 r₃₃=12/9=4/3，q₃=(−2,1,2)ᵀ/3。",
          "取 Q=(q₁,q₂,q₃)，R=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2√2</span><span>3/√2</span><span>3/√2</span><span>0</span><span>3/√2</span><span>7/(3√2)</span><span>0</span><span>0</span><span>4/3</span></span>。三列单位正交给出 QᵀQ=I，且每列满足 aⱼ=∑ᵢ₌₁ʲrᵢⱼqᵢ，故 A=QR。"
        ],
        "sec": "解答题",
        "label": "五",
        "pts": 10,
        "page": "5",
        "type": "解答",
        "cat": "QR 分解",
        "link": "3-10",
        "summary": "对列做 Gram–Schmidt 正交化。若 Q 列标准正交，则 R=QᴴA，满列秩时 R 的对角元可以取正。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 10 页"
      },
      {
        "topic": "不相容方程",
        "q": "原稿标作业。A=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>1</span><span>1</span><span>2</span><span>1</span><span>2</span><span>1</span><span>2</span><span>0</span><span>2</span><span>2</span><span>4</span><span>2</span><span>4</span><span>2</span></span>，b=(0,1,0,1)ᵀ。验证不相容并用 A⁺ 表示解。",
        "a": "原方程无解，全部最小二乘解为 A⁺b+(I−A⁺A)y，其中 A⁺b=(3,9,3,−6)ᵀ/25。",
        "steps": [
          "先对系数矩阵作初等行变换。R₂ ← R₂ − 2R₁，R₃ ← R₃ − 2R₁，R₄ ← R₄ − 4R₁，R₄ ← R₄ − 2R₂。行最简形为 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>1</span><span>1</span><span>0</span><span>1</span><span>0</span><span>−1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>，主元在第 1、2 列，所以 rank A=2。",
          "选原矩阵主元列得到 F=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>2</span><span>1</span><span>2</span><span>0</span><span>4</span><span>2</span></span>。行最简形的非零行构成 G=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>1</span><span>1</span><span>0</span><span>1</span><span>0</span><span>−1</span></span>。G 的各列给出原列在 F 下的坐标，故 A=FG，且 F 列满秩、G 行满秩。",
          "计算两个可逆的 Gram 矩阵。FᵀF=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>25</span><span>10</span><span>10</span><span>5</span></span>，GGᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3</span><span>−1</span><span>−1</span><span>2</span></span>。它们的行列式分别为 25、5。用二阶伴随矩阵公式，得 (FᵀF)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>−2</span><span>−2</span><span>5</span></span>/5，(GGᵀ)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>1</span><span>1</span><span>3</span></span>/5。",
          "先求两个单侧逆。F⁺=(FᵀF)⁻¹Fᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>2</span><span>0</span><span>−2</span><span>1</span><span>−4</span><span>2</span></span>/5，G⁺=Gᵀ(GGᵀ)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>1</span><span>1</span><span>3</span><span>2</span><span>1</span><span>1</span><span>−2</span></span>/5。满秩分解允许反序相乘，故 A⁺=G⁺F⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>0</span><span>1</span><span>0</span><span>2</span><span>−5</span><span>3</span><span>−10</span><span>6</span><span>0</span><span>1</span><span>0</span><span>2</span><span>5</span><span>−2</span><span>10</span><span>−4</span></span>/25。",
          "先将 b 投影到列空间。y=F⁺b=(0,3/5)ᵀ，Fy=(0,3/5,0,6/5)ᵀ。它与 b=(0,1,0,1)ᵀ 不同，故原方程不相容。",
          "最小二乘解满足正规方程 AᵀAx=Aᵀb，即 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>25</span><span>10</span><span>25</span><span>15</span><span>10</span><span>5</span><span>10</span><span>5</span><span>25</span><span>10</span><span>25</span><span>15</span><span>15</span><span>5</span><span>15</span><span>10</span></span> x=(6,3,6,3)ᵀ。这等价于要求 Ax=Fy，也就是 Gx=y。",
          "求解 Gx=y 时令 x=Gᵀw，这样 x 与 N(G) 正交。代入得 GGᵀw=y，解得 w=(3/25,9/25)ᵀ。于是 x₀=Gᵀw=A⁺b=(3/25,9/25,3/25,−6/25)ᵀ。",
          "验算 Ax₀=(0,3/5,0,6/5)ᵀ。残差 b−Ax₀=(0,2/5,0,−1/5)ᵀ，左乘 Aᵀ 得零，确为最小二乘解。任意其他解都可写成 x₀+h，其中 h∈N(A)=N(G)。于是 <span class=\"pnorm\">‖x₀+h‖<sub>2</sub></span>²=<span class=\"pnorm\">‖x₀‖<sub>2</sub></span>²+<span class=\"pnorm\">‖h‖<sub>2</sub></span>²，故仅 h=0 时范数最小。",
          "由 I−A⁺A 正交投影到 N(A)，全部最小二乘解为 x=A⁺b+(I−A⁺A)y，y 为任意四维向量。"
        ],
        "sec": "解答题",
        "label": "六",
        "pts": 15,
        "page": "6",
        "type": "解答",
        "cat": "最小二乘",
        "link": "6-9",
        "summary": "先看 AA⁺b 是否等于 b。A⁺b 始终满足正规方程，并在所有最小二乘解中长度最小。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "非齐次微分系统",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>5</span><span>4</span><span>2</span><span>4</span><span>5</span><span>-2</span><span>2</span><span>-2</span><span>8</span></span>，b(t)=e⁹ᵗ(1,1,0)ᵀ。计算 exp(At)，求 x′=Ax+b(t)，x(0)=(1,0,2)ᵀ。",
        "a": "exp(At)=I+(e⁹ᵗ−1)A/9，x=e⁹ᵗ(1+t,t,2)ᵀ。",
        "steps": [
          "先计算 A²=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>45</span><span>36</span><span>18</span><span>36</span><span>45</span><span>−18</span><span>18</span><span>−18</span><span>72</span></span>=9A。再乘 A 可知每次幂都会多一个因子 9。归纳得 k≥1 时 Aᵏ=9ᵏ⁻¹A。",
          "把常数项和其余项分开，Φ(t)=exp(tA)=I+[t+9t²/2!+9²t³/3!+⋯]A=I+(e⁹ᵗ−1)A/9。",
          "具体写出基础解矩阵。令 h=(e⁹ᵗ−1)/9，则 Φ(t)=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1+5h</span><span>4h</span><span>2h</span><span>4h</span><span>1+5h</span><span>−2h</span><span>2h</span><span>−2h</span><span>1+8h</span></span>。Φ′=AΦ 且 Φ(0)=I，故这三列组成基础解系。",
          "令初值 c=(1,0,2)ᵀ，外力方向 u=(1,1,0)ᵀ。直接相乘有 Ac=(9,0,18)ᵀ=9c，Au=(9,9,0)ᵀ=9u。故 Φ(t)c=e⁹ᵗc，Φ(t)u=e⁹ᵗu。",
          "常数变易公式给出 <math><mrow><mi>x</mi><mo stretchy=\"false\">&#x00028;</mo><mi>t</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mi>&#x003A6;</mi><mo stretchy=\"false\">&#x00028;</mo><mi>t</mi><mo stretchy=\"false\">&#x00029;</mo><mi>c</mi><mo>&#x0002B;</mo><msubsup><mo>&#x0222B;</mo><mn>0</mn><mi>t</mi></msubsup><mi>&#x003A6;</mi><mo stretchy=\"false\">&#x00028;</mo><mi>t</mi><mo>&#x02212;</mo><mi>s</mi><mo stretchy=\"false\">&#x00029;</mo><mi>b</mi><mo stretchy=\"false\">&#x00028;</mo><mi>s</mi><mo stretchy=\"false\">&#x00029;</mo><mspace width=\"0.167em\" /><mi>d</mi><mi>s</mi></mrow></math>。其中 <math><mrow><mi>&#x003A6;</mi><mo stretchy=\"false\">&#x00028;</mo><mi>t</mi><mo>&#x02212;</mo><mi>s</mi><mo stretchy=\"false\">&#x00029;</mo><mi>b</mi><mo stretchy=\"false\">&#x00028;</mo><mi>s</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><msup><mi>e</mi><mrow><mn>9</mn><mo stretchy=\"false\">&#x00028;</mo><mi>t</mi><mo>&#x02212;</mo><mi>s</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></msup><msup><mi>e</mi><mrow><mn>9</mn><mi>s</mi></mrow></msup><mi>u</mi><mo>&#x0003D;</mo><msup><mi>e</mi><mrow><mn>9</mn><mi>t</mi></mrow></msup><mi>u</mi></mrow></math>，被积函数与 s 无关，积分等于 te⁹ᵗu。",
          "故 x(t)=e⁹ᵗ(c+tu)=e⁹ᵗ(1+t,t,2)ᵀ。代 t=0 得 c，求导得 x′=9x+e⁹ᵗu，又 Ax=9x，两边一致。"
        ],
        "sec": "解答题",
        "label": "七",
        "pts": 15,
        "page": "7",
        "type": "解答",
        "cat": "常系数微分方程",
        "link": "6-10",
        "summary": "齐次系统的基础解矩阵可取 exp(tA)。非齐次时再加从 0 到 t 的 exp((t−s)A)b(s) 积分。",
        "ref": "历年卷分析 · 第 10 页"
      },
      {
        "topic": "Sylvester 方程",
        "q": "原稿标作业。① A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>-1</span><span>0</span><span>2</span></span>，B=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>-3</span><span>4</span><span>1</span><span>0</span></span>，C=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>3</span><span>-2</span><span>2</span></span>，解 AX+XB=C。<br>② 附题 12：A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>0</span><span>1</span></span>，B=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3</span><span>-2</span><span>1</span><span>0</span></span>，C=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>-2</span><span>4</span><span>-3</span><span>3</span></span>，解 AX−XB=C。",
        "a": "① <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>2</span><span>1</span><span>-1</span></span>。② <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3/2−t/2</span><span>t</span><span>1</span><span>1</span></span>，t 任意。",
        "steps": [
          "设 X=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>a</span><span>b</span><span>c</span><span>d</span></span>。第一问中 AX=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>a−c</span><span>b−d</span><span>2c</span><span>2d</span></span>，XB=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>−3a+b</span><span>4a</span><span>−3c+d</span><span>4c</span></span>。两个矩阵相加后按对应元素列方程。",
          "从第二行先解 −c+d=−2、4c+2d=2。由 d=c−2 代入得 6c=6，所以 c=1、d=−1。",
          "第一行化为 −2a+b=2、4a+b=2。相减得 6a=0，故 a=0、b=2。代回得 AX+XB=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>3</span><span>−2</span><span>2</span></span>，所以 X=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>2</span><span>1</span><span>−1</span></span>。",
          "第二问重新使用题给的 A、B。此时 AX=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>a+c</span><span>b+d</span><span>c</span><span>d</span></span>，XB=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3a+b</span><span>−2a</span><span>3c+d</span><span>−2c</span></span>。相减后，第一行给 −2a−b+c=−2、2a+b+d=4。",
          "两式相加得 c+d=2。第二行化为 2c+d=3，故 c=1、d=1。再代回得到 2a+b=3，余下一个自由量。",
          "令 b=t，有 a=(3−t)/2。因此全部解为 X=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>(3−t)/2</span><span>t</span><span>1</span><span>1</span></span>。代回两行分别为 (−2,4) 与 (−3,3)，对任意实数 t 都满足。"
        ],
        "sec": "解答题",
        "label": "八",
        "pts": 10,
        "page": "8",
        "type": "解答",
        "cat": "矩阵方程",
        "link": "6-3",
        "summary": "把矩阵当作向量空间中的元素，按列写出坐标再解线性系统。拉直公式 vec(AXB)=(Bᵀ⊗A)vec X 属于补充推导。",
        "ref": "历年卷分析 · 第 3 页"
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "17b",
    "title": "2018.01.23 · 第一学期 B 卷",
    "src": "V",
    "note": "2017–2018 学年，120 分钟。汇编第 26–32 页附手写解答。 对照汇编第 69–73 页。",
    "items": [
      {
        "topic": "满秩分解",
        "q": "求 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>-1</span><span>1</span><span>1</span><span>-1</span><span>1</span><span>-1</span><span>-1</span><span>-1</span><span>-1</span><span>1</span><span>1</span><span>1</span><span>1</span><span>-1</span><span>-1</span></span> 的满秩分解。",
        "a": "取 F 为前两列，G=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>1</span><span>-1</span><span>-1</span></span>。",
        "steps": [
          "初等行变换保持秩。先做 R₂←R₂+R₁，R₃←R₃+R₁，R₄←R₄−R₁，得到 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>−1</span><span>1</span><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>−2</span><span>2</span><span>2</span><span>0</span><span>2</span><span>−2</span><span>−2</span></span>。",
          "交换第 2、3 行，将新第 2 行除以 −2，得到 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>−1</span><span>1</span><span>1</span><span>0</span><span>1</span><span>−1</span><span>−1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>2</span><span>−2</span><span>−2</span></span>。",
          "再做 R₁←R₁+R₂，R₄←R₄−2R₂。行最简形为 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>1</span><span>−1</span><span>−1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>。有两个主元，所以秩为 2。注意四列都非零，但主元只在第 1、2 列。",
          "回到原矩阵，取第 1、2 列组成 F=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>−1</span><span>−1</span><span>1</span><span>−1</span><span>−1</span><span>1</span><span>1</span></span>。取行最简形的两条非零行组成 G=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>1</span><span>−1</span><span>−1</span></span>。",
          "记原矩阵前两列为 <math><mrow><msub><mi>c</mi><mn>1</mn></msub><mo>&#x0002C;</mo><msub><mi>c</mi><mn>2</mn></msub></mrow></math>。分别用 F 乘 G 的四列。第 1 列为 <math><mrow><mn>1</mn><msub><mi>c</mi><mn>1</mn></msub><mo>&#x0002B;</mo><mn>0</mn><msub><mi>c</mi><mn>2</mn></msub><mo>&#x0003D;</mo><msub><mi>c</mi><mn>1</mn></msub></mrow></math>，第 2 列为 <math><mrow><mn>0</mn><msub><mi>c</mi><mn>1</mn></msub><mo>&#x0002B;</mo><mn>1</mn><msub><mi>c</mi><mn>2</mn></msub><mo>&#x0003D;</mo><msub><mi>c</mi><mn>2</mn></msub></mrow></math>。第 3、4 列都是 <math><mrow><mn>0</mn><msub><mi>c</mi><mn>1</mn></msub><mo>&#x02212;</mo><msub><mi>c</mi><mn>2</mn></msub><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>1</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>1</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>。",
          "因此 FG=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>−1</span><span>−1</span><span>1</span><span>−1</span><span>−1</span><span>1</span><span>1</span></span> <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>1</span><span>−1</span><span>−1</span></span> = <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>−1</span><span>1</span><span>1</span><span>−1</span><span>1</span><span>−1</span><span>−1</span><span>−1</span><span>−1</span><span>1</span><span>1</span><span>1</span><span>1</span><span>−1</span><span>−1</span></span>=A。F 的列线性无关，G 左端是单位阵，故 F 列满秩、G 行满秩。",
          "一般证明也一样。设可逆矩阵 P 记录全部行变换。按主元列号抽取原矩阵的列后，<math><mrow><mi>P</mi><mi>F</mi><mo>&#x0003D;</mo><mo>&#x00028;</mo><mtable><mtr><mtd><msub><mi>I</mi><mi>r</mi></msub></mtd></mtr><mtr><mtd><mn>0</mn></mtd></mtr></mtable><mo>&#x00029;</mo></mrow></math>，所以 <math><mrow><mi>P</mi><mi>F</mi><mi>G</mi><mo>&#x0003D;</mo><mo>&#x00028;</mo><mtable><mtr><mtd><mi>G</mi></mtd></mtr><mtr><mtd><mn>0</mn></mtd></mtr></mtable><mo>&#x00029;</mo><mo>&#x0003D;</mo><mi>P</mi><mi>A</mi></mrow></math>。左乘 <math><mrow><msup><mi>P</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup></mrow></math> 即得 A=FG。若在消元时也做列变换，则要另行还原列变换。",
          "满秩分解并不唯一。对任意二阶可逆矩阵 S，有 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>F</mi><mi>S</mi><mo stretchy=\"false\">&#x00029;</mo><mo stretchy=\"false\">&#x00028;</mo><msup><mi>S</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mi>G</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mi>F</mi><mi>G</mi></mrow></math>，两个因子的秩也不变。"
        ],
        "sec": "一 填空题",
        "label": "1",
        "pts": 3,
        "page": "18",
        "type": "填空",
        "cat": "广义逆与满秩分解",
        "link": "3-5",
        "summary": "先在原矩阵中选取 r 个线性无关列作为 B。再把每一列在这些基向量下的坐标依次排成 C，验算 BC=A。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 5 页"
      },
      {
        "topic": "秩一伪逆",
        "q": "求 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>2</span><span>0</span><span>0</span><span>i</span><span>2i</span></span> 的 A⁺。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>-i</span><span>2</span><span>0</span><span>-2i</span></span> /10",
        "steps": [
          "A=(1,0,i)ᵀ(1,2)。",
          "两向量模平方为 2、5。",
          "取共轭转置除以二者之积，虚数变号。",
          "把秩一分解写成 A=FG，其中 F=(1,0,i)ᵀ，G=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>2</span></span>。FᴴF=2，GGᴴ=5。故 A⁺=Gᴴ(GGᴴ)⁻¹(FᴴF)⁻¹Fᴴ=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>−i</span><span>2</span><span>0</span><span>−2i</span></span>/10。",
          "相乘验算，AA⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>−i</span><span>0</span><span>0</span><span>0</span><span>i</span><span>0</span><span>1</span></span>/2、A⁺A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>2</span><span>2</span><span>4</span></span>/5。两者自伴且分别固定 A 的列空间和 Aᴴ 的列空间。"
        ],
        "sec": "一 填空题",
        "label": "2",
        "pts": 3,
        "page": "18",
        "type": "填空",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "Jordan 形",
        "q": "求 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>1</span><span>0</span><span>-1</span><span>2</span><span>0</span><span>-1</span><span>1</span><span>0</span></span> 的 Jordan 标准形。",
        "a": "diag(0,J₂(1))",
        "steps": [
          "求 det(λI−A)。利用第三列或第三行的零元按块展开，得 (λ)(λ²−2λ+1)=(λ)(λ−1)²。所以 1 为二重根，0 为单根。",
          "A−I=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>−1</span><span>1</span><span>0</span><span>−1</span><span>1</span><span>0</span><span>−1</span><span>1</span><span>−1</span></span>。依次做 R₁ ← R₁/(−1)，R₂ ← R₂ + R₁，R₃ ← R₃ + R₁，R₃ ↔ R₂，R₂ ← R₂/(−1)，行最简形为 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>−1</span><span>0</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span></span>。有两个主元，所以 dim N(A−I)=3−2=1。",
          "沿第三列展开得 λ(λ−1)²。",
          "A−I 的秩为 2，故根 1 的几何重数为 1。",
          "二重根只对应一个二阶块。",
          "因此根 1 的两个代数重数必须集中在同一个块中，根 0 对应一个一阶块。可取 J=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span></span>。直接核对 tr J=tr A=2。"
        ],
        "sec": "一 填空题",
        "label": "3",
        "pts": 3,
        "page": "18",
        "type": "填空",
        "cat": "Jordan 形与相似",
        "link": "3-29",
        "summary": "同一根的代数重数看块阶数之和，几何重数看块数，最小多项式看最大块。全部块都为一阶才可对角化。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 29 页"
      },
      {
        "topic": "矩阵方程相容性",
        "q": "A 为 m×n，B 为 p×q，D 为 m×q 复矩阵。求 AXB=D 相容的充要条件。",
        "a": "AA⁺DB⁺B=D",
        "steps": [
          "若 D=AXB，则用 AA⁺A=A 和 BB⁺B=B 消项。",
          "反过来取 X=A⁺DB⁺。",
          "代回即得 D，充分性成立。"
        ],
        "sec": "一 填空题",
        "label": "4",
        "pts": 3,
        "page": "18",
        "type": "填空",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "相容表示至少存在一个解。AX=B 有解当且仅当 AA⁺B=B，左右同时乘时 AXC=B 有解当且仅当 AA⁺BC⁺C=B。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "范数",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>1</span><span>2</span><span>1</span><span>2</span><span>3</span><span>2</span><span>3</span><span>4</span></span>，求 <span class=\"pnorm\">‖A‖<sub>1</sub></span>、<span class=\"pnorm\">‖A‖<sub>∞</sub></span>、<span class=\"pnorm\">‖A‖<sub>F</sub></span>。",
        "a": "9，9，√48",
        "steps": [
          "列和为 3、6、9。",
          "对称矩阵的行和相同。",
          "所有元素的平方和为 5+14+29=48。",
          "故 <span class=\"pnorm\">‖A‖<sub>1</sub></span>=<span class=\"pnorm\">‖A‖<sub>∞</sub></span>=max{3,6,9}=9，<span class=\"pnorm\">‖A‖<sub>F</sub></span>=√48=4√3。"
        ],
        "sec": "一 填空题",
        "label": "5",
        "pts": 3,
        "page": "18",
        "type": "填空",
        "cat": "范数与奇异值",
        "link": "7-12",
        "summary": "矩阵 1 范数取最大绝对列和，∞ 范数取最大绝对行和。2 范数取最大奇异值，F 范数取奇异值平方和的平方根。",
        "ref": "期末复习考点清单 · 第 12 页"
      },
      {
        "topic": "Jordan 块幂",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>1</span><span>0</span><span>0</span><span>2</span><span>1</span><span>0</span><span>0</span><span>2</span></span>，k 为正整数，求 Aᵏ。",
        "a": "令 N=A−2I，<math><mrow><msup><mi>A</mi><mi>k</mi></msup><mo>&#x0003D;</mo><msup><mn>2</mn><mi>k</mi></msup><mi>I</mi><mo>&#x0002B;</mo><mi>k</mi><msup><mn>2</mn><mrow><mi>k</mi><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mi>N</mi><mo>&#x0002B;</mo><mo minsize=\"2.047em\" maxsize=\"2.047em\">&#x00028;</mo><mfrac linethickness=\"0\"><mrow><mi>k</mi></mrow><mrow><mn>2</mn></mrow></mfrac><mo minsize=\"2.047em\" maxsize=\"2.047em\">&#x00029;</mo><msup><mn>2</mn><mrow><mi>k</mi><mo>&#x02212;</mo><mn>2</mn></mrow></msup><msup><mi>N</mi><mn>2</mn></msup></mrow></math>。",
        "steps": [
          "N 为上移位矩阵。",
          "N² 只在右上角为 1，N³=0。",
          "二项式展开只保留前三项。",
          "N 只有第一条超对角线为 1，N² 只有右上角为 1，N³=0。对 (2I+N)ᵏ 作二项式展开，含 N³ 及更高幂的项都消失。",
          "于是主对角元为 2ᵏ，第一条超对角元为 k·2ᵏ⁻¹，右上角为 k(k−1)2ᵏ⁻²/2，其余为零。令 k=1 时恰好还原 A。"
        ],
        "sec": "一 填空题",
        "label": "6",
        "pts": 3,
        "page": "18",
        "type": "填空",
        "cat": "Jordan 形与相似",
        "link": "3-29",
        "summary": "同一根的代数重数看块阶数之和，几何重数看块数，最小多项式看最大块。全部块都为一阶才可对角化。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 29 页"
      },
      {
        "topic": "矩阵指数的行列式",
        "q": "A 是三阶矩阵，根为 −1,0,1，求 det(exp(sin A))。",
        "a": "1",
        "steps": [
          "由矩阵函数的谱映射，sin A 的特征值为 sin(−1)、sin 0、sin 1。",
          "迹为特征值之和。正弦是奇函数，故 tr(sin A)=−sin 1+0+sin 1=0。",
          "由 det(exp B)=exp(tr B)，取 B=sin A，得 det(exp(sin A))=exp(0)=1。"
        ],
        "sec": "一 填空题",
        "label": "7",
        "pts": 3,
        "page": "18",
        "type": "填空",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页"
      },
      {
        "topic": "换基与核像",
        "q": "T 在基 α₁,α₂,α₃ 下的矩阵为 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>2</span><span>3</span><span>-1</span><span>0</span><span>3</span><span>2</span><span>1</span><span>5</span></span>。求在 β₁=α₁，β₂=α₁+α₂，β₃=α₁+α₂+α₃ 下的矩阵，并求核与值域。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>4</span><span>4</span><span>-3</span><span>-4</span><span>-6</span><span>2</span><span>3</span><span>8</span></span>，核为 {0}，值域为 ℝ³。",
        "steps": [
          "将 β 的 α 坐标按列排成 P=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>1</span><span>0</span><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span></span>。",
          "设 v 的新坐标是 y，则旧坐标为 Py。对 T(v) 按旧坐标算得 APy，按新坐标算得 PCy，所以 PC=AP。",
          "先算 AP=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>3</span><span>6</span><span>−1</span><span>−1</span><span>2</span><span>2</span><span>3</span><span>8</span></span>，三列依次是 A 的第 1 列、前两列之和与全部列之和。再由新旧坐标关系倒推得 P⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>−1</span><span>0</span><span>0</span><span>1</span><span>−1</span><span>0</span><span>0</span><span>1</span></span>。",
          "先算 AP，再左乘 P⁻¹，即第一行减第二行、第二行减第三行。",
          "代入得到 C=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>4</span><span>4</span><span>−3</span><span>−4</span><span>−6</span><span>2</span><span>3</span><span>8</span></span>。验算 PC=AP，且 tr C=tr A=6。",
          "沿 A 的第一行展开，det A=1×(−3)−2×(−5−6)+3×(−1)=16。故 rank A=3，由秩与零度定理 dim N(T)=3−3=0。",
          "det A=16≠0，变换既单射又满射。"
        ],
        "sec": "解答题",
        "label": "二",
        "pts": 10,
        "page": "19",
        "type": "解答",
        "cat": "坐标与换基",
        "link": "6-3",
        "summary": "把新基在旧基下的坐标按列排成 P。变换矩阵从旧基换到新基用 P⁻¹AP，像向量也必须换到同一组基下。",
        "ref": "历年卷分析 · 第 3 页"
      },
      {
        "topic": "幂级数求和",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0.2</span><span>0.6</span><span>0.6</span><span>0.2</span></span>，证明 <math><mrow><msubsup><mo>&#x02211;</mo><mrow><mi>k</mi><mo>&#x0003D;</mo><mn>1</mn></mrow><mo>&#x0221E;</mo></msubsup><msup><mi>k</mi><mn>2</mn></msup><msup><mi>A</mi><mi>k</mi></msup></mrow></math> 收敛并求和。",
        "a": "<math><mrow><mi>A</mi><mo stretchy=\"false\">&#x00028;</mo><mi>I</mi><mo>&#x0002B;</mo><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>I</mi><mo>&#x02212;</mo><mi>A</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mrow><mo>&#x02212;</mo><mn>3</mn></mrow></msup></mrow></math>，亦即 180P−(30/343)(I−P)，P 为元素全为 1/2 的二阶阵。",
        "steps": [
          "直接相乘，A(1,1)ᵀ=0.8(1,1)ᵀ，A(1,−1)ᵀ=−0.4(1,−1)ᵀ。第一条方向的正交投影 P=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>1</span><span>1</span></span>/2，另一条为 I−P。",
          "两个投影相乘为零且各自幂等。因此 <math><mrow><msup><mi>A</mi><mi>k</mi></msup><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>4</mn><mo>&#x0002F;</mo><mn>5</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>k</mi></msup><mi>P</mi><mo>&#x0002B;</mo><mo stretchy=\"false\">&#x00028;</mo><mo>&#x02212;</mo><mn>2</mn><mo>&#x0002F;</mo><mn>5</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>k</mi></msup><mo stretchy=\"false\">&#x00028;</mo><mi>I</mi><mo>&#x02212;</mo><mi>P</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。两项对应的标量级数用比值判别法，极限分别为 4/5、2/5，均绝对收敛。",
          "在 ∣x∣&lt;1 内对 <math><mrow><msubsup><mo>&#x02211;</mo><mrow><mi>k</mi><mo>&#x0003D;</mo><mn>0</mn></mrow><mo>&#x0221E;</mo></msubsup><msup><mi>x</mi><mi>k</mi></msup><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x02212;</mo><mi>x</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup></mrow></math> 求导再乘 x，得 <math><mrow><msubsup><mo>&#x02211;</mo><mrow><mi>k</mi><mo>&#x0003D;</mo><mn>1</mn></mrow><mo>&#x0221E;</mo></msubsup><mi>k</mi><msup><mi>x</mi><mi>k</mi></msup><mo>&#x0003D;</mo><mi>x</mi><mo>&#x0002F;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x02212;</mo><mi>x</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mn>2</mn></msup></mrow></math>。",
          "重复一次得到 <math><mrow><mi>f</mi><mo stretchy=\"false\">&#x00028;</mo><mi>x</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><msubsup><mo>&#x02211;</mo><mrow><mi>k</mi><mo>&#x0003D;</mo><mn>1</mn></mrow><mo>&#x0221E;</mo></msubsup><msup><mi>k</mi><mn>2</mn></msup><msup><mi>x</mi><mi>k</mi></msup><mo>&#x0003D;</mo><mi>x</mi><mo>&#x0002F;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x02212;</mo><mi>x</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mn>2</mn></msup><mo>&#x0002B;</mo><mn>2</mn><msup><mi>x</mi><mn>2</mn></msup><mo>&#x0002F;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x02212;</mo><mi>x</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mn>3</mn></msup><mo>&#x0003D;</mo><mi>x</mi><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002B;</mo><mi>x</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002F;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x02212;</mo><mi>x</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mn>3</mn></msup></mrow></math>。",
          "代入 f(4/5)=(4/5)(9/5)/(1/5)³=180，f(−2/5)=(−2/5)(3/5)/(7/5)³=−30/343。故和为 180P−(30/343)(I−P)，也就是 A(I+A)(I−A)⁻³。"
        ],
        "sec": "解答题",
        "label": "三",
        "pts": 10,
        "page": "20",
        "type": "解答",
        "cat": "矩阵幂与级数",
        "link": "6-8",
        "summary": "几何级数收敛等价于 ρ(A)<1。一般幂级数在收敛圆边界要考虑 Jordan 块带来的多项式因子，先检查通项。",
        "ref": "历年卷分析 · 第 8 页"
      },
      {
        "topic": "奇异值分解",
        "q": "求 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>1</span><span>0</span><span>1</span><span>-1</span></span> 的奇异值分解。",
        "a": "U 的列为 (1,−1)ᵀ/√2、(1,1)ᵀ/√2。Σ 为 2×3，正对角元 √3、1。V 的列为 (1,−1,2)ᵀ/√6、(1,1,0)ᵀ/√2、(−1,1,1)ᵀ/√3。",
        "steps": [
          "A 是 2×3 矩阵。选阶数较小的 AAᴴ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>−1</span><span>−1</span><span>2</span></span>。它的迹为 4，行列式为 3。",
          "因此 det(λI−AAᴴ)=λ²−4λ+3。解二次方程得 λ₁=3、λ₂=1。取非负平方根，σ₁=√3、σ₂=1，正奇异值共 2 个。",
          "当 λ=3 时，解 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>−1</span><span>−1</span><span>−1</span><span>−1</span></span> z=0，可取 z=(1,−1)ᵀ。模长为 √2，故 u₁=(1,−1)ᵀ/√2。",
          "当 λ=1 时，解 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>−1</span><span>−1</span><span>1</span></span> z=0，可取 z=(1,1)ᵀ。模长为 √2，故 u₂=(1,1)ᵀ/√2。",
          "由 v₁=Aᴴu₁/σ₁，先算 Aᴴu₁=(√2/2,−√2/2,√2)ᵀ，再除以 √3 得 (1,−1,2)ᵀ/√6。",
          "由 v₂=Aᴴu₂/σ₂，先算 Aᴴu₂=(1,1,0)ᵀ/√2，再除以 1 得 (1,1,0)ᵀ/√2。",
          "为补齐 3 个正交单位向量，解 Az=0。将核的基正交单位化得 (−1,1,1)ᵀ/√3。这些向量与前面由正奇异值求得的向量正交。",
          "将左奇异向量按编号排成 U 的列，右奇异向量按编号排成 V 的列。取 Σ=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>√3</span><span>0</span><span>0</span><span>0</span><span>1</span><span>0</span></span>。逐列有 AV=UΣ，且 UᴴU=I、VᴴV=I，所以 A=UΣVᴴ。",
          "若只保留正奇异值，取 U、V 各自前 2 列，得简化分解 A=σ₁u₁v₁ᴴ + σ₂u₂v₂ᴴ。零空间的标准正交基可有不同选法。同一对左右奇异向量同时乘相同的单位复数不改变分解。"
        ],
        "sec": "解答题",
        "label": "四",
        "pts": 10,
        "page": "21",
        "type": "解答",
        "cat": "奇异值分解",
        "link": "7-10",
        "summary": "这里采用 A=UΣVᴴ。先对 AᴴA 求单位特征向量 v，再取 σ=√λ、u=Av/σ。只对正奇异值作除法，零空间另补基。",
        "ref": "期末复习考点清单 · 第 10 页"
      },
      {
        "topic": "重根与谱分解",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>-1</span><span>1</span><span>x</span><span>4</span><span>y</span><span>-3</span><span>-3</span><span>5</span></span> 的二重根 2 有两个独立特征向量。求 x,y，给出可逆矩阵 P 使 P⁻¹AP 对角化并写谱分解。",
        "a": "x=2，y=−2，P=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>-1</span><span>1</span><span>1</span><span>1</span><span>0</span><span>-2</span><span>0</span><span>1</span><span>3</span></span>，A=2(I−E)+6E，E=(A−2I)/4。",
        "steps": [
          "A−2I 秩为 1，第二行是首行的 −2 倍。",
          "A−2I 首行为 (−1,−1,1)，第二行为 (x,2,y)，比例系数由第二项算出为 −2，所以 x=2、y=−2。第三行已经是首行的 3 倍。",
          "由迹知剩余根为 10−4=6。",
          "根 2 的方程为 z=x₁+x₂，故可取 (−1,1,0)ᵀ、(1,0,1)ᵀ。解 (A−6I)v=0 得 x₂=−2x₁、z=3x₁，取 (1,−2,3)ᵀ。三列组成 P，满足 AP=P diag(2,2,6)。",
          "前两列取根 2 的基，末列取根 6 的向量，得 diag(2,2,6)。",
          "插值给到根 6 的投影 E。",
          "按不同特征值分别计算谱投影。对根 λ，取多项式在 λ 点为 1、其余各根处为 0，即 <math><mrow><msub><mi>P</mi><mi>&#x003BB;</mi></msub><mo>&#x0003D;</mo><msub><mo>&#x0220F;</mo><mrow><mi>&#x003BC;</mi><mo>&#x02260;</mo><mi>&#x003BB;</mi></mrow></msub><mfrac><mrow><mi>A</mi><mo>&#x02212;</mo><mi>&#x003BC;</mi><mi>I</mi></mrow><mrow><mi>&#x003BB;</mi><mo>&#x02212;</mo><mi>&#x003BC;</mi></mrow></mfrac></mrow></math>。",
          "λ=2 时，P(2)=(A−(6)I)/(−4)=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>5</span><span>1</span><span>−1</span><span>−2</span><span>2</span><span>2</span><span>3</span><span>3</span><span>1</span></span>/4。",
          "λ=6 时，P(6)=(A−(2)I)/(4)=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>−1</span><span>−1</span><span>1</span><span>2</span><span>2</span><span>−2</span><span>−3</span><span>−3</span><span>3</span></span>/4。",
          "核对各投影之和为 I，且 AP(λ)=λP(λ)。因此 A=A∑P(λ)=(2)P(2) + (6)P(6)。不同投影相乘为零，同一个投影的正整数次幂保持不变。"
        ],
        "sec": "解答题",
        "label": "五",
        "pts": 15,
        "page": "22",
        "type": "解答",
        "cat": "谱分解",
        "link": "6-5",
        "summary": "可对角化时 A=∑λⱼEⱼ，谱阵两两相乘为零、和为 I。计算函数只需将系数换成 f(λⱼ)。",
        "ref": "历年卷分析 · 第 5 页"
      },
      {
        "topic": "满秩分解与最短解",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>-1</span><span>1</span><span>1</span><span>-2</span><span>-3</span><span>-1</span><span>-1</span><span>4</span><span>5</span><span>3</span></span>，b=(3,3,−3)ᵀ。用满秩分解求 A⁺，判断 Ax=b 相容性并求最优解。",
        "a": "A⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>10</span><span>4</span><span>2</span><span>3</span><span>0</span><span>3</span><span>-7</span><span>-4</span><span>1</span><span>13</span><span>4</span><span>5</span></span> /36。相容，最短解 (1,0,−1,1)ᵀ。",
        "steps": [
          "先对系数矩阵作初等行变换。R₂ ← R₂ − R₁，R₃ ← R₃ + R₁，R₂ ← R₂/(−2)，R₃ ← R₃ − 4R₂。行最简形为 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>−1</span><span>1</span><span>0</span><span>1</span><span>1</span><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span></span>，主元在第 1、2 列，所以 rank A=2。",
          "选原矩阵主元列得到 F=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>1</span><span>−2</span><span>−1</span><span>4</span></span>。行最简形的非零行构成 G=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>−1</span><span>1</span><span>0</span><span>1</span><span>1</span><span>1</span></span>。G 的各列给出原列在 F 下的坐标，故 A=FG，且 F 列满秩、G 行满秩。",
          "计算两个可逆的 Gram 矩阵。FᵀF=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3</span><span>−6</span><span>−6</span><span>20</span></span>，GGᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3</span><span>0</span><span>0</span><span>3</span></span>。它们的行列式分别为 24、9。用二阶伴随矩阵公式，得 (FᵀF)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>20</span><span>6</span><span>6</span><span>3</span></span>/24，(GGᵀ)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>1</span></span>/3。",
          "先求两个单侧逆。F⁺=(FᵀF)⁻¹Fᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>10</span><span>4</span><span>2</span><span>3</span><span>0</span><span>3</span></span>/12，G⁺=Gᵀ(GGᵀ)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>1</span><span>−1</span><span>1</span><span>1</span><span>1</span></span>/3。满秩分解允许反序相乘，故 A⁺=G⁺F⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>10</span><span>4</span><span>2</span><span>3</span><span>0</span><span>3</span><span>−7</span><span>−4</span><span>1</span><span>13</span><span>4</span><span>5</span></span>/36。",
          "先将 b 投影到列空间。y=F⁺b=(3,0)ᵀ，Fy=(3,3,−3)ᵀ。这恰好是 b，故方程相容。",
          "求解 Gx=y 时令 x=Gᵀw，这样 x 与 N(G) 正交。代入得 GGᵀw=y，解得 w=(1,0)ᵀ。于是 x₀=Gᵀw=A⁺b=(1,0,−1,1)ᵀ。",
          "验算 Ax₀=(3,3,−3)ᵀ。代回满足原方程。任意其他解都可写成 x₀+h，其中 h∈N(A)=N(G)。于是 <span class=\"pnorm\">‖x₀+h‖<sub>2</sub></span>²=<span class=\"pnorm\">‖x₀‖<sub>2</sub></span>²+<span class=\"pnorm\">‖h‖<sub>2</sub></span>²，故仅 h=0 时范数最小。"
        ],
        "sec": "解答题",
        "label": "六",
        "pts": 12,
        "page": "23",
        "type": "解答",
        "cat": "最小二乘",
        "link": "6-9",
        "summary": "先看 AA⁺b 是否等于 b。A⁺b 始终满足正规方程，并在所有最小二乘解中长度最小。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "正交对角化与像",
        "q": "① 证实方阵 A 对称当且仅当根全实且存在正交 Q 使 QᵀAQ 为实对角阵。② A 为 m×n，B 为 n×k，证 R(A)=R(AB) 当且仅当存在 k×n 的 D 使 ABD=A。",
        "a": "两项均成立。",
        "steps": [
          "① 必要性。实对称矩阵满足实谱定理，其特征值均为实数，且存在 n 个标准正交的实特征向量 qⱼ。以它们为列得 Q，故 AQ=QΛ，左乘 Qᵀ 即得 QᵀAQ=Λ。",
          "① 充分性。若 QᵀAQ=Λ，其中 Q 正交、Λ 为实对角阵，则 A=QΛQᵀ，故 Aᵀ=QΛᵀQᵀ=A。",
          "② 必要性。设 R(A)=R(AB)。记 A 的第 j 列为 aⱼ，则存在 k 维列向量 dⱼ 使 ABdⱼ=aⱼ。对 j=1,…,n 逐列拼接，得到 k×n 矩阵 D=(d₁,…,dₙ)，满足 ABD=A。",
          "② 充分性。任意 ABx=A(Bx) 属于 R(A)，所以 R(AB)⊆R(A)。反过来，若 ABD=A，则任意 Ay=AB(Dy) 属于 R(AB)。由双向包含得到所求等式。"
        ],
        "sec": "解答题",
        "label": "七",
        "pts": 12,
        "page": "24",
        "type": "解答",
        "cat": "Jordan 形与相似",
        "link": "3-29",
        "summary": "同一根的代数重数看块阶数之和，几何重数看块数，最小多项式看最大块。全部块都为一阶才可对角化。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 29 页"
      },
      {
        "topic": "指数插值",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>-1</span><span>2</span><span>0</span><span>-2</span><span>3</span><span>1</span><span>2</span><span>-2</span><span>-2</span></span>，求 exp(At)。",
        "a": "I+sinh(t)A+(cosh(t)−1)A²",
        "steps": [
          "沿第一行展开得 (λ+1)[(λ−3)(λ+2)+2]+2[2(λ+2)−2]，化简为 λ³−λ。",
          "特征式为 λ(λ−1)(λ+1)，有三个不同根。",
          "令 p(z)=1+bz+cz²，在 ±1 处令其值为 exp(±t)。",
          "两式相加减得 b=sinh t，c=cosh t−1，代入 A。",
          "在 0 处常数项为 1。在 ±1 处有 b+c=eᵗ−1、−b+c=e⁻ᵗ−1。于是 b=(eᵗ−e⁻ᵗ)/2，c=(eᵗ+e⁻ᵗ)/2−1。",
          "直接相乘得 A²=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>−3</span><span>4</span><span>2</span><span>−2</span><span>3</span><span>1</span><span>−2</span><span>2</span><span>2</span></span>。把 b,c 代入 I+bA+cA² 即为指数矩阵。验算 b(0)=c(0)=0，b′(0)=1，c′(0)=0。"
        ],
        "sec": "解答题",
        "label": "八",
        "pts": 10,
        "page": "25",
        "type": "解答",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页"
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "24memory",
    "title": "2024 春 · 6 月 17 日（回忆版）",
    "src": "V",
    "note": "仅存五道回忆题，按每题 1 分练习，非原卷分值。",
    "items": [
      {
        "topic": "Householder 变换",
        "q": "用 Householder 变换将 α=(1,2,1)ᵀ 变到与 e₁ 共线。",
        "a": "v=α+√6 e₁，H=I−2vvᵀ/(vᵀv)。",
        "steps": [
          "α 长度为 √6，取目标 −√6 e₁。",
          "v 为两向量之差，vᵀv=12+2√6，vᵀα=6+√6。",
          "代回得 Hα=α−v=−√6 e₁。",
          "写出矩阵时令 t=1+√6，则 H=I−<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>t²</span><span>2t</span><span>t</span><span>2t</span><span>4</span><span>2</span><span>t</span><span>2</span><span>1</span></span>/(6+√6)。因为 E=vvᵀ/(vᵀv) 是对称幂等阵，HᵀH=(I−2E)²=I，确为正交反射。"
        ],
        "sec": "回忆题",
        "label": "1",
        "pts": 1,
        "page": "78",
        "type": "解答",
        "cat": "反射变换",
        "link": "2-14",
        "summary": "H=I−2vvᴴ/(vᴴv) 在 v 方向取负，在正交补上不变。反射保持长度，构造时先使目标向量等长。",
        "ref": "第二章 · 线性映射与线性变换 · 第 14 页"
      },
      {
        "topic": "奇异值分解",
        "q": "求 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>1</span><span>1</span><span>0</span><span>-1</span></span> 的奇异值分解。",
        "a": "取 V 的列为 (1,1)ᵀ/√2、(1,−1)ᵀ/√2，Σ 的正对角元为 √3、1。U 的列为 (1,2,−1)ᵀ/√6、(1,0,1)ᵀ/√2、(1,−1,−1)ᵀ/√3。",
        "steps": [
          "A 是 3×2 矩阵。选阶数较小的 AᴴA=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>1</span><span>1</span><span>2</span></span>。它的迹为 4，行列式为 3。",
          "因此 det(λI−AᴴA)=λ²−4λ+3。解二次方程得 λ₁=3、λ₂=1。取非负平方根，σ₁=√3、σ₂=1，正奇异值共 2 个。",
          "当 λ=3 时，解 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>−1</span><span>1</span><span>1</span><span>−1</span></span> z=0，可取 z=(1,1)ᵀ。模长为 √2，故 v₁=(1,1)ᵀ/√2。",
          "当 λ=1 时，解 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>1</span><span>1</span></span> z=0，可取 z=(1,−1)ᵀ。模长为 √2，故 v₂=(1,−1)ᵀ/√2。",
          "由 u₁=Av₁/σ₁，先算 Av₁=(√2/2,√2,−√2/2)ᵀ，再除以 √3 得 (1,2,−1)ᵀ/√6。",
          "由 u₂=Av₂/σ₂，先算 Av₂=(1,0,1)ᵀ/√2，再除以 1 得 (1,0,1)ᵀ/√2。",
          "为补齐 3 个正交单位向量，解 Aᴴz=0。将核的基正交单位化得 (−1,1,1)ᵀ/√3。这些向量与前面由正奇异值求得的向量正交。",
          "将左奇异向量按编号排成 U 的列，右奇异向量按编号排成 V 的列。取 Σ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>√3</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span></span>。逐列有 AV=UΣ，且 UᴴU=I、VᴴV=I，所以 A=UΣVᴴ。",
          "若只保留正奇异值，取 U、V 各自前 2 列，得简化分解 A=σ₁u₁v₁ᴴ + σ₂u₂v₂ᴴ。零空间的标准正交基可有不同选法。同一对左右奇异向量同时乘相同的单位复数不改变分解。"
        ],
        "sec": "回忆题",
        "label": "2",
        "pts": 1,
        "page": "78",
        "type": "解答",
        "cat": "奇异值分解",
        "link": "7-10",
        "summary": "这里采用 A=UΣVᴴ。先对 AᴴA 求单位特征向量 v，再取 σ=√λ、u=Av/σ。只对正奇异值作除法，零空间另补基。",
        "ref": "期末复习考点清单 · 第 10 页"
      },
      {
        "topic": "矩阵指数",
        "q": "求 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>4</span><span>1</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>1</span></span> 的 <math><mrow><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup></mrow></math>。",
        "a": "<math><mrow><msup><mi>e</mi><mi>t</mi></msup><mi>I</mi><mo>&#x0002B;</mo><mo stretchy=\"false\">&#x00028;</mo><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup><mo>&#x02212;</mo><msup><mi>e</mi><mi>t</mi></msup><mo stretchy=\"false\">&#x00029;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mo>&#x02212;</mo><mi>I</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math>",
        "steps": [
          "令 P=A−I，直接得 P²=P。",
          "利用 I 与 P 可交换，将指数拆成 eᵗ 与 exp(tP)。",
          "P 的正整数次幂均为 P，合并系数得结果。",
          "具体地，P=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>4</span><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>。因此 exp(tP)=I+(t+t²/2!+⋯)P=I+(eᵗ−1)P。",
          "代入得 exp(tA)=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>e²ᵗ</span><span>4(e²ᵗ−eᵗ)</span><span>e²ᵗ−eᵗ</span><span>0</span><span>eᵗ</span><span>0</span><span>0</span><span>0</span><span>eᵗ</span></span>。代 t=0 得 I，逐项求导再令 t=0 得 A。"
        ],
        "sec": "回忆题",
        "label": "3",
        "pts": 1,
        "page": "78",
        "type": "解答",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页"
      },
      {
        "topic": "满秩分解与最优解",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>1</span><span>1</span><span>0</span><span>1</span><span>1</span><span>0</span><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span><span>2</span><span>1</span><span>1</span><span>1</span></span>，b=(3,1,4)ᵀ。求满秩分解，判断相容性并求最小范数解或最小二乘解。",
        "a": "相容，最小范数解 (5,6,1,5,5)ᵀ/7。",
        "steps": [
          "先对系数矩阵作初等行变换。R₃ ← R₃ − R₁，R₁ ← R₁ − R₂，R₃ ← R₃ − R₂。行最简形为 <span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>1</span><span>0</span><span>−1</span><span>1</span><span>1</span><span>0</span><span>1</span><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>，主元在第 1、2 列，所以 rank A=2。",
          "选原矩阵主元列得到 F=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>0</span><span>1</span><span>1</span><span>2</span></span>。行最简形的非零行构成 G=<span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>1</span><span>0</span><span>−1</span><span>1</span><span>1</span><span>0</span><span>1</span><span>1</span><span>0</span><span>0</span></span>。G 的各列给出原列在 F 下的坐标，故 A=FG，且 F 列满秩、G 行满秩。",
          "计算两个可逆的 Gram 矩阵。FᵀF=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>3</span><span>3</span><span>6</span></span>，GGᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>4</span><span>−1</span><span>−1</span><span>2</span></span>。它们的行列式分别为 3、7。用二阶伴随矩阵公式，得 (FᵀF)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>6</span><span>−3</span><span>−3</span><span>2</span></span>/3，(GGᵀ)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>1</span><span>1</span><span>4</span></span>/7。",
          "先求两个单侧逆。F⁺=(FᵀF)⁻¹Fᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>3</span><span>−3</span><span>0</span><span>−1</span><span>2</span><span>1</span></span>/3，G⁺=Gᵀ(GGᵀ)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>1</span><span>1</span><span>4</span><span>−1</span><span>3</span><span>2</span><span>1</span><span>2</span><span>1</span></span>/7。满秩分解允许反序相乘，故 A⁺=G⁺F⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>5</span><span>−4</span><span>1</span><span>−1</span><span>5</span><span>4</span><span>−6</span><span>9</span><span>3</span><span>5</span><span>−4</span><span>1</span><span>5</span><span>−4</span><span>1</span></span>/21。",
          "先将 b 投影到列空间。y=F⁺b=(2,1)ᵀ，Fy=(3,1,4)ᵀ。这恰好是 b，故方程相容。",
          "求解 Gx=y 时令 x=Gᵀw，这样 x 与 N(G) 正交。代入得 GGᵀw=y，解得 w=(5/7,6/7)ᵀ。于是 x₀=Gᵀw=A⁺b=(5/7,6/7,1/7,5/7,5/7)ᵀ。",
          "验算 Ax₀=(3,1,4)ᵀ。代回满足原方程。任意其他解都可写成 x₀+h，其中 h∈N(A)=N(G)。于是 <span class=\"pnorm\">‖x₀+h‖<sub>2</sub></span>²=<span class=\"pnorm\">‖x₀‖<sub>2</sub></span>²+<span class=\"pnorm\">‖h‖<sub>2</sub></span>²，故仅 h=0 时范数最小。"
        ],
        "sec": "回忆题",
        "label": "4",
        "pts": 1,
        "page": "78",
        "type": "解答",
        "cat": "最小二乘",
        "link": "6-9",
        "summary": "先看 AA⁺b 是否等于 b。A⁺b 始终满足正规方程，并在所有最小二乘解中长度最小。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "减号逆与投影",
        "q": "证明 (AAᴴ)(AAᴴ)⁻A=A，其中上标 − 表示任意减号逆。",
        "a": "等式成立。",
        "steps": [
          "记 M=AAᴴ，N(M)=N(Aᴴ)，取正交补得 R(M)=R(A)。",
          "因此存在 X 使 A=MX。",
          "代入 MM⁻A=MM⁻MX=MX=A。",
          "前面核空间相等可直接验证。若 AAᴴy=0，则 0=yᴴAAᴴy=<span class=\"pnorm\">‖Aᴴy‖<sub>2</sub></span>²，所以 Aᴴy=0。反向左乘 A 即可。由于 M=Mᴴ，故 R(M)=N(M)⊥=N(Aᴴ)⊥=R(A)。"
        ],
        "sec": "回忆题",
        "label": "5",
        "pts": 1,
        "page": "78",
        "type": "解答",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "mock",
    "title": "2023–2024 · 期末模拟 A 卷",
    "src": "矩阵理论题目.zip · 期末模拟卷",
    "note": "封面标总分 70，判断 22 题均分 33 分。含约定有歧义的命题，详见解析。",
    "items": [
      {
        "topic": "幂等关系",
        "q": "A、B 为非零 n 阶矩阵，λ(λ−1) 是 A、B、A−B 的共同零化式。<br>判断：AB 一定是幂等矩阵。",
        "a": "对",
        "steps": [
          "展开 (A−B)²=A−B 得 AB+BA=2B。",
          "具体地，左乘 A 得 AB+ABA=2AB，即 ABA=AB。右乘 A 得 ABA+BA=2BA，即 ABA=BA。代回原式得 2AB=2B。",
          "分别左乘和右乘 A 得 ABA=AB=BA。",
          "代回知 AB=B，故幂等。"
        ],
        "sec": "一 判断题",
        "label": "1",
        "pts": 1.5,
        "page": "2",
        "type": "判断",
        "cat": "投影与幂等矩阵",
        "link": "3-22",
        "summary": "P²=P 表示沿核投影到像。若再有 Pᴴ=P，就是正交投影。特征值仅有 0、1，故秩等于迹。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 22 页"
      },
      {
        "topic": "投影定义",
        "q": "A、B 为非零 n 阶矩阵，λ(λ−1) 是 A、B、A−B 的共同零化式。<br>判断：A 和 B 均为投影矩阵。",
        "a": "对",
        "steps": [
          "按讲义的一般投影定义，A²=A、B²=B 即可。",
          "任意 x=Ax+(I−A)x，第二项在核中。",
          "若特指正交投影则还要自伴，例如 A=B=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span></span> 就不是正交投影。"
        ],
        "sec": "一 判断题",
        "label": "2",
        "pts": 1.5,
        "page": "2",
        "type": "判断",
        "cat": "投影与幂等矩阵",
        "link": "3-22",
        "summary": "P²=P 表示沿核投影到像。若再有 Pᴴ=P，就是正交投影。特征值仅有 0、1，故秩等于迹。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 22 页"
      },
      {
        "topic": "幂等矩阵的迹",
        "q": "A、B 为非零 n 阶矩阵，λ(λ−1) 是 A、B、A−B 的共同零化式。<br>判断：tr(AB)=rank(B)。",
        "a": "对",
        "steps": [
          "展开得 AB+BA=2B。",
          "两边取迹并用 tr(AB)=tr(BA)。",
          "于是 tr(AB)=tr B，幂等阵的迹等于秩。"
        ],
        "sec": "一 判断题",
        "label": "3",
        "pts": 1.5,
        "page": "2",
        "type": "判断",
        "cat": "投影与幂等矩阵",
        "link": "3-22",
        "summary": "P²=P 表示沿核投影到像。若再有 Pᴴ=P，就是正交投影。特征值仅有 0、1，故秩等于迹。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 22 页"
      },
      {
        "topic": "幂等矩阵的对角化",
        "q": "A、B 为非零 n 阶矩阵，λ(λ−1) 是 A、B、A−B 的共同零化式。<br>判断：BAB 一定是单纯矩阵。",
        "a": "对",
        "steps": [
          "AB+BA=2B，左右分别乘 A 得 AB=ABA=BA。",
          "具体地，左乘 A 得 AB+ABA=2AB，即 ABA=AB。右乘 A 得 ABA+BA=2BA，即 ABA=BA。代回原式得 2AB=2B。",
          "因此 AB=B，BAB=B。",
          "B 的最小多项式整除 λ(λ−1)，可对角化。"
        ],
        "sec": "一 判断题",
        "label": "4",
        "pts": 1.5,
        "page": "2",
        "type": "判断",
        "cat": "投影与幂等矩阵",
        "link": "3-22",
        "summary": "P²=P 表示沿核投影到像。若再有 Pᴴ=P，就是正交投影。特征值仅有 0、1，故秩等于迹。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 22 页"
      },
      {
        "topic": "秩一矩阵",
        "q": "A 为 n 阶秩一方阵，最小多项式必为 λ²−tr(A)λ。",
        "a": "错",
        "steps": [
          "原题未限制 n&gt;1。",
          "取一阶 A=[1]，最小多项式为 λ−1。",
          "若 n&gt;1，秩一阵不可能是数量阵，由 A²=tr(A)A 可知此时命题成立。"
        ],
        "sec": "一 判断题",
        "label": "5",
        "pts": 1.5,
        "page": "2",
        "type": "判断",
        "cat": "Jordan 形与相似",
        "link": "3-29",
        "summary": "同一根的代数重数看块阶数之和，几何重数看块数，最小多项式看最大块。全部块都为一阶才可对角化。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 29 页"
      },
      {
        "topic": "秩一矩阵范数",
        "q": "A 为 n 阶秩一方阵，则 <span class=\"pnorm\">‖A‖<sub>2</sub></span>=<span class=\"pnorm\">‖A‖<sub>F</sub></span>。",
        "a": "对",
        "steps": [
          "正奇异值个数等于 1。",
          "谱范数取该值。",
          "F 范数为所有奇异值平方和开根，结果相同。"
        ],
        "sec": "一 判断题",
        "label": "6",
        "pts": 1.5,
        "page": "2",
        "type": "判断",
        "cat": "范数与奇异值",
        "link": "7-12",
        "summary": "矩阵 1 范数取最大绝对列和，∞ 范数取最大绝对行和。2 范数取最大奇异值，F 范数取奇异值平方和的平方根。",
        "ref": "期末复习考点清单 · 第 12 页"
      },
      {
        "topic": "秩分解",
        "q": "若 B 是秩 m 的单纯矩阵，则 B 可写成 m 个秩 1 矩阵之和。",
        "a": "对",
        "steps": [
          "取满秩分解 B=FG。",
          "按 F 的列和 G 的相应行展开。",
          "每一个非零列与非零行的外积秩为 1。"
        ],
        "sec": "一 判断题",
        "label": "7",
        "pts": 1.5,
        "page": "2",
        "type": "判断",
        "cat": "广义逆与满秩分解",
        "link": "3-5",
        "summary": "先在原矩阵中选取 r 个线性无关列作为 B。再把每一列在这些基向量下的坐标依次排成 C，验算 BC=A。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 5 页"
      },
      {
        "topic": "秩一阵伪逆",
        "q": "若矩阵 A 秩为 1，则 Aᴴ 和 A⁺ 必线性相关。",
        "a": "对",
        "steps": [
          "取简化 SVD，A=σuvᴴ。",
          "共轭转置为 σvuᴴ，伪逆为 vuᴴ/σ。",
          "两者只差因子 σ²。"
        ],
        "sec": "一 判断题",
        "label": "8",
        "pts": 1.5,
        "page": "2",
        "type": "判断",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "可逆算子",
        "q": "T₁T₂=T₁+T₂，T₁ 的特征值可能为 0。",
        "a": "对",
        "steps": [
          "取 T₁=T₂=0。",
          "原等式两边均为零。",
          "此时 T₁ 的特征值就是 0。"
        ],
        "sec": "一 判断题",
        "label": "9",
        "pts": 1.5,
        "page": "2",
        "type": "判断",
        "cat": "线性变换",
        "link": "2-4",
        "summary": "判线性可检验 T(sx+ty)=sT(x)+tT(y)。判断特征值 λ 能否出现，可改查 T−λI 是否有非零核。",
        "ref": "第二章 · 线性映射与线性变换 · 第 4 页"
      },
      {
        "topic": "可逆算子",
        "q": "T₁T₂=T₁+T₂，T₂ 的特征值可能为 1。",
        "a": "错",
        "steps": [
          "整理为 (T₁−I)(T₂−I)=I。",
          "因此 T₂−I 可逆。",
          "故不存在非零向量满足 T₂x=x。"
        ],
        "sec": "一 判断题",
        "label": "10",
        "pts": 1.5,
        "page": "2",
        "type": "判断",
        "cat": "线性变换",
        "link": "2-4",
        "summary": "判线性可检验 T(sx+ty)=sT(x)+tT(y)。判断特征值 λ 能否出现，可改查 T−λI 是否有非零核。",
        "ref": "第二章 · 线性映射与线性变换 · 第 4 页"
      },
      {
        "topic": "酉变换",
        "q": "U 为 n 阶酉矩阵，x∈ℂⁿ，则 <span class=\"pnorm\">‖Ux‖<sub>2</sub></span>=<span class=\"pnorm\">‖x‖<sub>2</sub></span>。",
        "a": "对",
        "steps": [
          "两边平方。",
          "左边为 xᴴUᴴUx。",
          "代入 UᴴU=I 即得。"
        ],
        "sec": "一 判断题",
        "label": "11",
        "pts": 1.5,
        "page": "2",
        "type": "判断",
        "cat": "酉矩阵与正交矩阵",
        "link": "2-13",
        "summary": "酉矩阵满足 UᴴU=I，保持内积和长度，因而每个特征值的模都等于 1。实数情形将共轭转置改为转置。",
        "ref": "第二章 · 线性映射与线性变换 · 第 13 页"
      },
      {
        "topic": "谱半径",
        "q": "若 A 所有列和都相等，则 ρ(A)=<span class=\"pnorm\">‖A‖<sub>∞</sub></span>。",
        "a": "错",
        "steps": [
          "取 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span></span>，两列和均为 1。",
          "三角阵的谱半径为 1。",
          "最大绝对行和却是 2。"
        ],
        "sec": "一 判断题",
        "label": "12",
        "pts": 1.5,
        "page": "2",
        "type": "判断",
        "cat": "谱半径",
        "link": "4-12",
        "summary": "谱半径等于特征值模的最大值，不超过任何次乘矩阵范数。对矩阵取 k 次幂，谱半径也取 k 次幂。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 12 页"
      },
      {
        "topic": "向量范数比较",
        "q": "对复向量 x，总有 <span class=\"pnorm\">‖x‖<sub>1</sub></span>≤<span class=\"pnorm\">‖x‖<sub>2</sub></span>≤<span class=\"pnorm\">‖x‖<sub>∞</sub></span>。",
        "a": "错",
        "steps": [
          "取 x=(1,1)ᵀ。",
          "三种范数依次为 2,√2,1。",
          "一般正确方向恰好反过来。"
        ],
        "sec": "一 判断题",
        "label": "13",
        "pts": 1.5,
        "page": "2",
        "type": "判断",
        "cat": "向量范数",
        "link": "4-3",
        "summary": "先取各分量的模，1 范数求和，2 范数求平方和再开根，∞ 范数取最大模。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 3 页"
      },
      {
        "topic": "Hermite 特征向量",
        "q": "α₁,…,α₄ 为四阶 AAᴴ 的独立特征向量。α₁ 与其余正交，α₂⊥α₃，α₂、α₃ 均不与 α₄ 正交。则恰有两个互异非负特征值。",
        "a": "错",
        "steps": [
          "不正交能说明特征值相同，正交却不能保证特征值不同。",
          "取 A=I，选 e₁,e₂,e₃,e₂+e₃+e₄。",
          "条件满足，但只有一个根 1。",
          "第四个向量有非零的第 4 分量，所以四向量线性无关。它与 e₂、e₃ 的内积都是 1，与 e₁ 的内积为 0。又 AAᴴ=I，四个向量都对应 1。"
        ],
        "sec": "一 判断题",
        "label": "14",
        "pts": 1.5,
        "page": "2",
        "type": "判断",
        "cat": "正规矩阵与谱定理",
        "link": "7-9",
        "summary": "复方阵正规当且仅当它可酉对角化。Hermite 阵特征值全实，正定时严格为正。一般方阵只能保证酉相似到上三角形。",
        "ref": "期末复习考点清单 · 第 9 页"
      },
      {
        "topic": "乘积的谱",
        "q": "A,B 为同阶方阵，则 AB 和 BA 的特征多项式相同。",
        "a": "对",
        "steps": [
          "构造 <math><mrow><mi>M</mi><mo>&#x0003D;</mo><mo>&#x00028;</mo><mtable><mtr><mtd><mi>I</mi></mtd><mtd><mi>t</mi><mi>A</mi></mtd></mtr><mtr><mtd><mi>B</mi></mtd><mtd><mi>I</mi></mtd></mtr></mtable><mo>&#x00029;</mo></mrow></math>，两块单位阵阶数分别取 A 的行数、列数。从第二块行减去 B 倍第一块行，得上三角块阵，故 det M=det(I−tBA)。",
          "从原矩阵的第一块行减去 tA 倍第二块行，得到下三角块阵，故 det M=det(I−tAB)。两次消元都不改变行列式。",
          "用分块消元得 det(I−tAB)=det(I−tBA)。",
          "取 t=1/λ，乘 λⁿ。",
          "两多项式在所有非零 λ 上相同，故恒等。"
        ],
        "sec": "一 判断题",
        "label": "15",
        "pts": 1.5,
        "page": "2",
        "type": "判断",
        "cat": "特征值与秩",
        "link": "2-10",
        "summary": "相似变换保持特征多项式。外积秩至多为 1，AB 和 BA 的非零根按重数一致，若同阶则特征多项式相同。",
        "ref": "第二章 · 线性映射与线性变换 · 第 10 页"
      },
      {
        "topic": "正定与半正定乘积",
        "q": "A Hermite 正定，B Hermite 半正定，则 AB 的特征值全非负。",
        "a": "对",
        "steps": [
          "取 S=A 的正定平方根。",
          "正定性保证 S 可逆，且 Sᴴ=S、A=S²。用 S 做相似变换得 S⁻¹ABS=S⁻¹S²BS=SBS。又 (SBS)ᴴ=SᴴBᴴSᴴ=SBS。",
          "S⁻¹ABS=SBS。",
          "其二次型为 (Sx)ᴴB(Sx)≥0，故与其相似的 AB 根非负。"
        ],
        "sec": "一 判断题",
        "label": "16",
        "pts": 1.5,
        "page": "2",
        "type": "判断",
        "cat": "正规矩阵与谱定理",
        "link": "1-9",
        "summary": "正定 Hermite 矩阵的特征值全为正。对其酉对角化后，把对角元逐个取正平方根再变换回去，即得唯一正定平方根。",
        "ref": "第一章 · 线性空间与内积空间 · 第 9 页"
      },
      {
        "topic": "同时三角化",
        "q": "AB=BA，若 A,B 的根分别列为 λ₁,…,λₙ 和 μ₁,…,μₙ，则 A+B 的根必按给定顺序为 λⱼ+μⱼ。",
        "a": "错",
        "steps": [
          "取 A=diag(1,2)，B=diag(2,1)，两根表都可列成 1,2。",
          "直接按此顺序相加得 2,4，实际为 3,3。",
          "若允许重新配对，则同时三角化保证存在正确配对。"
        ],
        "sec": "一 判断题",
        "label": "17",
        "pts": 1.5,
        "page": "2",
        "type": "判断",
        "cat": "特征值与秩",
        "link": "2-10",
        "summary": "相似变换保持特征多项式。外积秩至多为 1，AB 和 BA 的非零根按重数一致，若同阶则特征多项式相同。",
        "ref": "第二章 · 线性映射与线性变换 · 第 10 页"
      },
      {
        "topic": "迹函数求导",
        "q": "对待定方阵 X，有 d tr(AXB)/dX=AB。",
        "a": "错",
        "steps": [
          "先循环置换为 tr(BAX)。",
          "记 C=BA，则 tr(CX)=∑ₖ∑ₗ Cₖₗxₗₖ。其中只有 l=i、k=j 的一项含 xᵢⱼ，系数正是 Cⱼᵢ。",
          "逐元素对 xᵢⱼ 求导得到 (BA)ⱼᵢ。",
          "按同形梯度约定结果为 (BA)ᵀ，一般不等于 AB。"
        ],
        "sec": "一 判断题",
        "label": "18",
        "pts": 1.5,
        "page": "3",
        "type": "判断",
        "cat": "矩阵求导",
        "link": "7-15",
        "summary": "逐元素求导时先明确自变量是标量还是矩阵。对矩阵变量可先把迹展开到各元素，再按约定排列偏导数。",
        "ref": "期末复习考点清单 · 第 15 页"
      },
      {
        "topic": "极分解",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>i</span><span>1</span><span>0</span><span>i</span><span>i</span><span>1</span></span>，x∈ℂ³。<br>判断：A 可唯一分解为酉矩阵与正定 Hermite 矩阵的乘积。",
        "a": "对",
        "steps": [
          "下三角对角元均为 1，所以可逆。",
          "正定因子 H=(AᴴA)¹ᐟ² 唯一。",
          "令 U=AH⁻¹ 验算 UᴴU=I。"
        ],
        "sec": "一 判断题",
        "label": "19",
        "pts": 1.5,
        "page": "3",
        "type": "判断",
        "cat": "奇异值分解",
        "link": "7-10",
        "summary": "可逆实矩阵 A 令 H=(AᵀA)¹ᐟ²，则 H 正定，Q=AH⁻¹ 满足 QᵀQ=I，所以 A=QH。",
        "ref": "期末复习考点清单 · 第 10 页"
      },
      {
        "topic": "行空间投影",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>i</span><span>1</span><span>0</span><span>i</span><span>i</span><span>1</span></span>，x∈ℂ³。<br>判断：x 在 R(Aᴴ) 上的正交投影是 A⁺Ax。",
        "a": "对",
        "steps": [
          "A⁺A 自伴且幂等。",
          "其像为 R(Aᴴ)。",
          "本题 A 可逆，该投影就是 I。"
        ],
        "sec": "一 判断题",
        "label": "20",
        "pts": 1.5,
        "page": "3",
        "type": "判断",
        "cat": "投影与幂等矩阵",
        "link": "3-22",
        "summary": "P²=P 表示沿核投影到像。若再有 Pᴴ=P，就是正交投影。特征值仅有 0、1，故秩等于迹。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 22 页"
      },
      {
        "topic": "转置与盖尔圆",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>i</span><span>1</span><span>0</span><span>i</span><span>i</span><span>1</span></span>，x∈ℂ³。<br>判断：用 Aᵀ 的盖尔圆能改进直接使用 A 的估计。",
        "a": "错",
        "steps": [
          "A 三行对角元都是 1，半径依次为 0+0=0、|i|+0=1、|i|+|i|=2。三盘同心，并集等于最大的闭盘 |z−1|≤2。",
          "Aᵀ 的行半径等于 A 的列半径，依次为 2、1、0。圆心仍全部是 1，所以三个盘只是顺序反过来。<figure class=\"discs\"><figcaption>转置前后重合 · 半径为零的盘退化为圆心</figcaption><svg viewBox=\"0 0 610 628\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　1，半径 0。D₂　1，半径 1。D₃　1，半径 2\"><rect width=\"610\" height=\"628\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−1</text><path d=\"M106.75 17 V603\" stroke=\"#dae6eb\"/><text x=\"106.75\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−0.5</text><path d=\"M170.5 17 V603\" stroke=\"#dae6eb\"/><text x=\"170.5\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M234.25 17 V603\" stroke=\"#dae6eb\"/><text x=\"234.25\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0.5</text><path d=\"M298.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"298.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1</text><path d=\"M361.75 17 V603\" stroke=\"#dae6eb\"/><text x=\"361.75\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1.5</text><path d=\"M425.5 17 V603\" stroke=\"#dae6eb\"/><text x=\"425.5\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M489.25 17 V603\" stroke=\"#dae6eb\"/><text x=\"489.25\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2.5</text><path d=\"M553.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M32 569.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"575.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 505.25 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"511.25\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1.5</text><path d=\"M32 441.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"447.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1</text><path d=\"M32 377.75 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"383.75\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−0.5</text><path d=\"M32 314.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"320.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 250.25 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"256.25\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0.5</text><path d=\"M32 186.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"192.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1</text><path d=\"M32 122.75 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"128.75\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1.5</text><path d=\"M32 59.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"65.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M31 314.0 H589 l-9 -4 m9 4 l-9 4 M170.5 603 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"304.0\">Re</text><text x=\"179.5\" y=\"22\">Im</text></g><circle cx=\"298.0\" cy=\"314.0\" r=\"255.0\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"298.0\" cy=\"314.0\" r=\"4\" fill=\"#a44c10\"/><circle cx=\"298.0\" cy=\"314.0\" r=\"127.5\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"298.0\" cy=\"314.0\" r=\"4\" fill=\"#365ec0\"/><circle cx=\"298.0\" cy=\"314.0\" r=\"0.0\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"298.0\" cy=\"314.0\" r=\"4\" fill=\"#006d66\"/><g class=\"eigmarks\"><path d=\"M292.0 308.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M292.0 308.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M292.0 308.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　1，半径 0</span><span style=\"color:#365ec0\">D₂　1，半径 1</span><span style=\"color:#a44c10\">D₃　1，半径 2</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 1，1，1。这些近似值仅用于核对图形。</p></details></figure>",
          "两组覆盖区域相同，取交集也不会缩小范围。因此“转置能改进估计”的说法错误。"
        ],
        "sec": "一 判断题",
        "label": "21",
        "pts": 1.5,
        "page": "3",
        "type": "判断",
        "cat": "盖尔圆盘",
        "link": "4-14",
        "summary": "转置后用原来的列计算半径。要比较覆盖区域，需比较两组圆盘的并集。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 14 页",
        "more": [
          "4-15"
        ]
      },
      {
        "topic": "谱范数定义",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>i</span><span>1</span><span>0</span><span>i</span><span>i</span><span>1</span></span>，x∈ℂ³。<br>判断：定义 ‖x‖=√(xᴴx)，则在 ‖x‖=1 的向量上 max ‖Ax‖=<span class=\"pnorm\">‖A‖<sub>2</sub></span>。",
        "a": "对",
        "steps": [
          "这是从属 2 范数定义。",
          "用 SVD 将 x 写在右奇异向量基下，像的长度不超过最大奇异值。",
          "取对应的单位右奇异向量达到等号。",
          "令 y=Vᴴx，酉性给出 ∑∣yⱼ∣²=1。于是 <span class=\"pnorm\">‖Ax‖<sub>2</sub></span>²=∑σⱼ²∣yⱼ∣²≤σ₁²。取 y=e₁，即 x=Ve₁，左边为 σ₁²，故最大值为 σ₁。"
        ],
        "sec": "一 判断题",
        "label": "22",
        "pts": 1.5,
        "page": "3",
        "type": "判断",
        "cat": "相容范数",
        "link": "7-12",
        "summary": "相容性给出 ‖Ax‖≤‖A‖‖x‖，从属范数是单位向量上 ‖Ax‖ 的最大值。矩阵范数还须满足次乘性。",
        "ref": "期末复习考点清单 · 第 12 页"
      },
      {
        "topic": "矩阵幂空间与级数",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>-1</span><span>0</span><span>0</span><span>1/2</span><span>-1</span><span>0</span><span>1/2</span><span>1/2</span><span>-1</span></span>，S 为所有从 k=−1 开始的实系数 ∑cₖAᵏ 的收敛和。证明 S 为实线性空间，求维数，判断 ∑ₖ₌₋₁^∞ Aᵏ/(k+2) 敛散性。",
        "a": "S=span{I,N,N²}，N=A+I，维数 3。所问级数发散。",
        "steps": [
          "N³=0，N² 的 (3,1) 元为 1/4，三者线性无关。",
          "设 aI+bN+cN²=0。先看对角元得 a=0，再看第 (2,1) 元得 b/2=0，最后第 (3,1) 元给 c/4=0。故这三者独立。",
          "A=−(I−N)，且 (I−N)(I+N+N²)=I。对 k≥0，用二项式展开得 Aᵏ=(−1)ᵏ[I−kN+k(k−1)N²/2]。",
          "A⁻¹=−I−N−N²，故有限和均在该闭子空间内，反向可由 I,A,A² 生成。",
          "两个收敛级数逐项线性组合仍收敛，且和为对应的线性组合。又 N=A+I、N²=A²+2A+I，故上述三维空间的每个元素都是有限和，S 正好等于它。",
          "Aᵏ 的 (2,1) 元为 k(−1)ᵏ⁻¹/2，除以 k+2 后不趋零。",
          "具体地，第 (2,1) 元的绝对值为 k/[2(k+2)]，趋于 1/2。级数收敛必须通项趋零，故即使对角元上的交错级数收敛，整个矩阵级数依旧发散。"
        ],
        "sec": "解答题",
        "label": "二",
        "pts": 9,
        "page": "3",
        "type": "解答",
        "cat": "矩阵幂与级数",
        "link": "6-8",
        "summary": "几何级数收敛等价于 ρ(A)<1。一般幂级数在收敛圆边界要考虑 Jordan 块带来的多项式因子，先检查通项。",
        "ref": "历年卷分析 · 第 8 页"
      },
      {
        "topic": "矩阵空间的线性变换",
        "q": "f(X)=tr(X)<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>3</span><span>2</span><span>4</span></span>。证明线性，在基 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>0</span></span>、<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span></span>、<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>1</span><span>0</span></span>、<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>1</span><span>1</span></span> 下求矩阵与核。",
        "a": "表示矩阵为列 (−2,1,−2,4)ᵀ 乘行 (1,1,1,2)，核为全部零迹矩阵。",
        "steps": [
          "迹满足线性，因此 f 线性。",
          "令 M=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>3</span><span>2</span><span>4</span></span>。逐式有 f(sX+tY)=[s tr X+t tr Y]M=sf(X)+tf(Y)。求 M 在给定基下的坐标 c，则 c₄=4，c₃+c₄=2，c₂+c₃+c₄=3，c₁+c₂+c₃+c₄=1。",
          "把固定矩阵从右下到左上逐项作差得到坐标 (−2,1,−2,4)ᵀ。",
          "各基的迹给出各列的倍数。",
          "固定矩阵非零，故核为 tr X=0 的三维空间。",
          "故所求表示矩阵为 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>−2</span><span>−2</span><span>−2</span><span>−4</span><span>1</span><span>1</span><span>1</span><span>2</span><span>−2</span><span>−2</span><span>−2</span><span>−4</span><span>4</span><span>4</span><span>4</span><span>8</span></span>，秩为 1。",
          "由 tr X=0 得 X=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>s</span><span>t</span><span>u</span><span>−s</span></span>，其中 s,t,u 独立任取。故核的一组基为 E₁₁−E₂₂、E₁₂、E₂₁，维数为 3。"
        ],
        "sec": "解答题",
        "label": "三",
        "pts": 12,
        "page": "3",
        "type": "解答",
        "cat": "坐标与换基",
        "link": "6-3",
        "summary": "把新基在旧基下的坐标按列排成 P。变换矩阵从旧基换到新基用 P⁻¹AP，像向量也必须换到同一组基下。",
        "ref": "历年卷分析 · 第 3 页"
      },
      {
        "topic": "广义逆与实矩阵多项式",
        "q": "① 对实 m×n 阵 A 求 AXA=A，XAX=X 的通解。② A 为 n 阶下三角阵，第 i 行前 i 项为 1,…,i。证明存在实 X 使 I+X+…+X²⁰²³=A。",
        "a": "① 若 A=PJQ，J 为矩形标准形，则 X=Q⁻¹<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>I</span><span>U</span><span>V</span><span>VU</span></span> P⁻¹，U,V 任意相容实块。② 存在。",
        "steps": [
          "取可逆 P,Q 使 J 仅左上 r 阶块为 I。",
          "将两式左右分别消去 P、Q，得 JYJ=J、YJY=Y。设 Y=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>S</span><span>U</span><span>V</span><span>W</span></span>。由 JYJ 的左上块为 S，知 S=Iᵣ。",
          "代入得 YJY=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>I</span><span>U</span><span>V</span><span>VU</span></span>，所以 W=VU，U、V 没有其他约束。反代 X=Q⁻¹YP⁻¹ 后两式同时成立，故没有漏解。",
          "令 Y=QXP，JYJ=J 固定左上块，YJY=Y 固定右下块为 VU。",
          "第二问中 A 有 n 个互异实根 1,…,n，可实对角化。",
          "标量多项式 1+x+…+x²⁰²³ 在非负半轴连续增至无穷。",
          "逐个取原像后沿同一基还原 X。",
          "具体写成 A=S diag(1,…,n) S⁻¹。设 g(x)=1+x+⋯+x²⁰²³，g(0)=1 且 g(x) 在 [0,+∞) 严格递增并趋于无穷，所以能对每个 j 找到 tⱼ≥0 使 g(tⱼ)=j。",
          "取 X=S diag(t₁,…,tₙ) S⁻¹。逐次乘方时中间的 S⁻¹S 消去，故 g(X)=S diag(g(t₁),…,g(tₙ)) S⁻¹=A。"
        ],
        "sec": "解答题",
        "label": "四",
        "pts": 6,
        "page": "3",
        "type": "解答",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "Jordan 形与复平方根",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>2</span><span>-6</span><span>1</span><span>0</span><span>-3</span><span>1</span><span>1</span><span>-4</span></span>。求 J、使 P⁻¹AP=Jᵀ 的 P，及 √(sin A)。",
        "a": "J=diag(J₂(−1),−1)，P=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>2</span><span>-1</span><span>0</span><span>1</span><span>1</span><span>0</span><span>1</span><span>0</span></span>。令 c=i√(sin 1)，一种复平方根为 cI+cos 1 (A+I)/(2c)。",
        "steps": [
          "把唯一可能的特征值 -1 从对角线上减去。N=A+I=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>2</span><span>−6</span><span>1</span><span>1</span><span>−3</span><span>1</span><span>1</span><span>−3</span></span>。可写成列向量 u=(2,1,1)ᵀ 与行向量 vᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>−3</span></span> 的乘积。",
          "vᵀu=(1)×(2)+(1)×(1)+(−3)×(1)=0，因此 N²=u(vᵀu)vᵀ=0。又因 u、v 非零，rank N=1。",
          "N=A+I 秩为 1 且 N²=0，因此有一个二阶和一个一阶块。",
          "P 的列满足 Np₁=p₂，Np₂=Np₃=0。",
          "构造转置 Jordan 形要令第一列经 N 作用后等于第二列。取 p₁=e₁，p₂=Np₁=(2,1,1)ᵀ，再解 2x+2y−6z=0，取与 p₂ 独立的 p₃=(−1,1,0)ᵀ。",
          "于是 P=(p₁,p₂,p₃) 的行列式为 −1。由 AP=PJᵀ，得到 P⁻¹AP=Jᵀ。",
          "sin A=−sin 1 I+cos 1 N，设根为 cI+dN，比较系数得 c²=−sin 1，2cd=cos 1。",
          "原题未指定复平方根分支。",
          "取 d=cos 1/(2c)。验算 (cI+dN)²=c²I+2cdN+d²N²=−sin 1 I+cos 1 N=sin A。这里 sin 1&gt;0，故 c 非零，可作除法。"
        ],
        "sec": "解答题",
        "label": "五",
        "pts": 10,
        "page": "3",
        "type": "解答",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页",
        "more": [
          "3-30"
        ]
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "project22",
    "title": "2022 秋 · 大作业 A（补充）",
    "src": "V",
    "note": "按卷面年份。原文仅标判断 20 分，其他各题按 1 分自评，非正式总分。",
    "items": [
      {
        "topic": "Gram 阵的秩",
        "q": "rank(AᴴA)=rank(AAᴴ)=rank(A)。",
        "a": "对",
        "steps": [
          "xᴴAᴴAx=‖Ax‖²，所以 AᴴA 与 A 同核同秩。",
          "对 Aᴴ 再用一次。",
          "共轭转置不改变秩。"
        ],
        "sec": "一 判断题",
        "label": "1",
        "pts": 1,
        "page": "65",
        "type": "判断",
        "cat": "像与核",
        "link": "4-28",
        "summary": "AᴴA 与 A 的零空间相同，秩也相同。A 列满秩时，AᴴA 正定可逆。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 28 页"
      },
      {
        "topic": "谱半径",
        "q": "方阵 A 的特征根 λ 和谱半径 ρ(A) 满足 ｜λ｜≤ρ(A)≤<span class=\"pnorm\">‖A‖<sub>1</sub></span>。",
        "a": "对",
        "steps": [
          "谱半径是最大特征值模。",
          "取特征向量 x，得 ｜λ｜<span class=\"pnorm\">‖x‖<sub>1</sub></span>=<span class=\"pnorm\">‖Ax‖<sub>1</sub></span>≤<span class=\"pnorm\">‖A‖<sub>1</sub></span><span class=\"pnorm\">‖x‖<sub>1</sub></span>。",
          "约去非零范数再取最大值。"
        ],
        "sec": "一 判断题",
        "label": "2",
        "pts": 1,
        "page": "65",
        "type": "判断",
        "cat": "谱半径",
        "link": "4-12",
        "summary": "谱半径等于特征值模的最大值，不超过任何次乘矩阵范数。对矩阵取 k 次幂，谱半径也取 k 次幂。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 12 页"
      },
      {
        "topic": "Frobenius 范数",
        "q": "tr(AᴴA)=tr(AAᴴ)=∑ᵢⱼ｜aᵢⱼ｜²。",
        "a": "对",
        "steps": [
          "前者将各列模平方相加。",
          "后者将各行模平方相加。",
          "两者都遍历全部元素一次。"
        ],
        "sec": "一 判断题",
        "label": "3",
        "pts": 1,
        "page": "65",
        "type": "判断",
        "cat": "范数与奇异值",
        "link": "7-12",
        "summary": "矩阵 1 范数取最大绝对列和，∞ 范数取最大绝对行和。2 范数取最大奇异值，F 范数取奇异值平方和的平方根。",
        "ref": "期末复习考点清单 · 第 12 页"
      },
      {
        "topic": "秩一伪逆",
        "q": "rank(A)=1，则 A⁺=Aᴴ/tr(AᴴA)=Aᴴ/∑｜aᵢⱼ｜²。",
        "a": "对",
        "steps": [
          "设 A=σuvᴴ 为简化 SVD。",
          "迹等于 σ²。",
          "Aᴴ 除以 σ² 即 vuᴴ/σ。"
        ],
        "sec": "一 判断题",
        "label": "4",
        "pts": 1,
        "page": "65",
        "type": "判断",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "乘积的非零谱",
        "q": "A 为 n×p，B 为 p×n，则 AB、BA 非零特征根相同。",
        "a": "对",
        "steps": [
          "构造 <math><mrow><mi>M</mi><mo>&#x0003D;</mo><mo>&#x00028;</mo><mtable><mtr><mtd><mi>I</mi></mtd><mtd><mi>t</mi><mi>A</mi></mtd></mtr><mtr><mtd><mi>B</mi></mtd><mtd><mi>I</mi></mtd></mtr></mtable><mo>&#x00029;</mo></mrow></math>，两块单位阵阶数分别取 A 的行数、列数。从第二块行减去 B 倍第一块行，得上三角块阵，故 det M=det(I−tBA)。",
          "从原矩阵的第一块行减去 tA 倍第二块行，得到下三角块阵，故 det M=det(I−tAB)。两次消元都不改变行列式。",
          "由 det(I−tAB)=det(I−tBA)。",
          "取非零特征值的倒数为 t。",
          "两式同根且重数相同，阶数差只影响零根。"
        ],
        "sec": "一 判断题",
        "label": "5",
        "pts": 1,
        "page": "65",
        "type": "判断",
        "cat": "特征值与秩",
        "link": "2-10",
        "summary": "相似变换保持特征多项式。外积秩至多为 1，AB 和 BA 的非零根按重数一致，若同阶则特征多项式相同。",
        "ref": "第二章 · 线性映射与线性变换 · 第 10 页"
      },
      {
        "topic": "分块伪逆",
        "q": "若 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>A₁</span><span>A₂</span><span>0</span></span>，则 A⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>A₁⁺</span><span>A₂⁺</span><span>0</span></span>。",
        "a": "错",
        "steps": [
          "逆向映射要交换两个块的位置。",
          "正确的右上块为 A₂⁺，左下为 A₁⁺。",
          "取 A₁=1,A₂=2 即可验算。",
          "此时 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>1</span><span>2</span><span>0</span></span> 可逆，A⁺=A⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>1/2</span><span>1</span><span>0</span></span>。若照题给顺序放置，得到 X=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>1</span><span>1/2</span><span>0</span></span>，则 AX=diag(1/2,2)≠I。"
        ],
        "sec": "一 判断题",
        "label": "6",
        "pts": 1,
        "page": "65",
        "type": "判断",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "单侧逆",
        "q": "B 列满秩，C 行满秩，则 B⁺=(BᴴB)⁻¹Bᴴ 且 C⁺=Cᴴ(CCᴴ)⁻¹。",
        "a": "对",
        "steps": [
          "两个 Gram 阵均可逆。",
          "前式给左逆，后式给右逆。",
          "另一方向相乘均为正交投影，符合四个条件。",
          "以 B 为例，x≠0 时 xᴴBᴴBx=<span class=\"pnorm\">‖Bx‖<sub>2</sub></span>²&gt;0。令 L=(BᴴB)⁻¹Bᴴ，则 LB=I、BL=B(BᴴB)⁻¹Bᴴ 自伴，BLB=B、LBL=L。故 L=B⁺。对 Cᴴ 使用同一结论再取共轭转置，得 C⁺=Cᴴ(CCᴴ)⁻¹。"
        ],
        "sec": "一 判断题",
        "label": "7",
        "pts": 1,
        "page": "65",
        "type": "判断",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "满秩分解",
        "q": "若 A=BC 为满秩分解，则 A⁺=C⁺B⁺。",
        "a": "对",
        "steps": [
          "令 X=C⁺B⁺。",
          "由 CC⁺=B⁺B=I 得 AX=BB⁺，XA=C⁺C。",
          "两者自伴且 AXA=A、XAX=X，故 X=A⁺。"
        ],
        "sec": "一 判断题",
        "label": "8",
        "pts": 1,
        "page": "65",
        "type": "判断",
        "cat": "广义逆与满秩分解",
        "link": "3-5",
        "summary": "先在原矩阵中选取 r 个线性无关列作为 B。再把每一列在这些基向量下的坐标依次排成 C，验算 BC=A。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 5 页"
      },
      {
        "topic": "QR 与伪逆",
        "q": "A=QR，QᴴQ=I，R 为可逆上三角阵，则 A⁺=R⁻¹Qᴴ。",
        "a": "对",
        "steps": [
          "Q 列满秩，R 行满秩。",
          "因此可用满秩分解逆序公式。",
          "Q⁺=Qᴴ、R⁺=R⁻¹。",
          "直接令 X=R⁻¹Qᴴ，则 XA=R⁻¹QᴴQR=I，AX=QRR⁻¹Qᴴ=QQᴴ。二者都自伴，且 AXA=A(XA)=A，XAX=(XA)X=X，故 X=A⁺。"
        ],
        "sec": "一 判断题",
        "label": "9",
        "pts": 1,
        "page": "65",
        "type": "判断",
        "cat": "QR 分解",
        "link": "3-10",
        "summary": "对列做 Gram–Schmidt 正交化。若 Q 列标准正交，则 R=QᴴA，满列秩时 R 的对角元可以取正。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 10 页"
      },
      {
        "topic": "酉矩阵",
        "q": "若 A 酉，则 A⁺=A⁻¹=Aᴴ。",
        "a": "对",
        "steps": [
          "AᴴA=AAᴴ=I。",
          "故逆就是共轭转置。",
          "可逆阵伪逆与逆相同。"
        ],
        "sec": "一 判断题",
        "label": "10",
        "pts": 1,
        "page": "65",
        "type": "判断",
        "cat": "酉矩阵与正交矩阵",
        "link": "2-13",
        "summary": "酉矩阵满足 UᴴU=I，保持内积和长度，因而每个特征值的模都等于 1。实数情形将共轭转置改为转置。",
        "ref": "第二章 · 线性映射与线性变换 · 第 13 页"
      },
      {
        "topic": "半酉矩阵",
        "q": "AᴴA=I，则 A⁺=Aᴴ，A⁺A=I。",
        "a": "对",
        "steps": [
          "A 列满秩。",
          "代入 (AᴴA)⁻¹Aᴴ。",
          "得到共轭转置及左逆等式。"
        ],
        "sec": "一 判断题",
        "label": "11",
        "pts": 1,
        "page": "65",
        "type": "判断",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "半酉矩阵",
        "q": "AAᴴ=I，则 A⁺=Aᴴ，AA⁺=I。",
        "a": "对",
        "steps": [
          "A 行满秩。",
          "代入 Aᴴ(AAᴴ)⁻¹。",
          "得到共轭转置及右逆等式。"
        ],
        "sec": "一 判断题",
        "label": "12",
        "pts": 1,
        "page": "65",
        "type": "判断",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "正规方程",
        "q": "若 x₀=A⁺b，则 AᴴAx₀=Aᴴb 一定成立。",
        "a": "对",
        "steps": [
          "AA⁺ 为到列空间的正交投影。",
          "残差 b−AA⁺b 与所有列正交。",
          "左乘 Aᴴ 得零，移项即证。"
        ],
        "sec": "一 判断题",
        "label": "13",
        "pts": 1,
        "page": "65",
        "type": "判断",
        "cat": "像与核",
        "link": "4-28",
        "summary": "AᴴA 与 A 的零空间相同，秩也相同。A 列满秩时，AᴴA 正定可逆。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 28 页"
      },
      {
        "topic": "张量积",
        "q": "任意矩阵满足 (A⊗B)ᴴ=Aᴴ⊗Bᴴ，(A⊗B)⁺=A⁺⊗B⁺。",
        "a": "对",
        "steps": [
          "分块取共轭转置得第一式。",
          "令 X=A⁺⊗B⁺。",
          "按混合乘法公式逐因子验证四个 Penrose 方程。",
          "令 M=A⊗B，X=A⁺⊗B⁺。由混合乘法法则，MX=(AA⁺)⊗(BB⁺)，XM=(A⁺A)⊗(B⁺B)。各因子均自伴，故 (MX)ᴴ=MX，(XM)ᴴ=XM。",
          "另两式为 MXM=(AA⁺A)⊗(BB⁺B)=M，XMX=(A⁺AA⁺)⊗(B⁺BB⁺)=X。由四个 Penrose 方程的唯一性，M⁺=X。"
        ],
        "review": 2,
        "sec": "一 判断题",
        "label": "14",
        "pts": 1,
        "page": "65",
        "type": "判断",
        "cat": "张量积",
        "link": "2-10",
        "summary": "把 A⊗B 看成第 (i,j) 块为 aᵢⱼB 的矩阵。三角化后，特征值按两组根两两相乘。讲义页用于复习分块行列式，张量积另作推导。",
        "ref": "第二章 · 线性映射与线性变换 · 第 10 页"
      },
      {
        "topic": "Hermite 矩阵",
        "q": "n 阶 Hermite 矩阵 A 的特征根全为实数。",
        "a": "对",
        "steps": [
          "设 Ax=λx，x≠0。",
          "xᴴAx 的共轭为 xᴴAᴴx=xᴴAx。",
          "于是 λ=xᴴAx/(xᴴx) 为实数。"
        ],
        "sec": "一 判断题",
        "label": "15",
        "pts": 1,
        "page": "65",
        "type": "判断",
        "cat": "正规矩阵与谱定理",
        "link": "7-9",
        "summary": "复方阵正规当且仅当它可酉对角化。Hermite 阵特征值全实，正定时严格为正。一般方阵只能保证酉相似到上三角形。",
        "ref": "期末复习考点清单 · 第 9 页"
      },
      {
        "topic": "正规矩阵谱定理",
        "q": "若 A 正规，则存在酉 P 使 PᴴAP 为对角阵。",
        "a": "对",
        "steps": [
          "用 Schur 分解得到酉相似上三角阵。",
          "正规性保持，逐个比较行列模平方迫使非对角元为零。",
          "因此可酉对角化。"
        ],
        "sec": "一 判断题",
        "label": "16",
        "pts": 1,
        "page": "65",
        "type": "判断",
        "cat": "正规矩阵与谱定理",
        "link": "7-9",
        "summary": "复方阵正规当且仅当它可酉对角化。Hermite 阵特征值全实，正定时严格为正。一般方阵只能保证酉相似到上三角形。",
        "ref": "期末复习考点清单 · 第 9 页"
      },
      {
        "topic": "正规阵奇异值",
        "q": "正规矩阵的全部奇异值为各特征值的模。",
        "a": "对",
        "steps": [
          "用酉相似把 A 化为 Λ。",
          "AᴴA 对应 ΛᴴΛ，对角元是根的模平方。",
          "开非负平方根。"
        ],
        "sec": "一 判断题",
        "label": "17",
        "pts": 1,
        "page": "65",
        "type": "判断",
        "cat": "奇异值分解",
        "link": "7-10",
        "summary": "这里采用 A=UΣVᴴ。先对 AᴴA 求单位特征向量 v，再取 σ=√λ、u=Av/σ。只对正奇异值作除法，零空间另补基。",
        "ref": "期末复习考点清单 · 第 10 页"
      },
      {
        "topic": "Schur 定理",
        "q": "复方阵 A 必存在酉矩阵 P 使 PᴴAP 为上三角形。",
        "a": "对",
        "steps": [
          "先取单位特征向量，扩成正交基。",
          "在此基下第一列对角线以下全为零。",
          "对右下块重复构造，归纳得证。",
          "归纳步骤中若 U 第一列为 q，Aq=λq，则 UᴴAU=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>λ</span><span>b</span><span>0</span><span>C</span></span>。取 W 使 WᴴCW 上三角，令 P=U diag(1,W)。此时 PᴴAP=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>λ</span><span>bW</span><span>0</span><span>WᴴCW</span></span> 仍是上三角阵，且 P 酉。一阶时结论显然。"
        ],
        "sec": "一 判断题",
        "label": "18",
        "pts": 1,
        "page": "65",
        "type": "判断",
        "cat": "正规矩阵与谱定理",
        "link": "7-9",
        "summary": "复方阵正规当且仅当它可酉对角化。Hermite 阵特征值全实，正定时严格为正。一般方阵只能保证酉相似到上三角形。",
        "ref": "期末复习考点清单 · 第 9 页"
      },
      {
        "topic": "正规方程",
        "q": "若 Ax=b 无解，则 AᴴAx=Aᴴb 也无解。",
        "a": "错",
        "steps": [
          "取 A=0，b 非零。",
          "原式无解，但正规方程化成 0=0。",
          "一般 A⁺b 总是正规方程的解。"
        ],
        "sec": "一 判断题",
        "label": "19",
        "pts": 1,
        "page": "66",
        "type": "判断",
        "cat": "像与核",
        "link": "4-28",
        "summary": "AᴴA 与 A 的零空间相同，秩也相同。A 列满秩时，AᴴA 正定可逆。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 28 页"
      },
      {
        "topic": "单位阵范数",
        "q": "对某种矩阵范数，可能有 ‖I‖&lt;1。",
        "a": "错",
        "steps": [
          "I²=I。",
          "由次乘性 ‖I‖≤‖I‖²。",
          "除以正数 ‖I‖ 得 ‖I‖≥1。"
        ],
        "sec": "一 判断题",
        "label": "20",
        "pts": 1,
        "page": "66",
        "type": "判断",
        "cat": "相容范数",
        "link": "7-12",
        "summary": "相容性给出 ‖Ax‖≤‖A‖‖x‖，从属范数是单位向量上 ‖Ax‖ 的最大值。矩阵范数还须满足次乘性。",
        "ref": "期末复习考点清单 · 第 12 页"
      },
      {
        "topic": "张量积的谱",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3</span><span>1</span><span>2</span><span>2</span></span>，B=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>a</span><span>1</span><span>0</span><span>b</span></span>，求 A⊗B 的全部特征根。",
        "a": "a,b,4a,4b",
        "steps": [
          "A 的特征式为 (λ−1)(λ−4)。",
          "B 的根为 a,b。",
          "两组根两两相乘，计入重数。",
          "det(λI−A)=(λ−3)(λ−2)−2=(λ−1)(λ−4)。取可逆 P 使 P⁻¹AP=diag(1,4)。",
          "以 P⊗I 作相似变换，A⊗B 化为 diag(B,4B)。两个块均为上三角，故四个根依次为 a,b,4a,4b。"
        ],
        "review": 2,
        "sec": "二 化简与计算",
        "label": "1",
        "pts": 1,
        "page": "66",
        "type": "解答",
        "cat": "张量积",
        "link": "2-10",
        "summary": "把 A⊗B 看成第 (i,j) 块为 aᵢⱼB 的矩阵。三角化后，特征值按两组根两两相乘。讲义页用于复习分块行列式，张量积另作推导。",
        "ref": "第二章 · 线性映射与线性变换 · 第 10 页"
      },
      {
        "topic": "幂等阵指数",
        "q": "若 A²=A，化简 exp(tA)。",
        "a": "I+(eᵗ−1)A",
        "steps": [
          "由 A²=A，若 Aᵏ=A，则 Aᵏ⁺¹=A²=A。归纳得 k≥1 时 Aᵏ=A。",
          "代入定义 exp(tA)=I+tA+t²A²/2!+⋯，保留常数项 I，其余项合并为 (t+t²/2!+⋯)A。",
          "括号内的级数等于 eᵗ−1，所以 exp(tA)=I+(eᵗ−1)A。在 t=0 时得到 I，符合初值。"
        ],
        "sec": "二 化简与计算",
        "label": "2",
        "pts": 1,
        "page": "66",
        "type": "解答",
        "cat": "投影与幂等矩阵",
        "link": "3-22",
        "summary": "P²=P 表示沿核投影到像。若再有 Pᴴ=P，就是正交投影。特征值仅有 0、1，故秩等于迹。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 22 页"
      },
      {
        "topic": "QR 分解",
        "q": "若 A=QR 且 QᴴQ=I，求 QᴴA。",
        "a": "R",
        "steps": [
          "将 A=QR 的两边同左乘 Qᴴ，得到 QᴴA=Qᴴ(QR)。",
          "利用结合律 Qᴴ(QR)=(QᴴQ)R。此处恰好出现已知的列正交条件。",
          "代入 QᴴQ=I，得 QᴴA=IR=R。即使 Q 是长方形也成立。"
        ],
        "sec": "二 化简与计算",
        "label": "3",
        "pts": 1,
        "page": "66",
        "type": "解答",
        "cat": "QR 分解",
        "link": "3-10",
        "summary": "对列做 Gram–Schmidt 正交化。若 Q 列标准正交，则 R=QᴴA，满列秩时 R 的对角元可以取正。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 10 页"
      },
      {
        "topic": "复矩阵 QR",
        "q": "求 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>2i</span><span>i</span><span>1</span></span> 的 QR 分解。",
        "a": "Q=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>i</span><span>i</span><span>1</span></span> /√2，R=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>i</span><span>0</span><span>3</span></span> /√2。",
        "steps": [
          "两列 a₁=(1,i)ᵀ，a₂=(2i,1)ᵀ。首列模长 √2，得 q₁=(1,i)ᵀ/√2。复数内积必须对 q₁ 取共轭转置。",
          "投影系数 r₁₂=q₁ᴴa₂=(2i−i)/√2=i/√2。减去投影后 v₂=(2i,1)ᵀ−(i,−1)ᵀ/2=(3i,3)ᵀ/2。",
          "r₂₂=<span class=\"pnorm\">‖v₂‖<sub>2</sub></span>=√(9/4+9/4)=3/√2。单位化得 q₂=(i,1)ᵀ/√2，且 q₁ᴴq₂=(i−i)/2=0。",
          "把两列和投影系数分别排成 Q=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>i</span><span>i</span><span>1</span></span> /√2、R=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>i</span><span>0</span><span>3</span></span> /√2。相乘得 QR=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>4i</span><span>2i</span><span>2</span></span> /2=A，符合要求。"
        ],
        "sec": "二 化简与计算",
        "label": "4",
        "pts": 1,
        "page": "66",
        "type": "解答",
        "cat": "QR 分解",
        "link": "3-10",
        "summary": "对列做 Gram–Schmidt 正交化。若 Q 列标准正交，则 R=QᴴA，满列秩时 R 的对角元可以取正。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 10 页"
      },
      {
        "topic": "盖尔圆与行列式",
        "q": "A 的对角元为 2,4,6,9，除 a₁₂=1/2 外，其余非对角元为 1/4。估计谱半径，证 det A≥(13/4)(21/4)(33/4)，判断能否对角化。",
        "a": "按原图首行后两项为 1/4，首行半径 1。33/4≤ρ(A)≤39/4，可对角化。",
        "steps": [
          "对角元为 2、4、6、9。首行半径 1/2+1/4+1/4=1，其余三行半径都是 3/4。",
          "相邻圆心距为 2、2、3，分别大于 7/4、3/2、3/2。四盘两两分离，每盘一根。实矩阵的非实根成共轭对，会同时落在同一个盘中，所以这里四根都是实数。<figure class=\"discs\"><figcaption>四个正实根 · 最右一盘给出谱半径的界</figcaption><svg viewBox=\"0 0 610 223\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　2，半径 1。D₂　4，半径 0.75。D₃　6，半径 0.75。D₄　9，半径 0.75\"><rect width=\"610\" height=\"223\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V198\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"217\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M95.31 17 V198\" stroke=\"#dae6eb\"/><text x=\"95.31\" y=\"217\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1</text><path d=\"M147.62 17 V198\" stroke=\"#dae6eb\"/><text x=\"147.62\" y=\"217\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M199.92 17 V198\" stroke=\"#dae6eb\"/><text x=\"199.92\" y=\"217\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M252.23 17 V198\" stroke=\"#dae6eb\"/><text x=\"252.23\" y=\"217\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M304.54 17 V198\" stroke=\"#dae6eb\"/><text x=\"304.54\" y=\"217\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">5</text><path d=\"M356.85 17 V198\" stroke=\"#dae6eb\"/><text x=\"356.85\" y=\"217\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M409.15 17 V198\" stroke=\"#dae6eb\"/><text x=\"409.15\" y=\"217\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">7</text><path d=\"M461.46 17 V198\" stroke=\"#dae6eb\"/><text x=\"461.46\" y=\"217\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M513.77 17 V198\" stroke=\"#dae6eb\"/><text x=\"513.77\" y=\"217\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">9</text><path d=\"M566.08 17 V198\" stroke=\"#dae6eb\"/><text x=\"566.08\" y=\"217\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">10</text><path d=\"M32 163.81 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"169.81\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1</text><path d=\"M32 111.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"117.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 59.19 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"65.19\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1</text><path d=\"M31 111.5 H589 l-9 -4 m9 4 l-9 4 M43.0 198 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"101.5\">Re</text><text x=\"52.0\" y=\"22\">Im</text></g><circle cx=\"147.62\" cy=\"111.5\" r=\"52.31\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"147.62\" cy=\"111.5\" r=\"4\" fill=\"#006d66\"/><text x=\"147.62\" y=\"47.19\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"252.23\" cy=\"111.5\" r=\"39.23\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"252.23\" cy=\"111.5\" r=\"4\" fill=\"#365ec0\"/><text x=\"252.23\" y=\"60.27000000000001\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"356.85\" cy=\"111.5\" r=\"39.23\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"356.85\" cy=\"111.5\" r=\"4\" fill=\"#a44c10\"/><text x=\"356.85\" y=\"60.27000000000001\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"513.77\" cy=\"111.5\" r=\"39.23\" fill=\"#814298\" fill-opacity=\".11\" stroke=\"#814298\" stroke-width=\"2.6\"/><circle cx=\"513.77\" cy=\"111.5\" r=\"4\" fill=\"#814298\"/><text x=\"513.77\" y=\"60.27000000000001\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#814298\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₄</text><g class=\"eigmarks\"><path d=\"M137.65 105.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M246.54 105.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M352.03 105.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M510.24 105.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　2，半径 1</span><span style=\"color:#365ec0\">D₂　4，半径 0.75</span><span style=\"color:#a44c10\">D₃　6，半径 0.75</span><span style=\"color:#814298\">D₄　9，半径 0.75</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 1.924，4.006，6.023，9.047。这些近似值仅用于核对图形。</p></details></figure>",
          "将圆盘投影到实轴。依次得到 [1,3]、[13/4,19/4]、[21/4,27/4]、[33/4,39/4]，每段各含一个正根。",
          "全部根为正，谱半径就是最右边的根，所以 33/4≤ρ(A)≤39/4。行列式等于四根之积，各因子均为正，逐个取下界得 det A≥1·(13/4)(21/4)(33/4)。",
          "四个特征值互异，对应的特征向量线性无关，可取为一组基，所以 A 可对角化。"
        ],
        "sec": "三 估计",
        "label": "1",
        "pts": 1,
        "page": "66",
        "type": "解答",
        "cat": "盖尔圆盘",
        "link": "4-14",
        "summary": "先把每个根限制在互不相交的正实区间，再由最大根和根的乘积得到谱半径、行列式的界。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 14 页",
        "more": [
          "4-15"
        ]
      },
      {
        "topic": "秩一最小二乘",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>2</span><span>4</span><span>2</span><span>2</span><span>4</span><span>1</span><span>1</span><span>2</span></span>，β=(1,1,2)ᵀ，求最优解。",
        "a": "(1,1,2)ᵀ/9",
        "steps": [
          "以下将右端向量 β 记为 b。先对系数矩阵作初等行变换。R₁ ← R₁/(2)，R₂ ← R₂ − 2R₁，R₃ ← R₃ − R₁。行最简形为 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>2</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>，主元在第 1 列，所以 rank A=1。",
          "选原矩阵主元列得到 F=(2,2,1)ᵀ。行最简形的非零行构成 G=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>2</span></span>。G 的各列给出原列在 F 下的坐标，故 A=FG，且 F 列满秩、G 行满秩。",
          "写成 A=uvᵀ，u=(2,2,1)ᵀ，v=(1,1,2)ᵀ。uᵀu=9，vᵀv=6，uᵀb=6。所以 A⁺=vuᵀ/(9×6)=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>2</span><span>1</span><span>2</span><span>2</span><span>1</span><span>4</span><span>4</span><span>2</span></span>/54。",
          "先将 b 投影到列空间。y=F⁺b=2/3，Fy=(4/3,4/3,2/3)ᵀ。它与 b=(1,1,2)ᵀ 不同，故原方程不相容。",
          "最小二乘解满足正规方程 AᵀAx=Aᵀb，即 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>9</span><span>9</span><span>18</span><span>9</span><span>9</span><span>18</span><span>18</span><span>18</span><span>36</span></span> x=(6,6,12)ᵀ。这等价于要求 Ax=Fy，也就是 Gx=y。",
          "求解 Gx=y 时令 x=Gᵀw，这样 x 与 N(G) 正交。代入得 GGᵀw=y，解得 w=1/9。于是 x₀=Gᵀw=A⁺b=(1/9,1/9,2/9)ᵀ。",
          "验算 Ax₀=(4/3,4/3,2/3)ᵀ。残差 b−Ax₀=(−1/3,−1/3,4/3)ᵀ，左乘 Aᵀ 得零，确为最小二乘解。任意其他解都可写成 x₀+h，其中 h∈N(A)=N(G)。于是 <span class=\"pnorm\">‖x₀+h‖<sub>2</sub></span>²=<span class=\"pnorm\">‖x₀‖<sub>2</sub></span>²+<span class=\"pnorm\">‖h‖<sub>2</sub></span>²，故仅 h=0 时范数最小。"
        ],
        "sec": "四 计算",
        "label": "1",
        "pts": 1,
        "page": "66",
        "type": "解答",
        "cat": "最小二乘",
        "link": "6-9",
        "summary": "先看 AA⁺b 是否等于 b。A⁺b 始终满足正规方程，并在所有最小二乘解中长度最小。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "幂等阵指数",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>2</span><span>-1</span><span>-1</span></span>，化简 A²−A，求 exp(tA)。",
        "a": "0，I+(eᵗ−1)A",
        "steps": [
          "相乘得到 A²=A。",
          "归纳得到 Aᵏ=A，k≥1。",
          "指数展开常数项以外合并得结果。",
          "具体计算 A²=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>4−2</span><span>4−2</span><span>−2+1</span><span>−2+1</span></span>=A。于是 exp(tA)=I+(t+t²/2!+⋯)A=I+(eᵗ−1)A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2eᵗ−1</span><span>2eᵗ−2</span><span>1−eᵗ</span><span>2−eᵗ</span></span>。"
        ],
        "sec": "四 计算",
        "label": "2",
        "pts": 1,
        "page": "66",
        "type": "解答",
        "cat": "投影与幂等矩阵",
        "link": "3-22",
        "summary": "P²=P 表示沿核投影到像。若再有 Pᴴ=P，就是正交投影。特征值仅有 0、1，故秩等于迹。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 22 页"
      },
      {
        "topic": "正定平方根",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>13</span><span>12</span><span>12</span><span>13</span></span>，求 Hermite 矩阵 B 使 B²=A。",
        "a": "一种取法 B=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3</span><span>2</span><span>2</span><span>3</span></span>。",
        "steps": [
          "A(1,1)ᵀ=25(1,1)ᵀ，A(1,−1)ᵀ=(1,−1)ᵀ。归一化得正交阵 Q=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>1</span><span>−1</span></span>/√2，所以 A=Q diag(25,1)Qᵀ。",
          "令 B=Q diag(s,t)Qᵀ，则 B²=Q diag(s²,t²)Qᵀ。取 s=5，t=1 就有 B²=A。",
          "乘开得 B=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>s+t</span><span>s−t</span><span>s−t</span><span>s+t</span></span>/2=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3</span><span>2</span><span>2</span><span>3</span></span>。它是实对称阵，且平方的主对角元为 9+4=13，非对角元为 6+6=12。",
          "若求全部 Hermite 解，B 与 B²=A 交换，故保持 A 的两个一维特征空间，只能在这组基下取 s=±5、t=±1。四种选择都成立。"
        ],
        "sec": "五 计算",
        "label": "1",
        "pts": 1,
        "page": "67",
        "type": "解答",
        "cat": "正规矩阵与谱定理",
        "link": "1-9",
        "summary": "正定 Hermite 矩阵的特征值全为正。对其酉对角化后，把对角元逐个取正平方根再变换回去，即得唯一正定平方根。",
        "ref": "第一章 · 线性空间与内积空间 · 第 9 页"
      },
      {
        "topic": "SVD",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>1</span><span>2</span><span>-1</span></span>，求奇异值及奇异值分解。",
        "a": "U=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>1</span><span>-1</span></span> /√2，Σ=diag(2√2,√2)，V=I。",
        "steps": [
          "A 是 2×2 矩阵。选阶数较小的 AᴴA=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>8</span><span>0</span><span>0</span><span>2</span></span>。它的迹为 10，行列式为 16。",
          "因此 det(λI−AᴴA)=λ²−10λ+16。解二次方程得 λ₁=8、λ₂=2。取非负平方根，σ₁=2√2、σ₂=√2，正奇异值共 2 个。",
          "当 λ=8 时，解 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>0</span><span>0</span><span>−6</span></span> z=0，可取 z=(1,0)ᵀ。模长为 1，故 v₁=(1,0)ᵀ/1。",
          "当 λ=2 时，解 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>6</span><span>0</span><span>0</span><span>0</span></span> z=0，可取 z=(0,1)ᵀ。模长为 1，故 v₂=(0,1)ᵀ/1。",
          "由 u₁=Av₁/σ₁，先算 Av₁=(2,2)ᵀ，再除以 2√2 得 (1,1)ᵀ/√2。",
          "由 u₂=Av₂/σ₂，先算 Av₂=(1,−1)ᵀ，再除以 √2 得 (1,−1)ᵀ/√2。",
          "将左奇异向量按编号排成 U 的列，右奇异向量按编号排成 V 的列。取 Σ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2√2</span><span>0</span><span>0</span><span>√2</span></span>。逐列有 AV=UΣ，且 UᴴU=I、VᴴV=I，所以 A=UΣVᴴ。",
          "若只保留正奇异值，取 U、V 各自前 2 列，得简化分解 A=σ₁u₁v₁ᴴ + σ₂u₂v₂ᴴ。零空间的标准正交基可有不同选法。同一对左右奇异向量同时乘相同的单位复数不改变分解。"
        ],
        "sec": "五 计算",
        "label": "2",
        "pts": 1,
        "page": "67",
        "type": "解答",
        "cat": "奇异值分解",
        "link": "7-10",
        "summary": "这里采用 A=UΣVᴴ。先对 AᴴA 求单位特征向量 v，再取 σ=√λ、u=Av/σ。只对正奇异值作除法，零空间另补基。",
        "ref": "期末复习考点清单 · 第 10 页"
      },
      {
        "topic": "实反对称阵",
        "q": "Aᵀ=−A 为实矩阵。判断 A/i 是否 Hermite，证明 A 的根为纯虚数或零，并判断 ｜det(I+A)｜≥1 和 det(I+A)≥1 是否成立。",
        "a": "A/i 是 Hermite，谱全实。两不等式均成立。",
        "steps": [
          "令 H=−iA，则 Hᴴ=iAᵀ=−iA。",
          "A=iH 的根都为实数乘 i。",
          "非零根成共轭对 ±it，给行列式因子 1+t²，零根贡献 1。",
          "故行列式本身就不小于 1。",
          "写非零根为 ±itⱼ（按重数列出，tⱼ&gt;0）。则 det(I+A)=∏ⱼ(1+itⱼ)(1−itⱼ)=∏ⱼ(1+tⱼ²)≥1。因此绝对值不等式也成立，等号只在所有特征值都为零时成立。因 H 可酉对角化，这等价于 A=0。"
        ],
        "sec": "解答题",
        "label": "六",
        "pts": 1,
        "page": "67",
        "type": "解答",
        "cat": "酉矩阵与正交矩阵",
        "link": "2-13",
        "summary": "酉矩阵满足 UᴴU=I，保持内积和长度，因而每个特征值的模都等于 1。实数情形将共轭转置改为转置。",
        "ref": "第二章 · 线性映射与线性变换 · 第 13 页"
      },
      {
        "topic": "Hadamard 不等式",
        "q": "A 的列为 α₁,…,αₙ，证明 ｜det A｜≤∏<span class=\"pnorm\">‖αⱼ‖<sub>2</sub></span>。",
        "a": "成立，非奇异时等号等价于列两两正交。",
        "steps": [
          "奇异时左侧为零。",
          "否则 QR 分解有 ｜det Q｜=1，故左侧为 ∏｜rⱼⱼ｜。",
          "每个对角元模不超过所对应 R 列的模长，酉变换保持列长，逐项相乘即可。",
          "具体地，αⱼ=∑ᵢ₌₁ʲ rᵢⱼqᵢ。由正交性 <span class=\"pnorm\">‖αⱼ‖<sub>2</sub></span>²=∑ᵢ₌₁ʲ ∣rᵢⱼ∣²≥∣rⱼⱼ∣²。故 ∣det A∣=∏ⱼ∣rⱼⱼ∣≤∏ⱼ<span class=\"pnorm\">‖αⱼ‖<sub>2</sub></span>。",
          "非奇异时各因子均正，等号要求每列主对角线上方的元素全为零，即 R 对角，等价于各列两两正交。奇异时若有零列，两边也都为零。"
        ],
        "sec": "解答题",
        "label": "七",
        "pts": 1,
        "page": "67",
        "type": "解答",
        "cat": "QR 分解",
        "link": "3-10",
        "summary": "对列做 Gram–Schmidt 正交化。若 Q 列标准正交，则 R=QᴴA，满列秩时 R 的对角元可以取正。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 10 页"
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "project20",
    "title": "2019–2020 春 · 大作业（补充）",
    "src": "V",
    "note": "按原稿各部分总分分配练习分。两处“二”按原顺序分开，判断复合小题分开作答。",
    "items": [
      {
        "topic": "欧氏范数",
        "q": "X 为列向量，XᴴX=<span class=\"pnorm\">‖X‖<sub>2</sub></span>²，且 XᴴAᴴAX=<span class=\"pnorm\">‖AX‖<sub>2</sub></span>²。",
        "a": "对",
        "steps": [
          "向量与自身的内积等于模平方。",
          "将 Y=AX 代入。",
          "再用 Yᴴ=XᴴAᴴ。"
        ],
        "sec": "一 判断题",
        "label": "1",
        "pts": 0.5,
        "page": "49",
        "type": "判断",
        "cat": "向量范数",
        "link": "4-3",
        "summary": "向量的欧氏范数是分量模平方和的平方根，复向量需用 xᴴx。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 3 页"
      },
      {
        "topic": "正规方程",
        "q": "若 AᴴAX=0，则有可能 AX≠0。",
        "a": "错",
        "steps": [
          "左乘 Xᴴ 得 (AX)ᴴAX=0。",
          "取迹得到 ‖AX‖²_F=0。",
          "故 AX 必为零。"
        ],
        "sec": "一 判断题",
        "label": "2",
        "pts": 0.5,
        "page": "49",
        "type": "判断",
        "cat": "像与核",
        "link": "4-28",
        "summary": "AᴴA 与 A 的零空间相同，秩也相同。A 列满秩时，AᴴA 正定可逆。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 28 页"
      },
      {
        "topic": "Frobenius 范数",
        "q": "tr(AᴴA)=tr(AAᴴ)=∑ᵢⱼ｜aᵢⱼ｜²。",
        "a": "对",
        "steps": [
          "前者将各列模平方相加。",
          "后者将各行模平方相加。",
          "两者都遍历全部元素一次。"
        ],
        "sec": "一 判断题",
        "label": "3",
        "pts": 0.5,
        "page": "49",
        "type": "判断",
        "cat": "范数与奇异值",
        "link": "7-12",
        "summary": "矩阵 1 范数取最大绝对列和，∞ 范数取最大绝对行和。2 范数取最大奇异值，F 范数取奇异值平方和的平方根。",
        "ref": "期末复习考点清单 · 第 12 页"
      },
      {
        "topic": "迹与范数",
        "q": "若 tr(AᴴA)=0，可能 A≠0。",
        "a": "错",
        "steps": [
          "迹等于所有元素的模平方和。",
          "每项都非负。",
          "和为零时每个元素都为零。"
        ],
        "sec": "一 判断题",
        "label": "4",
        "pts": 0.5,
        "page": "49",
        "type": "判断",
        "cat": "范数与奇异值",
        "link": "7-12",
        "summary": "矩阵 1 范数取最大绝对列和，∞ 范数取最大绝对行和。2 范数取最大奇异值，F 范数取奇异值平方和的平方根。",
        "ref": "期末复习考点清单 · 第 12 页"
      },
      {
        "topic": "单侧逆",
        "q": "B 列满秩，C 行满秩，则 B⁺=(BᴴB)⁻¹Bᴴ 且 C⁺=Cᴴ(CCᴴ)⁻¹。",
        "a": "对",
        "steps": [
          "两个 Gram 阵均可逆。",
          "前式给左逆，后式给右逆。",
          "另一方向相乘均为正交投影，符合四个条件。",
          "以 B 为例，x≠0 时 xᴴBᴴBx=<span class=\"pnorm\">‖Bx‖<sub>2</sub></span>²&gt;0。令 L=(BᴴB)⁻¹Bᴴ，则 LB=I、BL=B(BᴴB)⁻¹Bᴴ 自伴，BLB=B、LBL=L。故 L=B⁺。对 Cᴴ 使用同一结论再取共轭转置，得 C⁺=Cᴴ(CCᴴ)⁻¹。"
        ],
        "sec": "一 判断题",
        "label": "5",
        "pts": 0.5,
        "page": "49",
        "type": "判断",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "满秩分解",
        "q": "若 A=BC 为满秩分解，则 A⁺=C⁺B⁺。",
        "a": "对",
        "steps": [
          "令 X=C⁺B⁺。",
          "由 CC⁺=B⁺B=I 得 AX=BB⁺，XA=C⁺C。",
          "两者自伴且 AXA=A、XAX=X，故 X=A⁺。"
        ],
        "sec": "一 判断题",
        "label": "6",
        "pts": 0.5,
        "page": "49",
        "type": "判断",
        "cat": "广义逆与满秩分解",
        "link": "3-5",
        "summary": "先在原矩阵中选取 r 个线性无关列作为 B。再把每一列在这些基向量下的坐标依次排成 C，验算 BC=A。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 5 页"
      },
      {
        "topic": "秩一伪逆",
        "q": "rank(A)=1，则 A⁺=Aᴴ/tr(AᴴA)=Aᴴ/∑｜aᵢⱼ｜²。",
        "a": "对",
        "steps": [
          "设 A=σuvᴴ 为简化 SVD。",
          "迹等于 σ²。",
          "Aᴴ 除以 σ² 即 vuᴴ/σ。"
        ],
        "sec": "一 判断题",
        "label": "7",
        "pts": 0.5,
        "page": "49",
        "type": "判断",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "Schur 分解",
        "q": "A=(aᵢⱼ) 的特征值为 λ₁,…,λₙ，则 ∑｜λₖ｜²≤∑ᵢⱼ｜aᵢⱼ｜²。",
        "a": "对",
        "steps": [
          "酉相似化为上三角矩阵。",
          "F 范数不变，其平方包含全部对角元的模平方和。",
          "其余项非负，得到不等式。",
          "设 T=UᴴAU，则 tr(TᴴT)=tr(UᴴAᴴAU)=tr(AᴴA)。左边为 ∑ᵢ∣λᵢ∣²+∑ᵢ&lt;ⱼ∣tᵢⱼ∣²，右边是全部 aᵢⱼ 的模平方和。舍去左边第二项即得结论。"
        ],
        "sec": "一 判断题",
        "label": "8",
        "pts": 0.5,
        "page": "49",
        "type": "判断",
        "cat": "正规矩阵与谱定理",
        "link": "7-9",
        "summary": "复方阵正规当且仅当它可酉对角化。Hermite 阵特征值全实，正定时严格为正。一般方阵只能保证酉相似到上三角形。",
        "ref": "期末复习考点清单 · 第 9 页"
      },
      {
        "topic": "酉矩阵",
        "q": "若 A 酉，则 A⁺=A⁻¹=Aᴴ。",
        "a": "对",
        "steps": [
          "AᴴA=AAᴴ=I。",
          "故逆就是共轭转置。",
          "可逆阵伪逆与逆相同。"
        ],
        "sec": "一 判断题",
        "label": "9",
        "pts": 0.5,
        "page": "49",
        "type": "判断",
        "cat": "酉矩阵与正交矩阵",
        "link": "2-13",
        "summary": "酉矩阵满足 UᴴU=I，保持内积和长度，因而每个特征值的模都等于 1。实数情形将共轭转置改为转置。",
        "ref": "第二章 · 线性映射与线性变换 · 第 13 页"
      },
      {
        "topic": "酉相似",
        "q": "A 正规，P 为同阶酉矩阵，则 PᴴAP 正规。",
        "a": "对",
        "steps": [
          "记 C=PᴴAP。",
          "则 CCᴴ=PᴴAAᴴP。",
          "由正规性可交换中间两项，得到 CᴴC。"
        ],
        "sec": "一 判断题",
        "label": "10",
        "pts": 0.5,
        "page": "49",
        "type": "判断",
        "cat": "Jordan 形与相似",
        "link": "3-29",
        "summary": "同一根的代数重数看块阶数之和，几何重数看块数，最小多项式看最大块。全部块都为一阶才可对角化。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 29 页"
      },
      {
        "topic": "正规矩阵谱定理",
        "q": "若 A 正规，则存在酉 P 使 PᴴAP 为对角阵。",
        "a": "对",
        "steps": [
          "用 Schur 分解得到酉相似上三角阵。",
          "正规性保持，逐个比较行列模平方迫使非对角元为零。",
          "因此可酉对角化。"
        ],
        "sec": "一 判断题",
        "label": "11",
        "pts": 0.5,
        "page": "49",
        "type": "判断",
        "cat": "正规矩阵与谱定理",
        "link": "7-9",
        "summary": "复方阵正规当且仅当它可酉对角化。Hermite 阵特征值全实，正定时严格为正。一般方阵只能保证酉相似到上三角形。",
        "ref": "期末复习考点清单 · 第 9 页"
      },
      {
        "topic": "正规阵奇异值",
        "q": "正规矩阵的全部奇异值为各特征值的模。",
        "a": "对",
        "steps": [
          "用酉相似把 A 化为 Λ。",
          "AᴴA 对应 ΛᴴΛ，对角元是根的模平方。",
          "开非负平方根。"
        ],
        "sec": "一 判断题",
        "label": "12",
        "pts": 0.5,
        "page": "49",
        "type": "判断",
        "cat": "奇异值分解",
        "link": "7-10",
        "summary": "这里采用 A=UΣVᴴ。先对 AᴴA 求单位特征向量 v，再取 σ=√λ、u=Av/σ。只对正奇异值作除法，零空间另补基。",
        "ref": "期末复习考点清单 · 第 10 页"
      },
      {
        "topic": "指数基本性质",
        "q": "方阵 A 有 det(exp A)=exp(tr A) 且 exp(−A)exp A=I。",
        "a": "对",
        "steps": [
          "三角化后指数的对角元为原对角元的指数。",
          "相乘得迹的指数。",
          "A 与 −A 可交换，指数乘积为 I。"
        ],
        "sec": "一 判断题",
        "label": "13",
        "pts": 0.5,
        "page": "49",
        "type": "判断",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页"
      },
      {
        "topic": "张量积",
        "q": "任意矩阵满足 (A⊗B)ᴴ=Aᴴ⊗Bᴴ，(A⊗B)⁺=A⁺⊗B⁺。",
        "a": "对",
        "steps": [
          "分块取共轭转置得第一式。",
          "令 X=A⁺⊗B⁺。",
          "按混合乘法公式逐因子验证四个 Penrose 方程。",
          "令 M=A⊗B，X=A⁺⊗B⁺。由混合乘法法则，MX=(AA⁺)⊗(BB⁺)，XM=(A⁺A)⊗(B⁺B)。各因子均自伴，故 (MX)ᴴ=MX，(XM)ᴴ=XM。",
          "另两式为 MXM=(AA⁺A)⊗(BB⁺B)=M，XMX=(A⁺AA⁺)⊗(B⁺BB⁺)=X。由四个 Penrose 方程的唯一性，M⁺=X。"
        ],
        "review": 2,
        "sec": "一 判断题",
        "label": "14",
        "pts": 0.5,
        "page": "49",
        "type": "判断",
        "cat": "张量积",
        "link": "2-10",
        "summary": "把 A⊗B 看成第 (i,j) 块为 aᵢⱼB 的矩阵。三角化后，特征值按两组根两两相乘。讲义页用于复习分块行列式，张量积另作推导。",
        "ref": "第二章 · 线性映射与线性变换 · 第 10 页"
      },
      {
        "topic": "谱半径",
        "q": "若 λ 是 A 的根，则 ｜λ｜≤ρ(A)≤<span class=\"pnorm\">‖A‖<sub>1</sub></span> 且 ρ(A)³=ρ(A³)。",
        "a": "对",
        "steps": [
          "由最大模定义得左端。",
          "诱导范数控制特征值模。",
          "立方后根逐个立方，最大模也随之立方。"
        ],
        "sec": "一 判断题",
        "label": "15",
        "pts": 0.5,
        "page": "49",
        "type": "判断",
        "cat": "谱半径",
        "link": "4-12",
        "summary": "谱半径等于特征值模的最大值，不超过任何次乘矩阵范数。对矩阵取 k 次幂，谱半径也取 k 次幂。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 12 页"
      },
      {
        "topic": "乘积的特征值",
        "q": "A 为 n×p，B 为 p×n，则 AB、BA 非零根相同且 tr(AB)=tr(BA)。",
        "a": "对",
        "steps": [
          "构造 <math><mrow><mi>M</mi><mo>&#x0003D;</mo><mo>&#x00028;</mo><mtable><mtr><mtd><mi>I</mi></mtd><mtd><mi>t</mi><mi>A</mi></mtd></mtr><mtr><mtd><mi>B</mi></mtd><mtd><mi>I</mi></mtd></mtr></mtable><mo>&#x00029;</mo></mrow></math>，两块单位阵阶数分别取 A 的行数、列数。从第二块行减去 B 倍第一块行，得上三角块阵，故 det M=det(I−tBA)。",
          "从原矩阵的第一块行减去 tA 倍第二块行，得到下三角块阵，故 det M=det(I−tAB)。两次消元都不改变行列式。",
          "分块消元可证 det(I−tAB)=det(I−tBA)。",
          "比较非零根即可。",
          "两迹均为 ∑ᵢⱼ aᵢⱼbⱼᵢ。"
        ],
        "sec": "一 判断题",
        "label": "16",
        "pts": 0.5,
        "page": "49",
        "type": "判断",
        "cat": "特征值与秩",
        "link": "2-10",
        "summary": "相似变换保持特征多项式。外积秩至多为 1，AB 和 BA 的非零根按重数一致，若同阶则特征多项式相同。",
        "ref": "第二章 · 线性映射与线性变换 · 第 10 页"
      },
      {
        "topic": "单位阵范数",
        "q": "对某种矩阵范数，可能有 ‖I‖&lt;1。",
        "a": "错",
        "steps": [
          "I²=I。",
          "由次乘性 ‖I‖≤‖I‖²。",
          "除以正数 ‖I‖ 得 ‖I‖≥1。"
        ],
        "sec": "一 判断题",
        "label": "17",
        "pts": 0.5,
        "page": "49",
        "type": "判断",
        "cat": "相容范数",
        "link": "7-12",
        "summary": "相容性给出 ‖Ax‖≤‖A‖‖x‖，从属范数是单位向量上 ‖Ax‖ 的最大值。矩阵范数还须满足次乘性。",
        "ref": "期末复习考点清单 · 第 12 页"
      },
      {
        "topic": "Schur 定理",
        "q": "任意复方阵都能通过酉相似化为对角矩阵。",
        "a": "错",
        "steps": [
          "Schur 只保证上三角。",
          "取二阶非零幂零 Jordan 块。",
          "它甚至不能普通对角化。"
        ],
        "sec": "一 判断题",
        "label": "18",
        "pts": 0.5,
        "page": "49",
        "type": "判断",
        "cat": "正规矩阵与谱定理",
        "link": "7-9",
        "summary": "复方阵正规当且仅当它可酉对角化。Hermite 阵特征值全实，正定时严格为正。一般方阵只能保证酉相似到上三角形。",
        "ref": "期末复习考点清单 · 第 9 页"
      },
      {
        "topic": "正规方程",
        "q": "若 Ax=b 无解，则 AᴴAx=Aᴴb 也无解。",
        "a": "错",
        "steps": [
          "取 A=0，b 非零。",
          "原式无解，但正规方程化成 0=0。",
          "一般 A⁺b 总是正规方程的解。"
        ],
        "sec": "一 判断题",
        "label": "19",
        "pts": 0.5,
        "page": "49",
        "type": "判断",
        "cat": "像与核",
        "link": "4-28",
        "summary": "AᴴA 与 A 的零空间相同，秩也相同。A 列满秩时，AᴴA 正定可逆。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 28 页"
      },
      {
        "topic": "张量积",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>a</span><span>1</span><span>0</span><span>b</span></span>，B=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>0</span><span>2</span></span>。A⊗B 的全部特征根为 a 和 2b。",
        "a": "错",
        "steps": [
          "块对角为 aB、bB。",
          "各块分别贡献 a,2a 与 b,2b。",
          "题干遗漏两项。"
        ],
        "review": 2,
        "sec": "一 判断题",
        "label": "20",
        "pts": 0.5,
        "page": "49",
        "type": "判断",
        "cat": "张量积",
        "link": "2-10",
        "summary": "把 A⊗B 看成第 (i,j) 块为 aᵢⱼB 的矩阵。三角化后，特征值按两组根两两相乘。讲义页用于复习分块行列式，张量积另作推导。",
        "ref": "第二章 · 线性映射与线性变换 · 第 10 页"
      },
      {
        "topic": "QR 分解",
        "q": "A=QR，QᴴQ=I，化简 R−QᴴA。",
        "a": "0",
        "steps": [
          "将 A=QR 代入原式得 R−Qᴴ(QR)。",
          "结合律给出 Qᴴ(QR)=(QᴴQ)R=IR=R。",
          "所以 R−QᴴA=R−R=0，所得零矩阵与 R 同型。"
        ],
        "sec": "二 化简与计算",
        "label": "1",
        "pts": 2,
        "page": "50",
        "type": "解答",
        "cat": "QR 分解",
        "link": "3-10",
        "summary": "对列做 Gram–Schmidt 正交化。若 Q 列标准正交，则 R=QᴴA，满列秩时 R 的对角元可以取正。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 10 页"
      },
      {
        "topic": "幂等阵指数",
        "q": "A²=A，化简 exp A。",
        "a": "I+(e−1)A",
        "steps": [
          "从 A²=A 出发，左右乘 A 仍得 A³=A²=A。归纳知 k≥1 时 Aᵏ=A。",
          "展开 exp A=I+A+A²/2!+A³/3!+⋯=I+(1+1/2!+1/3!+⋯)A。",
          "系数和等于 e 扣掉常数项 1，故 exp A=I+(e−1)A。"
        ],
        "sec": "二 化简与计算",
        "label": "2",
        "pts": 2,
        "page": "50",
        "type": "解答",
        "cat": "投影与幂等矩阵",
        "link": "3-22",
        "summary": "P²=P 表示沿核投影到像。若再有 Pᴴ=P，就是正交投影。特征值仅有 0、1，故秩等于迹。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 22 页"
      },
      {
        "topic": "级数判别",
        "q": "c 是非零复数，A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>c</span><span>c</span><span>0</span></span>。求谱半径以及从 k=0 起 ∑Aᵏ 收敛的条件。",
        "a": "ρ(A)=｜c｜，0&lt;｜c｜&lt;1",
        "steps": [
          "展开 det(λI−A)=λ²−(−c)(−c)=(λ−c)(λ+c)，所以特征值为 c、−c，谱半径为 ∣c∣。",
          "直接平方得 A²=c²I。故 A²ᵏ=c²ᵏI，A²ᵏ⁺¹=c²ᵏA。若 ∣c∣≥1，偶数项不趋零，级数发散。",
          "若 ∣c∣&lt;1，偶数项与奇数项分别是公比 c² 的收敛几何级数，和为 (I+A)/(1−c²)。结合 c≠0，收敛条件为 0&lt;∣c∣&lt;1。"
        ],
        "sec": "二 化简与计算",
        "label": "3",
        "pts": 2,
        "page": "50",
        "type": "解答",
        "cat": "矩阵幂与级数",
        "link": "6-8",
        "summary": "几何级数收敛等价于 ρ(A)<1。一般幂级数在收敛圆边界要考虑 Jordan 块带来的多项式因子，先检查通项。",
        "ref": "历年卷分析 · 第 8 页"
      },
      {
        "topic": "幂零截断",
        "q": "已知 (A−I)²=0，求 exp(t(A−I)) 及 exp(tA)。",
        "a": "I+t(A−I)，eᵗ[I+t(A−I)]",
        "steps": [
          "记 N=A−I，由 N²=0 得 Nᵏ=0（k≥2）。",
          "按定义 exp(tN)=I+tN+t²N²/2!+⋯=I+tN，故 exp(t(A−I))=I+t(A−I)。",
          "由 A=I+N 且 IN=NI，可拆开矩阵指数。exp(tA)=exp(tI)exp(tN)=eᵗ[I+t(A−I)]。"
        ],
        "sec": "二 化简与计算",
        "label": "4",
        "pts": 2,
        "page": "50",
        "type": "解答",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页"
      },
      {
        "topic": "幂零截断",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3</span><span>-1</span><span>1</span><span>1</span></span>，求 (A−2I)²、exp(t(A−2I)) 和 exp(tA)。",
        "a": "0，I+t(A−2I)，e²ᵗ[I+t(A−2I)]",
        "steps": [
          "把唯一可能的特征值 2 从对角线上减去。N=A−2I=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>−1</span><span>1</span><span>−1</span></span>。可写成列向量 u=(1,1)ᵀ 与行向量 vᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>−1</span></span> 的乘积。",
          "vᵀu=(1)×(1)+(−1)×(1)=0，因此 N²=u(vᵀu)vᵀ=0。又因 u、v 非零，rank N=1。",
          "N=A−2I 的两行均为 (1,−1)。",
          "直接计算 N²=0。",
          "将 A 分成数量阵与 N，分别取指数再相乘。",
          "具体展开 exp(tN)=I+tN+t²N²/2!+⋯=I+tN。故 exp(tA)=e²ᵗ<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>t + 1</span><span>−t</span><span>t</span><span>1 − t</span></span>。",
          "代入 t=0 得单位阵，求导得 Φ′(t)=e²ᵗ[2(I+tN)+N]，利用 N²=0 可知右边就是 AΦ(t)。"
        ],
        "sec": "二 化简与计算",
        "label": "5",
        "pts": 2,
        "page": "50",
        "type": "解答",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页"
      },
      {
        "topic": "完整和简化 SVD",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>1</span><span>1</span><span>-4</span><span>2</span><span>1</span></span>，求正 SVD 和完整 SVD。",
        "a": "V 为交换两列的置换阵，Σ 正对角元为 3√2、3。U 列为 (1,−4,1)ᵀ/(3√2)、(2,1,2)ᵀ/3、(1,0,−1)ᵀ/√2。",
        "steps": [
          "A 是 3×2 矩阵。选阶数较小的 AᴴA=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>9</span><span>0</span><span>0</span><span>18</span></span>。它的迹为 27，行列式为 162。",
          "因此 det(λI−AᴴA)=λ²−27λ+162。解二次方程得 λ₁=18、λ₂=9。取非负平方根，σ₁=3√2、σ₂=3，正奇异值共 2 个。",
          "当 λ=18 时，解 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>−9</span><span>0</span><span>0</span><span>0</span></span> z=0，可取 z=(0,1)ᵀ。模长为 1，故 v₁=(0,1)ᵀ/1。",
          "当 λ=9 时，解 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>0</span><span>0</span><span>9</span></span> z=0，可取 z=(1,0)ᵀ。模长为 1，故 v₂=(1,0)ᵀ/1。",
          "由 u₁=Av₁/σ₁，先算 Av₁=(1,−4,1)ᵀ，再除以 3√2 得 (1,−4,1)ᵀ/3√2。",
          "由 u₂=Av₂/σ₂，先算 Av₂=(2,1,2)ᵀ，再除以 3 得 (2/3,1/3,2/3)ᵀ。",
          "为补齐 3 个正交单位向量，解 Aᴴz=0。将核的基正交单位化得 (−1,0,1)ᵀ/√2。这些向量与前面由正奇异值求得的向量正交。",
          "将左奇异向量按编号排成 U 的列，右奇异向量按编号排成 V 的列。取 Σ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3√2</span><span>0</span><span>0</span><span>3</span><span>0</span><span>0</span></span>。逐列有 AV=UΣ，且 UᴴU=I、VᴴV=I，所以 A=UΣVᴴ。",
          "若只保留正奇异值，取 U、V 各自前 2 列，得简化分解 A=σ₁u₁v₁ᴴ + σ₂u₂v₂ᴴ。零空间的标准正交基可有不同选法。同一对左右奇异向量同时乘相同的单位复数不改变分解。"
        ],
        "sec": "二 分解计算",
        "label": "1",
        "pts": 8,
        "page": "50",
        "type": "解答",
        "cat": "奇异值分解",
        "link": "7-10",
        "summary": "这里采用 A=UΣVᴴ。先对 AᴴA 求单位特征向量 v，再取 σ=√λ、u=Av/σ。只对正奇异值作除法，零空间另补基。",
        "ref": "期末复习考点清单 · 第 10 页"
      },
      {
        "topic": "复矩阵 QR",
        "q": "求 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>2i</span><span>i</span><span>1</span></span> 的 QR 分解。",
        "a": "Q=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>i</span><span>i</span><span>1</span></span> /√2，R=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>i</span><span>0</span><span>3</span></span> /√2。",
        "steps": [
          "两列 a₁=(1,i)ᵀ，a₂=(2i,1)ᵀ。首列模长 √2，得 q₁=(1,i)ᵀ/√2。复数内积必须对 q₁ 取共轭转置。",
          "投影系数 r₁₂=q₁ᴴa₂=(2i−i)/√2=i/√2。减去投影后 v₂=(2i,1)ᵀ−(i,−1)ᵀ/2=(3i,3)ᵀ/2。",
          "r₂₂=<span class=\"pnorm\">‖v₂‖<sub>2</sub></span>=√(9/4+9/4)=3/√2。单位化得 q₂=(i,1)ᵀ/√2，且 q₁ᴴq₂=(i−i)/2=0。",
          "把两列和投影系数分别排成 Q=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>i</span><span>i</span><span>1</span></span> /√2、R=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>i</span><span>0</span><span>3</span></span> /√2。相乘得 QR=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>4i</span><span>2i</span><span>2</span></span> /2=A，符合要求。"
        ],
        "sec": "二 分解计算",
        "label": "2",
        "pts": 7,
        "page": "50",
        "type": "解答",
        "cat": "QR 分解",
        "link": "3-10",
        "summary": "对列做 Gram–Schmidt 正交化。若 Q 列标准正交，则 R=QᴴA，满列秩时 R 的对角元可以取正。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 10 页"
      },
      {
        "topic": "指数求导",
        "q": "exp(tA)=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>cos3t</span><span>-sin3t</span><span>sin3t</span><span>cos3t</span></span>，求 exp(−tA)、零点导数和 A。",
        "a": "将 t 换为 −t。零点导数和 A 均为 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>-3</span><span>3</span><span>0</span></span>。",
        "steps": [
          "将 t 替换为 −t。由正弦奇、余弦偶，exp(−tA)=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>cos 3t</span><span>sin 3t</span><span>−sin 3t</span><span>cos 3t</span></span>。",
          "逐元素求导，得 d exp(tA)/dt=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>−3sin 3t</span><span>−3cos 3t</span><span>3cos 3t</span><span>−3sin 3t</span></span>。",
          "代入 t=0 得 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>−3</span><span>3</span><span>0</span></span>。又 d exp(tA)/dt=A exp(tA)，在零点等于 AI=A。故 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>−3</span><span>3</span><span>0</span></span>。"
        ],
        "sec": "三 计算题",
        "label": "1",
        "pts": 3,
        "page": "50",
        "type": "解答",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页",
        "more": [
          "4-26"
        ]
      },
      {
        "topic": "旋转微分系统",
        "q": "求 x′=Ax，x(0)=(1,1)ᵀ，A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>-3</span><span>3</span><span>0</span></span>。",
        "a": "(cos 3t−sin 3t,sin 3t+cos 3t)ᵀ",
        "steps": [
          "矩阵平方为 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>−9</span><span>0</span><span>0</span><span>−9</span></span>=−9I，故 A²ᵏ=(−9)ᵏI，A²ᵏ⁺¹=(−9)ᵏA。",
          "在 exp(tA) 中分别合并偶次和奇次项，得 cos(3t)I+sin(3t)A/3=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>cos 3t</span><span>−sin 3t</span><span>sin 3t</span><span>cos 3t</span></span>。",
          "乘初值得 x(t)=(cos 3t−sin 3t,sin 3t+cos 3t)ᵀ。代 t=0 得 (1,1)ᵀ，且两分量求导分别为 −3x₂、3x₁，满足原系统。"
        ],
        "sec": "三 计算题",
        "label": "2",
        "pts": 4,
        "page": "50",
        "type": "解答",
        "cat": "常系数微分方程",
        "link": "6-10",
        "summary": "齐次系统的基础解矩阵可取 exp(tA)。非齐次时再加从 0 到 t 的 exp((t−s)A)b(s) 积分。",
        "ref": "历年卷分析 · 第 10 页"
      },
      {
        "topic": "复矩阵 SVD",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>i</span><span>1</span><span>i</span><span>1</span></span>，求 A⁺、AᴴA 的特征根及 <span class=\"pnorm\">‖A‖<sub>2</sub></span>。",
        "a": "A⁺=Aᴴ/4，根为 4,0，谱范数为 2。",
        "steps": [
          "A 是 2×2 矩阵。选阶数较小的 AᴴA=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>−2i</span><span>2i</span><span>2</span></span>。它的迹为 4，行列式为 0。",
          "因此 det(λI−AᴴA)=λ²−4λ+0。解二次方程得 λ₁=4、λ₂=0。取非负平方根，σ₁=2、σ₂=0，正奇异值共 1 个。",
          "当 λ=4 时，解 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>−2</span><span>−2i</span><span>2i</span><span>−2</span></span> z=0，可取 z=(1,i)ᵀ。模长为 √2，故 v₁=(1,i)ᵀ/√2。",
          "当 λ=0 时，解 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>−2i</span><span>2i</span><span>2</span></span> z=0，可取 z=(1,−i)ᵀ。模长为 √2，故 v₂=(1,−i)ᵀ/√2。",
          "由 u₁=Av₁/σ₁，先算 Av₁=(√2i,√2i)ᵀ，再除以 2 得 (i,i)ᵀ/√2。",
          "为补齐 2 个正交单位向量，解 Aᴴz=0。将核的基正交单位化得 (−1,1)ᵀ/√2。这些向量与前面由正奇异值求得的向量正交。",
          "将左奇异向量按编号排成 U 的列，右奇异向量按编号排成 V 的列。取 Σ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>0</span><span>0</span><span>0</span></span>。逐列有 AV=UΣ，且 UᴴU=I、VᴴV=I，所以 A=UΣVᴴ。",
          "若只保留正奇异值，取 U、V 各自前 1 列，得简化分解 A=σ₁u₁v₁ᴴ。零空间的标准正交基可有不同选法。同一对左右奇异向量同时乘相同的单位复数不改变分解。",
          "故 <span class=\"pnorm\">‖A‖<sub>2</sub></span>=σ₁=2。把 Σ 中非零元 2 取倒数并转置得 Σ⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>0</span></span>/2，所以 A⁺=VΣ⁺Uᴴ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>−i</span><span>−i</span><span>1</span><span>1</span></span>/4。"
        ],
        "sec": "三 计算题",
        "label": "3",
        "pts": 4,
        "page": "50",
        "type": "解答",
        "cat": "奇异值分解",
        "link": "7-10",
        "summary": "这里采用 A=UΣVᴴ。先对 AᴴA 求单位特征向量 v，再取 σ=√λ、u=Av/σ。只对正奇异值作除法，零空间另补基。",
        "ref": "期末复习考点清单 · 第 10 页"
      },
      {
        "topic": "盖尔圆",
        "q": "用盖尔圆盘定理估计 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>2</span><span>1/9</span><span>1/9</span><span>1/9</span><span>1/9</span><span>4</span><span>1/9</span><span>1/9</span><span>1/4</span><span>1/16</span><span>6</span><span>1/16</span><span>1/10</span><span>1/10</span><span>1/10</span><span>8</span></span> 的谱半径范围。",
        "a": "7.7≤ρ(A)≤8.3",
        "steps": [
          "圆心依次为 2、4、6、8。前两行半径均为 3×1/9=1/3。第三行为 1/4+1/16+1/16=3/8，第四行为 3/10。",
          "任意两个圆心至少相距 2，半径之和不超过 3/4。四盘互不相交，由隔离定理可知各含一个特征值。<figure class=\"discs\"><figcaption>第四盘决定谱半径</figcaption><svg viewBox=\"0 0 610 208\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　2，半径 1/3。D₂　4，半径 1/3。D₃　6，半径 3/8。D₄　8，半径 3/10\"><rect width=\"610\" height=\"208\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V183\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"202\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M104.45 17 V183\" stroke=\"#dae6eb\"/><text x=\"104.45\" y=\"202\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1</text><path d=\"M165.89 17 V183\" stroke=\"#dae6eb\"/><text x=\"165.89\" y=\"202\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M227.34 17 V183\" stroke=\"#dae6eb\"/><text x=\"227.34\" y=\"202\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M288.78 17 V183\" stroke=\"#dae6eb\"/><text x=\"288.78\" y=\"202\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M350.23 17 V183\" stroke=\"#dae6eb\"/><text x=\"350.23\" y=\"202\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">5</text><path d=\"M411.67 17 V183\" stroke=\"#dae6eb\"/><text x=\"411.67\" y=\"202\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M473.12 17 V183\" stroke=\"#dae6eb\"/><text x=\"473.12\" y=\"202\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">7</text><path d=\"M534.57 17 V183\" stroke=\"#dae6eb\"/><text x=\"534.57\" y=\"202\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M32 165.45 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"171.45\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1</text><path d=\"M32 104.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"110.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 42.55 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"48.55\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1</text><path d=\"M31 104.0 H589 l-9 -4 m9 4 l-9 4 M43.0 183 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"94.0\">Re</text><text x=\"52.0\" y=\"22\">Im</text></g><circle cx=\"411.67\" cy=\"104.0\" r=\"23.04\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"411.67\" cy=\"104.0\" r=\"4\" fill=\"#a44c10\"/><text x=\"411.67\" y=\"68.96000000000001\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"165.89\" cy=\"104.0\" r=\"20.48\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"165.89\" cy=\"104.0\" r=\"4\" fill=\"#006d66\"/><text x=\"165.89\" y=\"71.52\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"288.78\" cy=\"104.0\" r=\"20.48\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"288.78\" cy=\"104.0\" r=\"4\" fill=\"#365ec0\"/><text x=\"288.78\" y=\"71.52\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"534.57\" cy=\"104.0\" r=\"18.43\" fill=\"#814298\" fill-opacity=\".11\" stroke=\"#814298\" stroke-width=\"2.6\"/><circle cx=\"534.57\" cy=\"104.0\" r=\"4\" fill=\"#814298\"/><text x=\"534.57\" y=\"73.57\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#814298\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₄</text><g class=\"eigmarks\"><path d=\"M159.02 98.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M282.71 98.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M406.1 98.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M529.08 98.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　2，半径 1/3</span><span style=\"color:#365ec0\">D₂　4，半径 1/3</span><span style=\"color:#a44c10\">D₃　6，半径 3/8</span><span style=\"color:#814298\">D₄　8，半径 3/10</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 1.986，3.999，6.007，8.008。这些近似值仅用于核对图形。</p></details></figure>",
          "前三个盘中的根满足 |λ|≤6+3/8=6.375。第四盘恰含一个根 λ₄，满足 |λ₄−8|≤0.3。由三角不等式和反三角不等式得 7.7≤|λ₄|≤8.3。",
          "因为 7.7>6.375，所以 λ₄ 的模最大。于是 ρ(A)=|λ₄|，即 7.7≤ρ(A)≤8.3。"
        ],
        "sec": "三 计算题",
        "label": "4",
        "pts": 4,
        "page": "50",
        "type": "解答",
        "cat": "盖尔圆盘",
        "link": "4-14",
        "summary": "除了谱半径上界，还要说明最右侧圆盘确实含根，才有对应的下界。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 14 页",
        "more": [
          "4-15"
        ]
      },
      {
        "topic": "正规矩阵与谱阵",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>1</span><span>1</span><span>1</span><span>0</span><span>-1</span><span>1</span><span>-1</span><span>0</span></span> 是否正规？求 A 和 A⁻¹ 的谱分解及 A¹⁰⁰。",
        "a": "正规。令 P=(I−A)/3，A=(I−P)−2P，A⁻¹=(I−P)−P/2，A¹⁰⁰=I−P+2¹⁰⁰P。",
        "steps": [
          "实对称故正规。",
          "由 A²=2I−A 得根 1,−2。",
          "P 为根 −2 的谱阵，另一个是 I−P。",
          "取倒数或高次幂只改系数。",
          "按不同特征值分别计算谱投影。对根 λ，取多项式在 λ 点为 1、其余各根处为 0，即 <math><mrow><msub><mi>P</mi><mi>&#x003BB;</mi></msub><mo>&#x0003D;</mo><msub><mo>&#x0220F;</mo><mrow><mi>&#x003BC;</mi><mo>&#x02260;</mo><mi>&#x003BB;</mi></mrow></msub><mfrac><mrow><mi>A</mi><mo>&#x02212;</mo><mi>&#x003BC;</mi><mi>I</mi></mrow><mrow><mi>&#x003BB;</mi><mo>&#x02212;</mo><mi>&#x003BC;</mi></mrow></mfrac></mrow></math>。",
          "λ=−2 时，P(−2)=(A−(1)I)/(−3)=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>−1</span><span>−1</span><span>−1</span><span>1</span><span>1</span><span>−1</span><span>1</span><span>1</span></span>/3。",
          "λ=1 时，P(1)=(A−(−2)I)/(3)=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>1</span><span>1</span><span>1</span><span>2</span><span>−1</span><span>1</span><span>−1</span><span>2</span></span>/3。",
          "核对各投影之和为 I，且 AP(λ)=λP(λ)。因此 A=A∑P(λ)=(−2)P(−2) + (1)P(1)。不同投影相乘为零，同一个投影的正整数次幂保持不变。",
          "所以 100 次幂展开后所有混合项消失，A¹⁰⁰=(−2)¹⁰⁰P(−2) + (1)¹⁰⁰P(1)。",
          "将每个非零特征值换成倒数，得 A⁻¹=P(1)−P(−2)/2。与 A 相乘得到 P(1)+P(−2)=I。"
        ],
        "sec": "解答题",
        "label": "四",
        "pts": 15,
        "page": "50",
        "type": "解答",
        "cat": "谱分解",
        "link": "6-5",
        "summary": "可对角化时 A=∑λⱼEⱼ，谱阵两两相乘为零、和为 I。计算函数只需将系数换成 f(λⱼ)。",
        "ref": "历年卷分析 · 第 5 页"
      },
      {
        "topic": "Householder 反射",
        "q": "X 非零，P=I−2XXᴴ/(XᴴX)。求 Pᴴ−P、P²−I、P⁻¹−P、PX，判断酉性，求 XXᴴ 及 P 的根。取 α=(1,2,2)ᵀ，β=(3,0,0)ᵀ，X=α−β，写出 P 并验证互换。",
        "a": "前三项均零，PX=−X，P 酉。例中 P=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>2</span><span>2</span><span>2</span><span>1</span><span>-2</span><span>2</span><span>-2</span><span>1</span></span> /3。",
        "steps": [
          "记 s=XᴴX&gt;0，E=XXᴴ/s。由于 s 为实数，Eᴴ=E。又 E²=X(XᴴX)Xᴴ/s²=E。",
          "P=I−2E，所以 Pᴴ−P=0，P²−I=−4E+4E²=0。故 P⁻¹=P，P⁻¹−P=0，且 PᴴP=P²=I，P 是酉矩阵。",
          "XXᴴX=sX，故 PX=X−2X=−X。任取 y⊥X，XXᴴy=0，所以 Py=y。X 方向及其正交补张成全空间，XXᴴ 的特征值为 s 和 n−1 个 0，P 为 −1 和 n−1 个 1。",
          "代入 X=α−β=(−2,2,2)ᵀ，s=12，XXᴴ=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>4</span><span>−4</span><span>−4</span><span>−4</span><span>4</span><span>4</span><span>−4</span><span>4</span><span>4</span></span>。于是 P=I−XXᴴ/6=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>2</span><span>2</span><span>2</span><span>1</span><span>−2</span><span>2</span><span>−2</span><span>1</span></span>/3。",
          "逐行乘得 Pα=(1+4+4,2+2−4,2−4+2)ᵀ/3=(3,0,0)ᵀ=β。Pβ 为 P 首列的 3 倍，等于 (1,2,2)ᵀ=α。"
        ],
        "sec": "解答题",
        "label": "五",
        "pts": 10,
        "page": "51",
        "type": "解答",
        "cat": "反射变换",
        "link": "2-14",
        "summary": "H=I−2vvᴴ/(vᴴv) 在 v 方向取负，在正交补上不变。反射保持长度，构造时先使目标向量等长。",
        "ref": "第二章 · 线性映射与线性变换 · 第 14 页"
      },
      {
        "topic": "矩阵开方",
        "q": "A=J₃(1)，求 B 使 B¹⁰=A。",
        "a": "令 N=A−I，B=I+N/10−9N²/200。",
        "steps": [
          "取 N=A−I，则 N² 仅第 (1,3) 元为 1，N³=0。设 B=I+aN+bN²，令 X=aN+bN²，则 X²=a²N²，X³=0。",
          "二项式展开得 B¹⁰=I+10X+45X²=I+10aN+(10b+45a²)N²。",
          "与 I+N 比较，10a=1，10b+45a²=0。解得 a=1/10，b=−9/200。",
          "所以可取 B=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1/10</span><span>−9/200</span><span>0</span><span>1</span><span>1/10</span><span>0</span><span>0</span><span>1</span></span>。代回得 N² 的系数为 −90/200+45/100=0，故 B¹⁰=A。"
        ],
        "sec": "六 计算与证明",
        "label": "1",
        "pts": 5,
        "page": "51",
        "type": "解答",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "特征值 λ 经过 f 后变成 f(λ)。若有 s 阶 Jordan 块，计算时要匹配到 s−1 阶导数，幂零部分让展开在有限项截断。",
        "ref": "期末复习考点清单 · 第 14 页"
      },
      {
        "topic": "Hermite 阵高次幂",
        "q": "Hermite 矩阵 A 的互异特征值只有 1 和 −1，求 A²⁰²⁰、A²⁰²¹。",
        "a": "I，A",
        "steps": [
          "Hermite 阵可酉对角化。",
          "两根平方均为 1，故 A²=I。",
          "按奇偶次幂化简。",
          "具体地，写 A=UΛUᴴ，Λ 对角元均为 ±1。于是 A²⁰²⁰=U(Λ²)¹⁰¹⁰Uᴴ=UIUᴴ=I，A²⁰²¹=A²⁰²⁰A=A。"
        ],
        "sec": "六 计算与证明",
        "label": "2",
        "pts": 4,
        "page": "51",
        "type": "解答",
        "cat": "正规矩阵与谱定理",
        "link": "7-9",
        "summary": "复方阵正规当且仅当它可酉对角化。Hermite 阵特征值全实，正定时严格为正。一般方阵只能保证酉相似到上三角形。",
        "ref": "期末复习考点清单 · 第 9 页"
      },
      {
        "topic": "正规方程",
        "q": "证明 AᴴAx=AᴴAy 推出 Ax=Ay。",
        "a": "成立。",
        "steps": [
          "将等式两侧相减，令 z=x−y，得到 AᴴAz=0。不能假设 AᴴA 可逆。",
          "左乘 zᴴ，得 0=zᴴAᴴAz=(Az)ᴴ(Az)=∑ⱼ∣(Az)ⱼ∣²。",
          "每一项非负，和为零要求各分量都为零，因此 Az=0，即 Ax=Ay。若 A 有非零核，仍不能推出 x=y。"
        ],
        "sec": "六 计算与证明",
        "label": "3",
        "pts": 4,
        "page": "51",
        "type": "解答",
        "cat": "像与核",
        "link": "4-28",
        "summary": "AᴴA 与 A 的零空间相同，秩也相同。A 列满秩时，AᴴA 正定可逆。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 28 页"
      },
      {
        "topic": "SVD 应用",
        "q": "说明正 SVD 或 SVD 的含义，并举一个应用例子。",
        "a": "A=UΣVᴴ，正 SVD 只保留正奇异值及对应列。可用于低秩近似。",
        "steps": [
          "设 A 为 m×n 矩阵，秩为 r。取 AᴴA 的标准正交特征向量 vⱼ，正特征值降序写成 σⱼ²。令 uⱼ=Avⱼ/σⱼ，则 uᵢᴴuⱼ=vᵢᴴAᴴAvⱼ/(σᵢσⱼ)，同下标得 1，异下标得 0。",
          "零特征值对应 Av=0。由此 A=∑ⱼ₌₁ʳ σⱼuⱼvⱼᴴ 即正 SVD。分别把 uⱼ 和 vⱼ 补成标准正交基，并把对角阵补零为 m×n，即得完整分解 UΣVᴴ。",
          "Vᴴ 先换到右奇异向量基，Σ 分方向伸缩，U 变换输出基。",
          "保留前 r 项得秩不超过 r 的近似。",
          "例如 diag(5,2,0) 的最佳秩一近似为 diag(5,0,0)，谱范数误差为第二奇异值 2。"
        ],
        "sec": "七 简述题",
        "label": "1",
        "pts": 12,
        "page": "51",
        "type": "解答",
        "cat": "奇异值分解",
        "link": "7-10",
        "summary": "这里采用 A=UΣVᴴ。先对 AᴴA 求单位特征向量 v，再取 σ=√λ、u=Av/σ。只对正奇异值作除法，零空间另补基。",
        "ref": "期末复习考点清单 · 第 10 页"
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "25s",
    "title": "2025 春 · 6 月 19 日",
    "course": "矩阵理论与应用 I",
    "src": "2025 年 6 月试题",
    "note": "判断 7 题，填空 4 题共 5 空，解答 4 题。随卷解答的疑点已在对应解析中标注。 对照汇编第 158–173 页。 不同版本见「2021、2025 · 汇编异题对照」。",
    "items": [
      {
        "topic": "子空间对加法的封闭性",
        "cat": "线性空间与子空间",
        "link": "1-4",
        "more": [
          "1-5"
        ],
        "summary": "子空间必须对加法及数乘封闭。要否定一个子空间命题，找到一组违反条件的向量即可。",
        "q": "集合 <math><mrow><mo stretchy=\"false\">&#x0007B;</mo><mi>x</mi><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><msub><mi>x</mi><mn>1</mn></msub><mo>&#x0002C;</mo><msub><mi>x</mi><mn>2</mn></msub><mo>&#x0002C;</mo><msub><mi>x</mi><mn>3</mn></msub><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup><mo>&#x02208;</mo><msup><mi mathvariant=\"double-struck\">C</mi><mn>3</mn></msup><mi>:</mi><msub><mi>x</mi><mn>1</mn></msub><msub><mi>x</mi><mn>2</mn></msub><mo>&#x0003D;</mo><mn>0</mn><mo stretchy=\"false\">&#x0007D;</mo></mrow></math> 是线性空间 <math><mrow><msup><mi mathvariant=\"double-struck\">C</mi><mn>3</mn></msup></mrow></math> 的子空间。",
        "a": "错",
        "steps": [
          "条件 <math><mrow><msub><mi>x</mi><mn>1</mn></msub><msub><mi>x</mi><mn>2</mn></msub><mo>&#x0003D;</mo><mn>0</mn></mrow></math> 表示前两个分量至少有一个为零。集合由两个坐标平面并成。",
          "取 <math><mrow><mi>u</mi><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>0</mn><mo>&#x0002C;</mo><mn>0</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math> 和 <math><mrow><mi>v</mi><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>0</mn><mo>&#x0002C;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>0</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>。两者的前两个分量乘积都为零，故均属于该集合。",
          "但 <math><mrow><mi>u</mi><mo>&#x0002B;</mo><mi>v</mi><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>0</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math> 的前两个分量乘积为 1。集合对加法不封闭，故不是子空间。"
        ],
        "page": 1,
        "key": 1,
        "pts": 3,
        "type": "判断",
        "sec": "一 判断题",
        "label": "1",
        "ref": "第一章 · 线性空间与内积空间 · 第 4 页"
      },
      {
        "topic": "实内积的度量矩阵",
        "cat": "内积与正交化",
        "link": "1-10",
        "more": [
          "3-9"
        ],
        "summary": "实双线性型 <math><mrow><msup><mi>x</mi><mi>T</mi></msup><mi>G</mi><mi>y</mi></mrow></math> 构成内积，当且仅当度量矩阵 <math><mrow><mi>G</mi></mrow></math> 实对称且正定。",
        "q": "对于 <math><mrow><msup><mi mathvariant=\"double-struck\">R</mi><mn>2</mn></msup></mrow></math> 中的向量 <math><mrow><mi>x</mi><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><msub><mi>x</mi><mn>1</mn></msub><mo>&#x0002C;</mo><msub><mi>x</mi><mn>2</mn></msub><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math> 和 <math><mrow><mi>y</mi><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><msub><mi>y</mi><mn>1</mn></msub><mo>&#x0002C;</mo><msub><mi>y</mi><mn>2</mn></msub><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>，函数<br><math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>x</mi><mo>&#x0002C;</mo><mi>y</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><msub><mi>x</mi><mn>1</mn></msub><msub><mi>y</mi><mn>1</mn></msub><mo>&#x02212;</mo><msub><mi>x</mi><mn>2</mn></msub><msub><mi>y</mi><mn>1</mn></msub><mo>&#x02212;</mo><msub><mi>x</mi><mn>1</mn></msub><msub><mi>y</mi><mn>2</mn></msub><mo>&#x0002B;</mo><mn>4</mn><msub><mi>x</mi><mn>2</mn></msub><msub><mi>y</mi><mn>2</mn></msub></mrow></math><br>是 <math><mrow><msup><mi mathvariant=\"double-struck\">R</mi><mn>2</mn></msup></mrow></math> 上的一个内积。",
        "a": "对",
        "steps": [
          "按各项系数写成 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>x</mi><mo>&#x0002C;</mo><mi>y</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><msup><mi>x</mi><mi>T</mi></msup><mi>G</mi><mi>y</mi></mrow></math>，其中 <math><mrow><mi>G</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mo>&#x02212;</mo><mn>1</mn></mtd></mtr><mtr><mtd><mo>&#x02212;</mo><mn>1</mn></mtd><mtd><mn>4</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。该表达式对两个变量分别线性。",
          "由于 <math><mrow><msup><mi>G</mi><mi>T</mi></msup><mo>&#x0003D;</mo><mi>G</mi></mrow></math>，交换 <math><mrow><mi>x</mi><mo>&#x0002C;</mo><mi>y</mi></mrow></math> 不改变结果，满足对称性。",
          "令 <math><mrow><mi>y</mi><mo>&#x0003D;</mo><mi>x</mi></mrow></math>，则 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>x</mi><mo>&#x0002C;</mo><mi>x</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><msubsup><mi>x</mi><mn>1</mn><mn>2</mn></msubsup><mo>&#x02212;</mo><mn>2</mn><msub><mi>x</mi><mn>1</mn></msub><msub><mi>x</mi><mn>2</mn></msub><mo>&#x0002B;</mo><mn>4</mn><msubsup><mi>x</mi><mn>2</mn><mn>2</mn></msubsup><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><msub><mi>x</mi><mn>1</mn></msub><mo>&#x02212;</mo><msub><mi>x</mi><mn>2</mn></msub><msup><mo stretchy=\"false\">&#x00029;</mo><mn>2</mn></msup><mo>&#x0002B;</mo><mn>3</mn><msubsup><mi>x</mi><mn>2</mn><mn>2</mn></msubsup></mrow></math>。两项同时为零等价于 <math><mrow><mi>x</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math>，故正定。三项要求全部满足。"
        ],
        "page": 1,
        "key": 1,
        "pts": 3,
        "type": "判断",
        "sec": "一 判断题",
        "label": "2",
        "ref": "第一章 · 线性空间与内积空间 · 第 10 页"
      },
      {
        "topic": "函数组的线性相关性",
        "cat": "线性空间与子空间",
        "link": "1-3",
        "more": [
          "1-6"
        ],
        "summary": "若有一组不全为零的常数，使函数的线性组合在定义域上恒为零，则函数组线性相关。",
        "q": "在实值函数空间中，函数组 <math><mrow><mn>1</mn><mo>&#x0002C;</mo><msup><mi>sin</mi><mn>2</mn></msup><mi>x</mi><mo>&#x0002C;</mo><mi>cos</mi><mn>2</mn><mi>x</mi></mrow></math> 线性相关。",
        "a": "对",
        "steps": [
          "从余弦二倍角公式出发，<math><mrow><mi>cos</mi><mn>2</mn><mi>x</mi><mo>&#x0003D;</mo><mn>1</mn><mo>&#x02212;</mo><mn>2</mn><msup><mi>sin</mi><mn>2</mn></msup><mi>x</mi></mrow></math>。",
          "移项得到 <math><mrow><mn>1</mn><mo>&#x02212;</mo><mn>2</mn><msup><mi>sin</mi><mn>2</mn></msup><mi>x</mi><mo>&#x02212;</mo><mi>cos</mi><mn>2</mn><mi>x</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math>，等式对所有 <math><mrow><mi>x</mi></mrow></math> 成立。",
          "系数 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>2</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math> 不全为零，满足线性相关的定义。"
        ],
        "page": 1,
        "key": 1,
        "pts": 3,
        "type": "判断",
        "sec": "一 判断题",
        "label": "3",
        "ref": "第一章 · 线性空间与内积空间 · 第 3 页"
      },
      {
        "topic": "两条直线互为正交补",
        "cat": "内积与正交化",
        "link": "1-11",
        "more": [
          "7-5"
        ],
        "summary": "在欧氏空间中，正交且维数之和等于空间维数的两个子空间互为正交补。",
        "q": "对于线性空间 <math><mrow><msup><mi mathvariant=\"double-struck\">R</mi><mn>2</mn></msup></mrow></math>，<math><mrow><msub><mi>V</mi><mn>1</mn></msub><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x0007B;</mo><mo stretchy=\"false\">&#x00028;</mo><msub><mi>x</mi><mn>1</mn></msub><mo>&#x0002C;</mo><msub><mi>x</mi><mn>2</mn></msub><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup><mo>&#x02208;</mo><msup><mi mathvariant=\"double-struck\">R</mi><mn>2</mn></msup><mo>&#x02223;</mo><msub><mi>x</mi><mn>1</mn></msub><mo>&#x0003D;</mo><msub><mi>x</mi><mn>2</mn></msub><mo stretchy=\"false\">&#x0007D;</mo></mrow></math> 是子空间 <math><mrow><msub><mi>V</mi><mn>2</mn></msub><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x0007B;</mo><mo stretchy=\"false\">&#x00028;</mo><msub><mi>x</mi><mn>1</mn></msub><mo>&#x0002C;</mo><msub><mi>x</mi><mn>2</mn></msub><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup><mo>&#x02208;</mo><msup><mi mathvariant=\"double-struck\">R</mi><mn>2</mn></msup><mo>&#x02223;</mo><msub><mi>x</mi><mn>1</mn></msub><mo>&#x0002B;</mo><msub><mi>x</mi><mn>2</mn></msub><mo>&#x0003D;</mo><mn>0</mn><mo stretchy=\"false\">&#x0007D;</mo></mrow></math> 的正交补空间。",
        "a": "对",
        "steps": [
          "按通常内积，<math><mrow><msub><mi>V</mi><mn>2</mn></msub></mrow></math> 中每个向量可写成 <math><mrow><mi>t</mi><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>1</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>。",
          "设 <math><mrow><mi>u</mi><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>a</mi><mo>&#x0002C;</mo><mi>b</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>。它与 <math><mrow><msub><mi>V</mi><mn>2</mn></msub></mrow></math> 的所有向量正交等价于 <math><mrow><mi>t</mi><mo stretchy=\"false\">&#x00028;</mo><mi>a</mi><mo>&#x02212;</mo><mi>b</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mn>0</mn></mrow></math> 对任意实数 <math><mrow><mi>t</mi></mrow></math> 成立。",
          "于是 <math><mrow><mi>a</mi><mo>&#x0003D;</mo><mi>b</mi></mrow></math>，故 <math><mrow><msubsup><mi>V</mi><mn>2</mn><mi>&#x027C2;</mi></msubsup><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x0007B;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>a</mi><mo>&#x0002C;</mo><mi>a</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup><mi>:</mi><mi>a</mi><mo>&#x02208;</mo><mi mathvariant=\"double-struck\">R</mi><mo stretchy=\"false\">&#x0007D;</mo><mo>&#x0003D;</mo><msub><mi>V</mi><mn>1</mn></msub></mrow></math>。"
        ],
        "page": 1,
        "key": 1,
        "pts": 3,
        "type": "判断",
        "sec": "一 判断题",
        "label": "4",
        "ref": "第一章 · 线性空间与内积空间 · 第 11 页"
      },
      {
        "topic": "线性变换的矩阵表示",
        "cat": "线性变换",
        "link": "2-4",
        "more": [
          "2-7"
        ],
        "summary": "线性变换保持加法与数乘。每个输出分量都是输入分量的齐次线性组合时，可以直接写成固定矩阵乘向量。",
        "q": "映射 <math><mrow><mi>T</mi><mi>:</mi><msup><mi mathvariant=\"double-struck\">R</mi><mn>3</mn></msup><mo>&#x02192;</mo><msup><mi mathvariant=\"double-struck\">R</mi><mn>3</mn></msup></mrow></math>，<math><mrow><mo stretchy=\"false\">&#x00028;</mo><msub><mi>x</mi><mn>1</mn></msub><mo>&#x0002C;</mo><msub><mi>x</mi><mn>2</mn></msub><mo>&#x0002C;</mo><msub><mi>x</mi><mn>3</mn></msub><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup><mo>&#x021A6;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>2</mn><msub><mi>x</mi><mn>1</mn></msub><mo>&#x02212;</mo><msub><mi>x</mi><mn>2</mn></msub><mo>&#x0002C;</mo><msub><mi>x</mi><mn>2</mn></msub><mo>&#x0002B;</mo><msub><mi>x</mi><mn>3</mn></msub><mo>&#x0002C;</mo><msub><mi>x</mi><mn>1</mn></msub><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math> 是线性变换。",
        "a": "对",
        "steps": [
          "从三个输出分量依次读出系数，得到 <math><mrow><mi>M</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>2</mn></mtd><mtd><mo>&#x02212;</mo><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。逐行相乘即得 <math><mrow><mi>T</mi><mo stretchy=\"false\">&#x00028;</mo><mi>x</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mi>M</mi><mi>x</mi></mrow></math>。",
          "对任意实数 <math><mrow><mi>a</mi><mo>&#x0002C;</mo><mi>b</mi></mrow></math> 和向量 <math><mrow><mi>u</mi><mo>&#x0002C;</mo><mi>v</mi></mrow></math>，有 <math><mrow><mi>T</mi><mo stretchy=\"false\">&#x00028;</mo><mi>a</mi><mi>u</mi><mo>&#x0002B;</mo><mi>b</mi><mi>v</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mi>M</mi><mo stretchy=\"false\">&#x00028;</mo><mi>a</mi><mi>u</mi><mo>&#x0002B;</mo><mi>b</mi><mi>v</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mi>a</mi><mi>M</mi><mi>u</mi><mo>&#x0002B;</mo><mi>b</mi><mi>M</mi><mi>v</mi><mo>&#x0003D;</mo><mi>a</mi><mi>T</mi><mo stretchy=\"false\">&#x00028;</mo><mi>u</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002B;</mo><mi>b</mi><mi>T</mi><mo stretchy=\"false\">&#x00028;</mo><mi>v</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。",
          "定义域与陪域均为 <math><mrow><msup><mi mathvariant=\"double-struck\">R</mi><mn>3</mn></msup></mrow></math>，故该映射是线性变换。随卷解答第 1 页标为“否”，与题面及线性判据矛盾，本题按“对”判分。"
        ],
        "page": 1,
        "key": 1,
        "pts": 3,
        "type": "判断",
        "sec": "一 判断题",
        "label": "5",
        "ref": "第二章 · 线性映射与线性变换 · 第 4 页"
      },
      {
        "topic": "正规矩阵的特征值",
        "cat": "正规矩阵与谱定理",
        "link": "3-18",
        "more": [
          "3-19"
        ],
        "summary": "正规矩阵可酉相似对角化。若需保证特征值全实，还需额外条件，例如 Hermite 性。",
        "q": "设 <math><mrow><mi>A</mi></mrow></math> 是正规矩阵，则 <math><mrow><mi>A</mi></mrow></math> 的特征值均为实数。",
        "a": "错",
        "steps": [
          "取实矩阵 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>0</mn></mtd><mtd><mo>&#x02212;</mo><mn>1</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。其共轭转置等于转置，且 <math><mrow><msup><mi>A</mi><mi>H</mi></msup><mo>&#x0003D;</mo><mo>&#x02212;</mo><mi>A</mi></mrow></math>。",
          "计算 <math><mrow><msup><mi>A</mi><mi>H</mi></msup><mi>A</mi><mo>&#x0003D;</mo><mi>A</mi><msup><mi>A</mi><mi>H</mi></msup><mo>&#x0003D;</mo><mo>&#x02212;</mo><msup><mi>A</mi><mn>2</mn></msup><mo>&#x0003D;</mo><mi>I</mi></mrow></math>，所以它是正规矩阵。",
          "但 <math><mrow><mo movablelimits=\"true\">det</mo><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mi>I</mi><mo>&#x02212;</mo><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><msup><mi>&#x003BB;</mi><mn>2</mn></msup><mo>&#x0002B;</mo><mn>1</mn></mrow></math>，两个特征值为 <math><mrow><mi>i</mi><mo>&#x0002C;</mo><mo>&#x02212;</mo><mi>i</mi></mrow></math>，均非实数。"
        ],
        "page": 1,
        "key": 1,
        "pts": 3,
        "type": "判断",
        "sec": "一 判断题",
        "label": "6",
        "ref": "第三章 · 矩阵分解与标准形 · 第 18 页"
      },
      {
        "topic": "可逆幂等矩阵",
        "cat": "投影与幂等矩阵",
        "link": "3-22",
        "more": [
          "3-17"
        ],
        "summary": "幂等意味着变换作用两次与一次等效。可逆条件允许在等式两边消去该矩阵。",
        "q": "如果 <math><mrow><mi>A</mi></mrow></math> 是幂等矩阵且 <math><mrow><mo stretchy=\"false\">&#x0007C;</mo><mi>A</mi><mo stretchy=\"false\">&#x0007C;</mo><mo>&#x02260;</mo><mn>0</mn></mrow></math>，则有 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mi>I</mi></mrow></math>，其中 <math><mrow><mi>I</mi></mrow></math> 表示单位矩阵。",
        "a": "对",
        "steps": [
          "由幂等性得 <math><mrow><msup><mi>A</mi><mn>2</mn></msup><mo>&#x0003D;</mo><mi>A</mi></mrow></math>，即 <math><mrow><mi>A</mi><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mo>&#x02212;</mo><mi>I</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mn>0</mn></mrow></math>。",
          "由 <math><mrow><mo movablelimits=\"true\">det</mo><mi>A</mi><mo>&#x02260;</mo><mn>0</mn></mrow></math>，知 <math><mrow><msup><mi>A</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup></mrow></math> 存在。等式两边左乘 <math><mrow><msup><mi>A</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup></mrow></math> 得 <math><mrow><mi>I</mi><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mo>&#x02212;</mo><mi>I</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mn>0</mn></mrow></math>。",
          "因此 <math><mrow><mi>A</mi><mo>&#x02212;</mo><mi>I</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math>，即 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mi>I</mi></mrow></math>。若删去可逆条件，零矩阵也满足幂等性。"
        ],
        "page": 1,
        "key": 1,
        "pts": 3,
        "type": "判断",
        "sec": "一 判断题",
        "label": "7",
        "ref": "第三章 · 矩阵分解与标准形 · 第 22 页"
      },
      {
        "topic": "反 Hermite 矩阵空间的实维数",
        "cat": "线性空间与子空间",
        "link": "1-2",
        "more": [
          "1-9"
        ],
        "summary": "在实数域上计数，任意复数有两个实自由度，纯虚数只有一个。受共轭关系约束的两个位置不能重复计数。",
        "q": "对于矩阵通常的加法和数乘运算，实数域 <math><mrow><mi mathvariant=\"double-struck\">R</mi></mrow></math> 上的线性空间 <math><mrow><mi>V</mi><mo stretchy=\"false\">&#x00028;</mo><mi mathvariant=\"double-struck\">R</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x0007B;</mo><mi>A</mi><mo>&#x02208;</mo><msup><mi mathvariant=\"double-struck\">C</mi><mrow><mi>n</mi><mo>&#x000D7;</mo><mi>n</mi></mrow></msup><mi>:</mi><msup><mi>A</mi><mi>H</mi></msup><mo>&#x0003D;</mo><mo>&#x02212;</mo><mi>A</mi><mo stretchy=\"false\">&#x0007D;</mo></mrow></math> 的维数等于 ____。",
        "a": "<math><mrow><msup><mi>n</mi><mn>2</mn></msup></mrow></math>",
        "steps": [
          "对角元满足 <math><mrow><mover><mrow><msub><mi>a</mi><mrow><mi>i</mi><mi>i</mi></mrow></msub></mrow><mo accent=\"true\">&#x02015;</mo></mover><mo>&#x0003D;</mo><mo>&#x02212;</mo><msub><mi>a</mi><mrow><mi>i</mi><mi>i</mi></mrow></msub></mrow></math>，故为纯虚数或零。写成 <math><mrow><mi>i</mi><msub><mi>t</mi><mi>i</mi></msub></mrow></math>，其中 <math><mrow><msub><mi>t</mi><mi>i</mi></msub></mrow></math> 为实数，共有 <math><mrow><mi>n</mi></mrow></math> 个实参数。",
          "每个上三角位置 <math><mrow><mi>i</mi><mo>&#x0003C;</mo><mi>j</mi></mrow></math> 可以任取 <math><mrow><msub><mi>a</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>&#x0003D;</mo><msub><mi>u</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>&#x0002B;</mo><mi>i</mi><msub><mi>v</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow></math>。下三角对应元 <math><mrow><msub><mi>a</mi><mrow><mi>j</mi><mi>i</mi></mrow></msub><mo>&#x0003D;</mo><mo>&#x02212;</mo><mover><mrow><msub><mi>a</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub></mrow><mo accent=\"true\">&#x02015;</mo></mover></mrow></math> 已随之确定。",
          "严格上三角共有 <math><mrow><mi>n</mi><mo stretchy=\"false\">&#x00028;</mo><mi>n</mi><mo>&#x02212;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002F;</mo><mn>2</mn></mrow></math> 个位置，各贡献两个实参数。相加得 <math><mrow><msub><mi>dim</mi><mrow><mi mathvariant=\"double-struck\">R</mi></mrow></msub><mi>V</mi><mo>&#x0003D;</mo><mi>n</mi><mo>&#x0002B;</mo><mn>2</mn><mo>&#x000B7;</mo><mi>n</mi><mo stretchy=\"false\">&#x00028;</mo><mi>n</mi><mo>&#x02212;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002F;</mo><mn>2</mn><mo>&#x0003D;</mo><msup><mi>n</mi><mn>2</mn></msup></mrow></math>。"
        ],
        "page": 1,
        "key": 1,
        "pts": 4,
        "type": "填空",
        "sec": "二 填空题",
        "label": "1",
        "ref": "第一章 · 线性空间与内积空间 · 第 2 页"
      },
      {
        "topic": "特征值之和与迹",
        "cat": "特征值与秩",
        "link": "2-10",
        "more": [
          "3-13"
        ],
        "summary": "按代数重数计，方阵全部特征值之和等于迹，无需先求出特征值。",
        "q": "设 <math><mrow><msub><mi>&#x003BB;</mi><mn>1</mn></msub><mo>&#x0002C;</mo><msub><mi>&#x003BB;</mi><mn>2</mn></msub><mo>&#x0002C;</mo><msub><mi>&#x003BB;</mi><mn>3</mn></msub><mo>&#x0002C;</mo><msub><mi>&#x003BB;</mi><mn>4</mn></msub></mrow></math> 是矩阵 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>2</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>2</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math> 的特征值，求 <math><mrow><msubsup><mo>&#x02211;</mo><mrow><mi>i</mi><mo>&#x0003D;</mo><mn>1</mn></mrow><mn>4</mn></msubsup><msub><mi>&#x003BB;</mi><mi>i</mi></msub><mo>&#x0003D;</mo></mrow></math> ____。",
        "a": "6",
        "steps": [
          "特征多项式 <math><mrow><mo movablelimits=\"true\">det</mo><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mi>I</mi><mo>&#x02212;</mo><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math> 的三次项系数为 <math><mrow><mo>&#x02212;</mo><mo>tr</mo><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。",
          "从因式分解 <math><mrow><msubsup><mo>&#x0220F;</mo><mrow><mi>i</mi><mo>&#x0003D;</mo><mn>1</mn></mrow><mn>4</mn></msubsup><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo>&#x02212;</mo><msub><mi>&#x003BB;</mi><mi>i</mi></msub><mo stretchy=\"false\">&#x00029;</mo></mrow></math> 读取同一项，得系数为 <math><mrow><mo>&#x02212;</mo><msubsup><mo>&#x02211;</mo><mrow><mi>i</mi><mo>&#x0003D;</mo><mn>1</mn></mrow><mn>4</mn></msubsup><msub><mi>&#x003BB;</mi><mi>i</mi></msub></mrow></math>。",
          "比较系数，<math><mrow><msubsup><mo>&#x02211;</mo><mrow><mi>i</mi><mo>&#x0003D;</mo><mn>1</mn></mrow><mn>4</mn></msubsup><msub><mi>&#x003BB;</mi><mi>i</mi></msub><mo>&#x0003D;</mo><mo>tr</mo><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mn>1</mn><mo>&#x0002B;</mo><mn>2</mn><mo>&#x0002B;</mo><mn>2</mn><mo>&#x0002B;</mo><mn>1</mn><mo>&#x0003D;</mo><mn>6</mn></mrow></math>。"
        ],
        "page": 1,
        "key": 1,
        "pts": 4,
        "type": "填空",
        "sec": "二 填空题",
        "label": "2",
        "ref": "第二章 · 线性映射与线性变换 · 第 10 页"
      },
      {
        "topic": "秩一投影、谱半径与矩阵幂相关性",
        "cat": "谱半径",
        "link": "4-12",
        "more": [
          "3-15",
          "3-22"
        ],
        "summary": "最小多项式次数是使单位阵与后续各次幂首次线性相关的最高次数。先在投影的像和核上分别考察矩阵的作用。",
        "q": "设 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mi>I</mi><mo>&#x02212;</mo><mn>3</mn><mi>w</mi><msup><mi>w</mi><mi>T</mi></msup></mrow></math>，其中 <math><mrow><mi>I</mi></mrow></math> 为单位矩阵，<math><mrow><mi>w</mi></mrow></math> 是给定的单位实向量。求谱半径 <math><mrow><mi>&#x003C1;</mi><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo></mrow></math> ____。<br>若 <math><mrow><mi>I</mi><mo>&#x0002C;</mo><mi>A</mi><mo>&#x0002C;</mo><msup><mi>A</mi><mn>2</mn></msup><mo>&#x0002C;</mo><mi>&#x02026;</mi><mo>&#x0002C;</mo><msup><mi>A</mi><mi>l</mi></msup></mrow></math> 线性无关，而 <math><mrow><mi>I</mi><mo>&#x0002C;</mo><mi>A</mi><mo>&#x0002C;</mo><msup><mi>A</mi><mn>2</mn></msup><mo>&#x0002C;</mo><mi>&#x02026;</mi><mo>&#x0002C;</mo><msup><mi>A</mi><mrow><mi>l</mi><mo>&#x0002B;</mo><mn>1</mn></mrow></msup></mrow></math> 线性相关，则 <math><mrow><mi>l</mi><mo>&#x0003D;</mo></mrow></math> ____。",
        "a": "<math><mrow><mi>&#x003C1;</mi><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mn>2</mn></mrow></math>，<math><mrow><mi>l</mi><mo>&#x0003D;</mo><mn>1</mn></mrow></math>（按向量维数至少为 2 作答）。",
        "steps": [
          "记 <math><mrow><mi>P</mi><mo>&#x0003D;</mo><mi>w</mi><msup><mi>w</mi><mi>T</mi></msup></mrow></math>，由 <math><mrow><msup><mi>w</mi><mi>T</mi></msup><mi>w</mi><mo>&#x0003D;</mo><mn>1</mn></mrow></math> 得 <math><mrow><msup><mi>P</mi><mn>2</mn></msup><mo>&#x0003D;</mo><mi>P</mi></mrow></math>。于是 <math><mrow><mi>A</mi><mi>w</mi><mo>&#x0003D;</mo><mo>&#x02212;</mo><mn>2</mn><mi>w</mi></mrow></math>，而 <math><mrow><mi>x</mi><mi>&#x027C2;</mi><mi>w</mi></mrow></math> 时 <math><mrow><mi>A</mi><mi>x</mi><mo>&#x0003D;</mo><mi>x</mi></mrow></math>。",
          "当 <math><mrow><mi>n</mi><mo>&#x02265;</mo><mn>2</mn></mrow></math> 时两个特征值 <math><mrow><mo>&#x02212;</mo><mn>2</mn><mo>&#x0002C;</mo><mn>1</mn></mrow></math> 都出现，故 <math><mrow><mi>&#x003C1;</mi><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mo>max</mo><mo stretchy=\"false\">&#x0007B;</mo><mn>2</mn><mo>&#x0002C;</mo><mn>1</mn><mo stretchy=\"false\">&#x0007D;</mo><mo>&#x0003D;</mo><mn>2</mn></mrow></math>。又因 <math><mrow><mi>A</mi></mrow></math> 非标量阵，<math><mrow><mi>I</mi><mo>&#x0002C;</mo><mi>A</mi></mrow></math> 线性无关。",
          "展开 <math><mrow><msup><mi>A</mi><mn>2</mn></msup><mo>&#x0003D;</mo><mi>I</mi><mo>&#x02212;</mo><mn>6</mn><mi>P</mi><mo>&#x0002B;</mo><mn>9</mn><msup><mi>P</mi><mn>2</mn></msup><mo>&#x0003D;</mo><mi>I</mi><mo>&#x0002B;</mo><mn>3</mn><mi>P</mi><mo>&#x0003D;</mo><mn>2</mn><mi>I</mi><mo>&#x02212;</mo><mi>A</mi></mrow></math>。所以 <math><mrow><mi>I</mi><mo>&#x0002C;</mo><mi>A</mi><mo>&#x0002C;</mo><msup><mi>A</mi><mn>2</mn></msup></mrow></math> 线性相关，首次出现关系的次数为 <math><mrow><mi>l</mi><mo>&#x0002B;</mo><mn>1</mn><mo>&#x0003D;</mo><mn>2</mn></mrow></math>，即 <math><mrow><mi>l</mi><mo>&#x0003D;</mo><mn>1</mn></mrow></math>。",
          "原题没有注明维数，随卷解答按 <math><mrow><mi>n</mi><mo>&#x02265;</mo><mn>2</mn></mrow></math> 给出。若允许一维，则 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mo stretchy=\"false\">[</mo><mo>&#x02212;</mo><mn>2</mn><mo stretchy=\"false\">]</mo></mrow></math>，谱半径仍为 2，而 <math><mrow><mi>I</mi><mo>&#x0002C;</mo><mi>A</mi></mrow></math> 已相关，此时 <math><mrow><mi>l</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math>。"
        ],
        "page": 1,
        "key": 1,
        "pts": 8,
        "type": "填空",
        "sec": "二 填空题",
        "label": "3",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 12 页"
      },
      {
        "topic": "由幂零指数求最小多项式",
        "cat": "最小多项式",
        "link": "3-15",
        "more": [
          "3-29"
        ],
        "summary": "若矩阵只有一个特征值，减去该特征值乘单位阵后，首次使矩阵幂为零的正整数就是所求因子的指数。",
        "q": "设 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>2</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>3</mn></mtd><mtd><mn>2</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>，则 <math><mrow><mi>A</mi></mrow></math> 的最小多项式 <math><mrow><mi>m</mi><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo></mrow></math> ____。",
        "a": "<math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo>&#x02212;</mo><mn>1</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mn>3</mn></msup></mrow></math>",
        "steps": [
          "<math><mrow><mi>A</mi></mrow></math> 是下三角矩阵，对角元全为 1。其最小多项式形如 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo>&#x02212;</mo><mn>1</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>s</mi></msup></mrow></math>，其中 <math><mrow><mn>1</mn><mo>&#x02264;</mo><mi>s</mi><mo>&#x02264;</mo><mn>3</mn></mrow></math>。",
          "令 <math><mrow><mi>N</mi><mo>&#x0003D;</mo><mi>A</mi><mo>&#x02212;</mo><mi>I</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>2</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>3</mn></mtd><mtd><mn>2</mn></mtd><mtd><mn>0</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>，计算 <math><mrow><msup><mi>N</mi><mn>2</mn></msup><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>4</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd></mtr></mtable><mo>&#x0005D;</mo><mo>&#x02260;</mo><mn>0</mn></mrow></math>。",
          "<math><mrow><msup><mi>N</mi><mn>2</mn></msup></mrow></math> 的第三行乘 <math><mrow><mi>N</mi></mrow></math> 只取第一行的 4 倍，因此 <math><mrow><msup><mi>N</mi><mn>3</mn></msup><mo>&#x0003D;</mo><mn>0</mn></mrow></math>。最小的指数为 3，故 <math><mrow><mi>m</mi><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo>&#x02212;</mo><mn>1</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mn>3</mn></msup></mrow></math>。"
        ],
        "page": 1,
        "key": 1,
        "pts": 4,
        "type": "填空",
        "sec": "二 填空题",
        "label": "4",
        "ref": "第三章 · 矩阵分解与标准形 · 第 15 页"
      },
      {
        "topic": "换基矩阵与核、像的维数",
        "cat": "坐标与换基",
        "link": "2-8",
        "more": [
          "2-6",
          "5-1"
        ],
        "summary": "把新基向量在旧基下的坐标依次排成列得到过渡矩阵 <math><mrow><mi>C</mi></mrow></math>。同一映射在两组基下的矩阵满足 <math><mrow><mi>A</mi><mi>C</mi><mo>&#x0003D;</mo><mi>C</mi><mi>B</mi></mrow></math>。",
        "q": "已知 <math><mrow><msub><mi>&#x003BE;</mi><mn>1</mn></msub><mo>&#x0002C;</mo><msub><mi>&#x003BE;</mi><mn>2</mn></msub><mo>&#x0002C;</mo><msub><mi>&#x003BE;</mi><mn>3</mn></msub><mo>&#x0002C;</mo><msub><mi>&#x003BE;</mi><mn>4</mn></msub></mrow></math> 是线性空间 <math><mrow><mi>V</mi></mrow></math> 的一组基，线性变换 <math><mrow><mi>T</mi></mrow></math> 在这组基下的矩阵为<br><math><mrow><mi>A</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>2</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mo>&#x02212;</mo><mn>1</mn></mtd><mtd><mn>2</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>3</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd><mtd><mn>5</mn></mtd><mtd><mn>5</mn></mtd></mtr><mtr><mtd><mn>2</mn></mtd><mtd><mo>&#x02212;</mo><mn>2</mn></mtd><mtd><mn>1</mn></mtd><mtd><mo>&#x02212;</mo><mn>2</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。<br>设 <math><mrow><msub><mi>&#x003B7;</mi><mn>1</mn></msub><mo>&#x0003D;</mo><msub><mi>&#x003BE;</mi><mn>1</mn></msub><mo>&#x02212;</mo><mn>2</mn><msub><mi>&#x003BE;</mi><mn>2</mn></msub><mo>&#x0002B;</mo><msub><mi>&#x003BE;</mi><mn>4</mn></msub></mrow></math>，<math><mrow><msub><mi>&#x003B7;</mi><mn>2</mn></msub><mo>&#x0003D;</mo><mn>3</mn><msub><mi>&#x003BE;</mi><mn>2</mn></msub><mo>&#x02212;</mo><msub><mi>&#x003BE;</mi><mn>3</mn></msub><mo>&#x02212;</mo><msub><mi>&#x003BE;</mi><mn>4</mn></msub></mrow></math>，<math><mrow><msub><mi>&#x003B7;</mi><mn>3</mn></msub><mo>&#x0003D;</mo><msub><mi>&#x003BE;</mi><mn>3</mn></msub><mo>&#x0002B;</mo><msub><mi>&#x003BE;</mi><mn>4</mn></msub></mrow></math>，<math><mrow><msub><mi>&#x003B7;</mi><mn>4</mn></msub><mo>&#x0003D;</mo><mn>4</mn><msub><mi>&#x003BE;</mi><mn>4</mn></msub></mrow></math>。<br>（1）证明这四个向量也构成 <math><mrow><mi>V</mi></mrow></math> 的一组基。<br>（2）求 <math><mrow><mi>T</mi></mrow></math> 在新基下的矩阵 <math><mrow><mi>B</mi></mrow></math>。<br>（3）求 <math><mrow><mi>N</mi><mo stretchy=\"false\">&#x00028;</mo><mi>T</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math> 与 <math><mrow><mi>R</mi><mo stretchy=\"false\">&#x00028;</mo><mi>T</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math> 的维数。",
        "a": "（1）四个向量构成基，<math><mrow><mo movablelimits=\"true\">det</mo><mi>C</mi><mo>&#x0003D;</mo><mn>12</mn></mrow></math>。<br>（2）<math><mrow><mi>B</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>2</mn></mtd><mtd><mo>&#x02212;</mo><mn>3</mn></mtd><mtd><mn>3</mn></mtd><mtd><mn>4</mn></mtd></mtr><mtr><mtd><mfrac><mn>2</mn><mn>3</mn></mfrac></mtd><mtd><mo>&#x02212;</mo><mfrac><mn>4</mn><mn>3</mn></mfrac></mtd><mtd><mfrac><mrow><mn>10</mn></mrow><mn>3</mn></mfrac></mtd><mtd><mfrac><mrow><mn>20</mn></mrow><mn>3</mn></mfrac></mtd></mtr><mtr><mtd><mfrac><mn>8</mn><mn>3</mn></mfrac></mtd><mtd><mo>&#x02212;</mo><mfrac><mrow><mn>16</mn></mrow><mn>3</mn></mfrac></mtd><mtd><mfrac><mrow><mn>40</mn></mrow><mn>3</mn></mfrac></mtd><mtd><mfrac><mrow><mn>80</mn></mrow><mn>3</mn></mfrac></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mfrac><mn>1</mn><mn>2</mn></mfrac></mtd><mtd><mo>&#x02212;</mo><mfrac><mn>7</mn><mn>2</mn></mfrac></mtd><mtd><mo>&#x02212;</mo><mn>8</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。<br>（3）<math><mrow><mi>dim</mi><mi>N</mi><mo stretchy=\"false\">&#x00028;</mo><mi>T</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mn>2</mn></mrow></math>，<math><mrow><mi>dim</mi><mi>R</mi><mo stretchy=\"false\">&#x00028;</mo><mi>T</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mn>2</mn></mrow></math>。",
        "steps": [
          "（1）记两组基为 <math><mrow><mi>&#x003BE;</mi></mrow></math> 和 <math><mrow><mi>&#x003B7;</mi></mrow></math>。由 <math><mrow><mi>&#x003B7;</mi><mo>&#x0003D;</mo><mi>&#x003BE;</mi><mi>C</mi></mrow></math>，逐列写出 <math><mrow><mi>C</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mo>&#x02212;</mo><mn>2</mn></mtd><mtd><mn>3</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mo>&#x02212;</mo><mn>1</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mo>&#x02212;</mo><mn>1</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>4</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。下三角阵的行列式为 <math><mrow><mn>1</mn><mo>&#x000B7;</mo><mn>3</mn><mo>&#x000B7;</mo><mn>1</mn><mo>&#x000B7;</mo><mn>4</mn><mo>&#x0003D;</mo><mn>12</mn><mo>&#x02260;</mo><mn>0</mn></mrow></math>，因此 <math><mrow><mi>C</mi></mrow></math> 可逆，新向量构成一组基。",
          "（2）由 <math><mrow><mi>T</mi><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003B7;</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mi>T</mi><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BE;</mi><mo stretchy=\"false\">&#x00029;</mo><mi>C</mi><mo>&#x0003D;</mo><mi>&#x003BE;</mi><mi>A</mi><mi>C</mi></mrow></math>，又有 <math><mrow><mi>T</mi><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003B7;</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mi>&#x003B7;</mi><mi>B</mi><mo>&#x0003D;</mo><mi>&#x003BE;</mi><mi>C</mi><mi>B</mi></mrow></math>，比较坐标得 <math><mrow><mi>B</mi><mo>&#x0003D;</mo><msup><mi>C</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mi>A</mi><mi>C</mi></mrow></math>。",
          "解 <math><mrow><mi>C</mi><mi>y</mi><mo>&#x0003D;</mo><mi>x</mi></mrow></math>。由前两行得 <math><mrow><msub><mi>y</mi><mn>1</mn></msub><mo>&#x0003D;</mo><msub><mi>x</mi><mn>1</mn></msub></mrow></math>，<math><mrow><msub><mi>y</mi><mn>2</mn></msub><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>2</mn><msub><mi>x</mi><mn>1</mn></msub><mo>&#x0002B;</mo><msub><mi>x</mi><mn>2</mn></msub><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002F;</mo><mn>3</mn></mrow></math>。第三行给出 <math><mrow><msub><mi>y</mi><mn>3</mn></msub><mo>&#x0003D;</mo><msub><mi>x</mi><mn>3</mn></msub><mo>&#x0002B;</mo><msub><mi>y</mi><mn>2</mn></msub></mrow></math>，第四行给出 <math><mrow><msub><mi>y</mi><mn>4</mn></msub><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><msub><mi>x</mi><mn>4</mn></msub><mo>&#x02212;</mo><msub><mi>x</mi><mn>1</mn></msub><mo>&#x02212;</mo><msub><mi>x</mi><mn>3</mn></msub><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002F;</mo><mn>4</mn></mrow></math>。因此<br><math><mrow><msup><mi>C</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>2</mn><mo>&#x0002F;</mo><mn>3</mn></mtd><mtd><mn>1</mn><mo>&#x0002F;</mo><mn>3</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>2</mn><mo>&#x0002F;</mo><mn>3</mn></mtd><mtd><mn>1</mn><mo>&#x0002F;</mo><mn>3</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mo>&#x02212;</mo><mn>1</mn><mo>&#x0002F;</mo><mn>4</mn></mtd><mtd><mn>0</mn></mtd><mtd><mo>&#x02212;</mo><mn>1</mn><mo>&#x0002F;</mo><mn>4</mn></mtd><mtd><mn>1</mn><mo>&#x0002F;</mo><mn>4</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。",
          "先求 <math><mrow><mi>A</mi><mi>C</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>2</mn></mtd><mtd><mo>&#x02212;</mo><mn>3</mn></mtd><mtd><mn>3</mn></mtd><mtd><mn>4</mn></mtd></mtr><mtr><mtd><mo>&#x02212;</mo><mn>2</mn></mtd><mtd><mn>2</mn></mtd><mtd><mn>4</mn></mtd><mtd><mn>12</mn></mtd></mtr><mtr><mtd><mn>2</mn></mtd><mtd><mo>&#x02212;</mo><mn>4</mn></mtd><mtd><mn>10</mn></mtd><mtd><mn>20</mn></mtd></mtr><mtr><mtd><mn>4</mn></mtd><mtd><mo>&#x02212;</mo><mn>5</mn></mtd><mtd><mo>&#x02212;</mo><mn>1</mn></mtd><mtd><mo>&#x02212;</mo><mn>8</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。再左乘 <math><mrow><msup><mi>C</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup></mrow></math>，得到<br><math><mrow><mi>B</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>2</mn></mtd><mtd><mo>&#x02212;</mo><mn>3</mn></mtd><mtd><mn>3</mn></mtd><mtd><mn>4</mn></mtd></mtr><mtr><mtd><mfrac><mn>2</mn><mn>3</mn></mfrac></mtd><mtd><mo>&#x02212;</mo><mfrac><mn>4</mn><mn>3</mn></mfrac></mtd><mtd><mfrac><mrow><mn>10</mn></mrow><mn>3</mn></mfrac></mtd><mtd><mfrac><mrow><mn>20</mn></mrow><mn>3</mn></mfrac></mtd></mtr><mtr><mtd><mfrac><mn>8</mn><mn>3</mn></mfrac></mtd><mtd><mo>&#x02212;</mo><mfrac><mrow><mn>16</mn></mrow><mn>3</mn></mfrac></mtd><mtd><mfrac><mrow><mn>40</mn></mrow><mn>3</mn></mfrac></mtd><mtd><mfrac><mrow><mn>80</mn></mrow><mn>3</mn></mfrac></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mfrac><mn>1</mn><mn>2</mn></mfrac></mtd><mtd><mo>&#x02212;</mo><mfrac><mn>7</mn><mn>2</mn></mfrac></mtd><mtd><mo>&#x02212;</mo><mn>8</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。例如第二行是 <math><mrow><mi>A</mi><mi>C</mi></mrow></math> 第一行的 <math><mrow><mn>2</mn><mo>&#x0002F;</mo><mn>3</mn></mrow></math> 加第二行的 <math><mrow><mn>1</mn><mo>&#x0002F;</mo><mn>3</mn></mrow></math>。",
          "（3）对 <math><mrow><mi>A</mi></mrow></math> 依次作 <math><mrow><msub><mi>R</mi><mn>2</mn></msub><mo>&#x02190;</mo><msub><mi>R</mi><mn>2</mn></msub><mo>&#x0002B;</mo><msub><mi>R</mi><mn>1</mn></msub></mrow></math>，<math><mrow><msub><mi>R</mi><mn>3</mn></msub><mo>&#x02190;</mo><msub><mi>R</mi><mn>3</mn></msub><mo>&#x02212;</mo><msub><mi>R</mi><mn>1</mn></msub></mrow></math>，<math><mrow><msub><mi>R</mi><mn>4</mn></msub><mo>&#x02190;</mo><msub><mi>R</mi><mn>4</mn></msub><mo>&#x02212;</mo><mn>2</mn><msub><mi>R</mi><mn>1</mn></msub></mrow></math>。后三行依次为 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>0</mn><mo>&#x0002C;</mo><mn>2</mn><mo>&#x0002C;</mo><mn>3</mn><mo>&#x0002C;</mo><mn>4</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>、<math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>0</mn><mo>&#x0002C;</mo><mn>2</mn><mo>&#x0002C;</mo><mn>3</mn><mo>&#x0002C;</mo><mn>4</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math> 及 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>0</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>2</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>3</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>4</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。",
          "第三行减第二行，第四行加第二行，得 <math><mrow><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>2</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>2</mn></mtd><mtd><mn>3</mn></mtd><mtd><mn>4</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。所以 <math><mrow><mi>dim</mi><mi>R</mi><mo stretchy=\"false\">&#x00028;</mo><mi>T</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mn>2</mn></mrow></math>，<math><mrow><mi>dim</mi><mi>N</mi><mo stretchy=\"false\">&#x00028;</mo><mi>T</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mn>4</mn><mo>&#x02212;</mo><mn>2</mn><mo>&#x0003D;</mo><mn>2</mn></mrow></math>。",
          "补充核与像的基。原基坐标满足 <math><mrow><msub><mi>x</mi><mn>1</mn></msub><mo>&#x0003D;</mo><mo>&#x02212;</mo><mn>2</mn><msub><mi>x</mi><mn>3</mn></msub><mo>&#x02212;</mo><msub><mi>x</mi><mn>4</mn></msub></mrow></math>，<math><mrow><msub><mi>x</mi><mn>2</mn></msub><mo>&#x0003D;</mo><mo>&#x02212;</mo><mn>3</mn><msub><mi>x</mi><mn>3</mn></msub><mo>&#x0002F;</mo><mn>2</mn><mo>&#x02212;</mo><mn>2</mn><msub><mi>x</mi><mn>4</mn></msub></mrow></math>。令 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><msub><mi>x</mi><mn>3</mn></msub><mo>&#x0002C;</mo><msub><mi>x</mi><mn>4</mn></msub><mo stretchy=\"false\">&#x00029;</mo></mrow></math> 分别取 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>2</mn><mo>&#x0002C;</mo><mn>0</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>、<math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>0</mn><mo>&#x0002C;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>，得核的一组基坐标 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mo>&#x02212;</mo><mn>4</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>3</mn><mo>&#x0002C;</mo><mn>2</mn><mo>&#x0002C;</mo><mn>0</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math> 与 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mo>&#x02212;</mo><mn>1</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>2</mn><mo>&#x0002C;</mo><mn>0</mn><mo>&#x0002C;</mo><mn>1</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>。原矩阵前两列 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>2</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>、<math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>0</mn><mo>&#x0002C;</mo><mn>2</mn><mo>&#x0002C;</mo><mn>2</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>2</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math> 是像的一组基坐标。"
        ],
        "page": 2,
        "key": 2,
        "pts": 15,
        "type": "解答",
        "sec": "解答题",
        "label": "三",
        "ref": "第二章 · 线性映射与线性变换 · 第 8 页"
      },
      {
        "topic": "盖氏圆盘隔离与行列式下界",
        "cat": "盖尔圆盘",
        "link": "4-14",
        "more": [
          "4-15"
        ],
        "summary": "行圆盘的圆心为对角元，半径为同行其余元素的模之和。每个孤立圆盘包含一个特征值，按代数重数计。实矩阵的非实根成共轭对。",
        "q": "用盖氏圆盘定理证明下列矩阵 <math><mrow><mi>A</mi></mrow></math> 有 <math><mrow><mi>n</mi></mrow></math> 个互异实特征根，并且 <math><mrow><mo stretchy=\"false\">&#x0007C;</mo><mi>A</mi><mo stretchy=\"false\">&#x0007C;</mo><mo>&#x0003E;</mo><mn>1</mn><mo>&#x000B7;</mo><mn>3</mn><mo>&#x000B7;</mo><mn>5</mn><mo>&#x022EF;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>2</mn><mi>n</mi><mo>&#x02212;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。<br><math><mrow><mi>A</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>2</mn></mtd><mtd><mn>2</mn><mo>&#x0002F;</mo><mi>n</mi></mtd><mtd><mn>1</mn><mo>&#x0002F;</mo><mi>n</mi></mtd><mtd><mo>&#x022EF;</mo></mtd><mtd><mn>1</mn><mo>&#x0002F;</mo><mi>n</mi></mtd></mtr><mtr><mtd><mn>1</mn><mo>&#x0002F;</mo><mi>n</mi></mtd><mtd><mn>4</mn></mtd><mtd><mn>1</mn><mo>&#x0002F;</mo><mi>n</mi></mtd><mtd><mo>&#x022EF;</mo></mtd><mtd><mn>1</mn><mo>&#x0002F;</mo><mi>n</mi></mtd></mtr><mtr><mtd><mo>&#x022EE;</mo></mtd><mtd><mo>&#x022EE;</mo></mtd><mtd><mo>&#x022F1;</mo></mtd><mtd><mo>&#x022F1;</mo></mtd><mtd><mo>&#x022EE;</mo></mtd></mtr><mtr><mtd><mn>1</mn><mo>&#x0002F;</mo><mi>n</mi></mtd><mtd><mo>&#x022EF;</mo></mtd><mtd><mn>1</mn><mo>&#x0002F;</mo><mi>n</mi></mtd><mtd><mn>2</mn><mi>n</mi><mo>&#x02212;</mo><mn>2</mn></mtd><mtd><mn>1</mn><mo>&#x0002F;</mo><mi>n</mi></mtd></mtr><mtr><mtd><mn>1</mn><mo>&#x0002F;</mo><mi>n</mi></mtd><mtd><mo>&#x022EF;</mo></mtd><mtd><mn>1</mn><mo>&#x0002F;</mo><mi>n</mi></mtd><mtd><mn>1</mn><mo>&#x0002F;</mo><mi>n</mi></mtd><mtd><mn>2</mn><mi>n</mi></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。<br>其中 <math><mrow><msub><mi>a</mi><mrow><mn>12</mn></mrow></msub><mo>&#x0003D;</mo><mn>2</mn><mo>&#x0002F;</mo><mi>n</mi></mrow></math>，其余非对角元均为 <math><mrow><mn>1</mn><mo>&#x0002F;</mo><mi>n</mi></mrow></math>。",
        "a": "每个圆盘恰含一个实根。按圆盘编号，<math><mrow><msub><mi>&#x003BB;</mi><mn>1</mn></msub><mo>&#x02265;</mo><mn>1</mn></mrow></math>，其余 <math><mrow><msub><mi>&#x003BB;</mi><mi>i</mi></msub><mo>&#x0003E;</mo><mn>2</mn><mi>i</mi><mo>&#x02212;</mo><mn>1</mn></mrow></math>，故 <math><mrow><mo movablelimits=\"true\">det</mo><mi>A</mi><mo>&#x0003E;</mo><msubsup><mo>&#x0220F;</mo><mrow><mi>i</mi><mo>&#x0003D;</mo><mn>1</mn></mrow><mi>n</mi></msubsup><mo stretchy=\"false\">&#x00028;</mo><mn>2</mn><mi>i</mi><mo>&#x02212;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。",
        "steps": [
          "第 <math><mrow><mi>i</mi></mrow></math> 行的圆心为 <math><mrow><mn>2</mn><mi>i</mi></mrow></math>。第一行的半径 <math><mrow><msub><mi>r</mi><mn>1</mn></msub><mo>&#x0003D;</mo><mn>2</mn><mo>&#x0002F;</mo><mi>n</mi><mo>&#x0002B;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>n</mi><mo>&#x02212;</mo><mn>2</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002F;</mo><mi>n</mi><mo>&#x0003D;</mo><mn>1</mn></mrow></math>。其余各行 <math><mrow><msub><mi>r</mi><mi>i</mi></msub><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>n</mi><mo>&#x02212;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002F;</mo><mi>n</mi><mo>&#x0003D;</mo><mn>1</mn><mo>&#x02212;</mo><mn>1</mn><mo>&#x0002F;</mo><mi>n</mi></mrow></math>。",
          "任意两圆心间距至少为 2，半径和至多为 <math><mrow><mn>2</mn><mo>&#x02212;</mo><mn>1</mn><mo>&#x0002F;</mo><mi>n</mi><mo>&#x0003C;</mo><mn>2</mn></mrow></math>。闭圆盘两两分离，由隔离定理，每个盘内恰有一个根，所以这些根互异。<figure class=\"discs\"><figcaption>取 n = 4 时的四个行盖尔圆盘</figcaption><svg viewBox=\"0 0 610 235\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　2，半径 1。D₂　4，半径 3/4。D₃　6，半径 3/4。D₄　8，半径 3/4\"><rect width=\"610\" height=\"235\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V210\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"229\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M101.29 17 V210\" stroke=\"#dae6eb\"/><text x=\"101.29\" y=\"229\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1</text><path d=\"M159.57 17 V210\" stroke=\"#dae6eb\"/><text x=\"159.57\" y=\"229\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M217.86 17 V210\" stroke=\"#dae6eb\"/><text x=\"217.86\" y=\"229\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M276.14 17 V210\" stroke=\"#dae6eb\"/><text x=\"276.14\" y=\"229\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M334.43 17 V210\" stroke=\"#dae6eb\"/><text x=\"334.43\" y=\"229\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">5</text><path d=\"M392.71 17 V210\" stroke=\"#dae6eb\"/><text x=\"392.71\" y=\"229\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M451.0 17 V210\" stroke=\"#dae6eb\"/><text x=\"451.0\" y=\"229\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">7</text><path d=\"M509.29 17 V210\" stroke=\"#dae6eb\"/><text x=\"509.29\" y=\"229\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M567.57 17 V210\" stroke=\"#dae6eb\"/><text x=\"567.57\" y=\"229\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">9</text><path d=\"M32 175.79 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"181.79\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1</text><path d=\"M32 117.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"123.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 59.21 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"65.21000000000001\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1</text><path d=\"M31 117.5 H589 l-9 -4 m9 4 l-9 4 M43.0 210 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"107.5\">Re</text><text x=\"52.0\" y=\"22\">Im</text></g><circle cx=\"159.57\" cy=\"117.5\" r=\"58.29\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"159.57\" cy=\"117.5\" r=\"4\" fill=\"#006d66\"/><text x=\"159.57\" y=\"47.21\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"276.14\" cy=\"117.5\" r=\"43.71\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"276.14\" cy=\"117.5\" r=\"4\" fill=\"#365ec0\"/><text x=\"276.14\" y=\"61.78999999999999\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"392.71\" cy=\"117.5\" r=\"43.71\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"392.71\" cy=\"117.5\" r=\"4\" fill=\"#a44c10\"/><text x=\"392.71\" y=\"61.78999999999999\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"509.29\" cy=\"117.5\" r=\"43.71\" fill=\"#814298\" fill-opacity=\".11\" stroke=\"#814298\" stroke-width=\"2.6\"/><circle cx=\"509.29\" cy=\"117.5\" r=\"4\" fill=\"#814298\"/><text x=\"509.29\" y=\"61.78999999999999\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#814298\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₄</text><g class=\"eigmarks\"><path d=\"M149.1 111.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M270.3 111.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M387.2 111.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M507.11 111.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　2，半径 1</span><span style=\"color:#365ec0\">D₂　4，半径 3/4</span><span style=\"color:#a44c10\">D₃　6，半径 3/4</span><span style=\"color:#814298\">D₄　8，半径 3/4</span></div><p>首盘最左端为 1。其余各盘的左端分别为 3.25、5.25、7.25，均严格大于对应的奇数。</p><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 1.923，4.003，6.008，8.066。这些近似值仅用于核对图形。</p></details></figure>",
          "因为 <math><mrow><mi>A</mi></mrow></math> 是实矩阵，非实根必与其共轭根同时出现。圆心都在实轴上，这两个根到同一圆心等距，会落在同一盘内，与每盘恰有一个根矛盾。故全部根为实数。",
          "把第 <math><mrow><mi>i</mi></mrow></math> 个盘中的根记作 <math><mrow><msub><mi>&#x003BB;</mi><mi>i</mi></msub></mrow></math>。第一盘给出 <math><mrow><mn>1</mn><mo>&#x02264;</mo><msub><mi>&#x003BB;</mi><mn>1</mn></msub><mo>&#x02264;</mo><mn>3</mn></mrow></math>。当 <math><mrow><mi>i</mi><mo>&#x02265;</mo><mn>2</mn></mrow></math> 时，<math><mrow><mn>2</mn><mi>i</mi><mo>&#x02212;</mo><mn>1</mn><mo>&#x0003C;</mo><mn>2</mn><mi>i</mi><mo>&#x02212;</mo><mn>1</mn><mo>&#x0002B;</mo><mn>1</mn><mo>&#x0002F;</mo><mi>n</mi><mo>&#x02264;</mo><msub><mi>&#x003BB;</mi><mi>i</mi></msub><mo>&#x02264;</mo><mn>2</mn><mi>i</mi><mo>&#x0002B;</mo><mn>1</mn><mo>&#x02212;</mo><mn>1</mn><mo>&#x0002F;</mo><mi>n</mi></mrow></math>。",
          "各下界都为正，且至少第二个根满足严格不等式。因此 <math><mrow><mo movablelimits=\"true\">det</mo><mi>A</mi><mo>&#x0003D;</mo><msubsup><mo>&#x0220F;</mo><mrow><mi>i</mi><mo>&#x0003D;</mo><mn>1</mn></mrow><mi>n</mi></msubsup><msub><mi>&#x003BB;</mi><mi>i</mi></msub><mo>&#x0003E;</mo><mn>1</mn><mo>&#x000B7;</mo><mn>3</mn><mo>&#x022EF;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>2</mn><mi>n</mi><mo>&#x02212;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。随卷解答后段把其余行半径写成 <math><mrow><mn>1</mn><mo>&#x0002F;</mo><mi>n</mi></mrow></math>，这里按行求和采用 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>n</mi><mo>&#x02212;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002F;</mo><mi>n</mi></mrow></math>。"
        ],
        "page": 2,
        "key": "2–3",
        "pts": 12,
        "type": "解答",
        "sec": "解答题",
        "label": "四",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 14 页"
      },
      {
        "topic": "三阶 Jordan 块的矩阵指数",
        "cat": "矩阵函数",
        "link": "4-21",
        "more": [
          "4-20",
          "4-23"
        ],
        "summary": "把 Jordan 块拆成标量阵与幂零矩阵之和。两者可交换，指数可拆成乘积，幂零部分的级数在有限项后截断。",
        "q": "设矩阵 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>2</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>2</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>2</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>，求矩阵 <math><mrow><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup></mrow></math>。",
        "a": "<math><mrow><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup></mtd><mtd><mi>t</mi><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup></mtd><mtd><mfrac><mrow><msup><mi>t</mi><mn>2</mn></msup></mrow><mrow><mn>2</mn></mrow></mfrac><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup></mtd><mtd><mi>t</mi><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。",
        "steps": [
          "令 <math><mrow><mi>N</mi><mo>&#x0003D;</mo><mi>A</mi><mo>&#x02212;</mo><mn>2</mn><mi>I</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。直接相乘得 <math><mrow><msup><mi>N</mi><mn>2</mn></msup><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>，<math><mrow><msup><mi>N</mi><mn>3</mn></msup><mo>&#x0003D;</mo><mn>0</mn></mrow></math>。",
          "由于 <math><mrow><mn>2</mn><mi>I</mi></mrow></math> 与 <math><mrow><mi>N</mi></mrow></math> 可交换，<math><mrow><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup><mo>&#x0003D;</mo><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi><mi>I</mi></mrow></msup><msup><mi>e</mi><mrow><mi>t</mi><mi>N</mi></mrow></msup><mo>&#x0003D;</mo><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup><msup><mi>e</mi><mrow><mi>t</mi><mi>N</mi></mrow></msup></mrow></math>。展开后 <math><mrow><msup><mi>e</mi><mrow><mi>t</mi><mi>N</mi></mrow></msup><mo>&#x0003D;</mo><mi>I</mi><mo>&#x0002B;</mo><mi>t</mi><mi>N</mi><mo>&#x0002B;</mo><mfrac><mrow><msup><mi>t</mi><mn>2</mn></msup></mrow><mrow><mn>2</mn></mrow></mfrac><msup><mi>N</mi><mn>2</mn></msup></mrow></math>，三次及以上各项均为零。",
          "将三项逐个代入，<math><mrow><msup><mi>e</mi><mrow><mi>t</mi><mi>N</mi></mrow></msup><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mi>t</mi></mtd><mtd><msup><mi>t</mi><mn>2</mn></msup><mo>&#x0002F;</mo><mn>2</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd><mtd><mi>t</mi></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。右上角系数来自二次项，必须保留分母 2。",
          "各元素乘 <math><mrow><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup></mrow></math>，即<br><math><mrow><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup></mtd><mtd><mi>t</mi><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup></mtd><mtd><mfrac><mrow><msup><mi>t</mi><mn>2</mn></msup></mrow><mrow><mn>2</mn></mrow></mfrac><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup></mtd><mtd><mi>t</mi><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。取 <math><mrow><mi>t</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math> 得 <math><mrow><mi>I</mi></mrow></math>，在零点求导得 <math><mrow><mi>A</mi></mrow></math>。",
          "也可以按随卷解答做谱上插值。因最小多项式为 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>z</mi><mo>&#x02212;</mo><mn>2</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mn>3</mn></msup></mrow></math>，在 2 处匹配函数值和前两阶导数，得 <math><mrow><mi>p</mi><mo stretchy=\"false\">&#x00028;</mo><mi>z</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup><mo stretchy=\"false\">[</mo><mn>1</mn><mo>&#x0002B;</mo><mi>t</mi><mo stretchy=\"false\">&#x00028;</mo><mi>z</mi><mo>&#x02212;</mo><mn>2</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002B;</mo><mfrac><mrow><msup><mi>t</mi><mn>2</mn></msup></mrow><mrow><mn>2</mn></mrow></mfrac><mo stretchy=\"false\">&#x00028;</mo><mi>z</mi><mo>&#x02212;</mo><mn>2</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mn>2</mn></msup><mo stretchy=\"false\">]</mo></mrow></math>。代入 <math><mrow><mi>A</mi></mrow></math> 与上式一致。"
        ],
        "page": 2,
        "key": 3,
        "pts": 16,
        "type": "解答",
        "sec": "解答题",
        "label": "五",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 21 页"
      },
      {
        "topic": "秩一实对称矩阵及其三次幂的谱分解",
        "cat": "谱分解",
        "link": "3-18",
        "more": [
          "3-22",
          "3-13"
        ],
        "summary": "实对称矩阵的不同特征子空间相互正交。将单位阵分解为谱投影之和，对矩阵取幂时保留投影并对相应的特征值取幂。",
        "q": "设矩阵 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd><mtd><mo>&#x02212;</mo><mn>2</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mo>&#x02212;</mo><mn>2</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>4</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。<br>（1）证明矩阵 <math><mrow><mi>A</mi></mrow></math> 是正规矩阵。<br>（2）求矩阵 <math><mrow><mi>A</mi></mrow></math> 的谱分解。<br>（3）求矩阵 <math><mrow><msup><mi>A</mi><mn>3</mn></msup></mrow></math> 的谱分解。",
        "a": "（1）<math><mrow><mi>A</mi></mrow></math> 正规。<br>（2）<math><mrow><msub><mi>P</mi><mn>0</mn></msub><mo>&#x0003D;</mo><mfrac><mn>1</mn><mn>5</mn></mfrac><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>4</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>2</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>5</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>2</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>，<math><mrow><msub><mi>P</mi><mn>5</mn></msub><mo>&#x0003D;</mo><mfrac><mn>1</mn><mn>5</mn></mfrac><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd><mtd><mo>&#x02212;</mo><mn>2</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mo>&#x02212;</mo><mn>2</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>4</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>，<math><mrow><mi>A</mi><mo>&#x0003D;</mo><mn>0</mn><msub><mi>P</mi><mn>0</mn></msub><mo>&#x0002B;</mo><mn>5</mn><msub><mi>P</mi><mn>5</mn></msub></mrow></math>。<br>（3）<math><mrow><msup><mi>A</mi><mn>3</mn></msup><mo>&#x0003D;</mo><mn>0</mn><msub><mi>P</mi><mn>0</mn></msub><mo>&#x0002B;</mo><mn>125</mn><msub><mi>P</mi><mn>5</mn></msub></mrow></math>。",
        "steps": [
          "（1）由实对称性得 <math><mrow><msup><mi>A</mi><mi>H</mi></msup><mo>&#x0003D;</mo><mi>A</mi></mrow></math>，所以 <math><mrow><mi>A</mi><msup><mi>A</mi><mi>H</mi></msup><mo>&#x0003D;</mo><msup><mi>A</mi><mn>2</mn></msup><mo>&#x0003D;</mo><msup><mi>A</mi><mi>H</mi></msup><mi>A</mi></mrow></math>，按定义 <math><mrow><mi>A</mi></mrow></math> 正规。",
          "（2）取 <math><mrow><mi>u</mi><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>0</mn><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>2</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>。由 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mi>u</mi><msup><mi>u</mi><mi>T</mi></msup></mrow></math> 和 <math><mrow><msup><mi>u</mi><mi>T</mi></msup><mi>u</mi><mo>&#x0003D;</mo><mn>5</mn></mrow></math> 得 <math><mrow><mi>A</mi><mi>u</mi><mo>&#x0003D;</mo><mn>5</mn><mi>u</mi></mrow></math>。若 <math><mrow><msup><mi>u</mi><mi>T</mi></msup><mi>x</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math>，则 <math><mrow><mi>A</mi><mi>x</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math>。该正交补维数为 2，因此特征值为 <math><mrow><mn>5</mn><mo>&#x0002C;</mo><mn>0</mn><mo>&#x0002C;</mo><mn>0</mn></mrow></math>。",
          "将 <math><mrow><mi>u</mi></mrow></math> 单位化，<math><mrow><mi>v</mi><mo>&#x0003D;</mo><mi>u</mi><mo>&#x0002F;</mo><msqrt><mn>5</mn></msqrt></mrow></math>。特征值 5 的谱投影为 <math><mrow><msub><mi>P</mi><mn>5</mn></msub><mo>&#x0003D;</mo><mi>v</mi><msup><mi>v</mi><mi>T</mi></msup><mo>&#x0003D;</mo><mi>A</mi><mo>&#x0002F;</mo><mn>5</mn></mrow></math>，即 <math><mrow><msub><mi>P</mi><mn>5</mn></msub><mo>&#x0003D;</mo><mfrac><mn>1</mn><mn>5</mn></mfrac><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>1</mn></mtd><mtd><mn>0</mn></mtd><mtd><mo>&#x02212;</mo><mn>2</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mo>&#x02212;</mo><mn>2</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>4</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。",
          "特征值 0 的谱投影 <math><mrow><msub><mi>P</mi><mn>0</mn></msub><mo>&#x0003D;</mo><mi>I</mi><mo>&#x02212;</mo><msub><mi>P</mi><mn>5</mn></msub></mrow></math>，即 <math><mrow><msub><mi>P</mi><mn>0</mn></msub><mo>&#x0003D;</mo><mfrac><mn>1</mn><mn>5</mn></mfrac><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>4</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>2</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>5</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mn>2</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>1</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。检查 <math><mrow><msub><mi>P</mi><mn>0</mn></msub><mo>&#x0002B;</mo><msub><mi>P</mi><mn>5</mn></msub><mo>&#x0003D;</mo><mi>I</mi></mrow></math>，<math><mrow><msub><mi>P</mi><mn>0</mn></msub><msub><mi>P</mi><mn>5</mn></msub><mo>&#x0003D;</mo><mn>0</mn></mrow></math>，二者都对称幂等。故 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mn>0</mn><msub><mi>P</mi><mn>0</mn></msub><mo>&#x0002B;</mo><mn>5</mn><msub><mi>P</mi><mn>5</mn></msub></mrow></math>。",
          "（3）由投影正交性，<math><mrow><msup><mi>A</mi><mn>3</mn></msup><mo>&#x0003D;</mo><msup><mn>0</mn><mn>3</mn></msup><msub><mi>P</mi><mn>0</mn></msub><mo>&#x0002B;</mo><msup><mn>5</mn><mn>3</mn></msup><msub><mi>P</mi><mn>5</mn></msub><mo>&#x0003D;</mo><mn>125</mn><msub><mi>P</mi><mn>5</mn></msub></mrow></math>。展开得到 <math><mrow><msup><mi>A</mi><mn>3</mn></msup><mo>&#x0003D;</mo><mn>25</mn><mi>A</mi><mo>&#x0003D;</mo><mo>&#x0005B;</mo><mtable><mtr><mtd><mn>25</mn></mtd><mtd><mn>0</mn></mtd><mtd><mo>&#x02212;</mo><mn>50</mn></mtd></mtr><mtr><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>0</mn></mtd></mtr><mtr><mtd><mo>&#x02212;</mo><mn>50</mn></mtd><mtd><mn>0</mn></mtd><mtd><mn>100</mn></mtd></mtr></mtable><mo>&#x0005D;</mo></mrow></math>。",
          "随卷解答第 4 页中零特征值谱阵的右上角有符号笔误。由 <math><mrow><msub><mi>P</mi><mn>0</mn></msub><mo>&#x0003D;</mo><mi>I</mi><mo>&#x02212;</mo><mi>A</mi><mo>&#x0002F;</mo><mn>5</mn></mrow></math>，位置 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>3</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math> 和 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>3</mn><mo>&#x0002C;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math> 都应为 <math><mrow><mo>&#x0002B;</mo><mn>2</mn><mo>&#x0002F;</mo><mn>5</mn></mrow></math>。"
        ],
        "page": 2,
        "key": "3–4",
        "pts": 16,
        "type": "解答",
        "sec": "解答题",
        "label": "六",
        "ref": "第三章 · 矩阵分解与标准形 · 第 18 页"
      }
    ]
  },
  {
    "id": "26jan",
    "title": "2026.01.05 · 2025–2026 学年期末",
    "note": "判断 10 题，填空 8 题共 12 空，解答 5 题。判断第 10 题按原题未限制 a 非零处理。 汇编第 174–182 页。",
    "src": "北航矩阵论历年真题汇编 2004–2026",
    "items": [
      {
        "q": "实矩阵的特征值一定是实数。",
        "a": "错",
        "steps": [
          "取实矩阵 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>−1</span><span>1</span><span>0</span></span>。",
          "特征多项式为 λ²+1，两个根为 ±i，均非实数。实对称条件才能保证这里所用的实谱结论。"
        ],
        "topic": "实矩阵的谱",
        "cat": "特征值",
        "link": "2-9",
        "summary": "本题考查实矩阵的谱。下方列出相关定义和判据。",
        "ref": "课程复习 · 特征方程",
        "sec": "一 判断题",
        "label": "1",
        "type": "判断",
        "page": "174",
        "pts": 2
      },
      {
        "q": "任意方阵 A 都存在唯一的一组谱阵。",
        "a": "错",
        "steps": [
          "按课程中的单纯矩阵谱分解，若 A=∑ᵢλᵢPᵢ，且各谱阵两两相消、和为 I，则各像空间提供特征向量，A 可对角化。",
          "取 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>1</span><span>0</span><span>0</span></span>。它只有特征值 0，若有上述分解则应为零阵，与 A≠0 矛盾。可对角化时按不同特征值合并的谱阵才唯一。"
        ],
        "topic": "谱阵的存在性",
        "cat": "谱分解",
        "link": "6-5",
        "summary": "可对角化时，每个不同的特征值对应一个投影。先求投影，再把特征值代入函数，投影保持不变。",
        "ref": "课程复习 · 谱分解与逆矩阵估计",
        "sec": "一 判断题",
        "label": "2",
        "type": "判断",
        "page": "174",
        "pts": 2
      },
      {
        "q": "设 n 阶复方阵 A、B 有相同的初等因子组，则 A 与 B 一定相似。",
        "a": "对",
        "steps": [
          "每个初等因子 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo>&#x02212;</mo><mi>a</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mi>k</mi></msup></mrow></math> 对应一个 k 阶 Jordan 块，重复出现的因子按次数保留。",
          "初等因子组相同，重排后两者都相似于同一个 Jordan 阵，故彼此相似。"
        ],
        "topic": "初等因子与相似",
        "cat": "Jordan 标准形",
        "link": "3-27",
        "summary": "先按特征值分组。几何重数给出块数，最小多项式中的指数给出最大块阶数。",
        "ref": "课程复习 · 相抵与相似的联系",
        "sec": "一 判断题",
        "label": "3",
        "type": "判断",
        "page": "174",
        "pts": 2
      },
      {
        "q": "设 A、B 为非零 n 阶矩阵，且 AB=0，则 rank(A)、rank(B) 都小于 n。",
        "a": "对",
        "steps": [
          "若 rank(A)=n，则由 AB=0 左乘 A⁻¹ 得 B=0，与条件矛盾。",
          "若 rank(B)=n，右乘 B⁻¹ 同理得 A=0。故二者均不满秩。"
        ],
        "topic": "零乘积与秩",
        "cat": "单侧逆与秩",
        "link": "3-4",
        "summary": "本题考查零乘积与秩。下方列出相关定义和判据。",
        "ref": "课程复习 · 单侧逆与秩",
        "sec": "一 判断题",
        "label": "4",
        "type": "判断",
        "page": "174",
        "pts": 2
      },
      {
        "q": "对于任意 n 阶复方阵 A，<math><mrow><msup><mi>e</mi><mi>A</mi></msup></mrow></math> 必可逆。",
        "a": "对",
        "steps": [
          "A 与 −A 可交换，故 <math><mrow><msup><mi>e</mi><mi>A</mi></msup><msup><mi>e</mi><mrow><mo>&#x02212;</mo><mi>A</mi></mrow></msup><mo>&#x0003D;</mo><msup><mi>e</mi><mrow><mi>A</mi><mo>&#x02212;</mo><mi>A</mi></mrow></msup><mo>&#x0003D;</mo><mi>I</mi></mrow></math>。",
          "交换两因子的次序仍得 I，因此逆矩阵为 <math><mrow><msup><mi>e</mi><mrow><mo>&#x02212;</mo><mi>A</mi></mrow></msup></mrow></math>，不要求 A 可逆。"
        ],
        "topic": "指数的逆",
        "cat": "矩阵指数",
        "link": "4-20",
        "summary": "矩阵指数的常数项是 I。可交换的矩阵之和可以拆成指数的乘积，幂零部分的级数会截断。",
        "ref": "课程复习 · 矩阵函数",
        "sec": "一 判断题",
        "label": "5",
        "type": "判断",
        "page": "174",
        "pts": 2
      },
      {
        "q": "若 A 是正规矩阵，则存在酉矩阵 P 使 <math><mrow><msup><mi>P</mi><mi>H</mi></msup><mi>A</mi><mi>P</mi><mo>&#x0003D;</mo><mi>D</mi></mrow></math>，其中 D 为对角阵。",
        "a": "对",
        "steps": [
          "由 Schur 分解取酉阵 P 使 T=PᴴAP 为上三角阵。酉相似保持正规性，故 TᴴT=TTᴴ。",
          "比较两边首个对角元，首行除对角元外的模平方和为 0，故首行其余元素全零。对剩余主块递推得 T 为对角阵。"
        ],
        "topic": "正规矩阵谱定理",
        "cat": "正规矩阵",
        "link": "3-18",
        "summary": "正规性要求矩阵与其共轭转置可交换。在复数域上，这等价于可酉相似对角化。",
        "ref": "课程复习 · 正规矩阵谱定理",
        "sec": "一 判断题",
        "label": "6",
        "type": "判断",
        "page": "175",
        "pts": 2
      },
      {
        "q": "设 T 是 ℝ³ 上的线性变换，在基 α、β 下矩阵分别为 A、B，且 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><msub><mi>&#x003B2;</mi><mn>1</mn></msub><mo>&#x0002C;</mo><msub><mi>&#x003B2;</mi><mn>2</mn></msub><mo>&#x0002C;</mo><msub><mi>&#x003B2;</mi><mn>3</mn></msub><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><msub><mi>&#x003B1;</mi><mn>1</mn></msub><mo>&#x0002C;</mo><msub><mi>&#x003B1;</mi><mn>2</mn></msub><mo>&#x0002C;</mo><msub><mi>&#x003B1;</mi><mn>3</mn></msub><mo stretchy=\"false\">&#x00029;</mo><mi>P</mi></mrow></math>，则 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><msup><mi>P</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mi>B</mi><mi>P</mi></mrow></math>。",
        "a": "错",
        "steps": [
          "由 T(β)=T(α)P=αAP 及 T(β)=βB=αPB，得 AP=PB，因此 <math><mrow><mi>B</mi><mo>&#x0003D;</mo><msup><mi>P</mi><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mi>A</mi><mi>P</mi></mrow></math>。",
          "例如 A 只有第 (1,2) 元为 1，余元为 0，取 P=diag(1,2,1)。此时 B=2A，题中右端为 4A，与 A 不相等。"
        ],
        "topic": "换基方向",
        "cat": "换基与相似",
        "link": "2-8",
        "summary": "过渡矩阵的第 j 列是第 j 个新基向量在旧基下的坐标。先统一坐标系，再比较映射前后的矩阵。",
        "ref": "课程复习 · 换基与相似",
        "sec": "一 判断题",
        "label": "7",
        "type": "判断",
        "page": "175",
        "pts": 2
      },
      {
        "q": "‖·‖ 是矩阵范数，I 是单位矩阵，则可能有 ‖I‖&lt;1。",
        "a": "错",
        "steps": [
          "由于 I 非零，‖I‖&gt;0。由次乘性可得 ‖I‖=‖I²‖≤‖I‖²。",
          "同除以正数 ‖I‖ 得 ‖I‖≥1，故原命题不成立。"
        ],
        "topic": "单位矩阵的范数",
        "cat": "范数",
        "link": "4-9",
        "summary": "先分清向量与矩阵的范数。向量二范数是模平方和的平方根，矩阵谱范数是最大奇异值。",
        "ref": "课程复习 · 算子范数与单位阵",
        "sec": "一 判断题",
        "label": "8",
        "type": "判断",
        "page": "175",
        "pts": 2
      },
      {
        "q": "设 <math><mrow><mi>A</mi><mo>&#x02208;</mo><msup><mi mathvariant=\"double-struck\">R</mi><mrow><mi>m</mi><mo>&#x000D7;</mo><mi>n</mi></mrow></msup></mrow></math>，则 <math><mrow><mo movablelimits=\"true\">det</mo><mo stretchy=\"false\">&#x00028;</mo><msup><mi>A</mi><mi>T</mi></msup><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x02260;</mo><mn>0</mn></mrow></math> 的充要条件是 R(A) 的维数等于 n。",
        "a": "对",
        "steps": [
          "若 AᵀAx=0，左乘 xᵀ 得 ‖Ax‖₂²=0，所以 Ax=0。反过来，Ax=0 也推出 AᵀAx=0。",
          "两矩阵有相同的零空间和列数，秩相等。因此 n 阶阵 AᵀA 可逆等价于 rank A=n，即 dim R(A)=n。"
        ],
        "topic": "Gram 阵可逆性",
        "cat": "基本子空间",
        "link": "7-5",
        "summary": "列向量的内积组成 Gram 矩阵，其对角元是列长度的平方。矩阵与其 Gram 矩阵有相同的零空间。",
        "ref": "课程复习 · 四个基本子空间",
        "sec": "一 判断题",
        "label": "9",
        "type": "判断",
        "page": "175",
        "pts": 2
      },
      {
        "q": "设 <math><mrow><mi>&#x02016;</mi><mo>&#x000B7;</mo><msub><mi>&#x02016;</mi><mi>m</mi></msub></mrow></math> 是 <math><mrow><msup><mi mathvariant=\"double-struck\">C</mi><mrow><mi>n</mi><mo>&#x000D7;</mo><mi>n</mi></mrow></msup></mrow></math> 的矩阵范数，对任意 <math><mrow><mi>x</mi><mo>&#x02208;</mo><msup><mi mathvariant=\"double-struck\">C</mi><mi>n</mi></msup></mrow></math> 令 <math><mrow><mi>&#x02016;</mi><mi>x</mi><msub><mi>&#x02016;</mi><mi>v</mi></msub><mo>&#x0003D;</mo><mi>&#x02016;</mi><mi>x</mi><msup><mi>a</mi><mi>T</mi></msup><msub><mi>&#x02016;</mi><mi>m</mi></msub></mrow></math>，则它是与该矩阵范数相容的向量范数。",
        "a": "错",
        "steps": [
          "原题没有要求 a 非零。取 a=0，则任意非零 x 都有 xaᵀ=0，故该函数在非零向量上取零值，违反正定性。",
          "若补充 a 为固定非零向量，映射 x↦xaᵀ 线性且单射，故正定性、齐次性与三角不等式均成立。再由 <math><mrow><mi>&#x02016;</mi><mi>A</mi><mi>x</mi><msup><mi>a</mi><mi>T</mi></msup><msub><mi>&#x02016;</mi><mi>m</mi></msub><mo>&#x02264;</mo><mi>&#x02016;</mi><mi>A</mi><msub><mi>&#x02016;</mi><mi>m</mi></msub><mi>&#x02016;</mi><mi>x</mi><msup><mi>a</mi><mi>T</mi></msup><msub><mi>&#x02016;</mi><mi>m</mi></msub></mrow></math> 可得相容性。"
        ],
        "topic": "秩一矩阵与相容范数",
        "cat": "范数相容性",
        "link": "4-8",
        "summary": "相容性要求矩阵作用后向量的长度至多为矩阵范数乘原长度。矩阵范数的次乘性则用于估计矩阵乘积。",
        "ref": "课程复习 · 相容性与向量范数",
        "sec": "一 判断题",
        "label": "10",
        "type": "判断",
        "page": "175",
        "pts": 2
      },
      {
        "q": "在 ℝ⁴ 中，<math><mrow><msub><mi>V</mi><mn>1</mn></msub><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x0007B;</mo><mo stretchy=\"false\">&#x00028;</mo><msub><mi>&#x003BE;</mi><mn>1</mn></msub><mo>&#x0002C;</mo><msub><mi>&#x003BE;</mi><mn>2</mn></msub><mo>&#x0002C;</mo><msub><mi>&#x003BE;</mi><mn>3</mn></msub><mo>&#x0002C;</mo><msub><mi>&#x003BE;</mi><mn>4</mn></msub><mo stretchy=\"false\">&#x00029;</mo><mi>:</mi><msub><mi>&#x003BE;</mi><mn>1</mn></msub><mo>&#x0003D;</mo><msub><mi>&#x003BE;</mi><mn>2</mn></msub><mo>&#x0002C;</mo><mtext>&#x000A0;</mtext><msub><mi>&#x003BE;</mi><mn>3</mn></msub><mo>&#x0003D;</mo><msub><mi>&#x003BE;</mi><mn>4</mn></msub><mo stretchy=\"false\">&#x0007D;</mo></mrow></math>，<math><mrow><msub><mi>V</mi><mn>2</mn></msub><mo>&#x0003D;</mo><mi>L</mi><mo stretchy=\"false\">&#x00028;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>0</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002C;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>0</mn><mo>&#x0002C;</mo><mn>0</mn><mo>&#x0002C;</mo><mn>0</mn><mo>&#x0002C;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。求 dim(V₁+V₂) 和 dim(V₁∩V₂)。",
        "a": "依次为 3、1。",
        "steps": [
          "V₁ 的向量为 (s,s,t,t)，V₂ 的向量为 (a,a,a,b)，均有两个独立参数。",
          "后者属于 V₁ 当且仅当 a=b，所以交空间由 (1,1,1,1) 张成，维数为 1。",
          "维数公式给出 dim(V₁+V₂)=2+2−1=3。"
        ],
        "topic": "交空间与和空间",
        "cat": "子空间与直和",
        "link": "1-13",
        "summary": "交空间的向量要同时满足两组条件。和空间可将两组生成向量拼接后选出极大无关组。",
        "ref": "课程复习 · 交空间求基",
        "sec": "二 填空题",
        "label": "1",
        "type": "填空",
        "page": "176",
        "pts": 6
      },
      {
        "q": "设 M=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0.1</span><span>0.7</span><span>0.3</span><span>0.6</span></span>，求 <math><mrow><msubsup><mo>&#x02211;</mo><mrow><mi>k</mi><mo>&#x0003D;</mo><mn>0</mn></mrow><mo>&#x0221E;</mo></msubsup><msup><mi>M</mi><mi>k</mi></msup></mrow></math>。",
        "a": "<math><mrow><mfrac><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac></mrow></math><span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>4</span><span>7</span><span>3</span><span>9</span></span>",
        "steps": [
          "最大行和为 max(0.8,0.9)=0.9&lt;1，故 ρ(M)&lt;1，级数收敛。",
          "设 Sₙ=I+M+⋯+Mⁿ，则 (I−M)Sₙ=I−Mⁿ⁺¹。令 n→∞ 得 S=(I−M)⁻¹。",
          "I−M=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0.9</span><span>−0.7</span><span>−0.3</span><span>0.4</span></span>，行列式为 0.36−0.21=0.15。由二阶逆矩阵公式，S=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0.4</span><span>0.7</span><span>0.3</span><span>0.9</span></span>/0.15，即 <math><mrow><mfrac><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac></mrow></math><span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>4</span><span>7</span><span>3</span><span>9</span></span>。"
        ],
        "topic": "矩阵几何级数",
        "cat": "矩阵级数",
        "link": "4-19",
        "summary": "先看谱半径和标量级数的收敛域。边界上的重根还要检查 Jordan 块引入的多项式因子。",
        "ref": "课程复习 · 几何级数与收敛边界",
        "sec": "二 填空题",
        "label": "2",
        "type": "填空",
        "page": "176",
        "pts": 3
      },
      {
        "q": "设 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><msub><mi>a</mi><mn>1</mn></msub><mo>&#x0002C;</mo><mi>&#x02026;</mi><mo>&#x0002C;</mo><msub><mi>a</mi><mi>n</mi></msub><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>，<math><mrow><mi>B</mi><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><msub><mi>b</mi><mn>1</mn></msub><mo>&#x0002C;</mo><mi>&#x02026;</mi><mo>&#x0002C;</mo><msub><mi>b</mi><mi>n</mi></msub><mo stretchy=\"false\">&#x00029;</mo></mrow></math>，则 AB 的特征多项式为 ____。",
        "a": "<math><mrow><msup><mi>&#x003BB;</mi><mrow><mi>n</mi><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo>&#x02212;</mo><msubsup><mo>&#x02211;</mo><mrow><mi>i</mi><mo>&#x0003D;</mo><mn>1</mn></mrow><mi>n</mi></msubsup><msub><mi>a</mi><mi>i</mi></msub><msub><mi>b</mi><mi>i</mi></msub><mo stretchy=\"false\">&#x00029;</mo></mrow></math>",
        "steps": [
          "AB 的秩不超过 1，故零空间维数至少为 n−1。特征多项式至少含 n−1 个因子 λ。",
          "所有特征值之和等于 tr(AB)=BA=∑ᵢaᵢbᵢ，因此剩下一个根是该和。和为 0 时公式仍成立。"
        ],
        "topic": "外积特征多项式",
        "cat": "特征值",
        "link": "2-9",
        "summary": "本题考查外积特征多项式。下方列出相关定义和判据。",
        "ref": "课程复习 · 特征方程",
        "sec": "二 填空题",
        "label": "3",
        "type": "填空",
        "page": "176",
        "pts": 3
      },
      {
        "q": "设 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>5</span><span>0</span><span>0</span><span>4</span><span>0</span><span>0</span><span>0</span><span>2+i</span></span>，求 A 从属于向量 1 范数的矩阵范数及 A²+I 的谱半径。",
        "a": "9，17。",
        "steps": [
          "三列的绝对值之和为 1、5+4、√5，故 ‖A‖₁=9。",
          "A 为上三角阵，A²+I 的对角元为 2、17、(2+i)²+1=4+4i。三者模的最大值为 17。"
        ],
        "topic": "列和范数与谱映射",
        "cat": "谱半径",
        "link": "4-10",
        "summary": "谱半径是特征值模的最大值。估计时可以用矩阵范数作上界，计算时要先取模再比较。",
        "ref": "课程复习 · 列和、行和与谱范数",
        "sec": "二 填空题",
        "label": "4",
        "type": "填空",
        "page": "177",
        "pts": 6
      },
      {
        "q": "A 与 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>1</span><span>0</span><span>0</span><span>2</span><span>0</span><span>0</span><span>0</span><span>2</span></span> 相似，求最小多项式、不变因子及初等因子组。",
        "a": "最小多项式 (λ−2)²。不变因子为 1，λ−2，(λ−2)²。初等因子为 λ−2，(λ−2)²。",
        "steps": [
          "给定矩阵由 J₂(2) 与 J₁(2) 组成。各块分别贡献 (λ−2)² 与 λ−2 两个初等因子。",
          "取最小公倍式得 (λ−2)²。将同一特征值的幂按升序右对齐，左侧补 1 得三个不变因子。乘积为 (λ−2)³，次数等于阶数。"
        ],
        "topic": "最小多项式与因子组",
        "cat": "Jordan 标准形",
        "link": "3-26",
        "summary": "先按特征值分组。几何重数给出块数，最小多项式中的指数给出最大块阶数。",
        "ref": "课程复习 · 不变因子与初等因子",
        "sec": "二 填空题",
        "label": "5",
        "type": "填空",
        "page": "177",
        "pts": 9
      },
      {
        "q": "设 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>−1</span><span>3</span><span>1</span><span>−3</span><span>4</span><span>−1</span><span>2</span><span>−3</span></span>，若 <math><mrow><mi>R</mi><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mi>&#x027C2;</mi></msup><mo>&#x0003D;</mo><mi>L</mi><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BE;</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math>，则 ξ=____。",
        "a": "<math><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002C;</mo><mn>3</mn><mo>&#x0002C;</mo><mn>5</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math> 的任意非零倍数。",
        "steps": [
          "因 R(A)⊥=N(Aᵀ)，令 ξ=(x,y,z)ᵀ。前两列给出 2x+y−z=0、−x−3y+2z=0。",
          "代入 z=2x+y 得 y=3x，进而 z=5x。第三列是第一列减第二列，不增加约束。取 x=1 即可。"
        ],
        "topic": "列空间的正交补",
        "cat": "核与像",
        "link": "7-5",
        "summary": "本题考查列空间的正交补。下方列出相关定义和判据。",
        "ref": "课程复习 · 四个基本子空间",
        "sec": "二 填空题",
        "label": "6",
        "type": "填空",
        "page": "177",
        "pts": 3
      },
      {
        "q": "A、B 都是 n 阶酉矩阵，求 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>A</span><span>B</span><span>A</span><span>B</span></span> 的满秩分解。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>I</span><span>I</span></span> <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>A</span><span>B</span></span>",
        "steps": [
          "两块行完全相同，逐块相乘有 <span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>I</span><span>I</span></span> <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>A</span><span>B</span></span> =<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>A</span><span>B</span><span>A</span><span>B</span></span>。",
          "左因子含单位阵，故列满秩；右因子含可逆块 A，故行满秩。中间维数为 n，正好是原矩阵的秩。"
        ],
        "topic": "分块满秩分解",
        "cat": "满秩分解",
        "link": "3-5",
        "summary": "用行最简形找主元位置，左因子取原矩阵对应列，右因子取行最简形的非零行。",
        "ref": "课程复习 · 满秩分解",
        "sec": "二 填空题",
        "label": "7",
        "type": "填空",
        "page": "178",
        "pts": 3
      },
      {
        "q": "在 ℝ⁴ 规定 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>x</mi><mo>&#x0002C;</mo><mi>y</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><msubsup><mo>&#x02211;</mo><mrow><mi>j</mi><mo>&#x0003D;</mo><mn>1</mn></mrow><mn>4</mn></msubsup><mi>j</mi><msub><mi>x</mi><mi>j</mi></msub><msub><mi>y</mi><mi>j</mi></msub></mrow></math>。给定 α₁=(1,1,1,1)ᵀ、α₂=(−1,−1,1,1)ᵀ，求 ‖α₂−α₁‖。",
        "a": "<math><mrow><mn>2</mn><msqrt><mrow><mn>3</mn></mrow></msqrt></mrow></math>",
        "steps": [
          "作差得 u=(−2,−2,0,0)ᵀ。",
          "由定义 (u,u)=1×4+2×4+3×0+4×0=12，所以 ‖u‖=√12=2√3。"
        ],
        "topic": "加权内积与范数",
        "cat": "内积",
        "link": "1-10",
        "summary": "本题考查加权内积与范数。下方列出相关定义和判据。",
        "ref": "课程复习 · 度量矩阵",
        "sec": "二 填空题",
        "label": "8",
        "type": "填空",
        "page": "178",
        "pts": 3
      },
      {
        "q": "设 ℝ₃[x] 为次数小于 3 的实系数多项式空间，<math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>f</mi><mo>&#x0002C;</mo><mi>g</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><msubsup><mo>&#x0222B;</mo><mrow><mo>&#x02212;</mo><mn>1</mn></mrow><mn>1</mn></msubsup><mi>f</mi><mo stretchy=\"false\">&#x00028;</mo><mi>x</mi><mo stretchy=\"false\">&#x00029;</mo><mi>g</mi><mo stretchy=\"false\">&#x00028;</mo><mi>x</mi><mo stretchy=\"false\">&#x00029;</mo><mspace width=\"0.167em\" /><mi>d</mi><mi>x</mi></mrow></math>。求一组标准正交基。",
        "a": "<math><mrow><mfrac><mrow><mn>1</mn></mrow><mrow><msqrt><mrow><mn>2</mn></mrow></msqrt></mrow></mfrac><mo>&#x0002C;</mo><mspace width=\"1em\" /><mfrac><mrow><msqrt><mrow><mn>6</mn></mrow></msqrt></mrow><mrow><mn>2</mn></mrow></mfrac><mi>x</mi><mo>&#x0002C;</mo><mspace width=\"1em\" /><mfrac><mrow><msqrt><mrow><mn>10</mn></mrow></msqrt></mrow><mn>4</mn></mfrac><mo stretchy=\"false\">&#x00028;</mo><mn>3</mn><msup><mi>x</mi><mn>2</mn></msup><mo>&#x02212;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>",
        "steps": [
          "取基 1,x,x²。在对称区间上奇函数积分为零，故 (1,x)=(x,x²)=0。",
          "由 (1,1)=2、(x²,1)=2/3，从 x² 减去在 1 上的投影得到 x²−1/3。",
          "三个正交向量的模平方依次为 2、2/3 及 2/5−4/9+2/9=8/45。各自除以模即得所列标准正交基。"
        ],
        "topic": "多项式正交化",
        "cat": "正交基展开",
        "link": "1-12",
        "summary": "先扣除向量在已有正交方向上的分量，再除以自身范数。函数空间中的内积由题设积分计算。",
        "ref": "课程复习 · 正交基展开",
        "sec": "解答题",
        "label": "三",
        "type": "解答",
        "page": "178",
        "pts": 8
      },
      {
        "q": "用盖尔圆隔离 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span><span>9</span><span>1.3</span><span>−2</span><span>1</span><span>0</span><span>15</span><span>1.4</span><span>0</span><span>−1</span><span>0</span><span>4</span></span> 的特征值，要求画图表示。",
        "a": "四个实特征值各落在一个区间内，分别为 [0,2]、[3,5]、[5.1,12.9]、[13,17]。",
        "steps": [
          "行圆心为 1、9、15、4，半径为 1、4.3、2.4、1。第一盘孤立，其余三盘连通。<figure class=\"discs\"><figcaption>原矩阵的行盖尔圆盘</figcaption><svg viewBox=\"0 0 610 370\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　1，半径 1。D₂　9，半径 4.3。D₃　15，半径 2.4。D₄　4，半径 1\"><rect width=\"610\" height=\"370\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V345\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"364\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M101.62 17 V345\" stroke=\"#dae6eb\"/><text x=\"101.62\" y=\"364\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M160.24 17 V345\" stroke=\"#dae6eb\"/><text x=\"160.24\" y=\"364\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M218.86 17 V345\" stroke=\"#dae6eb\"/><text x=\"218.86\" y=\"364\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M277.48 17 V345\" stroke=\"#dae6eb\"/><text x=\"277.48\" y=\"364\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M336.1 17 V345\" stroke=\"#dae6eb\"/><text x=\"336.1\" y=\"364\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">10</text><path d=\"M394.72 17 V345\" stroke=\"#dae6eb\"/><text x=\"394.72\" y=\"364\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">12</text><path d=\"M453.34 17 V345\" stroke=\"#dae6eb\"/><text x=\"453.34\" y=\"364\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">14</text><path d=\"M511.97 17 V345\" stroke=\"#dae6eb\"/><text x=\"511.97\" y=\"364\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">16</text><path d=\"M570.59 17 V345\" stroke=\"#dae6eb\"/><text x=\"570.59\" y=\"364\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">18</text><path d=\"M32 302.24 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"308.24\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−4</text><path d=\"M32 243.62 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"249.62\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 185.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"191.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 126.38 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"132.38\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 67.76 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"73.76\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M31 185.0 H589 l-9 -4 m9 4 l-9 4 M43.0 345 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"175.0\">Re</text><text x=\"52.0\" y=\"22\">Im</text></g><circle cx=\"306.79\" cy=\"185.0\" r=\"126.03\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"306.79\" cy=\"185.0\" r=\"4\" fill=\"#365ec0\"/><text x=\"306.79\" y=\"46.97\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"482.66\" cy=\"185.0\" r=\"70.34\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"482.66\" cy=\"185.0\" r=\"4\" fill=\"#a44c10\"/><text x=\"482.66\" y=\"102.66\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"72.31\" cy=\"185.0\" r=\"29.31\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"72.31\" cy=\"185.0\" r=\"4\" fill=\"#006d66\"/><text x=\"72.31\" y=\"143.69\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"160.24\" cy=\"185.0\" r=\"29.31\" fill=\"#814298\" fill-opacity=\".11\" stroke=\"#814298\" stroke-width=\"2.6\"/><circle cx=\"160.24\" cy=\"185.0\" r=\"4\" fill=\"#814298\"/><text x=\"160.24\" y=\"143.69\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#814298\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₄</text><g class=\"eigmarks\"><path d=\"M62.730000000000004 179.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M143.17 179.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M315.82 179.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M476.28 179.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　1，半径 1</span><span style=\"color:#365ec0\">D₂　9，半径 4.3</span><span style=\"color:#a44c10\">D₃　15，半径 2.4</span><span style=\"color:#814298\">D₄　4，半径 1</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 0.878，3.622，9.513，14.987。这些近似值仅用于核对图形。</p></details></figure>",
          "取 D=diag(5/3,1,1,1)，左乘 D 放大第一行，右乘 D⁻¹ 缩小第一列。所得相似阵为 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>5/3</span><span>0</span><span>0</span><span>0.6</span><span>9</span><span>1.3</span><span>−2</span><span>0.6</span><span>0</span><span>15</span><span>1.4</span><span>0</span><span>−1</span><span>0</span><span>4</span></span>。",
          "新半径依次为 5/3、3.9、2、1。按圆心从小到大，邻盘圆心距 3、5、6 都严格大于半径和 8/3、4.9、5.9。<figure class=\"discs\"><figcaption>隔离后的行盖尔圆盘</figcaption><svg viewBox=\"0 0 610 343\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　1，半径 5/3。D₂　9，半径 3.9。D₃　15，半径 2。D₄　4，半径 1\"><rect width=\"610\" height=\"343\" fill=\"#fbfdfd\"/><path d=\"M62.25 17 V318\" stroke=\"#dae6eb\"/><text x=\"62.25\" y=\"337\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M119.98 17 V318\" stroke=\"#dae6eb\"/><text x=\"119.98\" y=\"337\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M177.72 17 V318\" stroke=\"#dae6eb\"/><text x=\"177.72\" y=\"337\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M235.45 17 V318\" stroke=\"#dae6eb\"/><text x=\"235.45\" y=\"337\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M293.19 17 V318\" stroke=\"#dae6eb\"/><text x=\"293.19\" y=\"337\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M350.92 17 V318\" stroke=\"#dae6eb\"/><text x=\"350.92\" y=\"337\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">10</text><path d=\"M408.66 17 V318\" stroke=\"#dae6eb\"/><text x=\"408.66\" y=\"337\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">12</text><path d=\"M466.4 17 V318\" stroke=\"#dae6eb\"/><text x=\"466.4\" y=\"337\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">14</text><path d=\"M524.13 17 V318\" stroke=\"#dae6eb\"/><text x=\"524.13\" y=\"337\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">16</text><path d=\"M32 286.97 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"292.97\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−4</text><path d=\"M32 229.24 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"235.24\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 171.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"177.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 113.76 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"119.76\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 56.03 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"62.03\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M31 171.5 H589 l-9 -4 m9 4 l-9 4 M62.25 318 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"161.5\">Re</text><text x=\"71.25\" y=\"22\">Im</text></g><circle cx=\"322.06\" cy=\"171.5\" r=\"112.58\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"322.06\" cy=\"171.5\" r=\"4\" fill=\"#365ec0\"/><text x=\"322.06\" y=\"46.92\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"495.26\" cy=\"171.5\" r=\"57.74\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"495.26\" cy=\"171.5\" r=\"4\" fill=\"#a44c10\"/><text x=\"495.26\" y=\"101.75999999999999\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"91.11\" cy=\"171.5\" r=\"48.11\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"91.11\" cy=\"171.5\" r=\"4\" fill=\"#006d66\"/><text x=\"91.11\" y=\"111.39\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"177.72\" cy=\"171.5\" r=\"28.87\" fill=\"#814298\" fill-opacity=\".11\" stroke=\"#814298\" stroke-width=\"2.6\"/><circle cx=\"177.72\" cy=\"171.5\" r=\"4\" fill=\"#814298\"/><text x=\"177.72\" y=\"130.63\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#814298\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₄</text><g class=\"eigmarks\"><path d=\"M81.59 165.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M160.81 165.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M330.85 165.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M488.9 165.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　1，半径 5/3</span><span style=\"color:#365ec0\">D₂　9，半径 3.9</span><span style=\"color:#a44c10\">D₃　15，半径 2</span><span style=\"color:#814298\">D₄　4，半径 1</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 0.878，3.622，9.513，14.987。这些近似值仅用于核对图形。</p></details></figure>",
          "四个新盘各含一个根。因 A 实且圆心均实，非实根会与共轭根同盘，故四根均实。第一盘还可用原孤立盘缩到 [0,2]。"
        ],
        "topic": "盖尔圆隔离",
        "cat": "盖尔圆盘",
        "link": "4-15",
        "summary": "画圆盘时取对角元为圆心、同行其余元素的模之和为半径。各盘都避开原点就能判定可逆，孤立盘恰含一个根。",
        "ref": "课程复习 · 隔离定理与单纯矩阵",
        "sec": "解答题",
        "label": "四",
        "type": "解答",
        "page": "179",
        "pts": 8
      },
      {
        "q": "定义 ℝ³ 上的线性变换 <math><mrow><mi>T</mi><mo stretchy=\"false\">&#x00028;</mo><msub><mi>x</mi><mn>1</mn></msub><mo>&#x0002C;</mo><msub><mi>x</mi><mn>2</mn></msub><mo>&#x0002C;</mo><msub><mi>x</mi><mn>3</mn></msub><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mn>2</mn><msub><mi>x</mi><mn>1</mn></msub><mo>&#x02212;</mo><mn>2</mn><msub><mi>x</mi><mn>2</mn></msub><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>2</mn><msub><mi>x</mi><mn>1</mn></msub><mo>&#x0002B;</mo><msub><mi>x</mi><mn>2</mn></msub><mo>&#x02212;</mo><mn>2</mn><msub><mi>x</mi><mn>3</mn></msub><mo>&#x0002C;</mo><mo>&#x02212;</mo><mn>2</mn><msub><mi>x</mi><mn>2</mn></msub><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>。求一组基使 T 的矩阵为对角阵。",
        "a": "依次取 (−2,2,−1)ᵀ、(2,1,−2)ᵀ、(1,2,2)ᵀ，得到 diag(4,1,−2)。",
        "steps": [
          "自然基下 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>−2</span><span>0</span><span>−2</span><span>1</span><span>−2</span><span>0</span><span>−2</span><span>0</span></span>。沿首行展开，得 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo>&#x02212;</mo><mn>2</mn><mo stretchy=\"false\">&#x00029;</mo><mo stretchy=\"false\">[</mo><mi>&#x003BB;</mi><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo>&#x02212;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x02212;</mo><mn>4</mn><mo stretchy=\"false\">]</mo><mo>&#x02212;</mo><mn>4</mn><mi>&#x003BB;</mi><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo>&#x02212;</mo><mn>4</mn><mo stretchy=\"false\">&#x00029;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo>&#x02212;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo>&#x0002B;</mo><mn>2</mn><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。",
          "由首行和末行得 (2−λ)x=2y，−2y=λz。取 λ=4、1、−2 时分别取 y=2、1、2，解出三个列向量并代入第二行验证。",
          "三特征值互异，故所得向量线性无关。按此顺序排为 P，有 AP=P diag(4,1,−2)，左乘 P⁻¹ 得结论。"
        ],
        "topic": "线性变换对角化",
        "cat": "对角化",
        "link": "7-6",
        "summary": "每个特征值都要有足够多的独立特征向量。把它们按列排好，列序与对角元的顺序一致。",
        "ref": "课程复习 · 特征值与对角化",
        "sec": "解答题",
        "label": "五",
        "type": "解答",
        "page": "180",
        "pts": 10
      },
      {
        "q": "已知 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>−1</span><span>1</span><span>2</span><span>1</span><span>−1</span><span>0</span><span>1</span></span>，求（1）<math><mrow><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup></mrow></math>；（2）<math><mrow><mo movablelimits=\"true\">det</mo><mo stretchy=\"false\">&#x00028;</mo><msup><mi>e</mi><mi>A</mi></msup><mo stretchy=\"false\">&#x00029;</mo></mrow></math>。",
        "a": "令 <math><mrow><mi>u</mi><mo>&#x0003D;</mo><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup></mrow></math>，则 <math><mrow><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup><mo>&#x0003D;</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></mrow></math><span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1+u</span><span>0</span><span>1−u</span><span>u−1</span><span>2u</span><span>u−1</span><span>1−u</span><span>0</span><span>1+u</span></span>，<math><mrow><mo movablelimits=\"true\">det</mo><mo stretchy=\"false\">&#x00028;</mo><msup><mi>e</mi><mi>A</mi></msup><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><msup><mi>e</mi><mn>4</mn></msup></mrow></math>。",
        "steps": [
          "相乘得 A²=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>0</span><span>−2</span><span>2</span><span>4</span><span>2</span><span>−2</span><span>0</span><span>2</span></span>=2A。归纳得 k≥1 时 <math><mrow><msup><mi>A</mi><mi>k</mi></msup><mo>&#x0003D;</mo><msup><mn>2</mn><mrow><mi>k</mi><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mi>A</mi></mrow></math>。",
          "代入指数级数，<math><mrow><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup><mo>&#x0003D;</mo><mi>I</mi><mo>&#x0002B;</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mo stretchy=\"false\">&#x00028;</mo><msubsup><mo>&#x02211;</mo><mrow><mi>k</mi><mo>&#x0003D;</mo><mn>1</mn></mrow><mo>&#x0221E;</mo></msubsup><mfrac><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>2</mn><mi>t</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mi>k</mi></msup></mrow><mrow><mi>k</mi><mo>&#x00021;</mo></mrow></mfrac><mo stretchy=\"false\">&#x00029;</mo><mi>A</mi><mo>&#x0003D;</mo><mi>I</mi><mo>&#x0002B;</mo><mfrac><mrow><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup><mo>&#x02212;</mo><mn>1</mn></mrow><mn>2</mn></mfrac><mi>A</mi></mrow></math>。逐项代入矩阵即得答案。",
          "由 tr A=4，得 <math><mrow><mo movablelimits=\"true\">det</mo><mo stretchy=\"false\">&#x00028;</mo><msup><mi>e</mi><mi>A</mi></msup><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><msup><mi>e</mi><mrow><mo>tr</mo><mi>A</mi></mrow></msup><mo>&#x0003D;</mo><msup><mi>e</mi><mn>4</mn></msup></mrow></math>。"
        ],
        "topic": "指数矩阵与行列式",
        "cat": "矩阵指数",
        "link": "4-20",
        "summary": "矩阵指数的常数项是 I。可交换的矩阵之和可以拆成指数的乘积，幂零部分的级数会截断。",
        "ref": "课程复习 · 矩阵函数",
        "sec": "解答题",
        "label": "六",
        "type": "解答",
        "page": "181",
        "pts": 10
      },
      {
        "q": "设 <math><mrow><mi>A</mi><mo>&#x02208;</mo><msup><mi mathvariant=\"double-struck\">C</mi><mrow><mi>n</mi><mo>&#x000D7;</mo><mi>n</mi></mrow></msup></mrow></math>，<math><mrow><msup><mi>A</mi><mn>2</mn></msup><mo>&#x0003D;</mo><mi>A</mi><mo>&#x0003D;</mo><msup><mi>A</mi><mi>H</mi></msup></mrow></math>。证明（1）<math><mrow><mi>R</mi><mo stretchy=\"false\">&#x00028;</mo><mi>I</mi><mo>&#x02212;</mo><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mi>N</mi><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math>；（2）<math><mrow><mi>R</mi><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mi>&#x027C2;</mi></msup><mo>&#x0003D;</mo><mi>N</mi><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math>，即 ℂⁿ 为 R(A) 与 N(A) 的正交直和。",
        "a": "两式均成立，<math><mrow><mi>x</mi><mo>&#x0003D;</mo><mi>A</mi><mi>x</mi><mo>&#x0002B;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>I</mi><mo>&#x02212;</mo><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo><mi>x</mi></mrow></math> 给出正交分解。",
        "steps": [
          "证明　任取 x∈R(I−A)，有 x=(I−A)y。于是 Ax=(A−A²)y=0，故 R(I−A)⊆N(A)。",
          "反之，若 x∈N(A)，则 x=(I−A)x，故 N(A)⊆R(I−A)。两子空间相等。",
          "对任意 x，分解 x=Ax+(I−A)x，故二者的和为全空间。任取 u=Ay、v=(I−A)z，有 <math><mrow><msup><mi>u</mi><mi>H</mi></msup><mi>v</mi><mo>&#x0003D;</mo><msup><mi>y</mi><mi>H</mi></msup><msup><mi>A</mi><mi>H</mi></msup><mo stretchy=\"false\">&#x00028;</mo><mi>I</mi><mo>&#x02212;</mo><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo><mi>z</mi><mo>&#x0003D;</mo><msup><mi>y</mi><mi>H</mi></msup><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mo>&#x02212;</mo><msup><mi>A</mi><mn>2</mn></msup><mo stretchy=\"false\">&#x00029;</mo><mi>z</mi><mo>&#x0003D;</mo><mn>0</mn></mrow></math>。",
          "两子空间正交，交集只有零向量。因此 <math><mrow><mi>R</mi><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mi>&#x027C2;</mi></msup><mo>&#x0003D;</mo><mi>R</mi><mo stretchy=\"false\">&#x00028;</mo><mi>I</mi><mo>&#x02212;</mo><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mi>N</mi><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></math>，结论成立。证毕。"
        ],
        "topic": "正交投影与直和",
        "cat": "正交投影",
        "link": "3-22",
        "summary": "投影算子在像空间上是恒等变换，在核上为零。投影自伴时，这两个空间正交。",
        "ref": "课程复习 · 正交投影",
        "sec": "解答题",
        "label": "七",
        "type": "解答",
        "page": "182",
        "pts": 8
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "23comp",
    "title": "2023 · 汇编标年卷（缺题）",
    "note": "按汇编保留原标年，与 6 月 12 日卷不同。原资料缺 2 道判断和 1 道计算，按可见题目计 86 分。 汇编第 119–132 页。",
    "src": "北航矩阵论历年真题汇编 2004–2026",
    "items": [
      {
        "q": "设 A 与 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>−2</span></span> 相似，求最小多项式、不变因子和初等因子。",
        "a": "λ²(λ+2)；1，1，λ²(λ+2)；λ²，λ+2。",
        "steps": [
          "Jordan 块分别为 J₂(0)、J₁(−2)，初等因子是 λ² 和 λ+2。",
          "两者互素，最小公倍式为乘积；它们并入最后一个不变因子，其余补 1。"
        ],
        "topic": "初等因子",
        "cat": "Jordan 标准形",
        "link": "3-26",
        "summary": "先按特征值分组。几何重数给出块数，最小多项式中的指数给出最大块阶数。",
        "ref": "课程复习 · 不变因子与初等因子",
        "sec": "一 填空题",
        "label": "1",
        "type": "填空",
        "page": "119",
        "pts": 6
      },
      {
        "topic": "幂零指数",
        "q": "三阶 A≠2I，A²−4A+4I=0，求 Jordan 形。",
        "a": "diag(2,J₂(2))",
        "steps": [
          "N=A−2I 非零。",
          "N²=0，故最大块恰为二阶。",
          "总阶数为 3，余下一个一阶块。"
        ],
        "sec": "一 填空题",
        "label": "2",
        "pts": 2,
        "page": "120",
        "type": "填空",
        "cat": "Jordan 形与相似",
        "link": "3-29",
        "summary": "任一零化多项式都被最小多项式整除。最小多项式能分裂为互异的一次因式时，矩阵可对角化。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 29 页"
      },
      {
        "q": "设 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><msub><mi>a</mi><mn>1</mn></msub><mo>&#x0002C;</mo><mi>&#x02026;</mi><mo>&#x0002C;</mo><msub><mi>a</mi><mi>n</mi></msub><msup><mo stretchy=\"false\">&#x00029;</mo><mi>T</mi></msup></mrow></math>，<math><mrow><mi>B</mi><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><msub><mi>b</mi><mn>1</mn></msub><mo>&#x0002C;</mo><mi>&#x02026;</mi><mo>&#x0002C;</mo><msub><mi>b</mi><mi>n</mi></msub><mo stretchy=\"false\">&#x00029;</mo></mrow></math>，则 AB 的特征多项式为 ____。",
        "a": "<math><mrow><msup><mi>&#x003BB;</mi><mrow><mi>n</mi><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mo stretchy=\"false\">&#x00028;</mo><mi>&#x003BB;</mi><mo>&#x02212;</mo><msubsup><mo>&#x02211;</mo><mrow><mi>i</mi><mo>&#x0003D;</mo><mn>1</mn></mrow><mi>n</mi></msubsup><msub><mi>a</mi><mi>i</mi></msub><msub><mi>b</mi><mi>i</mi></msub><mo stretchy=\"false\">&#x00029;</mo></mrow></math>",
        "steps": [
          "AB 的秩不超过 1，故零空间维数至少为 n−1。特征多项式至少含 n−1 个因子 λ。",
          "所有特征值之和等于 tr(AB)=BA=∑ᵢaᵢbᵢ，因此剩下一个根是该和。和为 0 时公式仍成立。"
        ],
        "topic": "外积特征多项式",
        "cat": "特征值",
        "link": "2-9",
        "summary": "本题考查外积特征多项式。下方列出相关定义和判据。",
        "ref": "课程复习 · 特征方程",
        "sec": "一 填空题",
        "label": "3",
        "type": "填空",
        "page": "120",
        "pts": 2
      },
      {
        "q": "V₁=L((1,0,0,1),(0,1,0,1))，V₂=L((1,1,1,0),(0,0,0,1))。求 dim(V₁+V₂)。",
        "a": "4。",
        "steps": [
          "以四个向量为列组成 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>1</span><span>0</span><span>0</span><span>1</span><span>1</span><span>0</span><span>0</span><span>0</span><span>1</span><span>0</span><span>1</span><span>1</span><span>0</span><span>1</span></span>。",
          "最后一行减去前两行，再加两倍第三行后得到上三角阵，对角元全为 1。故四列线性无关，和空间为 ℝ⁴。"
        ],
        "topic": "和空间维数",
        "cat": "子空间与直和",
        "link": "1-13",
        "summary": "交空间的向量要同时满足两组条件。和空间可将两组生成向量拼接后选出极大无关组。",
        "ref": "课程复习 · 交空间求基",
        "sec": "一 填空题",
        "label": "4",
        "type": "填空",
        "page": "120",
        "pts": 2
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>1</span><span>1</span><span>1</span><span>2</span><span>1</span><span>1</span><span>1</span><span>2</span></span>，x=(1,1,0)ᵀ，求 Ax 的 1、2、∞ 范数。",
        "a": "8，√22，3。",
        "steps": [
          "逐行相乘得 Ax=(3,3,2)ᵀ。",
          "绝对值和为 8，平方和为 22，最大绝对值为 3。"
        ],
        "topic": "向量范数",
        "cat": "范数",
        "link": "4-3",
        "summary": "先分清向量与矩阵的范数。向量二范数是模平方和的平方根，矩阵谱范数是最大奇异值。",
        "ref": "课程复习 · 向量 p 范数",
        "sec": "一 填空题",
        "label": "5",
        "type": "填空",
        "page": "121",
        "pts": 6
      },
      {
        "q": "A=diag(2,3)，求 ‖A‖₁、ρ(A) 及 ρ(A⁵)。",
        "a": "3，3，243。",
        "steps": [
          "最大列和为 3，对角阵最大特征值模也为 3。",
          "A⁵ 对角元为 32、243，故谱半径为 243。"
        ],
        "topic": "范数与谱半径",
        "cat": "谱半径",
        "link": "4-12",
        "summary": "谱半径是特征值模的最大值。估计时可以用矩阵范数作上界，计算时要先取模再比较。",
        "ref": "课程复习 · 谱半径",
        "sec": "一 填空题",
        "label": "6",
        "type": "填空",
        "page": "121",
        "pts": 6
      },
      {
        "topic": "反对称阵的指数",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>-1</span><span>1</span><span>0</span></span>，求 (exp A)ᴴexp A。",
        "a": "I",
        "steps": [
          "Aᴴ=−A。",
          "指数与共轭转置可交换。",
          "exp(−A)exp(A)=I。"
        ],
        "sec": "一 填空题",
        "label": "7",
        "pts": 2,
        "page": "122",
        "type": "填空",
        "cat": "矩阵函数",
        "link": "4-20",
        "summary": "矩阵指数的常数项是 I。可交换的矩阵之和可以拆成指数的乘积，幂零部分的级数会截断。",
        "ref": "期末复习考点清单 · 第 14 页"
      },
      {
        "q": "A 为正规矩阵的充要条件是 A 为单纯矩阵。",
        "a": "错",
        "steps": [
          "正规阵可酉对角化，必单纯。",
          "反过来取 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>0</span><span>2</span></span>，两根不同故单纯，但 AAᴴ 与 AᴴA 的首个对角元为 2 与 1，不正规。"
        ],
        "topic": "正规与单纯",
        "cat": "正规矩阵",
        "link": "3-18",
        "summary": "正规性要求矩阵与其共轭转置可交换。在复数域上，这等价于可酉相似对角化。",
        "ref": "课程复习 · 正规矩阵谱定理",
        "sec": "二 判断题",
        "label": "1",
        "type": "判断",
        "page": "122",
        "pts": 1
      },
      {
        "q": "A、B 相似当且仅当它们的特征值相同。",
        "a": "错",
        "steps": [
          "取 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>1</span><span>0</span><span>0</span></span> 与 B=0₂。均为两个零特征值。",
          "二者秩分别为 1、0，而相似保持秩，故不相似。"
        ],
        "topic": "相似判据",
        "cat": "换基与相似",
        "link": "3-27",
        "summary": "本题考查相似判据。下方列出相关定义和判据。",
        "ref": "课程复习 · 相抵与相似的联系",
        "sec": "二 判断题",
        "label": "2",
        "type": "判断",
        "page": "122",
        "pts": 1
      },
      {
        "q": "B 满秩、C 行满秩，则 <math><mrow><msup><mi>B</mi><mo>&#x0002B;</mo></msup><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><msup><mi>B</mi><mi>H</mi></msup><mi>B</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup><msup><mi>B</mi><mi>H</mi></msup><mo>&#x0002C;</mo><mtext>&#x000A0;</mtext><msup><mi>C</mi><mo>&#x0002B;</mo></msup><mo>&#x0003D;</mo><msup><mi>C</mi><mi>H</mi></msup><mo stretchy=\"false\">&#x00028;</mo><mi>C</mi><msup><mi>C</mi><mi>H</mi></msup><msup><mo stretchy=\"false\">&#x00029;</mo><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup></mrow></math>。",
        "a": "错",
        "steps": [
          "满秩未限定 B 列满秩。取 B=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span></span>，它行满秩。",
          "BᴴB=diag(1,0) 不可逆，第一式无意义。C 行满秩时第二式成立。"
        ],
        "topic": "伪逆的秩条件",
        "cat": "广义逆",
        "link": "3-6",
        "summary": "用 AXA=A、XAX=X 及 AX、XA 均自伴来验证伪逆。只有满秩条件合适时才能直接使用单侧逆公式。",
        "ref": "课程复习 · 伪逆的简化",
        "sec": "二 判断题",
        "label": "3",
        "type": "判断",
        "page": "122",
        "pts": 1
      },
      {
        "q": "A、B 是 n 阶方阵，则 R(AB)⊆R(A)，N(B)⊆N(AB)。",
        "a": "对",
        "steps": [
          "任取 y=ABx，可写成 A(Bx)，故 y∈R(A)。",
          "若 Bx=0，则 ABx=0，第二个包含也成立。"
        ],
        "topic": "乘积的像与核",
        "cat": "核与像",
        "link": "7-5",
        "summary": "本题考查乘积的像与核。下方列出相关定义和判据。",
        "ref": "课程复习 · 四个基本子空间",
        "sec": "二 判断题",
        "label": "4",
        "type": "判断",
        "page": "122",
        "pts": 1
      },
      {
        "q": "任一复方阵 A 都酉相似于一个上三角矩阵，但其主对角线元素不一定为 A 的特征值。",
        "a": "错",
        "steps": [
          "设 T=UᴴAU 为 Schur 上三角阵。相似保持特征多项式。",
          "det(λI−T) 等于各 λ−tᵢᵢ 的乘积，故对角元必为 A 的特征值。"
        ],
        "topic": "上三角化",
        "cat": "三角化与谱映射",
        "link": "3-13",
        "summary": "本题考查上三角化。下方列出相关定义和判据。",
        "ref": "课程复习 · 三角化与谱映射",
        "sec": "二 判断题",
        "label": "5",
        "type": "判断",
        "page": "123",
        "pts": 1
      },
      {
        "q": "设 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0.2</span><span>a</span><span>0</span><span>0.2</span></span>，a∈ℝ，∣a∣&lt;0.8，则 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>I</mi><mo>&#x02212;</mo><mi>A</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mn>2</mn></msup><mo stretchy=\"false\">&#x00028;</mo><msubsup><mo>&#x02211;</mo><mrow><mi>k</mi><mo>&#x0003D;</mo><mn>0</mn></mrow><mo>&#x0221E;</mo></msubsup><msup><mi>A</mi><mi>k</mi></msup><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002B;</mo><mi>A</mi><mo>&#x0003D;</mo><mn>2</mn><mi>A</mi></mrow></math>。",
        "a": "错",
        "steps": [
          "ρ(A)=0.2&lt;1，级数和是 (I−A)⁻¹。",
          "左端化为 I−A+A=I，右端的对角元为 0.4，故不同。"
        ],
        "topic": "几何级数恒等式",
        "cat": "矩阵级数",
        "link": "4-19",
        "summary": "先看谱半径和标量级数的收敛域。边界上的重根还要检查 Jordan 块引入的多项式因子。",
        "ref": "课程复习 · 几何级数与收敛边界",
        "sec": "二 判断题",
        "label": "6",
        "type": "判断",
        "page": "123",
        "pts": 1
      },
      {
        "q": "设 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0.5</span><span>0.2</span><span>0.3</span><span>1</span></span>，则 <math><mrow><msubsup><mo>&#x02211;</mo><mrow><mi>k</mi><mo>&#x0003D;</mo><mn>0</mn></mrow><mo>&#x0221E;</mo></msubsup><mfrac><mrow><mi>k</mi></mrow><mrow><msup><mn>2</mn><mi>k</mi></msup></mrow></mfrac><msup><mi>A</mi><mi>k</mi></msup></mrow></math> 收敛。",
        "a": "对",
        "steps": [
          "特征方程为 λ²−1.5λ+0.44=0，解得 1.1 和 0.4。",
          "标量系数 k/2ᵏ 的相邻项之比趋于 1/2，收敛半径为 2。因 ρ(A)=1.1&lt;2，故级数绝对收敛。"
        ],
        "topic": "级数收敛半径",
        "cat": "矩阵级数",
        "link": "4-18",
        "summary": "先看谱半径和标量级数的收敛域。边界上的重根还要检查 Jordan 块引入的多项式因子。",
        "ref": "课程复习 · 级数收敛与绝对收敛",
        "sec": "二 判断题",
        "label": "7",
        "type": "判断",
        "page": "123",
        "pts": 1
      },
      {
        "q": "若任意 A、x 满足 <math><mrow><mi>&#x02016;</mi><mi>A</mi><mi>x</mi><msub><mi>&#x02016;</mi><mi>v</mi></msub><mo>&#x02265;</mo><mi>&#x02016;</mi><mi>A</mi><msub><mi>&#x02016;</mi><mi>m</mi></msub><mi>&#x02016;</mi><mi>x</mi><msub><mi>&#x02016;</mi><mi>v</mi></msub></mrow></math>，则称两范数相容。",
        "a": "错",
        "steps": [
          "相容的定义是 <math><mrow><mi>&#x02016;</mi><mi>A</mi><mi>x</mi><msub><mi>&#x02016;</mi><mi>v</mi></msub><mo>&#x02264;</mo><mi>&#x02016;</mi><mi>A</mi><msub><mi>&#x02016;</mi><mi>m</mi></msub><mi>&#x02016;</mi><mi>x</mi><msub><mi>&#x02016;</mi><mi>v</mi></msub></mrow></math>。",
          "例如相容的谱范数与欧氏范数，A=diag(1,0)、x=(0,1)ᵀ 时左边为 0 而右边为 1，不满足题给方向。"
        ],
        "topic": "相容不等式",
        "cat": "范数相容性",
        "link": "4-8",
        "summary": "相容性要求矩阵作用后向量的长度至多为矩阵范数乘原长度。矩阵范数的次乘性则用于估计矩阵乘积。",
        "ref": "课程复习 · 相容性与向量范数",
        "sec": "二 判断题",
        "label": "8",
        "type": "判断",
        "page": "124",
        "pts": 1
      },
      {
        "q": "将 ℝ⁴ 中的列向量 (1,1,0,0)ᵀ、(1,0,1,0)ᵀ、(−1,0,0,1)ᵀ、(1,−1,−1,1)ᵀ 化为标准正交基，并将它们组成的 A 作 QR 分解。",
        "a": "Q 的各列为 (1,1,0,0)ᵀ/√2，(1,−1,2,0)ᵀ/√6，(−1,1,1,3)ᵀ/(2√3)，(1,−1,−1,1)ᵀ/2。<br>R=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>√2</span><span>1/√2</span><span>−1/√2</span><span>0</span><span>0</span><span>√6/2</span><span>−1/√6</span><span>0</span><span>0</span><span>0</span><span>2√3/3</span><span>0</span><span>0</span><span>0</span><span>0</span><span>2</span></span>。",
        "steps": [
          "先令 u₁=x₁，第二列减去第一列的一半得 u₂=(1,−1,2,0)ᵀ/2。",
          "第三列先加 x₁/2，再加 u₂/3，得 u₃=(−1,1,1,3)ᵀ/3。第四列与前三列都正交，直接保留。",
          "依次除以模 √2、√6/2、2√3/3、2 得 Q。由 R=QᵀA 逐列计算内积，得所列上三角阵。"
        ],
        "topic": "正交化与 QR 分解",
        "cat": "QR 分解",
        "link": "3-10",
        "summary": "按列扣除在前面单位向量上的正交投影，再把剩余向量单位化。投影系数和余向量长度构成 R。",
        "ref": "课程复习 · QR 分解",
        "sec": "三 计算题",
        "label": "1",
        "type": "解答",
        "page": "124",
        "pts": 8
      },
      {
        "topic": "值域正交补",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>2</span><span>1</span><span>-1</span><span>1</span><span>-3</span><span>1</span><span>1</span><span>-1</span><span>0</span><span>1</span></span> ᵀ，求 R(A)⊥。",
        "a": "span{(0,1,1,0,0)ᵀ,(−1,1,0,1,0)ᵀ,(4,−5,0,0,1)ᵀ}",
        "steps": [
          "x 与 A 的每一列正交的条件是 Aᵀx=0。系数矩阵 Aᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>2</span><span>1</span><span>−1</span><span>1</span><span>−3</span><span>1</span><span>1</span><span>−1</span><span>0</span><span>1</span></span>。",
          "依次作 R₁ ← R₁/(2)，R₂ ← R₂ − R₁，R₂ ← R₂/(1/2)，R₁ ← R₁ − 1/2R₂。得到行最简形 <span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>1</span><span>0</span><span>0</span><span>1</span><span>−4</span><span>0</span><span>1</span><span>−1</span><span>−1</span><span>5</span></span>。非零行数为 2，对应主元列编号为 1、2。",
          "求解 Aᵀx=0。",
          "消去前两元得到 x₁=−x₄+4x₅，x₂=x₃+x₄−5x₅。",
          "让三个自由变量依次取标准单位向量即可。"
        ],
        "sec": "三 计算题",
        "label": "2",
        "pts": 8,
        "page": "124",
        "type": "解答",
        "cat": "内积与正交化",
        "link": "6-10",
        "summary": "投影算子在像空间上是恒等变换，在核上为零。投影自伴时，这两个空间正交。",
        "ref": "历年卷分析 · 第 10 页"
      },
      {
        "q": "设 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>−1</span><span>1</span><span>0</span><span>−4</span><span>3</span><span>0</span><span>1</span><span>0</span><span>2</span></span>，求 λI−A 的初等因子、不变因子，写出 A 的 Jordan 标准形及最小多项式。",
        "a": "初等因子 (λ−1)²、λ−2。不变因子 1、1、(λ−1)²(λ−2)。J=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>2</span></span>，最小多项式为 (λ−1)²(λ−2)。",
        "steps": [
          "沿第 3 列展开特征式得 (λ−2)[(λ+1)(λ−3)+4]=(λ−2)(λ−1)²。",
          "解 (A−I)x=0 得 y=2x、z=−x，只有一个自由变量，故 1 对应一个二阶块，2 对应一阶块。",
          "不同根的两个块贡献互素的初等因子，右对齐得到三个不变因子，最后一个就是最小多项式。"
        ],
        "topic": "Jordan 标准形",
        "cat": "Jordan 标准形",
        "link": "3-26",
        "summary": "先按特征值分组。几何重数给出块数，最小多项式中的指数给出最大块阶数。",
        "ref": "课程复习 · 不变因子与初等因子",
        "sec": "三 计算题",
        "label": "3",
        "type": "解答",
        "page": "126",
        "pts": 8
      },
      {
        "topic": "多项式空间",
        "q": "W=span{1+t³,t+t²,1+t²,t+t³}。f=∑ⱼ₌₀³aⱼtʲ，Tf=(a₀+a₁−a₂−a₃)+a₁t+(a₂−a₃)t²+(a₀+2a₁−2a₂)t³。求 W 的基及 T 在该基下的矩阵。",
        "a": "取前三个多项式为基，矩阵为 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>-1</span><span>0</span><span>1</span><span>0</span><span>-1</span><span>0</span><span>1</span></span>。",
        "steps": [
          "按顺序记为 f₁ 至 f₄，f₄=f₁+f₂−f₃。",
          "验证独立性。设 af₁+bf₂+cf₃=0，依次比较 t³、t 和常数项得 a=0、b=0、a+c=0，故 c=0。",
          "把系数列 (1,0,0,1)、(0,1,1,0)、(1,0,1,0) 分别代入 T 的定义，得到 −t²+t³、t+t²、t²−t³。",
          "比较系数得前三个独立。",
          "逐个代入得 Tf₁=f₁−f₃，Tf₂=f₂，Tf₃=−f₁+f₃，按列写坐标。",
          "三列坐标依次为 (1,0,−1)ᵀ、(0,1,0)ᵀ、(−1,0,1)ᵀ，因此表示矩阵为 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>−1</span><span>0</span><span>1</span><span>0</span><span>−1</span><span>0</span><span>1</span></span>。三像均属于 W，所以限制在 W 上确实是 W 到自身的变换。"
        ],
        "sec": "三 计算题",
        "label": "4",
        "pts": 8,
        "page": "128",
        "type": "解答",
        "cat": "坐标与换基",
        "link": "6-3",
        "summary": "过渡矩阵的第 j 列是第 j 个新基向量在旧基下的坐标。先统一坐标系，再比较映射前后的矩阵。",
        "ref": "历年卷分析 · 第 3 页"
      },
      {
        "q": "已知 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>−1</span><span>1</span><span>2</span><span>1</span><span>−1</span><span>0</span><span>1</span></span>，求 <math><mrow><mfrac><mrow><mi>d</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup></mrow></math>。",
        "a": "<math><mrow><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup></mrow></math><span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>−1</span><span>1</span><span>2</span><span>1</span><span>−1</span><span>0</span><span>1</span></span>。",
        "steps": [
          "直接相乘得 A²=2A，所以 <math><mrow><msup><mi>A</mi><mi>k</mi></msup><mo>&#x0003D;</mo><msup><mn>2</mn><mrow><mi>k</mi><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mi>A</mi></mrow></math> 对所有正整数成立。",
          "代入级数得 <math><mrow><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup><mo>&#x0003D;</mo><mi>I</mi><mo>&#x0002B;</mo><mfrac><mrow><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup><mo>&#x02212;</mo><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mi>A</mi></mrow></math>。逐项求导得到 <math><mrow><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup><mi>A</mi></mrow></math>。"
        ],
        "topic": "矩阵指数求导",
        "cat": "矩阵指数",
        "link": "4-26",
        "summary": "矩阵指数的常数项是 I。可交换的矩阵之和可以拆成指数的乘积，幂零部分的级数会截断。",
        "ref": "课程复习 · 矩阵指数求导与积分",
        "sec": "解答题",
        "label": "四",
        "type": "解答",
        "page": "130",
        "pts": 10
      },
      {
        "q": "A∈ℂⁿˣⁿ，A²=A。令 V₁=N(A)，V₂=N(A−I)，求交空间及和空间的维数。",
        "a": "dim(V₁∩V₂)=0，dim(V₁+V₂)=n。",
        "steps": [
          "若 x 同时在两空间，则 Ax=0=x，交空间为零空间。",
          "对任意 x，x=(x−Ax)+Ax。由 A²=A 知两项分别在 V₁、V₂ 中。因此和为 ℂⁿ，维数为 n。"
        ],
        "topic": "幂等阵的直和",
        "cat": "维数与直和",
        "link": "7-2",
        "summary": "本题考查幂等阵的直和。下方列出相关定义和判据。",
        "ref": "课程复习 · 维数与直和",
        "sec": "解答题",
        "label": "五",
        "type": "解答",
        "page": "131",
        "pts": 10
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "05a",
    "title": "2005.01 · A 卷",
    "note": "旧卷分值不详，每题按 1 分自评。已按原卷次序合并残页。 汇编第 2–3 页。",
    "src": "北航矩阵论历年真题汇编 2004–2026",
    "items": [
      {
        "q": "设 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>4</span><span>−1</span><span>−1</span><span>−3</span><span>0</span><span>0</span><span>0</span><span>1</span></span>，求最小多项式和 Jordan 标准形。",
        "a": "m(λ)=(λ+1)²(λ−1)，J=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>−1</span><span>1</span><span>0</span><span>0</span><span>−1</span><span>0</span><span>0</span><span>0</span><span>1</span></span>。",
        "steps": [
          "沿末行展开 det(λI−A)=(λ−1)[(λ−1)(λ+3)+4]=(λ−1)(λ+1)²。",
          "A+I 的前两列成比例，末列与首列独立，秩为 2。故 −1 的几何重数为 1，构成一个二阶块。",
          "单根 1 对应一阶块。各根按其最大块阶数取指数，即得最小多项式。"
        ],
        "topic": "重根与 Jordan 块",
        "cat": "Jordan 标准形",
        "link": "3-29",
        "summary": "先按特征值分组。几何重数给出块数，最小多项式中的指数给出最大块阶数。",
        "ref": "课程复习 · Jordan 块的数量和大小",
        "sec": "解答题",
        "label": "1",
        "type": "解答",
        "page": "2",
        "pts": 1
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>−2</span><span>−4</span><span>−2</span><span>4</span><span>−2</span><span>−4</span><span>−2</span><span>1</span></span>，求谱分解。",
        "a": "A=−4P+5Q，其中 P=⅑<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>4</span><span>2</span><span>4</span><span>2</span><span>1</span><span>2</span><span>4</span><span>2</span><span>4</span></span>，Q=⅑<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>5</span><span>−2</span><span>−4</span><span>−2</span><span>8</span><span>−2</span><span>−4</span><span>−2</span><span>5</span></span>。",
        "steps": [
          "直接观察 5I−A=uuᵀ，u=(2,1,2)ᵀ，uᵀu=9。",
          "Au=(5−9)u=−4u，若 uᵀv=0，则 Av=5v。",
          "两正交空间的投影分别为 P=uuᵀ/9 和 Q=I−P，满足 P²=P，PQ=0。代入即得谱分解。"
        ],
        "topic": "谱投影",
        "cat": "谱分解",
        "link": "6-5",
        "summary": "可对角化时，每个不同的特征值对应一个投影。先求投影，再把特征值代入函数，投影保持不变。",
        "ref": "课程复习 · 谱分解与逆矩阵估计",
        "sec": "解答题",
        "label": "2",
        "type": "解答",
        "page": "2",
        "pts": 1
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>0</span><span>−1</span><span>0</span><span>1</span><span>−1</span><span>0</span><span>0</span><span>−1</span><span>1</span><span>0</span><span>−1</span><span>0</span><span>0</span><span>1</span></span>，求 <math><mrow><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup></mrow></math>。",
        "a": "令 <math><mrow><mi>h</mi><mo>&#x0003D;</mo><mfrac><mrow><msup><mi>e</mi><mrow><mn>2</mn><mi>t</mi></mrow></msup><mo>&#x02212;</mo><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></mrow></math>，结果为 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1+h</span><span>0</span><span>0</span><span>−h</span><span>0</span><span>1+h</span><span>−h</span><span>0</span><span>0</span><span>−h</span><span>1+h</span><span>0</span><span>−h</span><span>0</span><span>0</span><span>1+h</span></span>。",
        "steps": [
          "相乘得 A²=2A，故每多乘一次 A 就多一个因子 2，即 <math><mrow><msup><mi>A</mi><mi>k</mi></msup><mo>&#x0003D;</mo><msup><mn>2</mn><mrow><mi>k</mi><mo>&#x02212;</mo><mn>1</mn></mrow></msup><mi>A</mi></mrow></math>（k≥1）。",
          "在指数级数中单独取出常数项，得 <math><mrow><mi>I</mi><mo>&#x0002B;</mo><mfrac><mrow><mi>A</mi></mrow><mrow><mn>2</mn></mrow></mfrac><msubsup><mo>&#x02211;</mo><mrow><mi>k</mi><mo>&#x0003D;</mo><mn>1</mn></mrow><mo>&#x0221E;</mo></msubsup><mfrac><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>2</mn><mi>t</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mi>k</mi></msup></mrow><mrow><mi>k</mi><mo>&#x00021;</mo></mrow></mfrac><mo>&#x0003D;</mo><mi>I</mi><mo>&#x0002B;</mo><mi>h</mi><mi>A</mi></mrow></math>。逐项代入 A。"
        ],
        "topic": "幂的降阶",
        "cat": "矩阵指数",
        "link": "4-20",
        "summary": "矩阵指数的常数项是 I。可交换的矩阵之和可以拆成指数的乘积，幂零部分的级数会截断。",
        "ref": "课程复习 · 矩阵函数",
        "sec": "解答题",
        "label": "3",
        "type": "解答",
        "page": "2",
        "pts": 1
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>2</span><span>8</span><span>2</span></span>，求 <math><mrow><msup><mi>e</mi><mi>A</mi></msup></mrow></math>、<math><mrow><msubsup><mo>&#x02211;</mo><mrow><mi>n</mi><mo>&#x0003D;</mo><mn>0</mn></mrow><mo>&#x0221E;</mo></msubsup><mfrac><mrow><mn>3</mn><msup><mi>A</mi><mi>n</mi></msup><mo>&#x0002B;</mo><msup><mi>A</mi><mrow><mi>n</mi><mo>&#x0002B;</mo><mn>1</mn></mrow></msup></mrow><mrow><mi>n</mi><mo>&#x00021;</mo></mrow></mfrac></mrow></math> 和 sin(At)。",
        "a": "记 M(u,v)=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>(u+v)/2</span><span>(u−v)/4</span><span>u−v</span><span>(u+v)/2</span></span>。三式依次为 <math><mrow><mi>M</mi><mo stretchy=\"false\">&#x00028;</mo><msup><mi>e</mi><mn>6</mn></msup><mo>&#x0002C;</mo><msup><mi>e</mi><mrow><mo>&#x02212;</mo><mn>2</mn></mrow></msup><mo stretchy=\"false\">&#x00029;</mo></mrow></math>、<math><mrow><mi>M</mi><mo stretchy=\"false\">&#x00028;</mo><mn>9</mn><msup><mi>e</mi><mn>6</mn></msup><mo>&#x0002C;</mo><msup><mi>e</mi><mrow><mo>&#x02212;</mo><mn>2</mn></mrow></msup><mo stretchy=\"false\">&#x00029;</mo></mrow></math>、M(sin 6t,−sin 2t)。",
        "steps": [
          "解 (λ−2)²−16=0 得 6 和 −2。对应投影 P=(A+2I)/8，Q=I−P。",
          "故 f(A)=f(6)P+f(−2)Q，展开即 M(f(6),f(−2))。",
          "中间的级数提取公因子后为 (3I+A)exp(A)，对应 f(x)=(3+x)exp(x)。其余两式分别代入 exp(x)、sin(tx)。"
        ],
        "topic": "谱分解求矩阵函数",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "先找最小多项式。若某根在其中重数为 s，插值时要匹配函数值和前 s−1 阶导数。",
        "ref": "课程复习 · 矩阵函数与插值",
        "sec": "解答题",
        "label": "4",
        "type": "解答",
        "page": "2",
        "pts": 1
      },
      {
        "q": "设 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>2</span><span>0</span><span>−1</span><span>−2</span><span>0</span></span>，求 A⁺ 和奇异值分解。",
        "a": "A⁺=⅒<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>−1</span><span>2</span><span>−2</span><span>0</span><span>0</span></span>，简化 SVD 为 A=u√10 vᵀ。",
        "steps": [
          "A=(1,−1)ᵀ(1,2,0)，两向量长度为 √2、√5，故奇异值为 √10 和 0。",
          "归一化得 u=(1,−1)ᵀ/√2，v=(1,2,0)ᵀ/√5。左侧补 (1,1)ᵀ/√2，右侧补 (−2,1,0)ᵀ/√5 和 (0,0,1)ᵀ，得到完整 U,V。",
          "取 Σ=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>√10</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span> 即 A=UΣVᵀ。交换 u,v 并对非零奇异值取倒数，得 A⁺=vuᵀ/√10。"
        ],
        "topic": "秩一矩阵的奇异值分解",
        "cat": "奇异值分解与极分解",
        "link": "7-10",
        "summary": "对非零奇异值取倒数，再交换左右奇异向量即可得到伪逆。零奇异值仍对应零。",
        "ref": "课程复习 · 奇异值分解与极分解",
        "sec": "解答题",
        "label": "5",
        "type": "解答",
        "page": "2",
        "pts": 1,
        "more": [
          "3-6"
        ]
      },
      {
        "topic": "SVD 与方程",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>1</span><span>1</span><span>1</span></span>，b=(1,1,2)ᵀ，求 SVD、A⁺ 及最优解。",
        "a": "A⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>-1</span><span>1</span><span>-1</span><span>2</span><span>1</span></span> /3，唯一解 (1,1)ᵀ。",
        "steps": [
          "A 是 3×2 矩阵。选阶数较小的 AᴴA=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>1</span><span>1</span><span>2</span></span>。它的迹为 4，行列式为 3。",
          "因此 det(λI−AᴴA)=λ²−4λ+3。解二次方程得 λ₁=3、λ₂=1。取非负平方根，σ₁=√3、σ₂=1，正奇异值共 2 个。",
          "当 λ=3 时，解 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>−1</span><span>1</span><span>1</span><span>−1</span></span> z=0，可取 z=(1,1)ᵀ。模长为 √2，故 v₁=(1,1)ᵀ/√2。",
          "当 λ=1 时，解 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>1</span><span>1</span></span> z=0，可取 z=(1,−1)ᵀ。模长为 √2，故 v₂=(1,−1)ᵀ/√2。",
          "由 u₁=Av₁/σ₁，先算 Av₁=(√2/2,√2/2,√2)ᵀ，再除以 √3 得 (1,1,2)ᵀ/√6。",
          "由 u₂=Av₂/σ₂，先算 Av₂=(1,−1,0)ᵀ/√2，再除以 1 得 (1,−1,0)ᵀ/√2。",
          "为补齐 3 个正交单位向量，解 Aᴴz=0。将核的基正交单位化得 (−1,−1,1)ᵀ/√3。这些向量与前面由正奇异值求得的向量正交。",
          "将左奇异向量按编号排成 U 的列，右奇异向量按编号排成 V 的列。取 Σ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>√3</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span></span>。逐列有 AV=UΣ，且 UᴴU=I、VᴴV=I，所以 A=UΣVᴴ。",
          "若只保留正奇异值，取 U、V 各自前 2 列，得简化分解 A=σ₁u₁v₁ᴴ + σ₂u₂v₂ᴴ。零空间的标准正交基可有不同选法。同一对左右奇异向量同时乘相同的单位复数不改变分解。",
          "将正奇异值取倒数并转置矩形对角阵，得 Σ⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>√3</span><span>0</span><span>0</span><span>0</span><span>3</span><span>0</span></span>/3。于是 A⁺=VΣ⁺Uᴴ=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>−1</span><span>1</span><span>−1</span><span>2</span><span>1</span></span>/3。",
          "代入 x=A⁺b=(1,1)ᵀ，残差 b−Ax=(0,0,0)ᵀ。残差为零，故有精确解。两列线性无关，故解唯一。"
        ],
        "sec": "解答题",
        "label": "6",
        "pts": 1,
        "page": "3",
        "type": "解答",
        "cat": "奇异值分解",
        "link": "7-10",
        "summary": "对非零奇异值取倒数，再交换左右奇异向量即可得到伪逆。零奇异值仍对应零。",
        "ref": "期末复习考点清单 · 第 10 页",
        "more": [
          "3-6"
        ]
      },
      {
        "topic": "竖直堆叠的伪逆",
        "q": "B=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>A</span><span>A</span></span>，证明 B⁺=(A⁺　A⁺)/2。",
        "a": "对任意方阵 A 成立。",
        "steps": [
          "记右边为 X。",
          "XB=A⁺A，BX 的四块均为 AA⁺/2，两者均自伴。",
          "再用 AA⁺A=A 及 A⁺AA⁺=A⁺ 验得 BXB=B、XBX=X。",
          "具体地，BX=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>AA⁺</span><span>AA⁺</span><span>AA⁺</span><span>AA⁺</span></span> /2。与 B 相乘后每块均为 (AA⁺A+AA⁺A)/2=A。另一方面 XBX 的两块都是 A⁺AA⁺/2=A⁺/2，验证完毕。"
        ],
        "sec": "解答题",
        "label": "7",
        "pts": 1,
        "page": "3",
        "type": "解答",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "用 AXA=A、XAX=X 及 AX、XA 均自伴来验证伪逆。只有满秩条件合适时才能直接使用单侧逆公式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "相容矩阵范数",
        "q": "A 为 n 阶实矩阵。证明 n maxᵢⱼ｜aᵢⱼ｜ 是与向量 2 范数相容的矩阵范数。",
        "a": "满足范数公理、次乘性及相容性。",
        "steps": [
          "记 m(A)=maxᵢⱼ∣aᵢⱼ∣，定义 ν(A)=n m(A)。显然 ν(A)≥0，且 ν(A)=0 当且仅当全部 aᵢⱼ=0。",
          "逐项有 ∣taᵢⱼ∣=∣t∣∣aᵢⱼ∣，故 ν(tA)=∣t∣ν(A)。由 ∣aᵢⱼ+bᵢⱼ∣≤m(A)+m(B)，取最大并乘 n 得 ν(A+B)≤ν(A)+ν(B)。",
          "乘积的每个元素满足 ∣(AB)ᵢⱼ∣≤∑ₖ∣aᵢₖ∣∣bₖⱼ∣≤n m(A)m(B)，再取最大并乘 n，得 ν(AB)≤ν(A)ν(B)。",
          "用柯西不等式逐行估计，∣(Ax)ᵢ∣²≤(∑ⱼ∣aᵢⱼ∣²)<span class=\"pnorm\">‖x‖<sub>2</sub></span>²≤n m(A)²<span class=\"pnorm\">‖x‖<sub>2</sub></span>²。对 n 行求和得 <span class=\"pnorm\">‖Ax‖<sub>2</sub></span>²≤n²m(A)²<span class=\"pnorm\">‖x‖<sub>2</sub></span>²，开平方即 <span class=\"pnorm\">‖Ax‖<sub>2</sub></span>≤ν(A)<span class=\"pnorm\">‖x‖<sub>2</sub></span>。"
        ],
        "sec": "解答题",
        "label": "8",
        "pts": 1,
        "page": "3",
        "type": "解答",
        "cat": "相容范数",
        "link": "7-12",
        "summary": "相容性要求矩阵作用后向量的长度至多为矩阵范数乘原长度。矩阵范数的次乘性则用于估计矩阵乘积。",
        "ref": "期末复习考点清单 · 第 12 页"
      },
      {
        "topic": "单纯矩阵",
        "q": "证明复矩阵 A 若 Aᵏ=I 则可对角化。若 A≠0 且某 k≥2 使 Aᵏ=0，则不能对角化。",
        "a": "两项均成立。",
        "steps": [
          "若 Aᵏ=I，则 p(λ)=λᵏ−1 是零化多项式，所以最小多项式整除 p。p 的任一根均非零，代入 p′(λ)=kλᵏ⁻¹ 都不为零。",
          "λᵏ−1 与导数 kλᵏ⁻¹ 无公共根。",
          "故前者的最小多项式没有重根。",
          "后者根全为 0，若能对角化，矩阵只能为零。",
          "具体地，前一情形由最小多项式在复数域分裂且无重根知 A 可对角化。后一情形若 Ax=λx，x≠0，则 λᵏx=Aᵏx=0，只能 λ=0。若可对角化就有 A=P diag(0,…,0)P⁻¹=0，违背 A≠0。"
        ],
        "sec": "解答题",
        "label": "9",
        "pts": 1,
        "page": "3",
        "type": "解答",
        "cat": "Jordan 形与相似",
        "link": "3-29",
        "summary": "每个特征值都要有足够多的独立特征向量。把它们按列排好，列序与对角元的顺序一致。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 29 页"
      },
      {
        "topic": "盖尔圆与实根",
        "q": "矩阵对角元为 2,4,6,8。第 i 行其余元素从左到右为 i/(i+1)、i/(i+1)²、i/(i+1)³。求实根个数并说明可对角化。",
        "a": "四个不同实根，可对角化。",
        "steps": [
          "第 i 行圆心为 2i。三项的模都是正数，故 rᵢ=i/(i+1)+i/(i+1)²+i/(i+1)³。提取首项后用等比数列求和得 rᵢ=1−1/(i+1)³。",
          "代入 i=1,2,3,4，半径依次为 7/8、26/27、63/64、124/125，都严格小于 1。圆心至少相距 2，任意两个半径和均小于 2。因此四盘两两分离。<figure class=\"discs\"><figcaption>相邻闭盘之间仍有间隙</figcaption><svg viewBox=\"0 0 610 231\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　2，半径 7/8。D₂　4，半径 26/27。D₃　6，半径 63/64。D₄　8，半径 124/125\"><rect width=\"610\" height=\"231\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V206\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"225\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M99.72 17 V206\" stroke=\"#dae6eb\"/><text x=\"99.72\" y=\"225\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1</text><path d=\"M156.43 17 V206\" stroke=\"#dae6eb\"/><text x=\"156.43\" y=\"225\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M213.15 17 V206\" stroke=\"#dae6eb\"/><text x=\"213.15\" y=\"225\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M269.87 17 V206\" stroke=\"#dae6eb\"/><text x=\"269.87\" y=\"225\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M326.59 17 V206\" stroke=\"#dae6eb\"/><text x=\"326.59\" y=\"225\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">5</text><path d=\"M383.3 17 V206\" stroke=\"#dae6eb\"/><text x=\"383.3\" y=\"225\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M440.02 17 V206\" stroke=\"#dae6eb\"/><text x=\"440.02\" y=\"225\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">7</text><path d=\"M496.74 17 V206\" stroke=\"#dae6eb\"/><text x=\"496.74\" y=\"225\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M553.45 17 V206\" stroke=\"#dae6eb\"/><text x=\"553.45\" y=\"225\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">9</text><path d=\"M32 172.22 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"178.22\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1</text><path d=\"M32 115.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"121.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 58.78 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"64.78\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1</text><path d=\"M31 115.5 H589 l-9 -4 m9 4 l-9 4 M43.0 206 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"105.5\">Re</text><text x=\"52.0\" y=\"22\">Im</text></g><circle cx=\"496.74\" cy=\"115.5\" r=\"56.26\" fill=\"#814298\" fill-opacity=\".11\" stroke=\"#814298\" stroke-width=\"2.6\"/><circle cx=\"496.74\" cy=\"115.5\" r=\"4\" fill=\"#814298\"/><text x=\"496.74\" y=\"47.24\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#814298\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₄</text><circle cx=\"383.3\" cy=\"115.5\" r=\"55.83\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"383.3\" cy=\"115.5\" r=\"4\" fill=\"#a44c10\"/><text x=\"383.3\" y=\"47.67\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"269.87\" cy=\"115.5\" r=\"54.62\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"269.87\" cy=\"115.5\" r=\"4\" fill=\"#365ec0\"/><text x=\"269.87\" y=\"48.88\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"156.43\" cy=\"115.5\" r=\"49.63\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"156.43\" cy=\"115.5\" r=\"4\" fill=\"#006d66\"/><text x=\"156.43\" y=\"53.870000000000005\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><g class=\"eigmarks\"><path d=\"M139.23 109.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M269.28 109.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M381.72 109.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M492.12 109.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　2，半径 7/8</span><span style=\"color:#365ec0\">D₂　4，半径 26/27</span><span style=\"color:#a44c10\">D₃　6，半径 63/64</span><span style=\"color:#814298\">D₄　8，半径 124/125</span></div><p>最右侧两盘间隙很小，以半径和严格小于 2 的计算为准。</p><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 1.802，4.095，6.078，8.024。这些近似值仅用于核对图形。</p></details></figure>",
          "每盘恰有一根，且实系数使非实根与共轭根成对出现。共轭根到实圆心的距离相同，故孤立盘中不可能有非实根。",
          "四个互异实根对应四个线性无关的实特征向量，取其为基即可将原矩阵相似对角化。"
        ],
        "sec": "解答题",
        "label": "10",
        "pts": 1,
        "page": "3",
        "type": "解答",
        "cat": "盖尔圆盘",
        "link": "4-14",
        "summary": "画圆盘时取对角元为圆心、同行其余元素的模之和为半径。各盘都避开原点就能判定可逆，孤立盘恰含一个根。",
        "ref": "第四章 · 矩阵范数与矩阵函数 · 第 14 页",
        "more": [
          "4-15"
        ]
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "06a",
    "title": "2006.01 · A 卷",
    "note": "旧卷分值按每题 1 分自评。已按原卷次序合并残页。 汇编第 4–5 页。",
    "src": "北航矩阵论历年真题汇编 2004–2026",
    "items": [
      {
        "topic": "谱分解",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>-1</span><span>1</span><span>0</span><span>0</span><span>-2</span><span>0</span><span>0</span><span>0</span><span>-3</span></span>，求 exp A、其行列式、谱半径及 A 的谱分解。",
        "a": "令 P=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>，R=diag(0,0,1)，Q=I−P−R。A=−P−2Q−3R。",
        "steps": [
          "三角形给三个不同根。",
          "直接验算 AP=−P、AQ=−2Q、AR=−3R。",
          "exp A=e⁻¹P+e⁻²Q+e⁻³R。",
          "行列式为 e⁻⁶，谱半径为 e⁻¹。",
          "按不同特征值分别计算谱投影。对根 λ，取多项式在 λ 点为 1、其余各根处为 0，即 <math><mrow><msub><mi>P</mi><mi>&#x003BB;</mi></msub><mo>&#x0003D;</mo><msub><mo>&#x0220F;</mo><mrow><mi>&#x003BC;</mi><mo>&#x02260;</mo><mi>&#x003BB;</mi></mrow></msub><mfrac><mrow><mi>A</mi><mo>&#x02212;</mo><mi>&#x003BC;</mi><mi>I</mi></mrow><mrow><mi>&#x003BB;</mi><mo>&#x02212;</mo><mi>&#x003BC;</mi></mrow></mfrac></mrow></math>。",
          "λ=−3 时，P(−3)=(A−(−2)I)·(A−(−1)I)/(2)=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>1</span></span>。",
          "λ=−2 时，P(−2)=(A−(−3)I)·(A−(−1)I)/(−1)=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>−1</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span></span>。",
          "λ=−1 时，P(−1)=(A−(−3)I)·(A−(−2)I)/(2)=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>。",
          "核对各投影之和为 I，且 AP(λ)=λP(λ)。因此 A=A∑P(λ)=(−3)P(−3) + (−2)P(−2) + (−1)P(−1)。不同投影相乘为零，同一个投影的正整数次幂保持不变。",
          "由此 exp A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>e⁻¹</span><span>e⁻¹−e⁻²</span><span>0</span><span>0</span><span>e⁻²</span><span>0</span><span>0</span><span>0</span><span>e⁻³</span></span>。行列式为 e⁻¹·e⁻²·e⁻³=e⁻⁶。若还要求原矩阵的数值，则 det A=−6，ρ(A)=3。"
        ],
        "sec": "解答题",
        "label": "1",
        "pts": 1,
        "page": "4",
        "type": "解答",
        "cat": "谱分解",
        "link": "6-5",
        "summary": "可对角化时，每个不同的特征值对应一个投影。先求投影，再把特征值代入函数，投影保持不变。",
        "ref": "历年卷分析 · 第 5 页"
      },
      {
        "topic": "Jordan 形",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>-1</span><span>-2</span><span>6</span><span>-1</span><span>0</span><span>3</span><span>-1</span><span>-1</span><span>4</span></span>，求最小多项式、Jordan 形并判断能否对角化。",
        "a": "m=(λ−1)²，J=diag(J₂(1),1)，不能对角化。",
        "steps": [
          "把唯一可能的特征值 1 从对角线上减去。N=A−I=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>−2</span><span>−2</span><span>6</span><span>−1</span><span>−1</span><span>3</span><span>−1</span><span>−1</span><span>3</span></span>。可写成列向量 u=(−2,−1,−1)ᵀ 与行向量 vᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>−3</span></span> 的乘积。",
          "vᵀu=(1)×(−2)+(1)×(−1)+(−3)×(−1)=0，因此 N²=u(vᵀu)vᵀ=0。又因 u、v 非零，rank N=1。",
          "A−I 非零且平方为零。",
          "其秩为 1，故有两个 Jordan 块。",
          "存在二阶块排除对角化。"
        ],
        "sec": "解答题",
        "label": "2",
        "pts": 1,
        "page": "4",
        "type": "解答",
        "cat": "Jordan 形与相似",
        "link": "3-29",
        "summary": "先按特征值分组。几何重数给出块数，最小多项式中的指数给出最大块阶数。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 29 页"
      },
      {
        "topic": "相容条件",
        "q": "证明 Ax=b 有解当且仅当 AA⁺b=b。",
        "a": "等价成立。",
        "steps": [
          "必要性。若方程有解 x₀，则 b=Ax₀。代入 AA⁺b=AA⁺Ax₀，利用 AA⁺A=A 得 AA⁺b=Ax₀=b。",
          "充分性。若已知 AA⁺b=b，就取 x₀=A⁺b。代回得 Ax₀=AA⁺b=b，所以一定有解。",
          "因此相容的充要条件为 AA⁺b=b。几何上 AA⁺ 把 b 正交投影到列空间，投影后不变正好意味着 b∈R(A)。"
        ],
        "sec": "解答题",
        "label": "3",
        "pts": 1,
        "page": "4",
        "type": "解答",
        "cat": "广义逆与满秩分解",
        "link": "6-9",
        "summary": "满秩分解 A=FG 中 F 列满秩、G 行满秩，此时 A⁺=G⁺F⁺。可用四个 Penrose 方程检查，减号逆仅要求第一式。",
        "ref": "历年卷分析 · 第 9 页"
      },
      {
        "topic": "SVD 与最优解",
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>1</span><span>1</span><span>0</span></span>，b=(2,3,4)ᵀ，求 SVD、广义逆 A⁺ 和最优解。",
        "a": "V=I，Σ 正对角元 √2,1。A⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1/2</span><span>0</span><span>1/2</span><span>0</span><span>1</span><span>0</span></span>，最小二乘解 (3,3)ᵀ。",
        "steps": [
          "A 是 3×2 矩阵。选阶数较小的 AᴴA=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>0</span><span>0</span><span>1</span></span>。它的迹为 3，行列式为 2。",
          "因此 det(λI−AᴴA)=λ²−3λ+2。解二次方程得 λ₁=2、λ₂=1。取非负平方根，σ₁=√2、σ₂=1，正奇异值共 2 个。",
          "当 λ=2 时，解 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>0</span><span>0</span><span>−1</span></span> z=0，可取 z=(1,0)ᵀ。模长为 1，故 v₁=(1,0)ᵀ/1。",
          "当 λ=1 时，解 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>0</span></span> z=0，可取 z=(0,1)ᵀ。模长为 1，故 v₂=(0,1)ᵀ/1。",
          "由 u₁=Av₁/σ₁，先算 Av₁=(1,0,1)ᵀ，再除以 √2 得 (1,0,1)ᵀ/√2。",
          "由 u₂=Av₂/σ₂，先算 Av₂=(0,1,0)ᵀ，再除以 1 得 (0,1,0)ᵀ。",
          "为补齐 3 个正交单位向量，解 Aᴴz=0。将核的基正交单位化得 (−1,0,1)ᵀ/√2。这些向量与前面由正奇异值求得的向量正交。",
          "将左奇异向量按编号排成 U 的列，右奇异向量按编号排成 V 的列。取 Σ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>√2</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span></span>。逐列有 AV=UΣ，且 UᴴU=I、VᴴV=I，所以 A=UΣVᴴ。",
          "若只保留正奇异值，取 U、V 各自前 2 列，得简化分解 A=σ₁u₁v₁ᴴ + σ₂u₂v₂ᴴ。零空间的标准正交基可有不同选法。同一对左右奇异向量同时乘相同的单位复数不改变分解。",
          "将正奇异值取倒数并转置矩形对角阵，得 Σ⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>√2</span><span>0</span><span>0</span><span>0</span><span>2</span><span>0</span></span>/2。于是 A⁺=VΣ⁺Uᴴ=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>1</span><span>0</span><span>2</span><span>0</span></span>/2。",
          "代入 x=A⁺b=(3,3)ᵀ，残差 b−Ax=(−1,0,1)ᵀ。残差非零但 Aᴴ(b−Ax)=0，故原方程不相容，所得为最小二乘解。两列线性无关，故解唯一。"
        ],
        "sec": "解答题",
        "label": "4",
        "pts": 1,
        "page": "4",
        "type": "解答",
        "cat": "奇异值分解",
        "link": "7-10",
        "summary": "对非零奇异值取倒数，再交换左右奇异向量即可得到伪逆。零奇异值仍对应零。",
        "ref": "期末复习考点清单 · 第 10 页",
        "more": [
          "3-6"
        ]
      },
      {
        "topic": "张量积",
        "q": "证明方阵张量积的迹是两迹之积，伪逆为两伪逆的张量积，秩为两秩之积。",
        "a": "tr(A⊗B)=tr A tr B，(A⊗B)⁺=A⁺⊗B⁺，r(A⊗B)=r(A)r(B)。",
        "steps": [
          "块对角元素为 aᵢᵢB，逐块求迹。",
          "混合乘积法则把四个 Penrose 方程分别拆开，得到伪逆公式。",
          "两阵各作 SVD，非零奇异值逐对相乘，数量为秩的乘积。",
          "令 M=A⊗B，X=A⁺⊗B⁺。由混合乘法法则，MX=(AA⁺)⊗(BB⁺)，XM=(A⁺A)⊗(B⁺B)。各因子均自伴，故 (MX)ᴴ=MX，(XM)ᴴ=XM。",
          "另两式为 MXM=(AA⁺A)⊗(BB⁺B)=M，XMX=(A⁺AA⁺)⊗(B⁺BB⁺)=X。由四个 Penrose 方程的唯一性，M⁺=X。",
          "迹的计算式为 tr(A⊗B)=∑ᵢ tr(aᵢᵢB)=(∑ᵢaᵢᵢ)tr B。将两阵 SVD 相乘得到 (U₁⊗U₂)(Σ₁⊗Σ₂)(V₁⊗V₂)ᴴ。两端酉阵不改变秩，中间的正对角元恰有 r(A)r(B) 个。"
        ],
        "review": 2,
        "sec": "解答题",
        "label": "5",
        "pts": 1,
        "page": "5",
        "type": "解答",
        "cat": "Kronecker 积",
        "link": "2-10",
        "summary": "Kronecker 积 A⊗B 是以 aᵢⱼB 为块的矩阵。两个方阵直积的特征值是两组特征值的所有两两乘积。",
        "ref": "第二章 · 线性映射与线性变换 · 第 10 页"
      },
      {
        "topic": "矩阵方程",
        "q": "A=diag(−2,3)，B=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>-1</span><span>0</span><span>1</span></span>，C=I₂，用拉直法求 AY+YB=C。",
        "a": "Y=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>-1</span><span>1</span><span>0</span><span>1/4</span></span>",
        "steps": [
          "按列拉直得 (I⊗A+Bᵀ⊗I)vec Y=vec I。",
          "令 Y=(y₁,y₂)。按列拉直后，系数矩阵为 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>−1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>4</span><span>0</span><span>0</span><span>−1</span><span>0</span><span>−1</span><span>0</span><span>0</span><span>−1</span><span>0</span><span>4</span></span>，右端为 (1,0,0,1)ᵀ。",
          "前两式给首列 (−1,0)ᵀ。",
          "后两式等价于 (A+I)y₂=e₂+y₁，解得 (1,1/4)ᵀ。",
          "因此 Y=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>−1</span><span>1</span><span>0</span><span>1/4</span></span>。验算 AY=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>−2</span><span>0</span><span>3/4</span></span>，YB=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>−1</span><span>2</span><span>0</span><span>1/4</span></span>，相加为 I₂。"
        ],
        "sec": "解答题",
        "label": "6",
        "pts": 1,
        "page": "5",
        "type": "解答",
        "cat": "矩阵方程",
        "link": "2-10",
        "summary": "把矩阵方程按列拉直可转为线性方程组。对 AX−XB，系数矩阵的特征值是 A 与 B 的特征值之差。",
        "ref": "历年卷分析 · 第 3 页"
      },
      {
        "topic": "同时酉对角化",
        "q": "若 A,B 是可交换的正规复矩阵，证明存在同一个酉矩阵 V 使 V⁻¹AV、V⁻¹BV 都为对角阵。",
        "a": "可同时酉对角化。",
        "steps": [
          "按 A 的互相正交的特征子空间分解全空间。",
          "由 A(Bx)=B(Ax) 知 B 在每个子空间内作用，故为分块对角阵。",
          "各块正规，在块内分别酉对角化 B，不影响 A 的数量块。",
          "合并各基即得 V。",
          "写成矩阵就是 UᴴAU=diag(λⱼI)，UᴴBU=diag(Bⱼ)。由 BᴴB=BBᴴ 逐块得 BⱼᴴBⱼ=BⱼBⱼᴴ。取酉阵 Wⱼ 使 WⱼᴴBⱼWⱼ 对角，令 V=U diag(Wⱼ)。",
          "此时 VᴴV=I，VᴴAV 的第 j 块仍为 λⱼI，VᴴBV 的第 j 块为 WⱼᴴBⱼWⱼ，两者均为对角阵。"
        ],
        "sec": "解答题",
        "label": "7",
        "pts": 1,
        "page": "5",
        "type": "解答",
        "cat": "可交换与正规矩阵",
        "link": "3-18",
        "summary": "正规性要求矩阵与其共轭转置可交换。在复数域上，这等价于可酉相似对角化。",
        "ref": "第三章 · 矩阵分解与标准形 · 第 18 页"
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "07b",
    "title": "2007.01 · B 卷",
    "note": "第 3 题据手写解答恢复。分值不详，各题按 1 分自评。 汇编第 6–8 页。",
    "src": "北航矩阵论历年真题汇编 2004–2026",
    "items": [
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>5</span><span>1</span><span>i</span><span>−i</span><span>1+2i</span><span>1</span><span>1</span><span>2</span><span>4i</span></span>，x=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>0</span><span>i</span><span>1</span></span>。求 A 的 1、∞ 范数和 Ax 的 1、2、∞ 范数。画盖尔圆，判断 A 是否可逆。",
        "a": "矩阵范数依次为 <math><mrow><mn>7</mn></mrow></math>，<math><mrow><mn>7</mn></mrow></math>。向量范数依次为 <math><mrow><msqrt><mrow><mn>2</mn></mrow></msqrt><mo>&#x0002B;</mo><mn>8</mn></mrow></math>，<math><mrow><msqrt><mrow><mn>42</mn></mrow></msqrt></mrow></math>，<math><mrow><mn>6</mn></mrow></math>。行圆盘圆心的模 5、√5、4 分别大于半径 2、2、3，排除特征值 0，故可逆。",
        "steps": [
          "各列绝对值和为 <math><mrow><mn>7</mn></mrow></math>，<math><mrow><msqrt><mrow><mn>5</mn></mrow></msqrt><mo>&#x0002B;</mo><mn>3</mn></mrow></math>，<math><mrow><mn>6</mn></mrow></math>，各行绝对值和为 <math><mrow><mn>7</mn></mrow></math>，<math><mrow><mn>2</mn><mo>&#x0002B;</mo><msqrt><mrow><mn>5</mn></mrow></msqrt></mrow></math>，<math><mrow><mn>7</mn></mrow></math>，两组分别取最大值。",
          "相乘得 Ax=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>2i</span><span>1+i(1+2i)</span><span>6i</span></span>。各分量模为 <math><mrow><mn>2</mn></mrow></math>，<math><mrow><msqrt><mrow><mn>2</mn></mrow></msqrt></mrow></math>，<math><mrow><mn>6</mn></mrow></math>，依次取和、平方和开根号、最大值。",
          "行盖尔圆盘的圆心依次为 <math><mrow><mn>5</mn></mrow></math>，<math><mrow><mn>1</mn><mo>&#x0002B;</mo><mn>2</mn><mi>i</mi></mrow></math>，<math><mrow><mn>4</mn><mi>i</mi></mrow></math>，半径为 <math><mrow><mn>2</mn></mrow></math>，<math><mrow><mn>2</mn></mrow></math>，<math><mrow><mn>3</mn></mrow></math>。<figure class=\"discs\"><figcaption>行盖尔圆盘</figcaption><svg viewBox=\"0 0 610 577\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　5，半径 2。D₂　1+2i，半径 2。D₃　4i，半径 3\"><rect width=\"610\" height=\"577\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V552\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"571\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−3</text><path d=\"M94.0 17 V552\" stroke=\"#dae6eb\"/><text x=\"94.0\" y=\"571\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−2</text><path d=\"M145.0 17 V552\" stroke=\"#dae6eb\"/><text x=\"145.0\" y=\"571\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−1</text><path d=\"M196.0 17 V552\" stroke=\"#dae6eb\"/><text x=\"196.0\" y=\"571\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M247.0 17 V552\" stroke=\"#dae6eb\"/><text x=\"247.0\" y=\"571\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1</text><path d=\"M298.0 17 V552\" stroke=\"#dae6eb\"/><text x=\"298.0\" y=\"571\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M349.0 17 V552\" stroke=\"#dae6eb\"/><text x=\"349.0\" y=\"571\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M400.0 17 V552\" stroke=\"#dae6eb\"/><text x=\"400.0\" y=\"571\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M451.0 17 V552\" stroke=\"#dae6eb\"/><text x=\"451.0\" y=\"571\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">5</text><path d=\"M502.0 17 V552\" stroke=\"#dae6eb\"/><text x=\"502.0\" y=\"571\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M553.0 17 V552\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"571\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">7</text><path d=\"M32 518.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"524.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 467.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"473.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1</text><path d=\"M32 416.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"422.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 365.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"371.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1</text><path d=\"M32 314.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"320.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 263.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"269.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">3</text><path d=\"M32 212.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"218.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M32 161.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"167.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">5</text><path d=\"M32 110.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"116.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">6</text><path d=\"M32 59.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"65.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">7</text><path d=\"M31 416.0 H589 l-9 -4 m9 4 l-9 4 M196.0 552 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"406.0\">Re</text><text x=\"205.0\" y=\"22\">Im</text></g><circle cx=\"196.0\" cy=\"212.0\" r=\"153.0\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"196.0\" cy=\"212.0\" r=\"4\" fill=\"#a44c10\"/><text x=\"196.0\" y=\"47.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"451.0\" cy=\"416.0\" r=\"102.0\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"451.0\" cy=\"416.0\" r=\"4\" fill=\"#006d66\"/><text x=\"451.0\" y=\"302.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"247.0\" cy=\"314.0\" r=\"102.0\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"247.0\" cy=\"314.0\" r=\"4\" fill=\"#365ec0\"/><text x=\"247.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><g class=\"eigmarks\"><path d=\"M159.06 235.12l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M269.58 279.88l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M447.36 409.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　5，半径 2</span><span style=\"color:#365ec0\">D₂　1+2i，半径 2</span><span style=\"color:#a44c10\">D₃　4i，半径 3</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 −0.607+3.429i，1.56+2.551i，5.046+0.02i。这些近似值仅用于核对图形。</p></details></figure>",
          "列盖尔圆盘的圆心依次为 <math><mrow><mn>5</mn></mrow></math>，<math><mrow><mn>1</mn><mo>&#x0002B;</mo><mn>2</mn><mi>i</mi></mrow></math>，<math><mrow><mn>4</mn><mi>i</mi></mrow></math>，半径为 <math><mrow><mn>2</mn></mrow></math>，<math><mrow><mn>3</mn></mrow></math>，<math><mrow><mn>2</mn></mrow></math>。行圆盘圆心的模 5、√5、4 分别大于半径 2、2、3，排除特征值 0，故可逆。<figure class=\"discs\"><figcaption>列盖尔圆盘</figcaption><svg viewBox=\"0 0 610 571\" role=\"img\" aria-label=\"复平面上的列盖尔圆盘。D₁　5，半径 2。D₂　1+2i，半径 3。D₃　4i，半径 2\"><rect width=\"610\" height=\"571\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V546\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"565\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−2</text><path d=\"M99.67 17 V546\" stroke=\"#dae6eb\"/><text x=\"99.67\" y=\"565\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−1</text><path d=\"M156.33 17 V546\" stroke=\"#dae6eb\"/><text x=\"156.33\" y=\"565\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M213.0 17 V546\" stroke=\"#dae6eb\"/><text x=\"213.0\" y=\"565\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1</text><path d=\"M269.67 17 V546\" stroke=\"#dae6eb\"/><text x=\"269.67\" y=\"565\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M326.33 17 V546\" stroke=\"#dae6eb\"/><text x=\"326.33\" y=\"565\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M383.0 17 V546\" stroke=\"#dae6eb\"/><text x=\"383.0\" y=\"565\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M439.67 17 V546\" stroke=\"#dae6eb\"/><text x=\"439.67\" y=\"565\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">5</text><path d=\"M496.33 17 V546\" stroke=\"#dae6eb\"/><text x=\"496.33\" y=\"565\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M553.0 17 V546\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"565\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">7</text><path d=\"M32 512.17 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"518.17\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 455.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"461.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1</text><path d=\"M32 398.83 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"404.83\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 342.17 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"348.17\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1</text><path d=\"M32 285.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"291.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 228.83 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"234.83\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">3</text><path d=\"M32 172.17 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"178.17\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M32 115.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"121.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">5</text><path d=\"M32 58.83 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"64.83\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">6</text><path d=\"M31 398.83 H589 l-9 -4 m9 4 l-9 4 M156.33 546 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"388.83\">Re</text><text x=\"165.33\" y=\"22\">Im</text></g><circle cx=\"213.0\" cy=\"285.5\" r=\"170.0\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"213.0\" cy=\"285.5\" r=\"4\" fill=\"#365ec0\"/><text x=\"213.0\" y=\"103.5\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"439.67\" cy=\"398.83\" r=\"113.33\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"439.67\" cy=\"398.83\" r=\"4\" fill=\"#006d66\"/><text x=\"439.67\" y=\"273.5\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"156.33\" cy=\"172.17\" r=\"113.33\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"156.33\" cy=\"172.17\" r=\"4\" fill=\"#a44c10\"/><text x=\"156.33\" y=\"46.83999999999999\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><g class=\"eigmarks\"><path d=\"M115.95 198.52l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M238.76 248.26l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M436.29 391.72l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　5，半径 2</span><span style=\"color:#365ec0\">D₂　1+2i，半径 3</span><span style=\"color:#a44c10\">D₃　4i，半径 2</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 −0.607+3.429i，1.56+2.551i，5.046+0.02i。这些近似值仅用于核对图形。</p></details></figure>"
        ],
        "topic": "盖尔圆与可逆性",
        "cat": "盖尔圆盘",
        "link": "4-14",
        "summary": "画圆盘时取对角元为圆心、同行其余元素的模之和为半径。各盘都避开原点就能判定可逆，孤立盘恰含一个根。",
        "ref": "课程复习 · 盖尔圆盘定理",
        "sec": "解答题",
        "label": "1",
        "type": "解答",
        "page": "6",
        "pts": 1
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>−1</span><span>0</span><span>1</span><span>0</span><span>3</span><span>0</span><span>0</span><span>0</span><span>2</span></span>。求 sin(At)、A 的谱分解和 ρ(sin A)。",
        "a": "sin(At)=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>−sin t</span><span>0</span><span>(sin 2t+sin t)/3</span><span>0</span><span>sin 3t</span><span>0</span><span>0</span><span>0</span><span>sin 2t</span></span>，谱半径为 sin 2。",
        "steps": [
          "上三角阵的三个特征值 −1、3、2 互异。按 <math><mrow><msub><mi>P</mi><mi>&#x003BB;</mi></msub><mo>&#x0003D;</mo><msub><mo>&#x0220F;</mo><mrow><mi>&#x003BC;</mi><mo>&#x02260;</mo><mi>&#x003BB;</mi></mrow></msub><mfrac><mrow><mi>A</mi><mo>&#x02212;</mo><mi>&#x003BC;</mi><mi>I</mi></mrow><mrow><mi>&#x003BB;</mi><mo>&#x02212;</mo><mi>&#x003BC;</mi></mrow></mfrac></mrow></math> 计算。",
          "得到 P=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>−1/3</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>，Q=diag(0,1,0)，R=I−P−Q。故 A=−P+3Q+2R。",
          "用 −sin t、sin 3t、sin 2t 替换系数即可。取 t=1，三个模约为 0.841、0.141、0.909，最大为 sin 2。"
        ],
        "topic": "矩阵正弦的谱分解",
        "cat": "谱分解",
        "link": "6-5",
        "summary": "可对角化时，每个不同的特征值对应一个投影。先求投影，再把特征值代入函数，投影保持不变。",
        "ref": "课程复习 · 谱分解与逆矩阵估计",
        "sec": "解答题",
        "label": "2",
        "type": "解答",
        "page": "6",
        "pts": 1
      },
      {
        "q": "【据手写解答补录】设 A 为 m×n 复矩阵。证明 Ax=b 相容时解唯一、不相容时最小二乘解唯一的充要条件均为 A 列满秩。",
        "a": "两种情况均等价于 N(A)={0}。",
        "steps": [
          "相容时取特解 x₀，通解是 x₀+N(A)。只有零齐次解时恰有一个解。",
          "不相容时求解正规方程 AᴴAx=Aᴴb，其解总存在，因为 b 在列空间有正交投影。任意两解之差在 N(AᴴA) 中。",
          "由 xᴴAᴴAx=‖Ax‖₂² 得 N(AᴴA)=N(A)。两种情形的唯一性都等价于零空间维数 n−rank A=0。"
        ],
        "topic": "唯一解与列满秩",
        "cat": "最小二乘",
        "link": "6-9",
        "summary": "最小二乘解使残差垂直于列空间。其中垂直于零空间的那个解范数最小。",
        "ref": "课程复习 · 满秩分解与广义逆",
        "sec": "解答题",
        "label": "3",
        "type": "解答",
        "page": "7",
        "pts": 1
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>3</span><span>−3</span><span>0</span><span>−1</span><span>5</span><span>0</span><span>0</span><span>0</span><span>1</span></span>。求 <math><mrow><msup><mi>e</mi><mrow><mi>A</mi><mi>t</mi></mrow></msup></mrow></math>、<math><mrow><msubsup><mo>&#x02211;</mo><mrow><mi>n</mi><mo>&#x0003D;</mo><mn>0</mn></mrow><mo>&#x0221E;</mo></msubsup><mfrac><mrow><mn>2</mn><msup><mi>A</mi><mrow><mi>n</mi><mo>&#x0002B;</mo><mn>1</mn></mrow></msup><mo>&#x02212;</mo><mn>3</mn><msup><mi>A</mi><mi>n</mi></msup></mrow><mrow><mi>n</mi><mo>&#x00021;</mo></mrow></mfrac></mrow></math>，并解 X′=AX，X(0)=(1,0,−1)ᵀ。",
        "a": "记 u=exp(2t)，v=exp(6t)，w=exp(t)。指数为 ¼<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>3u+v</span><span>3u−3v</span><span>0</span><span>u−v</span><span>u+3v</span><span>0</span><span>0</span><span>0</span><span>4w</span></span>，X=¼<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>3u+v</span><span>u−v</span><span>−4w</span></span>。",
        "steps": [
          "左上角块 C 的特征多项式为 (λ−2)(λ−6)。投影分别为 (6I−C)/4、(C−2I)/4。末项独立对应 1。",
          "分别乘 u、v 相加，再补右下角 w 得指数。右乘初向量，相当于用第一列减第三列。",
          "级数为 (2A−3I)exp(A)，将结果矩阵中的 u,v,w 依次换成 e²、9e⁶、−e，即得 ¼<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>3e²+9e⁶</span><span>3e²−27e⁶</span><span>0</span><span>e²−9e⁶</span><span>e²+27e⁶</span><span>0</span><span>0</span><span>0</span><span>−4e</span></span>。"
        ],
        "topic": "矩阵函数和初值",
        "cat": "微分方程",
        "link": "6-10",
        "summary": "先计算齐次系统的矩阵指数。非齐次项需要先乘传播矩阵，再从初始时刻积分到 t。",
        "ref": "课程复习 · 正交化与常系数系统",
        "sec": "解答题",
        "label": "4",
        "type": "解答",
        "page": "7",
        "pts": 1,
        "more": [
          "4-26"
        ]
      },
      {
        "q": "设 A 列满秩，列数 n≥1，B=AA⁺。证明 B 是幂等 Hermite 矩阵，ρ(B)=‖B‖₂=1。",
        "a": "B 是非零正交投影。",
        "steps": [
          "由 Penrose 方程，Bᴴ=B，B²=(AA⁺A)A⁺=AA⁺=B。",
          "特征值满足 λ²=λ。因 BA=A，取 A 的任一非零列即得特征值 1 的特征向量。",
          "所以谱半径为 1。Hermite 矩阵可酉对角化，最大奇异值等于最大特征值模，结论成立。"
        ],
        "topic": "正交投影",
        "cat": "正交投影",
        "link": "3-22",
        "summary": "投影算子在像空间上是恒等变换，在核上为零。投影自伴时，这两个空间正交。",
        "ref": "课程复习 · 正交投影",
        "sec": "解答题",
        "label": "5",
        "type": "解答",
        "page": "7",
        "pts": 1
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>−1</span><span>1</span><span>1</span><span>−2</span><span>−3</span><span>−1</span><span>−1</span><span>4</span><span>5</span><span>3</span></span>，b=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>3</span><span>3</span><span>−3</span></span>。求满秩分解和 A⁺。判断 Ax=b 是否相容，并求极小范数解或极小最小二乘解。",
        "a": "F=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>1</span><span>−2</span><span>−1</span><span>4</span></span>，G=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>−1</span><span>1</span><span>0</span><span>1</span><span>1</span><span>1</span></span>，A⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>5/18</span><span>1/9</span><span>1/18</span><span>1/12</span><span>0</span><span>1/12</span><span>−7/36</span><span>−1/9</span><span>1/36</span><span>13/36</span><span>1/9</span><span>5/36</span></span>。相容，极小范数解为 <span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>1</span><span>0</span><span>−1</span><span>1</span></span>。",
        "steps": [
          "对 A 行化简得 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>−1</span><span>1</span><span>0</span><span>1</span><span>1</span><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span></span>，主元列为第 1、2 列。取原矩阵这些列为 F，取最简形非零行为 G。",
          "F=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>1</span><span>−2</span><span>−1</span><span>4</span></span>，G=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>−1</span><span>1</span><span>0</span><span>1</span><span>1</span><span>1</span></span>。G 的每列是原列关于 F 的坐标，故 FG=A，两个因子均满秩。",
          "计算 FᵀF=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3</span><span>−6</span><span>−6</span><span>20</span></span>，GGᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3</span><span>0</span><span>0</span><span>3</span></span>。",
          "分别求逆得 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>5/6</span><span>1/4</span><span>1/4</span><span>1/8</span></span> 和 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1/3</span><span>0</span><span>0</span><span>1/3</span></span>。按逆序相乘 A⁺=Gᵀ(GGᵀ)⁻¹(FᵀF)⁻¹Fᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>5/18</span><span>1/9</span><span>1/18</span><span>1/12</span><span>0</span><span>1/12</span><span>−7/36</span><span>−1/9</span><span>1/36</span><span>13/36</span><span>1/9</span><span>5/36</span></span>。",
          "计算 x₀=A⁺b=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>1</span><span>0</span><span>−1</span><span>1</span></span>，代回 Ax₀=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>3</span><span>3</span><span>−3</span></span>=b。故方程组相容，极小范数解为 x₀。",
          "这是因为 Aᵀ(Ax₀−b)=0，且 x₀ 属于 Aᵀ 的列空间，与任意齐次解垂直，加上非零齐次解只会增大长度。"
        ],
        "topic": "满秩分解解方程",
        "cat": "满秩分解与广义逆",
        "link": "6-9",
        "summary": "用列满秩和行满秩因子分别计算伪逆，再逆序相乘。将 A⁺b 代回原方程可区分相容与不相容。",
        "ref": "课程复习 · 满秩分解与广义逆",
        "sec": "解答题",
        "label": "6",
        "type": "解答",
        "page": "8",
        "pts": 1,
        "more": [
          "3-5"
        ]
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "08b",
    "title": "2008.01 · B 卷",
    "note": "第 3 题后半据手写解答恢复，按可见题目计 90 分。 汇编第 16–18 页。",
    "src": "北航矩阵论历年真题汇编 2004–2026",
    "items": [
      {
        "q": "八阶矩阵 A 的 λI−A 等价于 diag(λ(λ−1)²,λ²−2λ+2,λ²(λ−1),1,1,1,1,1)。求初等因子、不变因子、Smith 形、最小多项式、Jordan 形和谱半径。",
        "a": "Smith 形为 diag(1,1,1,1,1,1,d₇,d₈)，最小多项式 d₈，谱半径 √2。",
        "steps": [
          "分解得到初等因子 λ、λ²、λ−1、(λ−1)²、λ−1−i、λ−1+i。",
          "同根指数升序右对齐，得 d₇=λ(λ−1)，d₈=λ²(λ−1)²(λ²−2λ+2)，前六项均为 1。",
          "逐个初等因子写块得 diag(0,J₂(0),1,J₂(1),1+i,1−i)，最大模为 √2。"
        ],
        "topic": "不变因子",
        "cat": "不变因子",
        "link": "3-26",
        "summary": "同一特征值的初等因子按指数升序右对齐，再逐列相乘得到不变因子。最大不变因子就是最小多项式。",
        "ref": "课程复习 · 不变因子与初等因子",
        "sec": "解答题",
        "label": "1",
        "type": "解答",
        "page": "16",
        "pts": 15
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>4</span><span>1</span><span>i</span><span>1+2i</span><span>1+2i</span><span>0</span><span>i</span><span>i</span><span>−2i</span></span>，x=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>1</span><span>0</span><span>i</span></span>。求 A 的 1、∞ 范数和 Ax 的 1、2、∞ 范数。写出盖尔圆并判断可逆性。",
        "a": "矩阵范数依次为 <math><mrow><msqrt><mrow><mn>5</mn></mrow></msqrt><mo>&#x0002B;</mo><mn>5</mn></mrow></math>，<math><mrow><mn>6</mn></mrow></math>。向量范数依次为 <math><mrow><mn>3</mn><mo>&#x0002B;</mo><mn>2</mn><msqrt><mrow><mn>5</mn></mrow></msqrt></mrow></math>，<math><mrow><msqrt><mrow><mn>19</mn></mrow></msqrt></mrow></math>，<math><mrow><mn>3</mn></mrow></math>。后两个行圆盘经过原点，改用列圆盘，4、√5、2 分别大于 1+√5、2、1，故 A 可逆。",
        "steps": [
          "各列绝对值和为 <math><mrow><msqrt><mrow><mn>5</mn></mrow></msqrt><mo>&#x0002B;</mo><mn>5</mn></mrow></math>，<math><mrow><mn>2</mn><mo>&#x0002B;</mo><msqrt><mrow><mn>5</mn></mrow></msqrt></mrow></math>，<math><mrow><mn>3</mn></mrow></math>，各行绝对值和为 <math><mrow><mn>6</mn></mrow></math>，<math><mrow><mn>2</mn><msqrt><mrow><mn>5</mn></mrow></msqrt></mrow></math>，<math><mrow><mn>4</mn></mrow></math>，两组分别取最大值。",
          "相乘得 Ax=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>3</span><span>1+2i</span><span>2+i</span></span>。各分量模为 <math><mrow><mn>3</mn></mrow></math>，<math><mrow><msqrt><mrow><mn>5</mn></mrow></msqrt></mrow></math>，<math><mrow><msqrt><mrow><mn>5</mn></mrow></msqrt></mrow></math>，依次取和、平方和开根号、最大值。",
          "行盖尔圆盘的圆心依次为 <math><mrow><mn>4</mn></mrow></math>，<math><mrow><mn>1</mn><mo>&#x0002B;</mo><mn>2</mn><mi>i</mi></mrow></math>，<math><mrow><mo>&#x02212;</mo><mn>2</mn><mi>i</mi></mrow></math>，半径为 <math><mrow><mn>2</mn></mrow></math>，<math><mrow><msqrt><mrow><mn>5</mn></mrow></msqrt></mrow></math>，<math><mrow><mn>2</mn></mrow></math>。<figure class=\"discs\"><figcaption>行盖尔圆盘</figcaption><svg viewBox=\"0 0 610 643\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　4，半径 2。D₂　1+2i，半径 2.236。D₃　−2i，半径 2\"><rect width=\"610\" height=\"643\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V618\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"637\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−2</text><path d=\"M106.75 17 V618\" stroke=\"#dae6eb\"/><text x=\"106.75\" y=\"637\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−1</text><path d=\"M170.5 17 V618\" stroke=\"#dae6eb\"/><text x=\"170.5\" y=\"637\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M234.25 17 V618\" stroke=\"#dae6eb\"/><text x=\"234.25\" y=\"637\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1</text><path d=\"M298.0 17 V618\" stroke=\"#dae6eb\"/><text x=\"298.0\" y=\"637\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M361.75 17 V618\" stroke=\"#dae6eb\"/><text x=\"361.75\" y=\"637\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M425.5 17 V618\" stroke=\"#dae6eb\"/><text x=\"425.5\" y=\"637\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M489.25 17 V618\" stroke=\"#dae6eb\"/><text x=\"489.25\" y=\"637\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">5</text><path d=\"M553.0 17 V618\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"637\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M32 584.02 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"590.02\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−4</text><path d=\"M32 520.27 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"526.27\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−3</text><path d=\"M32 456.52 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"462.52\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 392.77 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"398.77\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1</text><path d=\"M32 329.02 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"335.02\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 265.27 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"271.27\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1</text><path d=\"M32 201.52 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"207.52\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 137.77 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"143.77\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">3</text><path d=\"M32 74.02 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"80.02\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M31 329.02 H589 l-9 -4 m9 4 l-9 4 M170.5 618 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"319.02\">Re</text><text x=\"179.5\" y=\"22\">Im</text></g><circle cx=\"234.25\" cy=\"201.52\" r=\"142.55\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"234.25\" cy=\"201.52\" r=\"4\" fill=\"#365ec0\"/><text x=\"234.25\" y=\"46.97\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"425.5\" cy=\"329.02\" r=\"127.5\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"425.5\" cy=\"329.02\" r=\"4\" fill=\"#006d66\"/><text x=\"425.5\" y=\"189.51999999999998\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"170.5\" cy=\"456.52\" r=\"127.5\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"170.5\" cy=\"456.52\" r=\"4\" fill=\"#a44c10\"/><text x=\"170.5\" y=\"317.02\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><g class=\"eigmarks\"><path d=\"M172.02 452.86l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M236.44 240.35l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M403.79 275.86l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　4，半径 2</span><span style=\"color:#365ec0\">D₂　1+2i，半径 2.236</span><span style=\"color:#a44c10\">D₃　−2i，半径 2</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 0.118−2.037i，1.128+1.297i，3.754+0.74i。这些近似值仅用于核对图形。</p></details></figure>",
          "列盖尔圆盘的圆心依次为 <math><mrow><mn>4</mn></mrow></math>，<math><mrow><mn>1</mn><mo>&#x0002B;</mo><mn>2</mn><mi>i</mi></mrow></math>，<math><mrow><mo>&#x02212;</mo><mn>2</mn><mi>i</mi></mrow></math>，半径为 <math><mrow><mn>1</mn><mo>&#x0002B;</mo><msqrt><mrow><mn>5</mn></mrow></msqrt></mrow></math>，<math><mrow><mn>2</mn></mrow></math>，<math><mrow><mn>1</mn></mrow></math>。后两个行圆盘经过原点，改用列圆盘，4、√5、2 分别大于 1+√5、2、1，故 A 可逆。<figure class=\"discs\"><figcaption>列盖尔圆盘</figcaption><svg viewBox=\"0 0 610 566\" role=\"img\" aria-label=\"复平面上的列盖尔圆盘。D₁　4，半径 3.236。D₂　1+2i，半径 2。D₃　−2i，半径 1\"><rect width=\"610\" height=\"566\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V541\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"560\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−1</text><path d=\"M104.92 17 V541\" stroke=\"#dae6eb\"/><text x=\"104.92\" y=\"560\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M166.85 17 V541\" stroke=\"#dae6eb\"/><text x=\"166.85\" y=\"560\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1</text><path d=\"M228.77 17 V541\" stroke=\"#dae6eb\"/><text x=\"228.77\" y=\"560\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M290.69 17 V541\" stroke=\"#dae6eb\"/><text x=\"290.69\" y=\"560\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M352.61 17 V541\" stroke=\"#dae6eb\"/><text x=\"352.61\" y=\"560\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M414.54 17 V541\" stroke=\"#dae6eb\"/><text x=\"414.54\" y=\"560\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">5</text><path d=\"M476.46 17 V541\" stroke=\"#dae6eb\"/><text x=\"476.46\" y=\"560\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M538.38 17 V541\" stroke=\"#dae6eb\"/><text x=\"538.38\" y=\"560\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">7</text><path d=\"M32 492.42 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"498.42\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−3</text><path d=\"M32 430.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"436.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 368.58 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"374.58\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1</text><path d=\"M32 306.65 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"312.65\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 244.73 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"250.73\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1</text><path d=\"M32 182.81 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"188.81\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 120.88 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"126.88\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">3</text><path d=\"M32 58.96 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"64.96000000000001\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M31 306.65 H589 l-9 -4 m9 4 l-9 4 M104.92 541 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"296.65\">Re</text><text x=\"113.92\" y=\"22\">Im</text></g><circle cx=\"352.61\" cy=\"306.65\" r=\"200.39\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"352.61\" cy=\"306.65\" r=\"4\" fill=\"#006d66\"/><text x=\"352.61\" y=\"94.25999999999999\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"166.85\" cy=\"182.81\" r=\"123.85\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"166.85\" cy=\"182.81\" r=\"4\" fill=\"#365ec0\"/><text x=\"166.85\" y=\"46.96000000000001\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"104.92\" cy=\"430.5\" r=\"61.92\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"104.92\" cy=\"430.5\" r=\"4\" fill=\"#a44c10\"/><text x=\"104.92\" y=\"356.58\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><g class=\"eigmarks\"><path d=\"M106.23 426.76l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M168.8 220.35l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M331.35 254.83999999999997l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　4，半径 3.236</span><span style=\"color:#365ec0\">D₂　1+2i，半径 2</span><span style=\"color:#a44c10\">D₃　−2i，半径 1</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 0.118−2.037i，1.128+1.297i，3.754+0.74i。这些近似值仅用于核对图形。</p></details></figure>"
        ],
        "topic": "改用列盖尔圆",
        "cat": "盖尔圆盘",
        "link": "4-14",
        "summary": "画圆盘时取对角元为圆心、同行其余元素的模之和为半径。各盘都避开原点就能判定可逆，孤立盘恰含一个根。",
        "ref": "课程复习 · 盖尔圆盘定理",
        "sec": "解答题",
        "label": "2",
        "type": "解答",
        "page": "16",
        "pts": 15
      },
      {
        "q": "设 A=UΣVᴴ 的秩为 r，U,V 各列为 uₖ,vₖ。证明 <math><mrow><mi>A</mi><mo>&#x0003D;</mo><msubsup><mo>&#x02211;</mo><mrow><mi>k</mi><mo>&#x0003D;</mo><mn>1</mn></mrow><mi>r</mi></msubsup><msub><mi>&#x003C3;</mi><mi>k</mi></msub><msub><mi>u</mi><mi>k</mi></msub><msubsup><mi>v</mi><mi>k</mi><mi>H</mi></msubsup></mrow></math>。【后半据手写解答补录】证明前 r 个 uₖ 是值域的标准正交基，并对 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>0</span><span>1</span><span>1</span><span>2</span><span>0</span></span> 求 SVD 及该基。",
        "a": "U=<math><mrow><mfrac><mrow><mn>1</mn></mrow><mrow><msqrt><mrow><mn>2</mn></mrow></msqrt></mrow></mfrac></mrow></math> <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>1</span><span>−1</span></span>，Σ=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>√7</span><span>0</span><span>0</span><span>0</span><span>√3</span><span>0</span></span>。U 的两列即所求基。",
        "steps": [
          "将 UΣ 按列与 Vᴴ 对应各行相乘再相加得题中展开，故像在前 r 列张成空间内。又 Avₖ=σₖuₖ，σₖ&gt;0，反向包含成立，正交性由 U 酉保证。",
          "AAᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>5</span><span>2</span><span>2</span><span>5</span></span>，解得特征值 7、3，单位特征向量即 U 两列。",
          "按 vₖ=Aᵀuₖ/σₖ 得 (3,2,1)ᵀ/√14、(1,−2,1)ᵀ/√6。解 Av₃=0 补 (−2,1,4)ᵀ/√21，三列组成 V。"
        ],
        "topic": "值域的正交基",
        "cat": "奇异值分解",
        "link": "7-10",
        "summary": "先求 Gram 矩阵的特征值并取非负平方根。左右奇异向量必须和相同的奇异值配对。",
        "ref": "课程复习 · 奇异值分解与极分解",
        "sec": "解答题",
        "label": "3",
        "type": "解答",
        "page": "17",
        "pts": 15
      },
      {
        "q": "证明若 Aᴴ=A²=A 则 A⁺=A。若 A 正规，证明 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><msup><mi>A</mi><mi>k</mi></msup><msup><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002B;</mo></msup><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><msup><mi>A</mi><mo>&#x0002B;</mo></msup><msup><mo stretchy=\"false\">&#x00029;</mo><mi>k</mi></msup></mrow></math>。",
        "a": "两式均成立。",
        "steps": [
          "第一问取 X=A。AXA=XAX=A³=A，AX=XA=A 为 Hermite 矩阵，四个条件成立，故 X=A⁺。",
          "第二问写 A=U diag(λⱼ)Uᴴ。酉变换下取伪逆只需对非零对角元取倒数，零仍为零。",
          "非零时 1/λᵏ=(1/λ)ᵏ，零时正次幂均为零，逐项得证。若 k=0 则两侧均为 I。"
        ],
        "topic": "正规矩阵的伪逆",
        "cat": "广义逆",
        "link": "3-6",
        "summary": "用 AXA=A、XAX=X 及 AX、XA 均自伴来验证伪逆。只有满秩条件合适时才能直接使用单侧逆公式。",
        "ref": "课程复习 · 伪逆的简化",
        "sec": "解答题",
        "label": "4",
        "type": "解答",
        "page": "17",
        "pts": 15
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>1</span><span>−1</span><span>1</span><span>0</span><span>0</span><span>2</span><span>1</span><span>−1</span><span>1</span><span>0</span><span>0</span></span>，b=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>1</span><span>−2</span><span>−3</span><span>−2</span></span>。求满秩分解和 A⁺。判断 Ax=b 是否相容，并求极小范数解或极小最小二乘解。",
        "a": "F=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>1</span><span>1</span><span>0</span><span>2</span><span>1</span><span>1</span><span>0</span></span>，G=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>0</span><span>1</span><span>−1</span></span>，A⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>−1/4</span><span>1/4</span><span>1/4</span><span>1/4</span><span>3/8</span><span>−1/8</span><span>1/8</span><span>−1/8</span><span>−3/8</span><span>1/8</span><span>−1/8</span><span>1/8</span></span>。相容，极小范数解为 <span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>−2</span><span>1/2</span><span>−1/2</span></span>。",
        "steps": [
          "对 A 行化简得 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>0</span><span>1</span><span>−1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>，主元列为第 1、2 列。取原矩阵这些列为 F，取最简形非零行为 G。",
          "F=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>1</span><span>1</span><span>0</span><span>2</span><span>1</span><span>1</span><span>0</span></span>，G=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>0</span><span>1</span><span>−1</span></span>。G 的每列是原列关于 F 的坐标，故 FG=A，两个因子均满秩。",
          "计算 FᵀF=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>6</span><span>2</span><span>2</span><span>2</span></span>，GGᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>2</span></span>。",
          "分别求逆得 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1/4</span><span>−1/4</span><span>−1/4</span><span>3/4</span></span> 和 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>1/2</span></span>。按逆序相乘 A⁺=Gᵀ(GGᵀ)⁻¹(FᵀF)⁻¹Fᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>−1/4</span><span>1/4</span><span>1/4</span><span>1/4</span><span>3/8</span><span>−1/8</span><span>1/8</span><span>−1/8</span><span>−3/8</span><span>1/8</span><span>−1/8</span><span>1/8</span></span>。",
          "计算 x₀=A⁺b=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>−2</span><span>1/2</span><span>−1/2</span></span>，代回 Ax₀=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>1</span><span>−2</span><span>−3</span><span>−2</span></span>=b。故方程组相容，极小范数解为 x₀。",
          "这是因为 Aᵀ(Ax₀−b)=0，且 x₀ 属于 Aᵀ 的列空间，与任意齐次解垂直，加上非零齐次解只会增大长度。"
        ],
        "topic": "满秩分解与解",
        "cat": "满秩分解与广义逆",
        "link": "6-9",
        "summary": "用列满秩和行满秩因子分别计算伪逆，再逆序相乘。将 A⁺b 代回原方程可区分相容与不相容。",
        "ref": "课程复习 · 满秩分解与广义逆",
        "sec": "解答题",
        "label": "5",
        "type": "解答",
        "page": "18",
        "pts": 15,
        "more": [
          "3-5"
        ]
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>−1</span><span>−2</span><span>6</span><span>−1</span><span>0</span><span>3</span><span>−1</span><span>−1</span><span>4</span></span>，v=(1,2,1)ᵀ。求 exp(At) 并解 X′=AX+exp(t)v，X(0)=(−1,0,1)ᵀ。",
        "a": "exp(At)=exp(t)<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1−2t</span><span>−2t</span><span>6t</span><span>−t</span><span>1−t</span><span>3t</span><span>−t</span><span>−t</span><span>1+3t</span></span>，X=exp(t)<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>9t−1</span><span>6t</span><span>5t+1</span></span>。",
        "steps": [
          "N=A−I=(2,1,1)ᵀ(−1,−1,3)，内积为 0，故 N²=0。于是 exp(At)=exp(t)(I+tN)。",
          "令 X=exp(t)Y，代入消去公因子得 Y′=NY+v。又 Nv=0，故 Y″=N²Y+Nv=0。",
          "Y(0)=X(0)，Y′(0)=(8,4,4)ᵀ+v=(9,6,5)ᵀ。积分并乘回 exp(t)。"
        ],
        "topic": "幂零分解求解",
        "cat": "微分方程",
        "link": "6-10",
        "summary": "先计算齐次系统的矩阵指数。非齐次项需要先乘传播矩阵，再从初始时刻积分到 t。",
        "ref": "课程复习 · 正交化与常系数系统",
        "sec": "解答题",
        "label": "6",
        "type": "解答",
        "page": "18",
        "pts": 15,
        "more": [
          "4-26"
        ]
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "08a",
    "title": "2008.01.21 · A 卷",
    "note": "第八题原为四选三，练习版全收，另含参考题。总分按全部作答累计。 汇编第 9–15 页。",
    "src": "北航矩阵论历年真题汇编 2004–2026",
    "items": [
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1/2</span><span>−1/3</span><span>0</span><span>2/3</span></span>，求从 k=0 起所有 Aᵏ 的和。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>−2</span><span>0</span><span>3</span></span>。",
        "steps": [
          "三角阵谱半径为 2/3，小于 1。",
          "级数和为 (I−A)⁻¹，求 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1/2</span><span>1/3</span><span>0</span><span>1/3</span></span> 的逆即得。"
        ],
        "topic": "几何级数",
        "cat": "矩阵级数",
        "link": "4-18",
        "summary": "先看谱半径和标量级数的收敛域。边界上的重根还要检查 Jordan 块引入的多项式因子。",
        "ref": "课程复习 · 级数收敛与绝对收敛",
        "sec": "填空题",
        "label": "1",
        "type": "填空",
        "page": "10",
        "pts": 3
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span></span>，求 exp(tA)。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>t</span><span>t²/2</span><span>0</span><span>1</span><span>t</span><span>0</span><span>0</span><span>1</span></span>。",
        "steps": [
          "A² 仅右上角为 1，A³=0。",
          "展开保留 I+tA+t²A²/2 三项。"
        ],
        "topic": "幂零指数",
        "cat": "矩阵指数",
        "link": "4-20",
        "summary": "矩阵指数的常数项是 I。可交换的矩阵之和可以拆成指数的乘积，幂零部分的级数会截断。",
        "ref": "课程复习 · 矩阵函数",
        "sec": "填空题",
        "label": "2",
        "type": "填空",
        "page": "10",
        "pts": 3
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>−1</span><span>2</span></span>，B=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>a</span><span>1</span><span>2</span><span>0</span><span>b</span><span>1</span><span>0</span><span>0</span><span>0</span></span>，求 A⊗B 的特征值与迹。",
        "a": "a,b,0,2a,2b,0。迹为 3(a+b)。",
        "steps": [
          "按块展开为 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>B</span><span>0</span><span>−B</span><span>2B</span></span>。",
          "块下三角阵的特征值由 B 和 2B 的对角元合并得到，求和即迹。"
        ],
        "topic": "Kronecker 积",
        "cat": "Kronecker 积",
        "link": "2-10",
        "summary": "Kronecker 积 A⊗B 是以 aᵢⱼB 为块的矩阵。两个方阵直积的特征值是两组特征值的所有两两乘积。",
        "ref": "课程复习 · 相似不变量与乘积",
        "sec": "填空题",
        "label": "3",
        "type": "填空",
        "page": "10",
        "pts": 3
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1/5</span><span>1/5</span><span>1/5</span><span>1/4</span><span>1/4</span><span>1/4</span><span>1/3</span><span>1/3</span><span>1/3</span></span>，x=(1,1,1)ᵀ，求 ‖A‖∞、‖Ax‖₁ 和谱半径范围。",
        "a": "1，47/20，3/5≤ρ≤1，实际 ρ=47/60。",
        "steps": [
          "Ax=(3/5,3/4,1)ᵀ，各项即行和，最大者为 1，总和 47/20。",
          "非负矩阵谱半径在最小与最大行和之间。又 A 秩一，唯一非零特征值为迹 1/5+1/4+1/3。"
        ],
        "topic": "范数与谱半径",
        "cat": "范数",
        "link": "4-10",
        "summary": "先分清向量与矩阵的范数。向量二范数是模平方和的平方根，矩阵谱范数是最大奇异值。",
        "ref": "课程复习 · 列和、行和与谱范数",
        "sec": "填空题",
        "label": "4",
        "type": "填空",
        "page": "10",
        "pts": 3
      },
      {
        "q": "求 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>−3</span><span>−1</span><span>−1</span><span>3</span></span> 的伪逆。",
        "a": "A⁺=Aᵀ/22。",
        "steps": [
          "写 A=(1,−1)ᵀ(1,1,−3)。",
          "秩一矩阵伪逆为转置除以两个向量模长平方之积，分母为 2×11=22。"
        ],
        "topic": "秩一伪逆",
        "cat": "广义逆",
        "link": "3-6",
        "summary": "用 AXA=A、XAX=X 及 AX、XA 均自伴来验证伪逆。只有满秩条件合适时才能直接使用单侧逆公式。",
        "ref": "课程复习 · 伪逆的简化",
        "sec": "填空题",
        "label": "5",
        "type": "填空",
        "page": "10",
        "pts": 3
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>1</span><span>−1</span><span>0</span></span>，求 <math><mrow><mi>A</mi><msup><mi>e</mi><mrow><mfrac><mrow><mi>&#x003C0;</mi></mrow><mrow><mn>2</mn></mrow></mfrac><mi>A</mi></mrow></msup></mrow></math>。",
        "a": "−I。",
        "steps": [
          "A²=−I，按奇偶次幂合并有 exp(tA)=I cos t+A sin t。",
          "取 t=π/2 得 A，再左乘 A 得 −I。"
        ],
        "topic": "旋转指数",
        "cat": "矩阵指数",
        "link": "4-20",
        "summary": "矩阵指数的常数项是 I。可交换的矩阵之和可以拆成指数的乘积，幂零部分的级数会截断。",
        "ref": "课程复习 · 矩阵函数",
        "sec": "填空题",
        "label": "6",
        "type": "填空",
        "page": "10",
        "pts": 3
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>1</span><span>0</span><span>1</span><span>0</span><span>2</span><span>0</span><span>2</span></span>。求满秩分解和 A⁺。",
        "a": "F=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>1</span><span>2</span><span>0</span></span>，G=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>1</span><span>0</span><span>1</span><span>0</span></span>，A⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1/10</span><span>0</span><span>1/5</span><span>0</span><span>1</span><span>0</span><span>1/10</span><span>0</span><span>1/5</span></span>。",
        "steps": [
          "对 A 行化简得 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>1</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span></span>，主元列为第 1、2 列。取原矩阵这些列为 F，取最简形非零行为 G。",
          "F=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>1</span><span>2</span><span>0</span></span>，G=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>1</span><span>0</span><span>1</span><span>0</span></span>。G 的每列是原列关于 F 的坐标，故 FG=A，两个因子均满秩。",
          "计算 FᵀF=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>5</span><span>0</span><span>0</span><span>1</span></span>，GGᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>0</span><span>0</span><span>1</span></span>。",
          "分别求逆得 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1/5</span><span>0</span><span>0</span><span>1</span></span> 和 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1/2</span><span>0</span><span>0</span><span>1</span></span>。按逆序相乘 A⁺=Gᵀ(GGᵀ)⁻¹(FᵀF)⁻¹Fᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1/10</span><span>0</span><span>1/5</span><span>0</span><span>1</span><span>0</span><span>1/10</span><span>0</span><span>1/5</span></span>。"
        ],
        "topic": "满秩分解求逆",
        "cat": "满秩分解",
        "link": "3-5",
        "summary": "用行最简形找主元位置，左因子取原矩阵对应列，右因子取行最简形的非零行。",
        "ref": "课程复习 · 满秩分解",
        "sec": "解答题",
        "label": "2",
        "type": "解答",
        "page": "10",
        "pts": 10
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>2</span><span>1</span><span>1</span><span>3</span><span>1</span><span>1</span><span>2</span><span>2</span></span>，B=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>1</span><span>0</span><span>0</span><span>2</span><span>0</span><span>0</span><span>1</span><span>2</span></span>，D=diag(A,B)。求三者的最小多项式和 D 的 Jordan 形、A,B,D 能否对角化、det(exp(A)⊗exp(B))、解析函数 f 的谱分解及 cos(πA/2)、cos(πB/2)。",
        "a": "最小多项式依次为 (λ−1)(λ−5)、(λ−2)² 和两者乘积。J=diag(1,1,5,J₂(2),2)。行列式为 exp(39)。两余弦分别为 0 和 −I。",
        "steps": [
          "A−I 三行相同，(A−I)²=4(A−I)，故 P=(A−I)/4 为秩一投影。A 可对角化，f(A)=f(1)(I−P)+f(5)P。",
          "N=B−2I 秩一且 N²=0，故 B 和含该块的 D 都不可对角化，f(B)=f(2)I+f′(2)N。直和的最小多项式取最小公倍式。",
          "两矩阵迹为 7 和 6，指数行列式为 e⁷ 和 e⁶。注意题中为直积，两因子均三阶，故行列式为 (e⁷)³(e⁶)³=exp(39)。",
          "取 f(x)=cos(πx/2)，有 f(1)=f(5)=0、f(2)=−1、f′(2)=0。代回得结论。"
        ],
        "topic": "分块谱与矩阵函数",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "先找最小多项式。若某根在其中重数为 s，插值时要匹配函数值和前 s−1 阶导数。",
        "ref": "课程复习 · 矩阵函数与插值",
        "sec": "解答题",
        "label": "3",
        "type": "解答",
        "page": "11",
        "pts": 20
      },
      {
        "q": "若 A 反对称，求 det(exp(iA))。若 A 为反对称实矩阵，证明 exp(A) 是酉矩阵。",
        "a": "行列式为 1，实情形指数为正交矩阵。",
        "steps": [
          "反对称矩阵对角元均为 0，故 det(exp(iA))=exp(i tr A)=1。",
          "实情形 Aᴴ=−A，故 exp(A)ᴴexp(A)=exp(−A)exp(A)=I。"
        ],
        "topic": "指数的行列式",
        "cat": "矩阵指数",
        "link": "4-20",
        "summary": "矩阵指数的常数项是 I。可交换的矩阵之和可以拆成指数的乘积，幂零部分的级数会截断。",
        "ref": "课程复习 · 矩阵函数",
        "sec": "解答题",
        "label": "4",
        "type": "解答",
        "page": "12",
        "pts": 5
      },
      {
        "q": "证明若 A²−3A+2I=0 则 A 可对角化。若 A²−2A+I=0 且 A≠I 则 A−I 不可对角化。",
        "a": "前者无重根，后者是非零幂零阵。",
        "steps": [
          "第一式的最小多项式整除 (λ−1)(λ−2)，无重根。",
          "第二式令 N=A−I，则 N≠0 且 N²=0。若可对角化，对角元只能全为零，会推出 N=0，矛盾。"
        ],
        "topic": "零化多项式",
        "cat": "最小多项式",
        "link": "3-15",
        "summary": "任一零化多项式都被最小多项式整除。最小多项式能分裂为互异的一次因式时，矩阵可对角化。",
        "ref": "课程复习 · 最小多项式",
        "sec": "解答题",
        "label": "5",
        "type": "解答",
        "page": "12",
        "pts": 5
      },
      {
        "q": "叙述 SVD 公式，求 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>1</span><span>2</span><span>0</span></span> 与 Aᵀ 的奇异值分解。",
        "a": "A=UΣVᵀ，Aᵀ=VΣᵀUᵀ，V=I₂，Σ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>√5</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span></span>。",
        "steps": [
          "实矩阵可用左右正交基化为奇异值非负降序的矩形对角阵。AᵀA=diag(5,1)，故 V=I₂。",
          "以 Avⱼ/σⱼ 得 (1,0,2)ᵀ/√5、(0,1,0)ᵀ。再补 (−2,0,1)ᵀ/√5，三列组成 U。两边转置即第二式。"
        ],
        "topic": "转置的奇异值分解",
        "cat": "奇异值分解",
        "link": "7-10",
        "summary": "先求 Gram 矩阵的特征值并取非负平方根。左右奇异向量必须和相同的奇异值配对。",
        "ref": "课程复习 · 奇异值分解与极分解",
        "sec": "解答题",
        "label": "6",
        "type": "解答",
        "page": "12",
        "pts": 15
      },
      {
        "q": "A 正规，特征值为 λⱼ。写出 A、A⁺、AᴴA 的 Schur 分解及奇异值，证明 ρ(A)=‖A‖₂、<math><mrow><mo stretchy=\"false\">&#x00028;</mo><msup><mi>A</mi><mn>3</mn></msup><msup><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002B;</mo></msup><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><msup><mi>A</mi><mo>&#x0002B;</mo></msup><msup><mo stretchy=\"false\">&#x00029;</mo><mn>3</mn></msup></mrow></math>。若 Aᴴ=A²=A，计算 (A⁺−A)−A(A⁺−I)。",
        "a": "三者共用酉基，对角元为 λⱼ、λⱼ⁺、∣λⱼ∣²。最后一式为 0。",
        "steps": [
          "正规阵 A=UΛUᴴ，将非零对角元取倒数，零保持不变得 A⁺ 的对角元。另 AᴴA=UΛᴴΛUᴴ。",
          "故 A 奇异值为各特征值的模，其最大值为谱半径。逐项对幂取伪逆与先取伪逆再乘方相同。",
          "幂等 Hermite 阵对角元为 0 或 1，故 A⁺=A，原式为 −A²+A=0。"
        ],
        "topic": "正规阵与伪逆",
        "cat": "正规矩阵",
        "link": "3-18",
        "summary": "正规性要求矩阵与其共轭转置可交换。在复数域上，这等价于可酉相似对角化。",
        "ref": "课程复习 · 正规矩阵谱定理",
        "sec": "解答题",
        "label": "7",
        "type": "解答",
        "page": "13",
        "pts": 15
      },
      {
        "q": "设 Ay=0，证明 A⁺b 与 y 正交。",
        "a": "内积为 0。",
        "steps": [
          "A⁺b 属于 Aᴴ 的列空间，可写为 Aᴴz。",
          "故 (A⁺b)ᴴy=zᴴAy=0。"
        ],
        "topic": "正交性",
        "cat": "广义逆",
        "link": "3-6",
        "summary": "用 AXA=A、XAX=X 及 AX、XA 均自伴来验证伪逆。只有满秩条件合适时才能直接使用单侧逆公式。",
        "ref": "课程复习 · 伪逆的简化",
        "sec": "解答题",
        "label": "8(1)",
        "type": "解答",
        "page": "14",
        "pts": 4
      },
      {
        "q": "按 Frobenius 范数证明 AYB=D 的最佳极小二乘解为 Y=A⁺DB⁺。",
        "a": "唯一最小范数的最小二乘解为 A⁺DB⁺。",
        "steps": [
          "按列拉直有 vec(AYB)=(Bᵀ⊗A)vec(Y)，F 范数恰为向量二范数。",
          "最小范数最小二乘解由伪逆给出。用两因子的 SVD 可得 (Bᵀ⊗A)⁺=(B⁺)ᵀ⊗A⁺，作用于 vec(D) 后还原即所求。"
        ],
        "topic": "矩阵最小二乘",
        "cat": "最小二乘",
        "link": "6-9",
        "summary": "最小二乘解使残差垂直于列空间。其中垂直于零空间的那个解范数最小。",
        "ref": "课程复习 · 满秩分解与广义逆",
        "sec": "解答题",
        "label": "8(2)",
        "type": "解答",
        "page": "14",
        "pts": 4
      },
      {
        "q": "求 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>−1</span><span>−1</span></span>Y<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>1</span><span>2</span></span>=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>2</span><span>1</span></span> 的最佳极小二乘解。",
        "a": "Y=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1/20</span><span>1/10</span><span>1/20</span><span>1/10</span></span>。",
        "steps": [
          "左右系数为秩一阵，伪逆依次为 ¼<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>−1</span><span>1</span><span>−1</span></span> 和 ⅕<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>2</span></span>。",
          "左伪逆乘右端得 ¼<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>1</span><span>1</span></span>，再乘右伪逆即得。"
        ],
        "topic": "矩阵方程",
        "cat": "最小二乘",
        "link": "6-9",
        "summary": "最小二乘解使残差垂直于列空间。其中垂直于零空间的那个解范数最小。",
        "ref": "课程复习 · 满秩分解与广义逆",
        "sec": "解答题",
        "label": "8(3)",
        "type": "解答",
        "page": "14",
        "pts": 4
      },
      {
        "q": "A,B 无公共特征值，证明 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>A</span><span>0</span><span>D</span><span>B</span></span> 与 diag(A,B) 相似。",
        "a": "取 P=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>I</span><span>0</span><span>X</span><span>I</span></span>，其中 XA−BX=D。",
        "steps": [
          "因两谱不交，线性算子 X↦XA−BX 的特征值均为两谱之差，不含零，故方程有唯一解。",
          "相乘有 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>A</span><span>0</span><span>D</span><span>B</span></span>P=P diag(A,B)。又 P 的逆只需将 X 换成 −X，故相似。"
        ],
        "topic": "分块相似",
        "cat": "矩阵方程",
        "link": "2-10",
        "summary": "把矩阵方程按列拉直可转为线性方程组。对 AX−XB，系数矩阵的特征值是 A 与 B 的特征值之差。",
        "ref": "课程复习 · 相似不变量与乘积",
        "sec": "解答题",
        "label": "8(4)",
        "type": "解答",
        "page": "14",
        "pts": 4
      },
      {
        "q": "秩 r 的复矩阵 A 的奇异值分解为 UΣVᴴ，证明 A 等于前 r 个 σⱼuⱼvⱼᴴ 之和，且相应 uⱼ 是 R(A) 的标准正交基。",
        "a": "R(A)=span(u₁,…,uᵣ)。",
        "steps": [
          "按列行乘法展开，Σ 只有前 r 个对角元非零，因此得到所给和式及正向包含。",
          "对每个 j≤r 有 uⱼ=Avⱼ/σⱼ，故反向包含成立。U 酉保证这组向量标准正交。"
        ],
        "topic": "左奇异向量",
        "cat": "奇异值分解",
        "link": "7-10",
        "summary": "先求 Gram 矩阵的特征值并取非负平方根。左右奇异向量必须和相同的奇异值配对。",
        "ref": "课程复习 · 奇异值分解与极分解",
        "sec": "解答题",
        "label": "参考",
        "type": "解答",
        "page": "15",
        "pts": 5
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "09b",
    "title": "2009.01.16 · B 卷",
    "note": "七题共 100 分。另收附加题，分值未标，练习按 1 分。 汇编第 19–21 页。",
    "src": "北航矩阵论历年真题汇编 2004–2026",
    "items": [
      {
        "q": "七阶阵 A 的 λI−A 等价于 diag(C,λ²−1,λ−2,(λ−2)²,1,1)，C=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>λ−2</span><span>λ−1</span><span>0</span><span>λ+1</span></span>。求初等因子、不变因子、Smith 形、最小多项式和 Jordan 形。",
        "a": "令 d₅=λ−2，d₆=(λ−2)(λ+1)，d₇=(λ−2)²(λ+1)(λ−1)。Smith 形为 diag(1,1,1,1,d₅,d₆,d₇)，最小多项式 d₇。",
        "steps": [
          "C 元素的最大公因式为 1，故化为 diag(1,(λ−2)(λ+1))。",
          "合并各块得到 λ−2 两个、(λ−2)² 一个、λ+1 两个、λ−1 一个。各根指数升序右对齐，按列相乘即各不变因子。",
          "一因子一块得 J=diag(2,2,J₂(2),−1,−1,1)。"
        ],
        "topic": "分块求初等因子",
        "cat": "不变因子",
        "link": "3-26",
        "summary": "同一特征值的初等因子按指数升序右对齐，再逐列相乘得到不变因子。最大不变因子就是最小多项式。",
        "ref": "课程复习 · 不变因子与初等因子",
        "sec": "解答题",
        "label": "1",
        "type": "解答",
        "page": "19",
        "pts": 15
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>0</span><span>0</span><span>1</span><span>2</span><span>−1</span><span>1</span><span>0</span><span>1</span></span>。证明 A 可对角化，求 J、谱分解、A¹⁰⁰、exp(A) 和逆矩阵的谱分解。",
        "a": "J=diag(2,2,1)，A=2P+Q，A⁻¹=P/2+Q，A¹⁰⁰=2¹⁰⁰P+Q，exp(A)=e²P+eQ。",
        "steps": [
          "P=A−I=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>1</span><span>1</span><span>−1</span><span>1</span><span>0</span><span>0</span></span>，直接算出 P²=P，rank P=2。",
          "Q=I−P 为秩一投影且 PQ=QP=0。因此两像空间直和为全空间，对应特征值 2 和 1，故可对角化。",
          "f(A)=f(2)P+f(1)Q。令 u=e²、v=e，指数为 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>u</span><span>0</span><span>0</span><span>u−v</span><span>u</span><span>v−u</span><span>u−v</span><span>0</span><span>v</span></span>，同法取幂和倒数。"
        ],
        "topic": "二重根谱分解",
        "cat": "谱分解",
        "link": "6-5",
        "summary": "可对角化时，每个不同的特征值对应一个投影。先求投影，再把特征值代入函数，投影保持不变。",
        "ref": "课程复习 · 谱分解与逆矩阵估计",
        "sec": "解答题",
        "label": "2",
        "type": "解答",
        "page": "19",
        "pts": 15
      },
      {
        "q": "A 为 m×n 复矩阵，秩为 m。证明 A 的 {1,4} 逆只有 A⁺。",
        "a": "X=Aᴴ(AAᴴ)⁻¹。",
        "steps": [
          "设 AXA=A 且 XA 自伴。A 行满秩，右乘右逆得到 AX=I。",
          "由 XA=AᴴXᴴ，两边右乘 Aᴴ 得 XAAᴴ=Aᴴ，因为 XᴴAᴴ=I。",
          "AAᴴ 可逆，解得 X=Aᴴ(AAᴴ)⁻¹=A⁺。反向由四个 Penrose 条件立即成立。"
        ],
        "topic": "满行秩的广义逆",
        "cat": "广义逆",
        "link": "3-6",
        "summary": "用 AXA=A、XAX=X 及 AX、XA 均自伴来验证伪逆。只有满秩条件合适时才能直接使用单侧逆公式。",
        "ref": "课程复习 · 伪逆的简化",
        "sec": "解答题",
        "label": "3",
        "type": "解答",
        "page": "19",
        "pts": 10
      },
      {
        "q": "A 为秩 r 的 n 阶复方阵，若 A⁺=A，证明 rank(A²)=r，A 可对角化，并写出 Jordan 形。",
        "a": "J 由 r 个 ±1 和 n−r 个 0 组成，均为一阶块。",
        "steps": [
          "代入 AA⁺A=A 得 A³=A，因此 r=rank A³≤rank A²≤r。",
          "最小多项式整除 λ(λ−1)(λ+1)，没有重根，故可对角化。非零对角元的个数等于秩。"
        ],
        "topic": "自伪逆矩阵",
        "cat": "最小多项式",
        "link": "3-15",
        "summary": "任一零化多项式都被最小多项式整除。最小多项式能分裂为互异的一次因式时，矩阵可对角化。",
        "ref": "课程复习 · 最小多项式",
        "sec": "解答题",
        "label": "4",
        "type": "解答",
        "page": "19",
        "pts": 15
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1+i</span><span>2</span><span>−1</span><span>−i</span><span>−1</span><span>2+i</span><span>3</span><span>1+2i</span><span>2i</span></span>，x=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>i</span><span>0</span><span>1</span></span>。求 A 的 1、∞ 范数和 Ax 的 1、2、∞ 范数。估计特征值范围。",
        "a": "矩阵范数依次为 <math><mrow><msqrt><mrow><mn>2</mn></mrow></msqrt><mo>&#x0002B;</mo><mn>4</mn></mrow></math>，<math><mrow><msqrt><mrow><mn>5</mn></mrow></msqrt><mo>&#x0002B;</mo><mn>5</mn></mrow></math>。向量范数依次为 <math><mrow><msqrt><mrow><mn>5</mn></mrow></msqrt><mo>&#x0002B;</mo><msqrt><mrow><mn>10</mn></mrow></msqrt><mo>&#x0002B;</mo><mn>5</mn></mrow></math>，<math><mrow><mn>2</mn><msqrt><mrow><mn>10</mn></mrow></msqrt></mrow></math>，<math><mrow><mn>5</mn></mrow></math>。特征值位于行圆盘并集和列圆盘并集的交集中。",
        "steps": [
          "各列绝对值和为 <math><mrow><msqrt><mrow><mn>2</mn></mrow></msqrt><mo>&#x0002B;</mo><mn>4</mn></mrow></math>，<math><mrow><msqrt><mrow><mn>5</mn></mrow></msqrt><mo>&#x0002B;</mo><mn>3</mn></mrow></math>，<math><mrow><msqrt><mrow><mn>5</mn></mrow></msqrt><mo>&#x0002B;</mo><mn>3</mn></mrow></math>，各行绝对值和为 <math><mrow><msqrt><mrow><mn>2</mn></mrow></msqrt><mo>&#x0002B;</mo><mn>3</mn></mrow></math>，<math><mrow><mn>2</mn><mo>&#x0002B;</mo><msqrt><mrow><mn>5</mn></mrow></msqrt></mrow></math>，<math><mrow><msqrt><mrow><mn>5</mn></mrow></msqrt><mo>&#x0002B;</mo><mn>5</mn></mrow></math>，两组分别取最大值。",
          "相乘得 Ax=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>−1+i(1+i)</span><span>3+i</span><span>5i</span></span>。各分量模为 <math><mrow><msqrt><mrow><mn>5</mn></mrow></msqrt></mrow></math>，<math><mrow><msqrt><mrow><mn>10</mn></mrow></msqrt></mrow></math>，<math><mrow><mn>5</mn></mrow></math>，依次取和、平方和开根号、最大值。",
          "行盖尔圆盘的圆心依次为 <math><mrow><mn>1</mn><mo>&#x0002B;</mo><mi>i</mi></mrow></math>，<math><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></math>，<math><mrow><mn>2</mn><mi>i</mi></mrow></math>，半径为 <math><mrow><mn>3</mn></mrow></math>，<math><mrow><mn>1</mn><mo>&#x0002B;</mo><msqrt><mrow><mn>5</mn></mrow></msqrt></mrow></math>，<math><mrow><msqrt><mrow><mn>5</mn></mrow></msqrt><mo>&#x0002B;</mo><mn>3</mn></mrow></math>。<figure class=\"discs\"><figcaption>行盖尔圆盘</figcaption><svg viewBox=\"0 0 610 628\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　1+1i，半径 3。D₂　−1，半径 3.236。D₃　2i，半径 5.236\"><rect width=\"610\" height=\"628\" fill=\"#fbfdfd\"/><path d=\"M54.5 17 V603\" stroke=\"#dae6eb\"/><text x=\"54.5\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−5</text><path d=\"M103.2 17 V603\" stroke=\"#dae6eb\"/><text x=\"103.2\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−4</text><path d=\"M151.9 17 V603\" stroke=\"#dae6eb\"/><text x=\"151.9\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−3</text><path d=\"M200.6 17 V603\" stroke=\"#dae6eb\"/><text x=\"200.6\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−2</text><path d=\"M249.3 17 V603\" stroke=\"#dae6eb\"/><text x=\"249.3\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−1</text><path d=\"M298.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"298.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M346.7 17 V603\" stroke=\"#dae6eb\"/><text x=\"346.7\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1</text><path d=\"M395.4 17 V603\" stroke=\"#dae6eb\"/><text x=\"395.4\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M444.1 17 V603\" stroke=\"#dae6eb\"/><text x=\"444.1\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M492.8 17 V603\" stroke=\"#dae6eb\"/><text x=\"492.8\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M541.5 17 V603\" stroke=\"#dae6eb\"/><text x=\"541.5\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">5</text><path d=\"M32 557.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"563.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−3</text><path d=\"M32 508.8 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"514.8\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 460.1 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"466.1\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1</text><path d=\"M32 411.4 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"417.4\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 362.7 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"368.7\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1</text><path d=\"M32 314.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"320.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 265.3 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"271.3\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">3</text><path d=\"M32 216.6 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"222.6\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M32 167.9 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"173.9\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">5</text><path d=\"M32 119.2 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"125.2\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">6</text><path d=\"M32 70.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"76.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">7</text><path d=\"M31 411.4 H589 l-9 -4 m9 4 l-9 4 M298.0 603 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"401.4\">Re</text><text x=\"307.0\" y=\"22\">Im</text></g><circle cx=\"298.0\" cy=\"314.0\" r=\"255.0\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"298.0\" cy=\"314.0\" r=\"4\" fill=\"#a44c10\"/><text x=\"298.0\" y=\"47.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"249.3\" cy=\"411.4\" r=\"157.6\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"249.3\" cy=\"411.4\" r=\"4\" fill=\"#365ec0\"/><text x=\"249.3\" y=\"241.79999999999998\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"346.7\" cy=\"362.7\" r=\"146.1\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"346.7\" cy=\"362.7\" r=\"4\" fill=\"#006d66\"/><text x=\"346.7\" y=\"204.6\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><g class=\"eigmarks\"><path d=\"M225.63 469.34l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M302.32 262.63l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M348.05 338.13l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　1+1i，半径 3</span><span style=\"color:#365ec0\">D₂　−1，半径 3.236</span><span style=\"color:#a44c10\">D₃　2i，半径 5.236</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 −1.363−1.313i，0.212+2.932i，1.151+1.381i。这些近似值仅用于核对图形。</p></details></figure>",
          "列盖尔圆盘的圆心依次为 <math><mrow><mn>1</mn><mo>&#x0002B;</mo><mi>i</mi></mrow></math>，<math><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></math>，<math><mrow><mn>2</mn><mi>i</mi></mrow></math>，半径为 <math><mrow><mn>4</mn></mrow></math>，<math><mrow><mn>2</mn><mo>&#x0002B;</mo><msqrt><mrow><mn>5</mn></mrow></msqrt></mrow></math>，<math><mrow><mn>1</mn><mo>&#x0002B;</mo><msqrt><mrow><mn>5</mn></mrow></msqrt></mrow></math>。特征值位于行圆盘并集和列圆盘并集的交集中。<figure class=\"discs\"><figcaption>列盖尔圆盘</figcaption><svg viewBox=\"0 0 610 590\" role=\"img\" aria-label=\"复平面上的列盖尔圆盘。D₁　1+1i，半径 4。D₂　−1，半径 4.236。D₃　2i，半径 3.236\"><rect width=\"610\" height=\"590\" fill=\"#fbfdfd\"/><path d=\"M54.76 17 V565\" stroke=\"#dae6eb\"/><text x=\"54.76\" y=\"584\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−5</text><path d=\"M104.59 17 V565\" stroke=\"#dae6eb\"/><text x=\"104.59\" y=\"584\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−4</text><path d=\"M154.41 17 V565\" stroke=\"#dae6eb\"/><text x=\"154.41\" y=\"584\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−3</text><path d=\"M204.23 17 V565\" stroke=\"#dae6eb\"/><text x=\"204.23\" y=\"584\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−2</text><path d=\"M254.06 17 V565\" stroke=\"#dae6eb\"/><text x=\"254.06\" y=\"584\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−1</text><path d=\"M303.88 17 V565\" stroke=\"#dae6eb\"/><text x=\"303.88\" y=\"584\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M353.7 17 V565\" stroke=\"#dae6eb\"/><text x=\"353.7\" y=\"584\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1</text><path d=\"M403.53 17 V565\" stroke=\"#dae6eb\"/><text x=\"403.53\" y=\"584\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M453.35 17 V565\" stroke=\"#dae6eb\"/><text x=\"453.35\" y=\"584\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M503.18 17 V565\" stroke=\"#dae6eb\"/><text x=\"503.18\" y=\"584\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M553.0 17 V565\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"584\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">5</text><path d=\"M32 519.21 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"525.21\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−4</text><path d=\"M32 469.38 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"475.38\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−3</text><path d=\"M32 419.56 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"425.56\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 369.74 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"375.74\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1</text><path d=\"M32 319.91 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"325.91\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 270.09 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"276.09\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1</text><path d=\"M32 220.26 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"226.26\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 170.44 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"176.44\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">3</text><path d=\"M32 120.62 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"126.62\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M32 70.79 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"76.79\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">5</text><path d=\"M31 319.91 H589 l-9 -4 m9 4 l-9 4 M303.88 565 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"309.91\">Re</text><text x=\"312.88\" y=\"22\">Im</text></g><circle cx=\"254.06\" cy=\"319.91\" r=\"211.06\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"254.06\" cy=\"319.91\" r=\"4\" fill=\"#365ec0\"/><text x=\"254.06\" y=\"96.85000000000002\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"353.7\" cy=\"270.09\" r=\"199.3\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"353.7\" cy=\"270.09\" r=\"4\" fill=\"#006d66\"/><text x=\"353.7\" y=\"58.789999999999964\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"303.88\" cy=\"220.26\" r=\"161.23\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"303.88\" cy=\"220.26\" r=\"4\" fill=\"#a44c10\"/><text x=\"303.88\" y=\"47.03\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><g class=\"eigmarks\"><path d=\"M229.98 379.33l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M308.44 167.85l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M355.22 245.09l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　1+1i，半径 4</span><span style=\"color:#365ec0\">D₂　−1，半径 4.236</span><span style=\"color:#a44c10\">D₃　2i，半径 3.236</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 −1.363−1.313i，0.212+2.932i，1.151+1.381i。这些近似值仅用于核对图形。</p></details></figure>"
        ],
        "topic": "范数与圆盘",
        "cat": "盖尔圆盘",
        "link": "4-14",
        "summary": "画圆盘时取对角元为圆心、同行其余元素的模之和为半径。各盘都避开原点就能判定可逆，孤立盘恰含一个根。",
        "ref": "课程复习 · 盖尔圆盘定理",
        "sec": "解答题",
        "label": "5",
        "type": "解答",
        "page": "19",
        "pts": 15
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>1</span><span>−1</span><span>0</span><span>6</span><span>5</span><span>−1</span><span>1</span><span>1</span><span>−8</span><span>−1</span><span>−2</span><span>2</span><span>1</span><span>−14</span><span>−6</span></span>，b=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>2</span><span>0</span><span>1</span></span>。求满秩分解和 A⁺。判断 Ax=b 是否相容，并求极小范数解或极小最小二乘解。",
        "a": "F=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>−1</span><span>1</span><span>−2</span><span>1</span></span>，G=<span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>1</span><span>−1</span><span>0</span><span>6</span><span>5</span><span>0</span><span>0</span><span>1</span><span>−2</span><span>4</span></span>，A⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>6/1259</span><span>−1/1259</span><span>−7/1259</span><span>−6/1259</span><span>1/1259</span><span>7/1259</span><span>173/3777</span><span>181/3777</span><span>8/3777</span><span>−238/3777</span><span>−380/3777</span><span>−142/3777</span><span>782/3777</span><span>709/3777</span><span>−73/3777</span></span>。不相容，极小最小二乘解为 <span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>5/1259</span><span>−5/1259</span><span>118/1259</span><span>−206/1259</span><span>497/1259</span></span>。",
        "steps": [
          "对 A 行化简得 <span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>1</span><span>−1</span><span>0</span><span>6</span><span>5</span><span>0</span><span>0</span><span>1</span><span>−2</span><span>4</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>，主元列为第 1、3 列。取原矩阵这些列为 F，取最简形非零行为 G。",
          "F=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>−1</span><span>1</span><span>−2</span><span>1</span></span>，G=<span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>1</span><span>−1</span><span>0</span><span>6</span><span>5</span><span>0</span><span>0</span><span>1</span><span>−2</span><span>4</span></span>。G 的每列是原列关于 F 的坐标，故 FG=A，两个因子均满秩。",
          "计算 FᵀF=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>6</span><span>−3</span><span>−3</span><span>2</span></span>，GGᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>63</span><span>8</span><span>8</span><span>21</span></span>。",
          "分别求逆得 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2/3</span><span>1</span><span>1</span><span>2</span></span> 和 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>21/1259</span><span>−8/1259</span><span>−8/1259</span><span>63/1259</span></span>。按逆序相乘 A⁺=Gᵀ(GGᵀ)⁻¹(FᵀF)⁻¹Fᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>6/1259</span><span>−1/1259</span><span>−7/1259</span><span>−6/1259</span><span>1/1259</span><span>7/1259</span><span>173/3777</span><span>181/3777</span><span>8/3777</span><span>−238/3777</span><span>−380/3777</span><span>−142/3777</span><span>782/3777</span><span>709/3777</span><span>−73/3777</span></span>。",
          "计算 x₀=A⁺b=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>5/1259</span><span>−5/1259</span><span>118/1259</span><span>−206/1259</span><span>497/1259</span></span>，代回 Ax₀=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>1</span><span>1</span><span>0</span></span>≠b。故方程组不相容，极小最小二乘解为 x₀。",
          "这是因为 Aᵀ(Ax₀−b)=0，且 x₀ 属于 Aᵀ 的列空间，与任意齐次解垂直，加上非零齐次解只会增大长度。"
        ],
        "topic": "最小二乘",
        "cat": "满秩分解与广义逆",
        "link": "6-9",
        "summary": "用列满秩和行满秩因子分别计算伪逆，再逆序相乘。将 A⁺b 代回原方程可区分相容与不相容。",
        "ref": "课程复习 · 满秩分解与广义逆",
        "sec": "解答题",
        "label": "6",
        "type": "解答",
        "page": "19",
        "pts": 15,
        "more": [
          "3-5"
        ]
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>5</span><span>4</span><span>2</span><span>4</span><span>5</span><span>−2</span><span>2</span><span>−2</span><span>8</span></span>。求 exp(At) 并解 x′=Ax+exp(9t)(1,1,0)ᵀ，x(0)=(1,0,2)ᵀ。",
        "a": "记 u=exp(9t)，h=(u−1)/9。指数为 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1+5h</span><span>4h</span><span>2h</span><span>4h</span><span>1+5h</span><span>−2h</span><span>2h</span><span>−2h</span><span>1+8h</span></span>，x=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>u+tu</span><span>tu</span><span>2u</span></span>。",
        "steps": [
          "直接相乘得 A²=9A，指数级数求和为 I+hA。",
          "初向量 x₀ 和外力方向 v 均满足 Aw=9w，故 exp(As)w=exp(9s)w。",
          "常数变易公式的积分项为 <math><mrow><msubsup><mo>&#x0222B;</mo><mn>0</mn><mi>t</mi></msubsup><msup><mi>e</mi><mrow><mn>9</mn><mo stretchy=\"false\">&#x00028;</mo><mi>t</mi><mo>&#x02212;</mo><mi>s</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></msup><msup><mi>e</mi><mrow><mn>9</mn><mi>s</mi></mrow></msup><mi>v</mi><mspace width=\"0.167em\" /><mi>d</mi><mi>s</mi><mo>&#x0003D;</mo><mi>t</mi><mi>u</mi><mi>v</mi></mrow></math>。加上 ux₀ 得解。"
        ],
        "topic": "谱投影和初值",
        "cat": "微分方程",
        "link": "6-10",
        "summary": "先计算齐次系统的矩阵指数。非齐次项需要先乘传播矩阵，再从初始时刻积分到 t。",
        "ref": "课程复习 · 正交化与常系数系统",
        "sec": "解答题",
        "label": "7",
        "type": "解答",
        "page": "19",
        "pts": 15,
        "more": [
          "4-26"
        ]
      },
      {
        "q": "实矩阵 A 列满秩，证明 ‖A(AᵀA)⁻¹Aᵀ‖₂=1。",
        "a": "给定矩阵为非零正交投影。",
        "steps": [
          "令 P=A(AᵀA)⁻¹Aᵀ，则 Pᵀ=P，P²=P，PA=A。",
          "故特征值只可能为 0 或 1，且 1 必出现。实对称阵的谱范数等于谱半径，故为 1。"
        ],
        "topic": "谱范数",
        "cat": "正交投影",
        "link": "3-22",
        "summary": "投影算子在像空间上是恒等变换，在核上为零。投影自伴时，这两个空间正交。",
        "ref": "课程复习 · 正交投影",
        "sec": "解答题",
        "label": "附加",
        "type": "解答",
        "page": "19",
        "pts": 1
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "10b8",
    "title": "2010.01.14 · B 卷（八题版）",
    "note": "与六题版题目不同。分值不详，按每题 1 分自评。 汇编第 32–36 页。",
    "src": "北航矩阵论历年真题汇编 2004–2026",
    "items": [
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>6</span><span>i</span><span>1+i</span><span>3</span><span>3+i</span><span>0</span><span>2</span><span>1−i</span><span>4</span></span>，x=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>1</span><span>i</span><span>0</span></span>。求 A 的 1、∞ 范数和 Ax 的 1、2、∞ 范数。写出盖尔圆并判断可逆性。",
        "a": "矩阵范数依次为 <math><mrow><mn>11</mn></mrow></math>，<math><mrow><msqrt><mrow><mn>2</mn></mrow></msqrt><mo>&#x0002B;</mo><mn>7</mn></mrow></math>。向量范数依次为 <math><mrow><msqrt><mrow><mn>10</mn></mrow></msqrt><mo>&#x0002B;</mo><msqrt><mrow><mn>13</mn></mrow></msqrt><mo>&#x0002B;</mo><mn>5</mn></mrow></math>，<math><mrow><mn>4</mn><msqrt><mrow><mn>3</mn></mrow></msqrt></mrow></math>，<math><mrow><mn>5</mn></mrow></math>。三行的圆心模 6、√10、4 分别超过 1+√2、3、2+√2，所以 A 可逆。",
        "steps": [
          "各列绝对值和为 <math><mrow><mn>11</mn></mrow></math>，<math><mrow><mn>1</mn><mo>&#x0002B;</mo><msqrt><mrow><mn>2</mn></mrow></msqrt><mo>&#x0002B;</mo><msqrt><mrow><mn>10</mn></mrow></msqrt></mrow></math>，<math><mrow><msqrt><mrow><mn>2</mn></mrow></msqrt><mo>&#x0002B;</mo><mn>4</mn></mrow></math>，各行绝对值和为 <math><mrow><msqrt><mrow><mn>2</mn></mrow></msqrt><mo>&#x0002B;</mo><mn>7</mn></mrow></math>，<math><mrow><mn>3</mn><mo>&#x0002B;</mo><msqrt><mrow><mn>10</mn></mrow></msqrt></mrow></math>，<math><mrow><msqrt><mrow><mn>2</mn></mrow></msqrt><mo>&#x0002B;</mo><mn>6</mn></mrow></math>，两组分别取最大值。",
          "相乘得 Ax=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>5</span><span>3+i(3+i)</span><span>2+i(1−i)</span></span>。各分量模为 <math><mrow><mn>5</mn></mrow></math>，<math><mrow><msqrt><mrow><mn>13</mn></mrow></msqrt></mrow></math>，<math><mrow><msqrt><mrow><mn>10</mn></mrow></msqrt></mrow></math>，依次取和、平方和开根号、最大值。",
          "行盖尔圆盘的圆心依次为 <math><mrow><mn>6</mn></mrow></math>，<math><mrow><mn>3</mn><mo>&#x0002B;</mo><mi>i</mi></mrow></math>，<math><mrow><mn>4</mn></mrow></math>，半径为 <math><mrow><mn>1</mn><mo>&#x0002B;</mo><msqrt><mrow><mn>2</mn></mrow></msqrt></mrow></math>，<math><mrow><mn>3</mn></mrow></math>，<math><mrow><msqrt><mrow><mn>2</mn></mrow></msqrt><mo>&#x0002B;</mo><mn>2</mn></mrow></math>。<figure class=\"discs\"><figcaption>行盖尔圆盘</figcaption><svg viewBox=\"0 0 610 567\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　6，半径 2.414。D₂　3+1i，半径 3。D₃　4，半径 3.414\"><rect width=\"610\" height=\"567\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V542\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"561\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M103.61 17 V542\" stroke=\"#dae6eb\"/><text x=\"103.61\" y=\"561\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1</text><path d=\"M164.22 17 V542\" stroke=\"#dae6eb\"/><text x=\"164.22\" y=\"561\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M224.84 17 V542\" stroke=\"#dae6eb\"/><text x=\"224.84\" y=\"561\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M285.45 17 V542\" stroke=\"#dae6eb\"/><text x=\"285.45\" y=\"561\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M346.06 17 V542\" stroke=\"#dae6eb\"/><text x=\"346.06\" y=\"561\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">5</text><path d=\"M406.67 17 V542\" stroke=\"#dae6eb\"/><text x=\"406.67\" y=\"561\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M467.28 17 V542\" stroke=\"#dae6eb\"/><text x=\"467.28\" y=\"561\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">7</text><path d=\"M527.89 17 V542\" stroke=\"#dae6eb\"/><text x=\"527.89\" y=\"561\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M32 483.09 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"489.09\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−3</text><path d=\"M32 422.48 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"428.48\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 361.86 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"367.86\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1</text><path d=\"M32 301.25 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"307.25\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 240.64 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"246.64\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1</text><path d=\"M32 180.03 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"186.03\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 119.42 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"125.42\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">3</text><path d=\"M32 58.81 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"64.81\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M31 301.25 H589 l-9 -4 m9 4 l-9 4 M43.0 542 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"291.25\">Re</text><text x=\"52.0\" y=\"22\">Im</text></g><circle cx=\"285.45\" cy=\"301.25\" r=\"206.94\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"285.45\" cy=\"301.25\" r=\"4\" fill=\"#a44c10\"/><text x=\"285.45\" y=\"82.31\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"224.84\" cy=\"240.64\" r=\"181.84\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"224.84\" cy=\"240.64\" r=\"4\" fill=\"#365ec0\"/><text x=\"224.84\" y=\"46.79999999999998\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"406.67\" cy=\"301.25\" r=\"146.33\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"406.67\" cy=\"301.25\" r=\"4\" fill=\"#006d66\"/><text x=\"406.67\" y=\"142.92\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><g class=\"eigmarks\"><path d=\"M193.85 376.45l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M233.67 213.32l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M471.43 235.38l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　6，半径 2.414</span><span style=\"color:#365ec0\">D₂　3+1i，半径 3</span><span style=\"color:#a44c10\">D₃　4，半径 3.414</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 2.588−1.34i，3.245+1.352i，7.167+0.988i。这些近似值仅用于核对图形。</p></details></figure>",
          "列盖尔圆盘的圆心依次为 <math><mrow><mn>6</mn></mrow></math>，<math><mrow><mn>3</mn><mo>&#x0002B;</mo><mi>i</mi></mrow></math>，<math><mrow><mn>4</mn></mrow></math>，半径为 <math><mrow><mn>5</mn></mrow></math>，<math><mrow><mn>1</mn><mo>&#x0002B;</mo><msqrt><mrow><mn>2</mn></mrow></msqrt></mrow></math>，<math><mrow><msqrt><mrow><mn>2</mn></mrow></msqrt></mrow></math>。三行的圆心模 6、√10、4 分别超过 1+√2、3、2+√2，所以 A 可逆。<figure class=\"discs\"><figcaption>列盖尔圆盘</figcaption><svg viewBox=\"0 0 610 582\" role=\"img\" aria-label=\"复平面上的列盖尔圆盘。D₁　6，半径 5。D₂　3+1i，半径 2.414。D₃　4，半径 1.414\"><rect width=\"610\" height=\"582\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V557\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"576\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M89.36 17 V557\" stroke=\"#dae6eb\"/><text x=\"89.36\" y=\"576\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1</text><path d=\"M135.73 17 V557\" stroke=\"#dae6eb\"/><text x=\"135.73\" y=\"576\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M182.09 17 V557\" stroke=\"#dae6eb\"/><text x=\"182.09\" y=\"576\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M228.45 17 V557\" stroke=\"#dae6eb\"/><text x=\"228.45\" y=\"576\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M274.82 17 V557\" stroke=\"#dae6eb\"/><text x=\"274.82\" y=\"576\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">5</text><path d=\"M321.18 17 V557\" stroke=\"#dae6eb\"/><text x=\"321.18\" y=\"576\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M367.55 17 V557\" stroke=\"#dae6eb\"/><text x=\"367.55\" y=\"576\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">7</text><path d=\"M413.91 17 V557\" stroke=\"#dae6eb\"/><text x=\"413.91\" y=\"576\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M460.27 17 V557\" stroke=\"#dae6eb\"/><text x=\"460.27\" y=\"576\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">9</text><path d=\"M506.64 17 V557\" stroke=\"#dae6eb\"/><text x=\"506.64\" y=\"576\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">10</text><path d=\"M553.0 17 V557\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"576\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">11</text><path d=\"M32 522.82 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"528.82\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−5</text><path d=\"M32 476.45 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"482.45\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−4</text><path d=\"M32 430.09 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"436.09\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−3</text><path d=\"M32 383.73 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"389.73\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 337.36 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"343.36\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1</text><path d=\"M32 291.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"297.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 244.64 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"250.64\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1</text><path d=\"M32 198.27 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"204.27\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 151.91 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"157.91\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">3</text><path d=\"M32 105.55 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"111.55\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M32 59.18 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"65.18\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">5</text><path d=\"M31 291.0 H589 l-9 -4 m9 4 l-9 4 M43.0 557 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"281.0\">Re</text><text x=\"52.0\" y=\"22\">Im</text></g><circle cx=\"321.18\" cy=\"291.0\" r=\"231.82\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"321.18\" cy=\"291.0\" r=\"4\" fill=\"#006d66\"/><text x=\"321.18\" y=\"47.18000000000001\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"182.09\" cy=\"244.64\" r=\"111.93\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"182.09\" cy=\"244.64\" r=\"4\" fill=\"#365ec0\"/><text x=\"182.09\" y=\"120.70999999999998\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"228.45\" cy=\"291.0\" r=\"65.57\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"228.45\" cy=\"291.0\" r=\"4\" fill=\"#a44c10\"/><text x=\"228.45\" y=\"213.43\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><g class=\"eigmarks\"><path d=\"M156.98 347.11l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M187.44 222.33l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M369.31 239.2l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　6，半径 5</span><span style=\"color:#365ec0\">D₂　3+1i，半径 2.414</span><span style=\"color:#a44c10\">D₃　4，半径 1.414</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 2.588−1.34i，3.245+1.352i，7.167+0.988i。这些近似值仅用于核对图形。</p></details></figure>"
        ],
        "topic": "盖尔圆盘",
        "cat": "盖尔圆盘",
        "link": "4-14",
        "summary": "画圆盘时取对角元为圆心、同行其余元素的模之和为半径。各盘都避开原点就能判定可逆，孤立盘恰含一个根。",
        "ref": "课程复习 · 盖尔圆盘定理",
        "sec": "解答题",
        "label": "1",
        "type": "解答",
        "page": "33",
        "pts": 1
      },
      {
        "q": "八阶阵 λI−A 等价于 diag(<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>λ²−1</span><span>1</span><span>0</span><span>λ+2</span></span>,<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>λ+1</span><span>0</span><span>λ−1</span><span>λ−1</span></span>,(λ+2)²,λ+2,1,1)。求初等因子、不变因子、Smith 形、最小多项式、Jordan 形。",
        "a": "后三个不变因子是 λ+2、(λ+2)(λ²−1)、(λ+2)²(λ²−1)，前五个为 1。最大者为最小多项式。",
        "steps": [
          "两个块的一阶行列式因子皆为 1，因此分别贡献行列式 (λ²−1)(λ+2)、λ²−1。",
          "初等因子 λ−1、λ+1、λ+2 各两个，另有 (λ+2)²。按根右对齐相乘得不变因子，依次排在对角线上即 Smith 形。",
          "因此 J=diag(1,1,−1,−1,−2,−2,J₂(−2))。"
        ],
        "topic": "准对角阵",
        "cat": "不变因子",
        "link": "3-26",
        "summary": "同一特征值的初等因子按指数升序右对齐，再逐列相乘得到不变因子。最大不变因子就是最小多项式。",
        "ref": "课程复习 · 不变因子与初等因子",
        "sec": "解答题",
        "label": "2",
        "type": "解答",
        "page": "33",
        "pts": 1
      },
      {
        "q": "证明 (exp A)⁺=exp(−A)，且 A⁺=A 当且仅当 A² 为幂等 Hermite 阵且 rank A²=rank A。",
        "a": "逆矩阵满足四个条件。第二问等价于 A³=A 且 A² 自伴。",
        "steps": [
          "exp(A)exp(−A)=I，故伪逆等于通常逆。",
          "若 A⁺=A，则 A³=A，A² 自伴，A⁴=A²，且 rank A³≤rank A²≤rank A，故秩相等。",
          "反之，等秩给出 R(A²)=R(A)。幂等阵 A² 在其值域上恒等，故 A²A=A。代 X=A 验证 AXA=XAX=A 及 AX=XA=A² 自伴，即证。"
        ],
        "topic": "伪逆的定义",
        "cat": "广义逆",
        "link": "3-6",
        "summary": "用 AXA=A、XAX=X 及 AX、XA 均自伴来验证伪逆。只有满秩条件合适时才能直接使用单侧逆公式。",
        "ref": "课程复习 · 伪逆的简化",
        "sec": "解答题",
        "label": "3",
        "type": "解答",
        "page": "34",
        "pts": 1
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>2</span><span>0</span><span>0</span><span>2</span><span>0</span><span>−2</span><span>−2</span><span>−1</span></span>。证明可对角化，求 A、exp(A) 的谱分解与谱半径。",
        "a": "A=P−Q+2R，exp(A)=eP+exp(−1)Q+e²R。谱半径依次为 2、e²。",
        "steps": [
          "按第三列展开得特征根 1、−1、2，互异故可对角化。",
          "P=−(A+I)(A−2I)/2=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>−2</span><span>0</span><span>0</span><span>0</span><span>0</span><span>−1</span><span>2</span><span>0</span></span>。Q=(A−I)(A−2I)/6=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>1</span><span>0</span><span>1</span></span>。",
          "R=I−P−Q。记 a=e、b=exp(−1)、c=e²，指数为 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>a</span><span>2c−2a</span><span>0</span><span>0</span><span>c</span><span>0</span><span>b−a</span><span>2a−2c</span><span>b</span></span>。取最大模得谱半径。"
        ],
        "topic": "谱分解",
        "cat": "谱分解",
        "link": "6-5",
        "summary": "可对角化时，每个不同的特征值对应一个投影。先求投影，再把特征值代入函数，投影保持不变。",
        "ref": "课程复习 · 谱分解与逆矩阵估计",
        "sec": "解答题",
        "label": "4",
        "type": "解答",
        "page": "34",
        "pts": 1
      },
      {
        "q": "求 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>1</span><span>−1</span><span>0</span><span>0</span><span>2</span><span>1</span><span>0</span></span> 的 SVD。",
        "a": "A=UΣVᵀ，V=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>1</span><span>1</span><span>0</span></span>，Σ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>√5</span><span>0</span><span>0</span><span>√2</span><span>0</span><span>0</span><span>0</span><span>0</span></span>。",
        "steps": [
          "AᵀA=diag(2,5)，按降序取右奇异向量 e₂、e₁。",
          "对应左向量为 (1,0,2,0)ᵀ/√5、(0,−1,0,1)ᵀ/√2。补入 (2,0,−1,0)ᵀ/√5 和 (0,1,0,1)ᵀ/√2，四列即 U。"
        ],
        "topic": "正交列求 SVD",
        "cat": "奇异值分解",
        "link": "7-10",
        "summary": "先求 Gram 矩阵的特征值并取非负平方根。左右奇异向量必须和相同的奇异值配对。",
        "ref": "课程复习 · 奇异值分解与极分解",
        "sec": "解答题",
        "label": "5",
        "type": "解答",
        "page": "35",
        "pts": 1
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>2</span><span>0</span><span>0</span><span>2</span><span>4</span></span>，b=(1,0,1)ᵀ。证明 AᵀAx=Aᵀb 相容，求通解和极小范数解。",
        "a": "通解 x=(3,6)ᵀ/25+t(−2,1)ᵀ，极小范数解对应 t=0。",
        "steps": [
          "AᵀA=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>5</span><span>10</span><span>10</span><span>20</span></span>，Aᵀb=(3,6)ᵀ。第二式是第一式的两倍，化为 x₁+2x₂=3/5，故相容。",
          "齐次方向为 (−2,1)ᵀ。取特解平行于 (1,2)ᵀ，代入得系数 3/25。因与齐次方向正交，任加非零齐次解会增大范数。"
        ],
        "topic": "正规方程",
        "cat": "最小二乘",
        "link": "6-9",
        "summary": "最小二乘解使残差垂直于列空间。其中垂直于零空间的那个解范数最小。",
        "ref": "课程复习 · 满秩分解与广义逆",
        "sec": "解答题",
        "label": "6",
        "type": "解答",
        "page": "35",
        "pts": 1
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>3</span><span>2</span><span>2</span></span>，求 exp(tA) 及 <math><mrow><msubsup><mo>&#x02211;</mo><mrow><mi>n</mi><mo>&#x0003D;</mo><mn>0</mn></mrow><mo>&#x0221E;</mo></msubsup><mfrac><mrow><mi>n</mi><mo>&#x0002B;</mo><mn>1</mn></mrow><mrow><mi>n</mi><mo>&#x00021;</mo></mrow></mfrac><mo stretchy=\"false\">&#x00028;</mo><msup><mi>A</mi><mn>2</mn></msup><mo>&#x0002B;</mo><mi>A</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mi>n</mi></msup></mrow></math>。",
        "a": "令 u=exp(−t)、v=exp(4t)，指数为 ⅕<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3u+2v</span><span>3v−3u</span><span>2v−2u</span><span>2u+3v</span></span>。级数为该矩阵中 u 换成 1、v 换成 21exp(20)。",
        "steps": [
          "解 λ²−3λ−4=0 得 −1、4。对应投影为 (4I−A)/5、(A+I)/5，分别乘 u、v 得指数。",
          "对数项分开 n 和 1 得 <math><mrow><msubsup><mo>&#x02211;</mo><mrow><mi>n</mi><mo>&#x0003D;</mo><mn>0</mn></mrow><mo>&#x0221E;</mo></msubsup><mo stretchy=\"false\">&#x00028;</mo><mi>n</mi><mo>&#x0002B;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo><msup><mi>z</mi><mi>n</mi></msup><mo>&#x0002F;</mo><mi>n</mi><mo>&#x00021;</mo><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>z</mi><mo>&#x0002B;</mo><mn>1</mn><mo stretchy=\"false\">&#x00029;</mo><msup><mi>e</mi><mi>z</mi></msup></mrow></math>。代 z=λ²+λ 依次为 0 和 20，得到两个系数。"
        ],
        "topic": "解析函数求和",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "先找最小多项式。若某根在其中重数为 s，插值时要匹配函数值和前 s−1 阶导数。",
        "ref": "课程复习 · 矩阵函数与插值",
        "sec": "解答题",
        "label": "7",
        "type": "解答",
        "page": "36",
        "pts": 1
      },
      {
        "q": "证明复方阵 A 满足 Aᵏ→0 当且仅当 ρ(A)&lt;1。",
        "a": "所有特征值的模必须严格小于 1。",
        "steps": [
          "若 Aᵏ→0，对任一特征向量 x 有 λᵏx=Aᵏx→0，故 ∣λ∣&lt;1。",
          "反向写 A=PJP⁻¹。每个 Jordan 块的 k 次幂只含固定有限个形如 <math><mrow><mo minsize=\"2.047em\" maxsize=\"2.047em\">&#x00028;</mo><mfrac linethickness=\"0\"><mrow><mi>k</mi></mrow><mrow><mi>j</mi></mrow></mfrac><mo minsize=\"2.047em\" maxsize=\"2.047em\">&#x00029;</mo><msup><mi>&#x003BB;</mi><mrow><mi>k</mi><mo>&#x02212;</mo><mi>j</mi></mrow></msup></mrow></math> 的系数。",
          "λ=0 时整块最终为零。其余情形指数衰减快于任何固定次数多项式，故每项趋零，从而 PJᵏP⁻¹→0。"
        ],
        "topic": "幂收敛",
        "cat": "矩阵幂的极限",
        "link": "4-17",
        "summary": "本题考查幂收敛。下方列出相关定义和判据。",
        "ref": "课程复习 · 矩阵幂的极限",
        "sec": "解答题",
        "label": "8",
        "type": "解答",
        "page": "36",
        "pts": 1
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "10b6",
    "title": "2009–2010 · B 卷（六题版）",
    "note": "保留原标分，六题共 95 分。 汇编第 30–31 页。",
    "src": "北航矩阵论历年真题汇编 2004–2026",
    "items": [
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>6</span><span>4</span><span>2</span><span>−1</span><span>−3</span><span>−1</span><span>0</span><span>0</span><span>5</span></span>。求最小多项式及 Jordan 形。",
        "a": "m(λ)=(λ−5)(λ²−3λ−14)，J 对角元为 5、(3+√65)/2、(3−√65)/2。",
        "steps": [
          "按末行展开特征多项式得 (λ−5)[(λ−6)(λ+3)+4]。",
          "二次式判别式为 65，代入 5 不为零，三个根互异，故全为一阶块，最小多项式等于特征多项式。"
        ],
        "topic": "三个单根",
        "cat": "Jordan 标准形",
        "link": "3-29",
        "summary": "先按特征值分组。几何重数给出块数，最小多项式中的指数给出最大块阶数。",
        "ref": "课程复习 · Jordan 块的数量和大小",
        "sec": "解答题",
        "label": "1",
        "type": "解答",
        "page": "30",
        "pts": 15
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1+i</span><span>1−2i</span><span>0</span><span>2+3i</span><span>4</span><span>5−i</span><span>2</span><span>−1+i</span><span>5</span></span>，x=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>i</span><span>0</span><span>1</span></span>。求 A 的 1、∞ 范数和 Ax 的 1、2、∞ 范数。写出盖尔圆。",
        "a": "矩阵范数依次为 <math><mrow><mn>5</mn><mo>&#x0002B;</mo><msqrt><mrow><mn>26</mn></mrow></msqrt></mrow></math>，<math><mrow><msqrt><mrow><mn>13</mn></mrow></msqrt><mo>&#x0002B;</mo><mn>4</mn><mo>&#x0002B;</mo><msqrt><mrow><mn>26</mn></mrow></msqrt></mrow></math>。向量范数依次为 <math><mrow><msqrt><mrow><mn>2</mn></mrow></msqrt><mo>&#x0002B;</mo><msqrt><mrow><mn>5</mn></mrow></msqrt><mo>&#x0002B;</mo><msqrt><mrow><mn>29</mn></mrow></msqrt></mrow></math>，<math><mrow><mn>6</mn></mrow></math>，<math><mrow><msqrt><mrow><mn>29</mn></mrow></msqrt></mrow></math>。所有特征值落在三个行圆盘的并集中。",
        "steps": [
          "各列绝对值和为 <math><mrow><msqrt><mrow><mn>2</mn></mrow></msqrt><mo>&#x0002B;</mo><mn>2</mn><mo>&#x0002B;</mo><msqrt><mrow><mn>13</mn></mrow></msqrt></mrow></math>，<math><mrow><msqrt><mrow><mn>2</mn></mrow></msqrt><mo>&#x0002B;</mo><msqrt><mrow><mn>5</mn></mrow></msqrt><mo>&#x0002B;</mo><mn>4</mn></mrow></math>，<math><mrow><mn>5</mn><mo>&#x0002B;</mo><msqrt><mrow><mn>26</mn></mrow></msqrt></mrow></math>，各行绝对值和为 <math><mrow><msqrt><mrow><mn>2</mn></mrow></msqrt><mo>&#x0002B;</mo><msqrt><mrow><mn>5</mn></mrow></msqrt></mrow></math>，<math><mrow><msqrt><mrow><mn>13</mn></mrow></msqrt><mo>&#x0002B;</mo><mn>4</mn><mo>&#x0002B;</mo><msqrt><mrow><mn>26</mn></mrow></msqrt></mrow></math>，<math><mrow><msqrt><mrow><mn>2</mn></mrow></msqrt><mo>&#x0002B;</mo><mn>7</mn></mrow></math>，两组分别取最大值。",
          "相乘得 Ax=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>i(1+i)</span><span>5−i+i(2+3i)</span><span>5+2i</span></span>。各分量模为 <math><mrow><msqrt><mrow><mn>2</mn></mrow></msqrt></mrow></math>，<math><mrow><msqrt><mrow><mn>5</mn></mrow></msqrt></mrow></math>，<math><mrow><msqrt><mrow><mn>29</mn></mrow></msqrt></mrow></math>，依次取和、平方和开根号、最大值。",
          "行盖尔圆盘的圆心依次为 <math><mrow><mn>1</mn><mo>&#x0002B;</mo><mi>i</mi></mrow></math>，<math><mrow><mn>4</mn></mrow></math>，<math><mrow><mn>5</mn></mrow></math>，半径为 <math><mrow><msqrt><mrow><mn>5</mn></mrow></msqrt></mrow></math>，<math><mrow><msqrt><mrow><mn>13</mn></mrow></msqrt><mo>&#x0002B;</mo><msqrt><mrow><mn>26</mn></mrow></msqrt></mrow></math>，<math><mrow><msqrt><mrow><mn>2</mn></mrow></msqrt><mo>&#x0002B;</mo><mn>2</mn></mrow></math>。<figure class=\"discs\"><figcaption>行盖尔圆盘</figcaption><svg viewBox=\"0 0 610 628\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　1+1i，半径 2.236。D₂　4，半径 8.705。D₃　5，半径 3.414\"><rect width=\"610\" height=\"628\" fill=\"#fbfdfd\"/><path d=\"M63.64 17 V603\" stroke=\"#dae6eb\"/><text x=\"63.64\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−4</text><path d=\"M122.23 17 V603\" stroke=\"#dae6eb\"/><text x=\"122.23\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−2</text><path d=\"M180.82 17 V603\" stroke=\"#dae6eb\"/><text x=\"180.82\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M239.41 17 V603\" stroke=\"#dae6eb\"/><text x=\"239.41\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M298.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"298.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M356.59 17 V603\" stroke=\"#dae6eb\"/><text x=\"356.59\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M415.18 17 V603\" stroke=\"#dae6eb\"/><text x=\"415.18\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M473.77 17 V603\" stroke=\"#dae6eb\"/><text x=\"473.77\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">10</text><path d=\"M532.36 17 V603\" stroke=\"#dae6eb\"/><text x=\"532.36\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">12</text><path d=\"M32 548.36 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"554.36\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−8</text><path d=\"M32 489.77 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"495.77\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−6</text><path d=\"M32 431.18 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"437.18\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−4</text><path d=\"M32 372.59 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"378.59\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 314.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"320.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 255.41 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"261.40999999999997\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 196.82 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"202.82\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M32 138.23 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"144.23\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">6</text><path d=\"M32 79.64 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"85.64\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">8</text><path d=\"M31 314.0 H589 l-9 -4 m9 4 l-9 4 M180.82 603 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"304.0\">Re</text><text x=\"189.82\" y=\"22\">Im</text></g><circle cx=\"298.0\" cy=\"314.0\" r=\"255.0\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"298.0\" cy=\"314.0\" r=\"4\" fill=\"#365ec0\"/><text x=\"298.0\" y=\"47.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"327.29\" cy=\"314.0\" r=\"100.02\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"327.29\" cy=\"314.0\" r=\"4\" fill=\"#a44c10\"/><text x=\"327.29\" y=\"442.02\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"210.12\" cy=\"284.71\" r=\"65.51\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"210.12\" cy=\"284.71\" r=\"4\" fill=\"#006d66\"/><text x=\"210.12\" y=\"207.2\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><g class=\"eigmarks\"><path d=\"M170.62 306.33l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M307.63 327.55l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M339.15 260.82l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　1+1i，半径 2.236</span><span style=\"color:#365ec0\">D₂　4，半径 8.705</span><span style=\"color:#a44c10\">D₃　5，半径 3.414</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 −0.143+0.057i，4.534−0.667i，5.61+1.61i。这些近似值仅用于核对图形。</p></details></figure>",
          "列盖尔圆盘的圆心依次为 <math><mrow><mn>1</mn><mo>&#x0002B;</mo><mi>i</mi></mrow></math>，<math><mrow><mn>4</mn></mrow></math>，<math><mrow><mn>5</mn></mrow></math>，半径为 <math><mrow><mn>2</mn><mo>&#x0002B;</mo><msqrt><mrow><mn>13</mn></mrow></msqrt></mrow></math>，<math><mrow><msqrt><mrow><mn>2</mn></mrow></msqrt><mo>&#x0002B;</mo><msqrt><mrow><mn>5</mn></mrow></msqrt></mrow></math>，<math><mrow><msqrt><mrow><mn>26</mn></mrow></msqrt></mrow></math>。所有特征值落在三个行圆盘的并集中。<figure class=\"discs\"><figcaption>列盖尔圆盘</figcaption><svg viewBox=\"0 0 610 524\" role=\"img\" aria-label=\"复平面上的列盖尔圆盘。D₁　1+1i，半径 5.606。D₂　4，半径 3.65。D₃　5，半径 5.099\"><rect width=\"610\" height=\"524\" fill=\"#fbfdfd\"/><path d=\"M64.0 17 V499\" stroke=\"#dae6eb\"/><text x=\"64.0\" y=\"518\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−4</text><path d=\"M133.37 17 V499\" stroke=\"#dae6eb\"/><text x=\"133.37\" y=\"518\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−2</text><path d=\"M202.73 17 V499\" stroke=\"#dae6eb\"/><text x=\"202.73\" y=\"518\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M272.1 17 V499\" stroke=\"#dae6eb\"/><text x=\"272.1\" y=\"518\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M341.47 17 V499\" stroke=\"#dae6eb\"/><text x=\"341.47\" y=\"518\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M410.83 17 V499\" stroke=\"#dae6eb\"/><text x=\"410.83\" y=\"518\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M480.2 17 V499\" stroke=\"#dae6eb\"/><text x=\"480.2\" y=\"518\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M549.57 17 V499\" stroke=\"#dae6eb\"/><text x=\"549.57\" y=\"518\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">10</text><path d=\"M32 496.22 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"502.22\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−6</text><path d=\"M32 426.86 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"432.86\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−4</text><path d=\"M32 357.49 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"363.49\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 288.13 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"294.13\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 218.76 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"224.76\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 149.39 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"155.39\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M32 80.03 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"86.03\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">6</text><path d=\"M31 288.13 H589 l-9 -4 m9 4 l-9 4 M202.73 499 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"278.13\">Re</text><text x=\"211.73\" y=\"22\">Im</text></g><circle cx=\"237.42\" cy=\"253.44\" r=\"194.42\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"237.42\" cy=\"253.44\" r=\"4\" fill=\"#006d66\"/><text x=\"237.42\" y=\"47.02000000000001\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"376.15\" cy=\"288.13\" r=\"176.85\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"376.15\" cy=\"288.13\" r=\"4\" fill=\"#a44c10\"/><text x=\"376.15\" y=\"492.98\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"341.47\" cy=\"288.13\" r=\"126.6\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"341.47\" cy=\"288.13\" r=\"4\" fill=\"#365ec0\"/><text x=\"341.47\" y=\"149.53\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><g class=\"eigmarks\"><path d=\"M191.77 280.15l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M353.98 305.27l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M391.29 226.27l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　1+1i，半径 5.606</span><span style=\"color:#365ec0\">D₂　4，半径 3.65</span><span style=\"color:#a44c10\">D₃　5，半径 5.099</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 −0.143+0.057i，4.534−0.667i，5.61+1.61i。这些近似值仅用于核对图形。</p></details></figure>"
        ],
        "topic": "复矩阵范数与圆盘",
        "cat": "盖尔圆盘",
        "link": "4-14",
        "summary": "画圆盘时取对角元为圆心、同行其余元素的模之和为半径。各盘都避开原点就能判定可逆，孤立盘恰含一个根。",
        "ref": "课程复习 · 盖尔圆盘定理",
        "sec": "解答题",
        "label": "2",
        "type": "解答",
        "page": "30",
        "pts": 20
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>−1</span><span>0</span><span>0</span><span>3</span><span>−3</span></span>，b=(2,0,6)ᵀ。求 SVD、A⁺ 以及极小范数解或极小二乘解。",
        "a": "A⁺=Aᵀ/20，解 (1,−1)ᵀ。",
        "steps": [
          "A=(1,0,3)ᵀ(1,−1)，归一化为 u=(1,0,3)ᵀ/√10 和 v=(1,−1)ᵀ/√2。σ=√20，故 A=uσvᵀ。",
          "U 再补 (0,1,0)ᵀ、(3,0,−1)ᵀ/√10，V 补 (1,1)ᵀ/√2，Σ 只有首项非零。",
          "A⁺=vuᵀ/σ。A⁺b=(1,−1)ᵀ，代回恰为 b，该解垂直零空间，故为极小范数解。"
        ],
        "topic": "奇异值与最小范数",
        "cat": "奇异值分解与极分解",
        "link": "7-10",
        "summary": "对非零奇异值取倒数，再交换左右奇异向量即可得到伪逆。零奇异值仍对应零。",
        "ref": "课程复习 · 奇异值分解与极分解",
        "sec": "解答题",
        "label": "3",
        "type": "解答",
        "page": "30",
        "pts": 15,
        "more": [
          "3-6"
        ]
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0.2</span><span>0.5</span><span>0.3</span><span>0.8</span></span>。证明从 k=0 起的 Aᵏ 级数绝对收敛并求和。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>20</span><span>50</span><span>30</span><span>80</span></span>。",
        "steps": [
          "特征方程为 λ²−λ+0.01=0，根为 (1±√0.96)/2，均在 (0,1) 内。",
          "两根不同，可对角化。Aᵏ 为两个固定谱投影乘相应几何项之和，故范数级数收敛。",
          "和为 (I−A)⁻¹，行列式 0.8×0.2−0.5×0.3=0.01，代二阶逆公式即得。"
        ],
        "topic": "绝对收敛",
        "cat": "矩阵级数",
        "link": "4-18",
        "summary": "先看谱半径和标量级数的收敛域。边界上的重根还要检查 Jordan 块引入的多项式因子。",
        "ref": "课程复习 · 级数收敛与绝对收敛",
        "sec": "解答题",
        "label": "4",
        "type": "解答",
        "page": "31",
        "pts": 15
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>−1</span><span>0</span><span>6</span><span>−1</span><span>0</span><span>3</span><span>−1</span><span>−1</span><span>4</span></span>。求 sin(At)，证明可对角化，求 A、exp(A) 的谱分解和谱半径。",
        "a": "λ₀=1，λ±=1±i√2。ρ(A)=√3，ρ(exp A)=e。",
        "steps": [
          "展开得特征多项式 (λ−1)[(λ−1)²+2]，三根互异。记 N=A−I，P=I+N²/2，Q=I−P，代入三根可知 P 为 λ₀ 的投影。",
          "其余投影 <math><mrow><msub><mi>P</mi><mi>&#x000B1;</mi></msub><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>Q</mi><mi>&#x000B1;</mi><mi>N</mi><mo>&#x0002F;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>i</mi><msqrt><mrow><mn>2</mn></mrow></msqrt><mo stretchy=\"false\">&#x00029;</mo><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002F;</mo><mn>2</mn></mrow></math>。因此 A、exp(A)、sin(At) 分别把 λⱼ、exp(λⱼ)、sin(tλⱼ) 乘相应投影后求和。",
          "显式地，令 u=f(1)，v=(f(λ₊)+f(λ₋))/2，w=(f(λ₊)−f(λ₋))/(2i√2)，则 f(A)=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>v−2w</span><span>3v−3u</span><span>3u−3v+6w</span><span>−w</span><span>v−w</span><span>3w</span><span>−w</span><span>v−u−w</span><span>u+3w</span></span>。",
          "对 exp 取 (u,v,w)=(e,e cos√2,e sin√2/√2)。对正弦取 (sin t,sin t cosh(√2t),cos t sinh(√2t)/√2)。所有根实部为 1，故指数谱半径为 e。"
        ],
        "topic": "复特征值的谱分解",
        "cat": "谱分解",
        "link": "6-5",
        "summary": "可对角化时，每个不同的特征值对应一个投影。先求投影，再把特征值代入函数，投影保持不变。",
        "ref": "课程复习 · 谱分解与逆矩阵估计",
        "sec": "解答题",
        "label": "5",
        "type": "解答",
        "page": "31",
        "pts": 15
      },
      {
        "q": "给定正实数 pⱼ，证明 <math><mrow><msup><mrow><mo stretchy=\"true\" fence=\"true\" form=\"prefix\">&#x00028;</mo><msubsup><mo>&#x02211;</mo><mrow><mi>j</mi><mo>&#x0003D;</mo><mn>1</mn></mrow><mi>n</mi></msubsup><msub><mi>p</mi><mi>j</mi></msub><mo>&#x0007C;</mo><msub><mi>x</mi><mi>j</mi></msub><msup><mo>&#x0007C;</mo><mn>2</mn></msup><mo stretchy=\"true\" fence=\"true\" form=\"postfix\">&#x00029;</mo></mrow><mrow><mn>1</mn><mo>&#x0002F;</mo><mn>2</mn></mrow></msup></mrow></math> 是实向量范数。",
        "a": "这是可逆对角变换后的欧氏长度。",
        "steps": [
          "取 D=diag(√p₁,…,√pₙ)，题中表达式为 ‖Dx‖₂。D 可逆，故非负且仅 x=0 时为零。",
          "D(cx)=cDx 给出绝对齐次性。D(x+y)=Dx+Dy，应用欧氏范数三角不等式即可。"
        ],
        "topic": "加权二范数",
        "cat": "范数",
        "link": "4-3",
        "summary": "先分清向量与矩阵的范数。向量二范数是模平方和的平方根，矩阵谱范数是最大奇异值。",
        "ref": "课程复习 · 向量 p 范数",
        "sec": "解答题",
        "label": "6",
        "type": "解答",
        "page": "31",
        "pts": 15
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "10a",
    "title": "2010.01.14 · A 卷",
    "note": "选做与附加题全部保留。大题内未单列的分数按练习分配。 汇编第 22–29 页。",
    "src": "北航矩阵论历年真题汇编 2004–2026",
    "items": [
      {
        "q": "求 exp(−tr A)det(exp A) 和 (exp A)⁺exp(−A)−exp(−A)(exp A)⁻¹。",
        "a": "1，零矩阵。",
        "steps": [
          "指数的行列式是迹的指数，两因子抵消。",
          "exp A 可逆，故其伪逆就是逆，两项均为 exp(−2A)。"
        ],
        "topic": "指数恒等式",
        "cat": "矩阵指数",
        "link": "4-20",
        "summary": "矩阵指数的常数项是 I。可交换的矩阵之和可以拆成指数的乘积，幂零部分的级数会截断。",
        "ref": "课程复习 · 矩阵函数",
        "sec": "填空题",
        "label": "1",
        "type": "填空",
        "page": "23",
        "pts": 3
      },
      {
        "q": "A²−3A+2I=0，写一个无重根零化多项式。",
        "a": "(x−1)(x−2)。",
        "steps": [
          "把矩阵等式换成标量多项式 x²−3x+2。",
          "分解为两个不同的一次因式，代入 A 即零。"
        ],
        "topic": "零化式",
        "cat": "最小多项式",
        "link": "3-15",
        "summary": "任一零化多项式都被最小多项式整除。最小多项式能分裂为互异的一次因式时，矩阵可对角化。",
        "ref": "课程复习 · 最小多项式",
        "sec": "填空题",
        "label": "2",
        "type": "填空",
        "page": "23",
        "pts": 3
      },
      {
        "q": "A=A²=Aᴴ，求 A⁺。",
        "a": "A。",
        "steps": [
          "取 X=A，有 AXA=XAX=A³=A。",
          "AX=XA=A 自伴，满足全部四条 Penrose 方程。"
        ],
        "topic": "自伴投影",
        "cat": "广义逆",
        "link": "3-6",
        "summary": "用 AXA=A、XAX=X 及 AX、XA 均自伴来验证伪逆。只有满秩条件合适时才能直接使用单侧逆公式。",
        "ref": "课程复习 · 伪逆的简化",
        "sec": "填空题",
        "label": "3",
        "type": "填空",
        "page": "23",
        "pts": 3
      },
      {
        "q": "三阶 A≠−I，A²+2A+I=0，求 Jordan 形。",
        "a": "diag(J₂(−1),−1)。",
        "steps": [
          "N=A+I 非零且平方为零，最大块阶数恰为 2。",
          "三阶只能分成 2+1，特征值均为 −1。"
        ],
        "topic": "二阶块",
        "cat": "Jordan 标准形",
        "link": "3-29",
        "summary": "先按特征值分组。几何重数给出块数，最小多项式中的指数给出最大块阶数。",
        "ref": "课程复习 · Jordan 块的数量和大小",
        "sec": "填空题",
        "label": "4",
        "type": "填空",
        "page": "23",
        "pts": 3
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3</span><span>1</span><span>0</span><span>3</span></span>，B=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>a</span><span>1</span><span>0</span><span>b</span></span>。求 A⊗B 的特征根与迹。",
        "a": "3a、3b 各两次，迹 6a+6b。",
        "steps": [
          "直积为块上三角阵，对角块均为 3B。",
          "读取两个块的对角元并求和即可。"
        ],
        "topic": "直积的谱",
        "cat": "Kronecker 积",
        "link": "2-10",
        "summary": "Kronecker 积 A⊗B 是以 aᵢⱼB 为块的矩阵。两个方阵直积的特征值是两组特征值的所有两两乘积。",
        "ref": "课程复习 · 相似不变量与乘积",
        "sec": "填空题",
        "label": "5",
        "type": "填空",
        "page": "23",
        "pts": 3
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2/5</span><span>1/5</span><span>1/5</span><span>1/4</span><span>2/4</span><span>1/4</span><span>1/3</span><span>1/3</span><span>1/3</span></span>，x=(i,i,i)ᵀ。求谱半径范围、‖Ax‖₁ 及 ‖A‖∞。",
        "a": "4/5&lt;ρ(A)&lt;1，14/5，1。",
        "steps": [
          "行和为 4/5、1、1。矩阵严格正且行和不全相等，谱半径严格介于最小和最大行和之间。",
          "Ax 是行和向量乘 i，故取模相加为 14/5，最大行和为 1。"
        ],
        "topic": "非负矩阵",
        "cat": "谱半径",
        "link": "4-12",
        "summary": "谱半径是特征值模的最大值。估计时可以用矩阵范数作上界，计算时要先取模再比较。",
        "ref": "课程复习 · 谱半径",
        "sec": "填空题",
        "label": "6",
        "type": "填空",
        "page": "23",
        "pts": 3
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>−1</span><span>1</span><span>0</span></span>，求 exp(tA)、exp(πA)。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>cos t</span><span>−sin t</span><span>sin t</span><span>cos t</span></span>，−I。",
        "steps": [
          "A²=−I，展开级数按偶次、奇次分组得 I cos t+A sin t。",
          "取 t=π，正弦为零，余弦为 −1。"
        ],
        "topic": "旋转",
        "cat": "矩阵指数",
        "link": "4-20",
        "summary": "矩阵指数的常数项是 I。可交换的矩阵之和可以拆成指数的乘积，幂零部分的级数会截断。",
        "ref": "课程复习 · 矩阵函数",
        "sec": "填空题",
        "label": "7",
        "type": "填空",
        "page": "23",
        "pts": 3
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>−1</span><span>−1</span><span>1</span></span>，求 Ax=(1,1)ᵀ 的最佳极小二乘解及 A⁺。",
        "a": "零向量，A⁺=A/4。",
        "steps": [
          "A=uuᵀ，u=(1,−1)ᵀ，唯一非零特征值为 2，投影为 A/2。",
          "伪逆为该投影乘 1/2。右端与 u 垂直，故伪逆乘右端为零。"
        ],
        "topic": "最小二乘",
        "cat": "最小二乘",
        "link": "6-9",
        "summary": "最小二乘解使残差垂直于列空间。其中垂直于零空间的那个解范数最小。",
        "ref": "课程复习 · 满秩分解与广义逆",
        "sec": "填空题",
        "label": "8",
        "type": "填空",
        "page": "23",
        "pts": 3
      },
      {
        "q": "若 A 的各列都能用 B 的列线性表示，存在 P 使 BP 等于什么？",
        "a": "A。",
        "steps": [
          "逐列表示 aⱼ=Bpⱼ。",
          "把坐标列 pⱼ 顺序拼成 P 即得 BP=A。"
        ],
        "topic": "列空间包含",
        "cat": "基本子空间",
        "link": "7-5",
        "summary": "矩阵乘积的每一列都是左因子各列的线性组合。",
        "ref": "课程复习 · 四个基本子空间",
        "sec": "填空题",
        "label": "9",
        "type": "填空",
        "page": "23",
        "pts": 3
      },
      {
        "q": "谱半径 ρ(A) 与矩阵范数的关系是什么？",
        "a": "ρ(A)≤‖A‖。",
        "steps": [
          "取特征向量 x，把它作为矩阵 X 第一列，其余列为零。",
          "由 AX=λX 得 ∣λ∣‖X‖≤‖A‖‖X‖，约去正数后取最大值。"
        ],
        "topic": "谱半径界",
        "cat": "谱半径",
        "link": "4-12",
        "summary": "谱半径是特征值模的最大值。估计时可以用矩阵范数作上界，计算时要先取模再比较。",
        "ref": "课程复习 · 谱半径",
        "sec": "填空题",
        "label": "10",
        "type": "填空",
        "page": "23",
        "pts": 3
      },
      {
        "q": "正整数 k 下，比较 ρ(Aᵏ)、ρ(A)ᵏ、‖Aᵏ‖ 和 ‖A‖ᵏ。",
        "a": "ρ(Aᵏ)=ρ(A)ᵏ≤‖Aᵏ‖≤‖A‖ᵏ。",
        "steps": [
          "幂的特征值为原特征值的 k 次幂。",
          "再用谱半径上界和范数次乘性。"
        ],
        "topic": "矩阵幂估计",
        "cat": "谱半径",
        "link": "4-12",
        "summary": "谱半径是特征值模的最大值。估计时可以用矩阵范数作上界，计算时要先取模再比较。",
        "ref": "课程复习 · 谱半径",
        "sec": "填空题",
        "label": "11",
        "type": "填空",
        "page": "23",
        "pts": 3
      },
      {
        "q": "求 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>1</span><span>1</span><span>1</span><span>2</span><span>1</span><span>2</span><span>3</span></span> 的满秩分解。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>1</span><span>1</span><span>1</span><span>2</span></span><span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>1</span><span>0</span><span>1</span><span>1</span></span>。",
        "steps": [
          "前两列线性无关，第三列为其和，故秩为 2。",
          "原前两列构成左因子，右因子写三列坐标。"
        ],
        "topic": "选取主元列",
        "cat": "满秩分解",
        "link": "3-5",
        "summary": "用行最简形找主元位置，左因子取原矩阵对应列，右因子取行最简形的非零行。",
        "ref": "课程复习 · 满秩分解",
        "sec": "填空题",
        "label": "12",
        "type": "填空",
        "page": "23",
        "pts": 3
      },
      {
        "q": "基 ε₁,ε₂,ε₃ 满足 Aε₁=ε₂，Aε₂=ε₃，Aε₃=2ε₂−ε₃。求 A 在此基下的矩阵。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>0</span><span>0</span><span>1</span><span>0</span><span>2</span><span>0</span><span>1</span><span>−1</span></span>。",
        "steps": [
          "三个像的坐标依次为 (0,1,0)ᵀ、(0,0,1)ᵀ、(0,2,−1)ᵀ。",
          "按列排入，满足 AE=EB。"
        ],
        "topic": "基下矩阵",
        "cat": "换基与相似",
        "link": "2-8",
        "summary": "过渡矩阵的第 j 列是第 j 个新基向量在旧基下的坐标。先统一坐标系，再比较映射前后的矩阵。",
        "ref": "课程复习 · 换基与相似",
        "sec": "填空题",
        "label": "13",
        "type": "填空",
        "page": "23",
        "pts": 3
      },
      {
        "q": "列满秩 A=QR，QᴴQ=I。验证 X=R⁻¹Qᴴ 满足伪逆条件。",
        "a": "A⁺=R⁻¹Qᴴ。",
        "steps": [
          "AX=QQᴴ，XA=I，均自伴。",
          "AXA=A(XA)=A，XAX=(XA)X=X。四条均成立。"
        ],
        "topic": "QR 求伪逆",
        "cat": "QR 分解",
        "link": "3-10",
        "summary": "按列扣除在前面单位向量上的正交投影，再把剩余向量单位化。投影系数和余向量长度构成 R。",
        "ref": "课程复习 · QR 分解",
        "sec": "解答题",
        "label": "2(1)",
        "type": "解答",
        "page": "24",
        "pts": 4
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>1</span><span>0</span></span>，求 A²、A³、exp(tA) 及其伪逆。",
        "a": "A² 仅左下角为 1，A³=0。指数为 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>t</span><span>1</span><span>0</span><span>t²/2</span><span>t</span><span>1</span></span>，伪逆为 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>−t</span><span>1</span><span>0</span><span>t²/2</span><span>−t</span><span>1</span></span>。",
        "steps": [
          "A 使标准基下移一位，三次后为零。",
          "指数截断为 I+tA+t²A²/2，逆将 t 改为 −t。"
        ],
        "topic": "幂零阵级数",
        "cat": "矩阵指数",
        "link": "4-20",
        "summary": "矩阵指数的常数项是 I。可交换的矩阵之和可以拆成指数的乘积，幂零部分的级数会截断。",
        "ref": "课程复习 · 矩阵函数",
        "sec": "解答题",
        "label": "2(2)",
        "type": "解答",
        "page": "24",
        "pts": 4
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0.5</span><span>0.5</span><span>0</span><span>0.5</span></span>。求 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>I</mi><mo>&#x02212;</mo><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo><mo stretchy=\"false\">&#x00028;</mo><msubsup><mo>&#x02211;</mo><mrow><mi>k</mi><mo>&#x0003D;</mo><mn>0</mn></mrow><mo>&#x0221E;</mo></msubsup><msup><mi>A</mi><mi>k</mi></msup><msup><mo stretchy=\"false\">&#x00029;</mo><mn>2</mn></msup></mrow></math>。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>2</span><span>0</span><span>2</span></span>。",
        "steps": [
          "谱半径为 0.5，级数和为 (I−A)⁻¹。",
          "约掉一个因子留下 (I−A)⁻¹，代二阶逆公式。"
        ],
        "topic": "几何和",
        "cat": "矩阵级数",
        "link": "4-18",
        "summary": "先看谱半径和标量级数的收敛域。边界上的重根还要检查 Jordan 块引入的多项式因子。",
        "ref": "课程复习 · 级数收敛与绝对收敛",
        "sec": "解答题",
        "label": "2(3)",
        "type": "解答",
        "page": "24",
        "pts": 4
      },
      {
        "q": "八阶 A，N=A−2I 的秩为 4，N² 秩为 1，N³=0，求 Jordan 形。",
        "a": "diag(J₃(2),J₂(2),J₂(2),2)。",
        "steps": [
          "秩序列 8,4,1,0 的相邻差 4,3,1 分别为至少一、二、三阶的块数。",
          "再作差得一阶 1 块、二阶 2 块、三阶 1 块，总阶数 8。"
        ],
        "topic": "幂秩差",
        "cat": "Jordan 标准形",
        "link": "3-29",
        "summary": "先按特征值分组。几何重数给出块数，最小多项式中的指数给出最大块阶数。",
        "ref": "课程复习 · Jordan 块的数量和大小",
        "sec": "解答题",
        "label": "2(4)",
        "type": "解答",
        "page": "24",
        "pts": 4
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>18</span><span>1</span><span>2</span><span>1</span><span>9</span><span>1</span><span>1</span><span>i</span><span>9i</span></span>。画盖尔圆并说明有三个互异特征根。",
        "a": "三个圆盘均孤立，故有三个单根。",
        "steps": [
          "圆心 18、9、9i，半径 3、2、2。<figure class=\"discs\"><figcaption>行盖尔圆盘</figcaption><svg viewBox=\"0 0 610 428\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　18，半径 3。D₂　9，半径 2。D₃　9i，半径 2\"><rect width=\"610\" height=\"428\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V403\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"422\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−2</text><path d=\"M87.35 17 V403\" stroke=\"#dae6eb\"/><text x=\"87.35\" y=\"422\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M131.7 17 V403\" stroke=\"#dae6eb\"/><text x=\"131.7\" y=\"422\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M176.04 17 V403\" stroke=\"#dae6eb\"/><text x=\"176.04\" y=\"422\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M220.39 17 V403\" stroke=\"#dae6eb\"/><text x=\"220.39\" y=\"422\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M264.74 17 V403\" stroke=\"#dae6eb\"/><text x=\"264.74\" y=\"422\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M309.09 17 V403\" stroke=\"#dae6eb\"/><text x=\"309.09\" y=\"422\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">10</text><path d=\"M353.43 17 V403\" stroke=\"#dae6eb\"/><text x=\"353.43\" y=\"422\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">12</text><path d=\"M397.78 17 V403\" stroke=\"#dae6eb\"/><text x=\"397.78\" y=\"422\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">14</text><path d=\"M442.13 17 V403\" stroke=\"#dae6eb\"/><text x=\"442.13\" y=\"422\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">16</text><path d=\"M486.48 17 V403\" stroke=\"#dae6eb\"/><text x=\"486.48\" y=\"422\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">18</text><path d=\"M530.83 17 V403\" stroke=\"#dae6eb\"/><text x=\"530.83\" y=\"422\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">20</text><path d=\"M32 391.39 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"397.39\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−4</text><path d=\"M32 347.04 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"353.04\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 302.7 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"308.7\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 258.35 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"264.35\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 214.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"220.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M32 169.65 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"175.65\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">6</text><path d=\"M32 125.3 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"131.3\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">8</text><path d=\"M32 80.96 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"86.96\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">10</text><path d=\"M32 36.61 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"42.61\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">12</text><path d=\"M31 302.7 H589 l-9 -4 m9 4 l-9 4 M87.35 403 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"292.7\">Re</text><text x=\"96.35\" y=\"22\">Im</text></g><circle cx=\"486.48\" cy=\"302.7\" r=\"66.52\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"486.48\" cy=\"302.7\" r=\"4\" fill=\"#006d66\"/><text x=\"486.48\" y=\"224.18\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"286.91\" cy=\"302.7\" r=\"44.35\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"286.91\" cy=\"302.7\" r=\"4\" fill=\"#365ec0\"/><text x=\"286.91\" y=\"246.34999999999997\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"87.35\" cy=\"103.13\" r=\"44.35\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"87.35\" cy=\"103.13\" r=\"4\" fill=\"#a44c10\"/><text x=\"87.35\" y=\"46.779999999999994\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><g class=\"eigmarks\"><path d=\"M80.47 99.22l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M277.43 295.84l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M484.84 295.46l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　18，半径 3</span><span style=\"color:#365ec0\">D₂　9，半径 2</span><span style=\"color:#a44c10\">D₃　9i，半径 2</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 −0.04+8.906i，8.843+0.038i，18.197+0.056i。这些近似值仅用于核对图形。</p></details></figure>",
          "圆心距 9、9√5、9√2 分别大于半径和 5、5、4。由隔离定理，每盘按代数重数计恰有一个特征值。"
        ],
        "topic": "孤立圆盘",
        "cat": "盖尔圆盘",
        "link": "4-14",
        "summary": "画圆盘时取对角元为圆心、同行其余元素的模之和为半径。各盘都避开原点就能判定可逆，孤立盘恰含一个根。",
        "ref": "课程复习 · 盖尔圆盘定理",
        "sec": "解答题",
        "label": "2(5)",
        "type": "解答",
        "page": "25",
        "pts": 4
      },
      {
        "q": "写出正规阵的酉对角化。若二阶正规阵的谱为 1、i 且 Ax=x，x=(i,1)ᵀ，求酉矩阵 Q 和分解。",
        "a": "Q=<math><mrow><mfrac><mrow><mn>1</mn></mrow><mrow><msqrt><mrow><mn>2</mn></mrow></msqrt></mrow></mfrac></mrow></math><span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>i</span><span>1</span><span>1</span><span>i</span></span>，A=Q diag(1,i)Qᴴ。",
        "steps": [
          "正规阵可写为 U diag(λⱼ)Uᴴ。将 x 除以 √2 作首列。",
          "与首列正交的单位向量 (1,i)ᵀ/√2 张成另一特征空间，故可作次列。"
        ],
        "topic": "正规阵的酉分解",
        "cat": "正规矩阵",
        "link": "3-18",
        "summary": "正规性要求矩阵与其共轭转置可交换。在复数域上，这等价于可酉相似对角化。",
        "ref": "课程复习 · 正规矩阵谱定理",
        "sec": "解答题",
        "label": "3",
        "type": "解答",
        "page": "25",
        "pts": 6
      },
      {
        "q": "固定非零 α，令向量长度为 ‖xαᴴ‖，证明 ‖Ax‖≤‖A‖‖x‖。",
        "a": "由矩阵范数次乘性成立。",
        "steps": [
          "按定义左边为 ‖(Ax)αᴴ‖=‖A(xαᴴ)‖。",
          "由次乘性至多为 ‖A‖‖xαᴴ‖，换回定义。"
        ],
        "topic": "相容性",
        "cat": "范数相容性",
        "link": "4-8",
        "summary": "相容性要求矩阵作用后向量的长度至多为矩阵范数乘原长度。矩阵范数的次乘性则用于估计矩阵乘积。",
        "ref": "课程复习 · 相容性与向量范数",
        "sec": "解答题",
        "label": "4(1)",
        "type": "解答",
        "page": "25",
        "pts": 3
      },
      {
        "q": "Ax=λx，x 非零，B=(x,0,…,0)。证明 AB=λB 并推导范数不等式。",
        "a": "∣λ∣‖B‖≤‖A‖‖B‖，故 ρ(A)≤‖A‖。",
        "steps": [
          "逐列左乘，首列变成 λx，其他列仍为零，故 AB=λB。",
          "取范数应用次乘性，约去正数 ‖B‖，取所有特征值模的最大值。"
        ],
        "topic": "特征值界",
        "cat": "谱半径",
        "link": "4-12",
        "summary": "谱半径是特征值模的最大值。估计时可以用矩阵范数作上界，计算时要先取模再比较。",
        "ref": "课程复习 · 谱半径",
        "sec": "解答题",
        "label": "4(2)",
        "type": "解答",
        "page": "26",
        "pts": 3
      },
      {
        "q": "证明 ‖I‖≥1。若 A 可逆，证明 ‖A⁻¹‖≥1/‖A‖。",
        "a": "两式成立。",
        "steps": [
          "‖I‖=‖I²‖≤‖I‖²，因 ‖I‖&gt;0 可约去。",
          "于是 1≤‖AA⁻¹‖≤‖A‖‖A⁻¹‖，两边除以 ‖A‖。"
        ],
        "topic": "逆的下界",
        "cat": "范数相容性",
        "link": "4-8",
        "summary": "相容性要求矩阵作用后向量的长度至多为矩阵范数乘原长度。矩阵范数的次乘性则用于估计矩阵乘积。",
        "ref": "课程复习 · 相容性与向量范数",
        "sec": "解答题",
        "label": "4(3)",
        "type": "解答",
        "page": "26",
        "pts": 3
      },
      {
        "q": "A 正规，证明 Aᴴ 的全部特征根是 A 的特征根的共轭。",
        "a": "重数也保持不变。",
        "steps": [
          "写 A=U diag(λⱼ)Uᴴ。",
          "取共轭转置后两侧酉因子不变，对角元逐一共轭，即证。"
        ],
        "topic": "共轭谱",
        "cat": "正规矩阵",
        "link": "3-18",
        "summary": "正规性要求矩阵与其共轭转置可交换。在复数域上，这等价于可酉相似对角化。",
        "ref": "课程复习 · 正规矩阵谱定理",
        "sec": "解答题",
        "label": "4(4)",
        "type": "解答",
        "page": "26",
        "pts": 3
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>1</span><span>1</span><span>−1</span><span>0</span><span>0</span><span>−2</span><span>−2</span><span>2</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>1</span><span>−1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>1</span></span>，b=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>2</span><span>1</span><span>0</span><span>1</span></span>。求满秩分解和 A⁺。判断 Ax=b 是否相容，并求极小范数解或极小最小二乘解。",
        "a": "F=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>−2</span><span>0</span><span>0</span><span>0</span><span>1</span><span>−1</span><span>0</span><span>0</span><span>1</span></span>，G=<span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>1</span><span>1</span><span>−1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>1</span></span>，A⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1/15</span><span>−2/15</span><span>0</span><span>0</span><span>1/15</span><span>−2/15</span><span>0</span><span>0</span><span>−1/15</span><span>2/15</span><span>0</span><span>0</span><span>0</span><span>0</span><span>1</span><span>1</span><span>0</span><span>0</span><span>0</span><span>1</span></span>。不相容，极小最小二乘解为 <span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>0</span><span>0</span><span>0</span><span>1</span><span>1</span></span>。",
        "steps": [
          "对 A 行化简得 <span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>1</span><span>1</span><span>−1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>，主元列为第 1、4、5 列。取原矩阵这些列为 F，取最简形非零行为 G。",
          "F=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>−2</span><span>0</span><span>0</span><span>0</span><span>1</span><span>−1</span><span>0</span><span>0</span><span>1</span></span>，G=<span class=\"pmat\" style=\"grid-template-columns:repeat(5,auto)\"><span>1</span><span>1</span><span>−1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>1</span></span>。G 的每列是原列关于 F 的坐标，故 FG=A，两个因子均满秩。",
          "计算 FᵀF=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>5</span><span>0</span><span>0</span><span>0</span><span>1</span><span>−1</span><span>0</span><span>−1</span><span>2</span></span>，GGᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>3</span><span>0</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>1</span></span>。",
          "分别求逆得 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1/5</span><span>0</span><span>0</span><span>0</span><span>2</span><span>1</span><span>0</span><span>1</span><span>1</span></span> 和 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1/3</span><span>0</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>1</span></span>。按逆序相乘 A⁺=Gᵀ(GGᵀ)⁻¹(FᵀF)⁻¹Fᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1/15</span><span>−2/15</span><span>0</span><span>0</span><span>1/15</span><span>−2/15</span><span>0</span><span>0</span><span>−1/15</span><span>2/15</span><span>0</span><span>0</span><span>0</span><span>0</span><span>1</span><span>1</span><span>0</span><span>0</span><span>0</span><span>1</span></span>。",
          "计算 x₀=A⁺b=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>0</span><span>0</span><span>0</span><span>1</span><span>1</span></span>，代回 Ax₀=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>0</span><span>0</span><span>0</span><span>1</span></span>≠b。故方程组不相容，极小最小二乘解为 x₀。",
          "这是因为 Aᵀ(Ax₀−b)=0，且 x₀ 属于 Aᵀ 的列空间，与任意齐次解垂直，加上非零齐次解只会增大长度。"
        ],
        "topic": "分块求解",
        "cat": "满秩分解与广义逆",
        "link": "6-9",
        "summary": "用列满秩和行满秩因子分别计算伪逆，再逆序相乘。将 A⁺b 代回原方程可区分相容与不相容。",
        "ref": "课程复习 · 满秩分解与广义逆",
        "sec": "解答题",
        "label": "5(1)",
        "type": "解答",
        "page": "26",
        "pts": 6,
        "more": [
          "3-5"
        ]
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>1</span><span>1</span><span>2</span><span>−1</span></span>，求短奇异值分解及完整分解。",
        "a": "V=I₂，简化分解为 (u₁,u₂)diag(√6,√3)Vᵀ。",
        "steps": [
          "AᵀA=diag(6,3)，两列归一化得 u₁=(1,1,2)ᵀ/√6，u₂=(1,1,−1)ᵀ/√3。",
          "加 u₃=(1,−1,0)ᵀ/√2 作 U 的末列，Σ 补零行，得完整分解。"
        ],
        "topic": "长短 SVD",
        "cat": "奇异值分解",
        "link": "7-10",
        "summary": "先求 Gram 矩阵的特征值并取非负平方根。左右奇异向量必须和相同的奇异值配对。",
        "ref": "课程复习 · 奇异值分解与极分解",
        "sec": "解答题",
        "label": "5(2)",
        "type": "解答",
        "page": "27",
        "pts": 5
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>1</span><span>0</span><span>0</span><span>2</span><span>0</span><span>0</span><span>1</span><span>2</span></span>，B=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span></span>。求 A 极小式、exp(tA) 及 ρ(A⊗exp B)。",
        "a": "(λ−2)²，exp(2t)<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>t</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>t</span><span>1</span></span>，2e。",
        "steps": [
          "A−2I 非零而平方为零，故最小多项式为二次，指数保留两项。",
          "A 全部根为 2，exp B 的根为 e 和 1。直积特征值两两相乘，最大模 2e。"
        ],
        "topic": "最小式与指数",
        "cat": "矩阵指数",
        "link": "4-20",
        "summary": "矩阵指数的常数项是 I。可交换的矩阵之和可以拆成指数的乘积，幂零部分的级数会截断。",
        "ref": "课程复习 · 矩阵函数",
        "sec": "解答题",
        "label": "6",
        "type": "解答",
        "page": "27",
        "pts": 8
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span></span>，求特征值为正且 B²=A 的 B。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1/2</span><span>−1/8</span><span>0</span><span>1</span><span>1/2</span><span>0</span><span>0</span><span>1</span></span>。",
        "steps": [
          "令 N=A−I，N³=0，设 B=I+aN+bN²。",
          "平方比较得 2a=1、a²+2b=0，故 a=1/2，b=−1/8。B 的对角元均为 1。"
        ],
        "topic": "主平方根",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "先找最小多项式。若某根在其中重数为 s，插值时要匹配函数值和前 s−1 阶导数。",
        "ref": "课程复习 · 矩阵函数与插值",
        "sec": "解答题",
        "label": "7",
        "type": "解答",
        "page": "28",
        "pts": 7
      },
      {
        "q": "证明 X=exp(tA)C exp(tB) 是 X′=AX+XB，X(0)=C 的唯一解。",
        "a": "解为给定乘积。",
        "steps": [
          "对任一解令 Y=exp(−tA)X exp(−tB)。",
          "乘积求导得 Y′=exp(−tA)(X′−AX−XB)exp(−tB)=0。故 Y 恒为 C，左右乘回指数得唯一解，代入满足初值。"
        ],
        "topic": "矩阵微分方程",
        "cat": "微分方程",
        "link": "6-10",
        "summary": "先计算齐次系统的矩阵指数。非齐次项需要先乘传播矩阵，再从初始时刻积分到 t。",
        "ref": "课程复习 · 正交化与常系数系统",
        "sec": "解答题",
        "label": "附1",
        "type": "解答",
        "page": "28",
        "pts": 4,
        "more": [
          "4-26"
        ]
      },
      {
        "q": "ε 为三维单位复向量，A=εεᴴ，B=I−2A。求 A 的奇异值、伪逆和最小式，证明 A²=A。求 B 谱与谱半径，证明 B²=I 并求谱投影。",
        "a": "A 奇异值 1,0,0，A⁺=A，最小式 λ(λ−1)。B 谱为 −1,1,1，ρ=1。",
        "steps": [
          "εᴴε=1 推出 A²=A，A 自伴且秩一，所以沿 ε 为 1，正交补为 0，取伪逆不变。",
          "B²=I−4A+4A²=I。沿 ε 为 −1，正交补为 1，对应投影为 A 和 I−A，故 f(B)=f(−1)A+f(1)(I−A)。"
        ],
        "topic": "反射的谱",
        "cat": "Householder 反射",
        "link": "2-14",
        "summary": "本题考查反射的谱。下方列出相关定义和判据。",
        "ref": "课程复习 · Householder 反射",
        "sec": "解答题",
        "label": "附2",
        "type": "解答",
        "page": "29",
        "pts": 4
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "11a",
    "title": "2011.01.10 · A 卷",
    "note": "原卷填空任选 35 空，附加题二选一。练习版保留全部，分值按练习分配。第五题原印维数有误。 汇编第 37–42 页。",
    "src": "北航矩阵论历年真题汇编 2004–2026",
    "items": [
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>−1</span><span>3</span></span>，求 (A−2I)² 和 Jordan 形。",
        "a": "0，J₂(2)。",
        "steps": [
          "A−2I 两行均为 (−1,1)，非零且平方为零，故最小式 (λ−2)²，只能有一个二阶块。"
        ],
        "topic": "二阶块",
        "cat": "Jordan 标准形",
        "link": "3-29",
        "summary": "先按特征值分组。几何重数给出块数，最小多项式中的指数给出最大块阶数。",
        "ref": "课程复习 · Jordan 块的数量和大小",
        "sec": "填空题",
        "label": "1",
        "type": "填空",
        "page": "38",
        "pts": 2
      },
      {
        "q": "三阶 A≠2I 且 A²−4A+4I=0，求 Jordan 形。",
        "a": "diag(J₂(2),2)。",
        "steps": [
          "A−2I 的幂零指数恰为 2。最大块二阶，余下一阶。"
        ],
        "topic": "幂零部分",
        "cat": "Jordan 标准形",
        "link": "3-29",
        "summary": "先按特征值分组。几何重数给出块数，最小多项式中的指数给出最大块阶数。",
        "ref": "课程复习 · Jordan 块的数量和大小",
        "sec": "填空题",
        "label": "2",
        "type": "填空",
        "page": "38",
        "pts": 1
      },
      {
        "q": "求 ‖I‖₁、‖I‖∞、cos(0ₙₓₙ)。",
        "a": "1，1，I。",
        "steps": [
          "各行各列绝对值之和均为 1。余弦级数仅常数项 I 保留。"
        ],
        "topic": "单位阵与余弦",
        "cat": "范数",
        "link": "4-10",
        "summary": "先分清向量与矩阵的范数。向量二范数是模平方和的平方根，矩阵谱范数是最大奇异值。",
        "ref": "课程复习 · 列和、行和与谱范数",
        "sec": "填空题",
        "label": "3",
        "type": "填空",
        "page": "38",
        "pts": 2
      },
      {
        "q": "Hermite 阵的特征根为何类数？反 Hermite 阵的特征根呢？",
        "a": "实数。纯虚数或零。",
        "steps": [
          "由 Ax=λx 得 λ=xᴴAx/(xᴴx)。分子取共轭后分别等于自身或自身的负数，故得结论。"
        ],
        "topic": "自伴与反自伴",
        "cat": "正定性与三角分解",
        "link": "1-9",
        "summary": "自伴矩阵与其共轭转置相等。要证矩阵为零，可证它的所有元素模平方和为零。",
        "ref": "课程复习 · Hermite 二次型",
        "sec": "填空题",
        "label": "4",
        "type": "填空",
        "page": "38",
        "pts": 2
      },
      {
        "q": "求 r(A⊗B)−r(A)r(B)、(A⊗B)⁺−A⁺⊗B⁺、(A⊗B)ᵀ−Aᵀ⊗Bᵀ、(A⊗B)ᴴ−Aᴴ⊗Bᴴ。",
        "a": "第一项为 0，后三项均为零矩阵。",
        "steps": [
          "对两个因子作 SVD，非零奇异值两两相乘，得到秩相乘、伪逆逐因子取。转置及共轭转置按分块定义直接得到。"
        ],
        "topic": "直积性质",
        "cat": "Kronecker 积",
        "link": "2-10",
        "summary": "Kronecker 积 A⊗B 是以 aᵢⱼB 为块的矩阵。两个方阵直积的特征值是两组特征值的所有两两乘积。",
        "ref": "课程复习 · 相似不变量与乘积",
        "sec": "填空题",
        "label": "5",
        "type": "填空",
        "page": "38",
        "pts": 4
      },
      {
        "q": "A²+3A+2I=0，A 一定相似于什么矩阵？",
        "a": "对角元取自 −1、−2 的对角阵。",
        "steps": [
          "零化多项式为 (λ+1)(λ+2)，无重根，因此可对角化，两根无需都出现。"
        ],
        "topic": "无重根",
        "cat": "最小多项式",
        "link": "3-15",
        "summary": "任一零化多项式都被最小多项式整除。最小多项式能分裂为互异的一次因式时，矩阵可对角化。",
        "ref": "课程复习 · 最小多项式",
        "sec": "填空题",
        "label": "6",
        "type": "填空",
        "page": "38",
        "pts": 1
      },
      {
        "q": "求 exp(tA)、exp(−tA)、sin(At) 对 t 的导数。",
        "a": "A exp(tA)，−A exp(−tA)，A cos(At)。",
        "steps": [
          "对幂级数逐项求导，tᵏAᵏ 的导数为 k tᵏ⁻¹Aᵏ，提取 A 后重排即得。"
        ],
        "topic": "矩阵函数求导",
        "cat": "函数矩阵的微积分",
        "link": "7-15",
        "summary": "矩阵函数对标量 t 求导可以逐项进行。已知指数或正弦矩阵时，在零点求导即可读出生成矩阵。",
        "ref": "课程复习 · 函数矩阵的微积分",
        "sec": "填空题",
        "label": "7",
        "type": "填空",
        "page": "38",
        "pts": 3
      },
      {
        "q": "求 (A⁺A)²、diag(A,B)⁺、<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>A</span><span>0</span></span>⁺−(A⁺,0)。",
        "a": "A⁺A，diag(A⁺,B⁺)，0。",
        "steps": [
          "用 A⁺AA⁺=A⁺ 得第一式。直和各块分别取伪逆满足四个定义式，竖向补零对应伪逆横向补零。"
        ],
        "topic": "伪逆投影",
        "cat": "广义逆",
        "link": "3-6",
        "summary": "用 AXA=A、XAX=X 及 AX、XA 均自伴来验证伪逆。只有满秩条件合适时才能直接使用单侧逆公式。",
        "ref": "课程复习 · 伪逆的简化",
        "sec": "填空题",
        "label": "8",
        "type": "填空",
        "page": "38",
        "pts": 3
      },
      {
        "q": "A 各列正交且模长为 1，求 A⁺−Aᴴ。",
        "a": "0。",
        "steps": [
          "AᴴA=I 说明列满秩，套 (AᴴA)⁻¹Aᴴ 即 Aᴴ。"
        ],
        "topic": "列酉矩阵",
        "cat": "广义逆",
        "link": "3-6",
        "summary": "用 AXA=A、XAX=X 及 AX、XA 均自伴来验证伪逆。只有满秩条件合适时才能直接使用单侧逆公式。",
        "ref": "课程复习 · 伪逆的简化",
        "sec": "填空题",
        "label": "9",
        "type": "填空",
        "page": "38",
        "pts": 1
      },
      {
        "q": "tr(AᴴA)、tr(AAᴴ) 与全体元素模平方和之差分别为多少？",
        "a": "都是 0。",
        "steps": [
          "两个乘积的对角元分别为各列和各行的模平方和，取迹均为全体元素模平方和。"
        ],
        "topic": "元素模平方和",
        "cat": "基本子空间",
        "link": "4-6",
        "summary": "列向量的内积组成 Gram 矩阵，其对角元是列长度的平方。矩阵与其 Gram 矩阵有相同的零空间。",
        "ref": "课程复习 · Frobenius 范数",
        "sec": "填空题",
        "label": "10",
        "type": "填空",
        "page": "38",
        "pts": 1
      },
      {
        "q": "若 tr(AᴴA)=0，求 A。",
        "a": "零矩阵。",
        "steps": [
          "各元素模平方均非负，总和为零则每个元素都是零。"
        ],
        "topic": "零迹条件",
        "cat": "基本子空间",
        "link": "4-6",
        "summary": "列向量的内积组成 Gram 矩阵，其对角元是列长度的平方。矩阵与其 Gram 矩阵有相同的零空间。",
        "ref": "课程复习 · Frobenius 范数",
        "sec": "填空题",
        "label": "11",
        "type": "填空",
        "page": "38",
        "pts": 1
      },
      {
        "q": "若 A 为上三角正规阵，则 A 必为哪种矩阵？",
        "a": "对角阵。",
        "steps": [
          "AAᴴ 与 AᴴA 左上元相等，故首行模长等于首列模长，首行非对角元全零。对剩余块归纳。"
        ],
        "topic": "上三角正规阵",
        "cat": "正规矩阵",
        "link": "3-18",
        "summary": "正规性要求矩阵与其共轭转置可交换。在复数域上，这等价于可酉相似对角化。",
        "ref": "课程复习 · 正规矩阵谱定理",
        "sec": "填空题",
        "label": "12",
        "type": "填空",
        "page": "38",
        "pts": 1
      },
      {
        "q": "若 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>B</span><span>D</span><span>0</span><span>C</span></span> 正规，求 D。",
        "a": "D=0。",
        "steps": [
          "比较乘积左上块得 BBᴴ+DDᴴ=BᴴB，取迹消去 B 项，有 ‖D‖F²=0。"
        ],
        "topic": "分块正规阵",
        "cat": "正规矩阵",
        "link": "3-18",
        "summary": "正规性要求矩阵与其共轭转置可交换。在复数域上，这等价于可酉相似对角化。",
        "ref": "课程复习 · 正规矩阵谱定理",
        "sec": "填空题",
        "label": "13",
        "type": "填空",
        "page": "38",
        "pts": 1
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>a</span><span>0</span><span>1</span><span>b</span></span>，B=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>1</span><span>0</span><span>3</span></span>。求 A⊗B 特征根。",
        "a": "2a、3a、2b、3b。",
        "steps": [
          "直积为块下三角阵，对角块 aB、bB，读取对角元。"
        ],
        "topic": "直积根",
        "cat": "Kronecker 积",
        "link": "2-10",
        "summary": "Kronecker 积 A⊗B 是以 aᵢⱼB 为块的矩阵。两个方阵直积的特征值是两组特征值的所有两两乘积。",
        "ref": "课程复习 · 相似不变量与乘积",
        "sec": "填空题",
        "label": "14",
        "type": "填空",
        "page": "38",
        "pts": 1
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0.2</span><span>0.3</span><span>0.2</span><span>0.5</span><span>0.2</span><span>0.3</span><span>0.3</span><span>0.4</span><span>0.2</span></span>，x=(1,1,1)ᵀ。估计谱半径并求 ‖Ax‖∞、‖A‖∞。",
        "a": "0.7&lt;ρ(A)&lt;1，1，1。",
        "steps": [
          "行和 0.7、1、0.9 即 Ax 各分量。严格正矩阵的行和不全相等，故谱半径在最小与最大行和之间，两范数都取最大行和。"
        ],
        "topic": "行和界",
        "cat": "谱半径",
        "link": "4-12",
        "summary": "谱半径是特征值模的最大值。估计时可以用矩阵范数作上界，计算时要先取模再比较。",
        "ref": "课程复习 · 谱半径",
        "sec": "填空题",
        "label": "15",
        "type": "填空",
        "page": "38",
        "pts": 3
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>−1</span><span>1</span><span>0</span></span>，求 exp(A)ᴴexp(A)。",
        "a": "I。",
        "steps": [
          "Aᴴ=−A 故两因子互逆。"
        ],
        "topic": "反对称阵",
        "cat": "矩阵指数",
        "link": "4-20",
        "summary": "矩阵指数的常数项是 I。可交换的矩阵之和可以拆成指数的乘积，幂零部分的级数会截断。",
        "ref": "课程复习 · 矩阵函数",
        "sec": "填空题",
        "label": "16",
        "type": "填空",
        "page": "38",
        "pts": 1
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>1</span><span>1</span></span>，求 Ax=(1,1)ᵀ 的极小二乘解和 A⁺。",
        "a": "全部解 (s,1−s)ᵀ，最小范数者 (1/2,1/2)ᵀ。A⁺=A/4。",
        "steps": [
          "两行相同，x₁+x₂=1 即零残差。A=uuᵀ，u=(1,1)ᵀ，伪逆除以 ‖u‖⁴=4。"
        ],
        "topic": "不唯一解",
        "cat": "最小二乘",
        "link": "6-9",
        "summary": "最小二乘解使残差垂直于列空间。其中垂直于零空间的那个解范数最小。",
        "ref": "课程复习 · 满秩分解与广义逆",
        "sec": "填空题",
        "label": "17",
        "type": "填空",
        "page": "39",
        "pts": 2
      },
      {
        "q": "若 A 的各列都能用 B 的列线性表示，存在 P 使 BP 等于什么？",
        "a": "A。",
        "steps": [
          "逐列表示 aⱼ=Bpⱼ。",
          "把坐标列 pⱼ 顺序拼成 P 即得 BP=A。"
        ],
        "topic": "列空间包含",
        "cat": "基本子空间",
        "link": "7-5",
        "summary": "矩阵乘积的每一列都是左因子各列的线性组合。",
        "ref": "课程复习 · 四个基本子空间",
        "sec": "填空题",
        "label": "18",
        "type": "填空",
        "page": "39",
        "pts": 1
      },
      {
        "q": "谱半径 ρ(A) 与矩阵范数的关系是什么？",
        "a": "ρ(A)≤‖A‖。",
        "steps": [
          "取特征向量 x，把它作为矩阵 X 第一列，其余列为零。",
          "由 AX=λX 得 ∣λ∣‖X‖≤‖A‖‖X‖，约去正数后取最大值。"
        ],
        "topic": "谱半径界",
        "cat": "谱半径",
        "link": "4-12",
        "summary": "谱半径是特征值模的最大值。估计时可以用矩阵范数作上界，计算时要先取模再比较。",
        "ref": "课程复习 · 谱半径",
        "sec": "填空题",
        "label": "19",
        "type": "填空",
        "page": "39",
        "pts": 1
      },
      {
        "q": "正整数 k 下，比较 ρ(Aᵏ)、ρ(A)ᵏ、‖Aᵏ‖ 和 ‖A‖ᵏ。",
        "a": "ρ(Aᵏ)=ρ(A)ᵏ≤‖Aᵏ‖≤‖A‖ᵏ。",
        "steps": [
          "幂的特征值为原特征值的 k 次幂。",
          "再用谱半径上界和范数次乘性。"
        ],
        "topic": "矩阵幂估计",
        "cat": "谱半径",
        "link": "4-12",
        "summary": "谱半径是特征值模的最大值。估计时可以用矩阵范数作上界，计算时要先取模再比较。",
        "ref": "课程复习 · 谱半径",
        "sec": "填空题",
        "label": "20",
        "type": "填空",
        "page": "39",
        "pts": 2
      },
      {
        "q": "求 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>2</span><span>1</span><span>1</span><span>2</span><span>2</span><span>2</span><span>4</span></span> 的满秩分解。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>1</span><span>1</span><span>2</span></span><span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>2</span></span>。",
        "steps": [
          "第二列等于第一列，第三列为第一列两倍。取首列并写出坐标行。"
        ],
        "topic": "秩一分解",
        "cat": "满秩分解",
        "link": "3-5",
        "summary": "用行最简形找主元位置，左因子取原矩阵对应列，右因子取行最简形的非零行。",
        "ref": "课程复习 · 满秩分解",
        "sec": "填空题",
        "label": "21",
        "type": "填空",
        "page": "39",
        "pts": 1
      },
      {
        "q": "(A⊗B)(C⊗D)−(AC)⊗(BD) 等于什么？",
        "a": "0。",
        "steps": [
          "第 i,j 块为 ∑ₖaᵢₖcₖⱼBD，恰为 (AC)ᵢⱼBD。"
        ],
        "topic": "混合乘法",
        "cat": "Kronecker 积",
        "link": "2-10",
        "summary": "Kronecker 积 A⊗B 是以 aᵢⱼB 为块的矩阵。两个方阵直积的特征值是两组特征值的所有两两乘积。",
        "ref": "课程复习 · 相似不变量与乘积",
        "sec": "填空题",
        "label": "22",
        "type": "填空",
        "page": "39",
        "pts": 1
      },
      {
        "q": "按行拉直记作 vecᵣ，求 vecᵣ(ABC)−(A⊗Cᵀ)vecᵣ(B)。",
        "a": "0。",
        "steps": [
          "按行拉直等于对转置按列拉直。对 CᵀBᵀAᵀ 用按列公式，恰得 (A⊗Cᵀ)vecᵣ(B)。"
        ],
        "topic": "拉直公式",
        "cat": "Kronecker 积",
        "link": "2-10",
        "summary": "Kronecker 积 A⊗B 是以 aᵢⱼB 为块的矩阵。两个方阵直积的特征值是两组特征值的所有两两乘积。",
        "ref": "课程复习 · 相似不变量与乘积",
        "sec": "填空题",
        "label": "23",
        "type": "填空",
        "page": "39",
        "pts": 1
      },
      {
        "q": "方阵 A、B 满足 AX−XB=C 有唯一解，等价于 A 与 B 没有公共的什么？",
        "a": "特征值。",
        "steps": [
          "按列拉直系数矩阵为 I⊗A−Bᵀ⊗I，其根是两谱之差，无零根恰当两谱不相交。"
        ],
        "topic": "Sylvester 方程",
        "cat": "矩阵方程",
        "link": "2-10",
        "summary": "把矩阵方程按列拉直可转为线性方程组。对 AX−XB，系数矩阵的特征值是 A 与 B 的特征值之差。",
        "ref": "课程复习 · 相似不变量与乘积",
        "sec": "填空题",
        "label": "24",
        "type": "填空",
        "page": "39",
        "pts": 1
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1/2</span><span>1/3</span><span>1</span><span>2</span><span>1/2</span><span>1/2</span><span>1</span><span>2i</span></span>，x=(1,0,0)ᵀ。求行范数及 ‖Ax‖∞，画盖尔圆并判断可逆性。",
        "a": "‖A‖∞=7/2，‖Ax‖∞=1，A 可逆。",
        "steps": [
          "行绝对值和为 11/6、7/2、7/2。Ax 就是首列。<figure class=\"discs\"><figcaption>行盖尔圆盘</figcaption><svg viewBox=\"0 0 610 628\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　1，半径 0.833。D₂　2，半径 1.5。D₃　2i，半径 1.5\"><rect width=\"610\" height=\"628\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−1.5</text><path d=\"M94.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"94.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−1</text><path d=\"M145.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"145.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−0.5</text><path d=\"M196.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"196.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M247.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"247.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0.5</text><path d=\"M298.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"298.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1</text><path d=\"M349.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"349.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1.5</text><path d=\"M400.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"400.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M451.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"451.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2.5</text><path d=\"M502.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"502.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M553.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3.5</text><path d=\"M32 569.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"575.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1.5</text><path d=\"M32 518.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"524.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1</text><path d=\"M32 467.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"473.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−0.5</text><path d=\"M32 416.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"422.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 365.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"371.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0.5</text><path d=\"M32 314.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"320.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1</text><path d=\"M32 263.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"269.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1.5</text><path d=\"M32 212.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"218.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 161.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"167.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2.5</text><path d=\"M32 110.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"116.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">3</text><path d=\"M32 59.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"65.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">3.5</text><path d=\"M31 416.0 H589 l-9 -4 m9 4 l-9 4 M196.0 603 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"406.0\">Re</text><text x=\"205.0\" y=\"22\">Im</text></g><circle cx=\"400.0\" cy=\"416.0\" r=\"153.0\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"400.0\" cy=\"416.0\" r=\"4\" fill=\"#365ec0\"/><text x=\"400.0\" y=\"251.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"196.0\" cy=\"212.0\" r=\"153.0\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"196.0\" cy=\"212.0\" r=\"4\" fill=\"#a44c10\"/><text x=\"196.0\" y=\"47.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"298.0\" cy=\"416.0\" r=\"85.0\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"298.0\" cy=\"416.0\" r=\"4\" fill=\"#006d66\"/><text x=\"298.0\" y=\"319.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><g class=\"eigmarks\"><path d=\"M172.53 218.09l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M254.10000000000002 411.11l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M449.37 396.8l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　1，半径 0.833</span><span style=\"color:#365ec0\">D₂　2，半径 1.5</span><span style=\"color:#a44c10\">D₃　2i，半径 1.5</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 −0.171+1.881i，0.628−0.011i，2.543+0.129i。这些近似值仅用于核对图形。</p></details></figure>",
          "圆心为 1、2、2i，半径分别为 5/6、3/2、3/2。全部排除原点，故 0 不是特征值。"
        ],
        "topic": "盖尔圆和行范数",
        "cat": "盖尔圆盘",
        "link": "4-14",
        "summary": "画圆盘时取对角元为圆心、同行其余元素的模之和为半径。各盘都避开原点就能判定可逆，孤立盘恰含一个根。",
        "ref": "课程复习 · 盖尔圆盘定理",
        "sec": "解答题",
        "label": "2(1)",
        "type": "解答",
        "page": "39",
        "pts": 9
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0.5</span><span>0</span><span>1</span><span>0.4</span></span>，判断从 k=0 起的 Aᵏ 级数收敛性，并求 (I−A) 乘其和。另用 Taylor 公式证明 exp(tI)=exp(t)I、exp(0)=I。",
        "a": "收敛，乘积为 I。",
        "steps": [
          "谱半径 0.5&lt;1，部分和左乘 I−A 得 I−Aⁿ⁺¹，取极限为 I。",
          "因 I 的各次幂均为 I，指数各项可提取 I，余下标量指数级数。t=0 仅余 I。"
        ],
        "topic": "矩阵级数",
        "cat": "矩阵级数",
        "link": "4-18",
        "summary": "先看谱半径和标量级数的收敛域。边界上的重根还要检查 Jordan 块引入的多项式因子。",
        "ref": "课程复习 · 级数收敛与绝对收敛",
        "sec": "解答题",
        "label": "2(2)",
        "type": "解答",
        "page": "39",
        "pts": 9
      },
      {
        "q": "令 u=exp(5t)、v=exp(2t)，已知 exp(tA)=⅓<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>u+2v</span><span>2u−2v</span><span>u−v</span><span>2u+v</span></span>，求 A。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3</span><span>2</span><span>1</span><span>4</span></span>。",
        "steps": [
          "在 t=0 处求导即得 A。各项以 u′(0)=5、v′(0)=2 代入，得 ⅓<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>9</span><span>6</span><span>3</span><span>12</span></span>。"
        ],
        "topic": "指数求导",
        "cat": "函数矩阵的微积分",
        "link": "7-15",
        "summary": "矩阵函数对标量 t 求导可以逐项进行。已知指数或正弦矩阵时，在零点求导即可读出生成矩阵。",
        "ref": "课程复习 · 函数矩阵的微积分",
        "sec": "解答题",
        "label": "3(1)",
        "type": "解答",
        "page": "40",
        "pts": 4
      },
      {
        "q": "已知 sin(At)=B(t)，用导数写 A。",
        "a": "A=B′(0)。",
        "steps": [
          "B′(t)=A cos(At)，令 t=0 利用 cos 0=I。"
        ],
        "topic": "正弦求导",
        "cat": "函数矩阵的微积分",
        "link": "7-15",
        "summary": "矩阵函数对标量 t 求导可以逐项进行。已知指数或正弦矩阵时，在零点求导即可读出生成矩阵。",
        "ref": "课程复习 · 函数矩阵的微积分",
        "sec": "解答题",
        "label": "3(2)",
        "type": "解答",
        "page": "40",
        "pts": 3
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>1</span><span>0</span><span>0</span><span>2</span><span>0</span><span>0</span><span>0</span><span>2</span></span>，求极小式和 cos(2πA)。",
        "a": "(λ−2)²，I。",
        "steps": [
          "N=A−2I 非零且 N²=0，故 f(A)=f(2)I+f′(2)N。余弦值为 1，导数为零。"
        ],
        "topic": "极小式插值",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "先找最小多项式。若某根在其中重数为 s，插值时要匹配函数值和前 s−1 阶导数。",
        "ref": "课程复习 · 矩阵函数与插值",
        "sec": "解答题",
        "label": "3(3)",
        "type": "解答",
        "page": "40",
        "pts": 7
      },
      {
        "q": "最小式 (λ−2)²(λ−1)，有 f(A)=f(1)P₁+f(2)P₂+f′(2)P。选取函数求三个系数矩阵及 cos(2πA)。",
        "a": "P₁=(A−2I)²，P₂=I−P₁，P=A−2I+P₁。余弦为 I。",
        "steps": [
          "取 f(x)=(x−2)² 只留下 P₁。取 f=1 得 P₁+P₂=I。",
          "取 f=x 得 A=P₁+2P₂+P。余弦在 1、2 处均为 1，在 2 处导数为零，故结果为 I。"
        ],
        "topic": "重根的谱阵",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "先找最小多项式。若某根在其中重数为 s，插值时要匹配函数值和前 s−1 阶导数。",
        "ref": "课程复习 · 矩阵函数与插值",
        "sec": "解答题",
        "label": "4",
        "type": "解答",
        "page": "40",
        "pts": 8
      },
      {
        "q": "B=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>1</span><span>2</span><span>2</span><span>2</span></span>，D=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>1</span><span>1</span></span>，A=diag(B,D) 为 4×5，原印 b=(1,1,1)ᵀ。求 A⁺ 和 Ax=b 的极小范数解或最佳极小二乘解。",
        "a": "A⁺=diag(Bᵀ/15,D/4)。原 b 少一项。若末项补为 c，则解为 (1/5,1/5,1/5,(1+c)/4,(1+c)/4)ᵀ。",
        "steps": [
          "两个块均秩一，元素平方和分别为 15 和 4，故伪逆为转置除以该和，直和逐块取逆。",
          "原式维数不符。若 b=(1,1,1,c)ᵀ，前两行要求第二项为第一项两倍，故不相容。取 A⁺b 得唯一最小范数最小二乘解。"
        ],
        "topic": "右端维数核对",
        "cat": "广义逆",
        "link": "3-6",
        "summary": "用 AXA=A、XAX=X 及 AX、XA 均自伴来验证伪逆。只有满秩条件合适时才能直接使用单侧逆公式。",
        "ref": "课程复习 · 伪逆的简化",
        "sec": "解答题",
        "label": "5",
        "type": "解答",
        "page": "41",
        "pts": 7
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>1</span><span>2</span><span>0</span></span>，求正奇异值、简化 SVD 和 A⁺ 的简化 SVD。",
        "a": "奇异值 √5、1。A=U diag(√5,1)，A⁺=diag(1/√5,1)Uᵀ。",
        "steps": [
          "AᵀA=diag(5,1)，故 V=I。U 两列为 (1,0,2)ᵀ/√5 与 (0,1,0)ᵀ。",
          "交换左右向量并取奇异值倒数即得伪逆分解。若要求降序，同时交换左右两列。"
        ],
        "topic": "简化分解与伪逆",
        "cat": "奇异值分解与极分解",
        "link": "7-10",
        "summary": "对非零奇异值取倒数，再交换左右奇异向量即可得到伪逆。零奇异值仍对应零。",
        "ref": "课程复习 · 奇异值分解与极分解",
        "sec": "解答题",
        "label": "6",
        "type": "解答",
        "page": "41",
        "pts": 9,
        "more": [
          "3-6"
        ]
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3</span><span>2</span><span>1</span><span>4</span></span>，求 exp(tA) 的谱分解和 ρ(A)。",
        "a": "令 u=exp(5t)，v=exp(2t)，指数为 ⅓<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>u+2v</span><span>2u−2v</span><span>u−v</span><span>2u+v</span></span>。ρ=5。",
        "steps": [
          "解 λ²−7λ+10=0 得 5、2。P=(A−2I)/3，Q=I−P，故 exp(tA)=uP+vQ。"
        ],
        "topic": "谱投影",
        "cat": "谱分解",
        "link": "6-5",
        "summary": "可对角化时，每个不同的特征值对应一个投影。先求投影，再把特征值代入函数，投影保持不变。",
        "ref": "课程复习 · 谱分解与逆矩阵估计",
        "sec": "解答题",
        "label": "7(1)",
        "type": "解答",
        "page": "42",
        "pts": 5
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span></span>，求正特征值矩阵 B 使 B¹⁰=A。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1/10</span><span>−9/200</span><span>0</span><span>1</span><span>1/10</span><span>0</span><span>0</span><span>1</span></span>。",
        "steps": [
          "N=A−I 的三次幂为零。代二项式展开，B=I+N/10+(1/10)(−9/10)N²/2，三根皆为 1。"
        ],
        "topic": "十次方根",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "先找最小多项式。若某根在其中重数为 s，插值时要匹配函数值和前 s−1 阶导数。",
        "ref": "课程复习 · 矩阵函数与插值",
        "sec": "解答题",
        "label": "7(2)",
        "type": "解答",
        "page": "42",
        "pts": 5
      },
      {
        "q": "证明 R(Aᴴ) 与 N(A) 正交。",
        "a": "成立。",
        "steps": [
          "若 x=Aᴴu，Ay=0，则 xᴴy=uᴴAy=0。向量任选故两子空间正交。"
        ],
        "topic": "基本子空间",
        "cat": "基本子空间",
        "link": "7-5",
        "summary": "列向量的内积组成 Gram 矩阵，其对角元是列长度的平方。矩阵与其 Gram 矩阵有相同的零空间。",
        "ref": "课程复习 · 四个基本子空间",
        "sec": "解答题",
        "label": "附1",
        "type": "解答",
        "page": "42",
        "pts": 3
      },
      {
        "q": "A 可逆，证明 ‖A⁻¹‖∞‖A‖∞≥1。",
        "a": "成立。",
        "steps": [
          "对 A⁻¹A=I 用行范数次乘性，左边乘积不小于 ‖I‖∞=1。"
        ],
        "topic": "逆的范数",
        "cat": "范数相容性",
        "link": "4-8",
        "summary": "相容性要求矩阵作用后向量的长度至多为矩阵范数乘原长度。矩阵范数的次乘性则用于估计矩阵乘积。",
        "ref": "课程复习 · 相容性与向量范数",
        "sec": "解答题",
        "label": "附2",
        "type": "解答",
        "page": "42",
        "pts": 3
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "11b",
    "title": "2010–2011 · B 卷",
    "note": "第六、七大题原为二选一，练习版均可作答。 汇编第 43–47 页。",
    "src": "北航矩阵论历年真题汇编 2004–2026",
    "items": [
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1/2</span><span>1/3</span><span>1</span><span>2</span><span>1/2</span><span>1/2</span><span>1</span><span>2i</span></span>，x=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>1</span><span>0</span><span>0</span></span>。求 A 的 1、∞ 范数和 Ax 的 1、2、∞ 范数。画盖尔圆并判断 A 是否可逆。",
        "a": "矩阵范数依次为 <math><mrow><mfrac><mrow><mn>7</mn></mrow><mrow><mn>2</mn></mrow></mfrac></mrow></math>，<math><mrow><mfrac><mrow><mn>7</mn></mrow><mrow><mn>2</mn></mrow></mfrac></mrow></math>。向量范数依次为 <math><mrow><mfrac><mrow><mn>5</mn></mrow><mrow><mn>2</mn></mrow></mfrac></mrow></math>，<math><mrow><mfrac><mrow><mn>3</mn></mrow><mrow><mn>2</mn></mrow></mfrac></mrow></math>，<math><mrow><mn>1</mn></mrow></math>。行圆盘圆心模分别为 1、2、2，均大于各自半径，故 A 可逆。",
        "steps": [
          "各列绝对值和为 <math><mrow><mfrac><mrow><mn>5</mn></mrow><mrow><mn>2</mn></mrow></mfrac></mrow></math>，<math><mrow><mfrac><mrow><mn>7</mn></mrow><mrow><mn>2</mn></mrow></mfrac></mrow></math>，<math><mrow><mfrac><mrow><mn>17</mn></mrow><mrow><mn>6</mn></mrow></mfrac></mrow></math>，各行绝对值和为 <math><mrow><mfrac><mrow><mn>11</mn></mrow><mrow><mn>6</mn></mrow></mfrac></mrow></math>，<math><mrow><mfrac><mrow><mn>7</mn></mrow><mrow><mn>2</mn></mrow></mfrac></mrow></math>，<math><mrow><mfrac><mrow><mn>7</mn></mrow><mrow><mn>2</mn></mrow></mfrac></mrow></math>，两组分别取最大值。",
          "相乘得 Ax=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>1</span><span>1</span><span>1/2</span></span>。各分量模为 <math><mrow><mn>1</mn></mrow></math>，<math><mrow><mn>1</mn></mrow></math>，<math><mrow><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></mrow></math>，依次取和、平方和开根号、最大值。",
          "行盖尔圆盘的圆心依次为 <math><mrow><mn>1</mn></mrow></math>，<math><mrow><mn>2</mn></mrow></math>，<math><mrow><mn>2</mn><mi>i</mi></mrow></math>，半径为 <math><mrow><mfrac><mrow><mn>5</mn></mrow><mrow><mn>6</mn></mrow></mfrac></mrow></math>，<math><mrow><mfrac><mrow><mn>3</mn></mrow><mrow><mn>2</mn></mrow></mfrac></mrow></math>，<math><mrow><mfrac><mrow><mn>3</mn></mrow><mrow><mn>2</mn></mrow></mfrac></mrow></math>。<figure class=\"discs\"><figcaption>行盖尔圆盘</figcaption><svg viewBox=\"0 0 610 628\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　1，半径 0.833。D₂　2，半径 1.5。D₃　2i，半径 1.5\"><rect width=\"610\" height=\"628\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−1.5</text><path d=\"M94.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"94.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−1</text><path d=\"M145.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"145.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−0.5</text><path d=\"M196.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"196.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M247.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"247.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0.5</text><path d=\"M298.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"298.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1</text><path d=\"M349.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"349.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1.5</text><path d=\"M400.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"400.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M451.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"451.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2.5</text><path d=\"M502.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"502.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M553.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3.5</text><path d=\"M32 569.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"575.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1.5</text><path d=\"M32 518.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"524.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1</text><path d=\"M32 467.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"473.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−0.5</text><path d=\"M32 416.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"422.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 365.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"371.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0.5</text><path d=\"M32 314.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"320.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1</text><path d=\"M32 263.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"269.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1.5</text><path d=\"M32 212.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"218.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 161.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"167.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2.5</text><path d=\"M32 110.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"116.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">3</text><path d=\"M32 59.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"65.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">3.5</text><path d=\"M31 416.0 H589 l-9 -4 m9 4 l-9 4 M196.0 603 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"406.0\">Re</text><text x=\"205.0\" y=\"22\">Im</text></g><circle cx=\"400.0\" cy=\"416.0\" r=\"153.0\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"400.0\" cy=\"416.0\" r=\"4\" fill=\"#365ec0\"/><text x=\"400.0\" y=\"251.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"196.0\" cy=\"212.0\" r=\"153.0\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"196.0\" cy=\"212.0\" r=\"4\" fill=\"#a44c10\"/><text x=\"196.0\" y=\"47.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"298.0\" cy=\"416.0\" r=\"85.0\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"298.0\" cy=\"416.0\" r=\"4\" fill=\"#006d66\"/><text x=\"298.0\" y=\"319.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><g class=\"eigmarks\"><path d=\"M172.53 218.09l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M254.10000000000002 411.11l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M449.37 396.8l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　1，半径 0.833</span><span style=\"color:#365ec0\">D₂　2，半径 1.5</span><span style=\"color:#a44c10\">D₃　2i，半径 1.5</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 −0.171+1.881i，0.628−0.011i，2.543+0.129i。这些近似值仅用于核对图形。</p></details></figure>",
          "列盖尔圆盘的圆心依次为 <math><mrow><mn>1</mn></mrow></math>，<math><mrow><mn>2</mn></mrow></math>，<math><mrow><mn>2</mn><mi>i</mi></mrow></math>，半径为 <math><mrow><mfrac><mrow><mn>3</mn></mrow><mrow><mn>2</mn></mrow></mfrac></mrow></math>，<math><mrow><mfrac><mrow><mn>3</mn></mrow><mrow><mn>2</mn></mrow></mfrac></mrow></math>，<math><mrow><mfrac><mrow><mn>5</mn></mrow><mrow><mn>6</mn></mrow></mfrac></mrow></math>。行圆盘圆心模分别为 1、2、2，均大于各自半径，故 A 可逆。<figure class=\"discs\"><figcaption>列盖尔圆盘</figcaption><svg viewBox=\"0 0 610 628\" role=\"img\" aria-label=\"复平面上的列盖尔圆盘。D₁　1，半径 1.5。D₂　2，半径 1.5。D₃　2i，半径 0.833\"><rect width=\"610\" height=\"628\" fill=\"#fbfdfd\"/><path d=\"M23.38 17 V603\" stroke=\"#dae6eb\"/><text x=\"23.38\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−1</text><path d=\"M82.23 17 V603\" stroke=\"#dae6eb\"/><text x=\"82.23\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−0.5</text><path d=\"M141.08 17 V603\" stroke=\"#dae6eb\"/><text x=\"141.08\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M199.92 17 V603\" stroke=\"#dae6eb\"/><text x=\"199.92\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0.5</text><path d=\"M258.77 17 V603\" stroke=\"#dae6eb\"/><text x=\"258.77\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1</text><path d=\"M317.62 17 V603\" stroke=\"#dae6eb\"/><text x=\"317.62\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1.5</text><path d=\"M376.46 17 V603\" stroke=\"#dae6eb\"/><text x=\"376.46\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M435.31 17 V603\" stroke=\"#dae6eb\"/><text x=\"435.31\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2.5</text><path d=\"M494.15 17 V603\" stroke=\"#dae6eb\"/><text x=\"494.15\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M553.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3.5</text><path d=\"M32 569.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"575.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1.5</text><path d=\"M32 510.15 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"516.15\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1</text><path d=\"M32 451.31 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"457.31\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−0.5</text><path d=\"M32 392.46 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"398.46\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 333.62 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"339.62\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0.5</text><path d=\"M32 274.77 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"280.77\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1</text><path d=\"M32 215.92 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"221.92\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1.5</text><path d=\"M32 157.08 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"163.08\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 98.23 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"104.23\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2.5</text><path d=\"M32 39.38 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"45.38\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">3</text><path d=\"M31 392.46 H589 l-9 -4 m9 4 l-9 4 M141.08 603 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"382.46\">Re</text><text x=\"150.08\" y=\"22\">Im</text></g><circle cx=\"258.77\" cy=\"392.46\" r=\"176.54\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"258.77\" cy=\"392.46\" r=\"4\" fill=\"#006d66\"/><text x=\"258.77\" y=\"203.92\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"376.46\" cy=\"392.46\" r=\"176.54\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"376.46\" cy=\"392.46\" r=\"4\" fill=\"#365ec0\"/><text x=\"376.46\" y=\"203.92\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"141.08\" cy=\"157.08\" r=\"98.08\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"141.08\" cy=\"157.08\" r=\"4\" fill=\"#a44c10\"/><text x=\"141.08\" y=\"47.000000000000014\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><g class=\"eigmarks\"><path d=\"M114.92 165.03l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M209.04 387.74l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M434.34 371.23l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　1，半径 1.5</span><span style=\"color:#365ec0\">D₂　2，半径 1.5</span><span style=\"color:#a44c10\">D₃　2i，半径 0.833</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 −0.171+1.881i，0.628−0.011i，2.543+0.129i。这些近似值仅用于核对图形。</p></details></figure>"
        ],
        "topic": "复矩阵与圆盘",
        "cat": "盖尔圆盘",
        "link": "4-14",
        "summary": "画圆盘时取对角元为圆心、同行其余元素的模之和为半径。各盘都避开原点就能判定可逆，孤立盘恰含一个根。",
        "ref": "课程复习 · 盖尔圆盘定理",
        "sec": "解答题",
        "label": "1",
        "type": "解答",
        "page": "44",
        "pts": 20
      },
      {
        "q": "A=(1,2,…,n)ᵀ(a₁,…,aₙ)，s=tr A≠0。求谱分解、A²−sA、A¹⁰⁰，并证可对角化。",
        "a": "A=sP+0(I−P)，P=A/s，差为 0，A¹⁰⁰=s⁹⁹A。",
        "steps": [
          "写成 uvᵀ，vᵀu=s。故 A²=u(vᵀu)vᵀ=sA，归纳即得各次幂。",
          "零化式 λ(λ−s) 无重根，故可对角化。P²=P，两个互补投影即所求。"
        ],
        "topic": "秩一阵谱分解",
        "cat": "谱分解",
        "link": "6-5",
        "summary": "可对角化时，每个不同的特征值对应一个投影。先求投影，再把特征值代入函数，投影保持不变。",
        "ref": "课程复习 · 谱分解与逆矩阵估计",
        "sec": "解答题",
        "label": "2",
        "type": "解答",
        "page": "44",
        "pts": 15
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>4</span><span>5</span><span>3</span></span>。求 A 与 exp(t sin A) 的谱分解，ρ(exp A) 和 det(exp(sin A))。",
        "a": "A=7P−2Q，exp(t sin A)=exp(t sin 7)P+exp(−t sin 2)Q。谱半径 e⁷，行列式 exp(sin 7−sin 2)。",
        "steps": [
          "解 λ²−5λ−14=0 得 7、−2。P=(A+2I)/9，Q=I−P。",
          "谱投影不变，特征根代入函数即可。指数的最大模为 e⁷，复合指数取 t=1 后两根相乘即行列式。"
        ],
        "topic": "复合函数",
        "cat": "谱分解",
        "link": "6-5",
        "summary": "可对角化时，每个不同的特征值对应一个投影。先求投影，再把特征值代入函数，投影保持不变。",
        "ref": "课程复习 · 谱分解与逆矩阵估计",
        "sec": "解答题",
        "label": "3",
        "type": "解答",
        "page": "45",
        "pts": 18
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>1</span><span>1</span><span>2</span><span>3</span><span>0</span><span>0</span><span>0</span></span>，b=(1,2,0)ᵀ。用补零法求 A⁺，证明相容并求极小范数解。",
        "a": "A⁺=⅙<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>8</span><span>−3</span><span>0</span><span>2</span><span>0</span><span>0</span><span>−4</span><span>3</span><span>0</span></span>，解 (1,1,1)ᵀ/3。",
        "steps": [
          "取前两行为 D，DDᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3</span><span>6</span><span>6</span><span>14</span></span>，行列式为 6。故 D⁺=Dᵀ(DDᵀ)⁻¹。",
          "右补零列即 A⁺。乘 b 得所给解，代回 Ax=b，且属于行空间，故范数最小。"
        ],
        "topic": "零行与伪逆",
        "cat": "广义逆",
        "link": "3-6",
        "summary": "用 AXA=A、XAX=X 及 AX、XA 均自伴来验证伪逆。只有满秩条件合适时才能直接使用单侧逆公式。",
        "ref": "课程复习 · 伪逆的简化",
        "sec": "解答题",
        "label": "4",
        "type": "解答",
        "page": "45",
        "pts": 14
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>0</span><span>−2</span><span>0</span><span>0</span><span>3</span><span>−2</span></span>。求最小式、初等因子、不变因子，A 和 A/2 的 Jordan 形，判断 <math><mrow><msubsup><mo>&#x02211;</mo><mrow><mi>n</mi><mo>&#x0003D;</mo><mn>1</mn></mrow><mo>&#x0221E;</mo></msubsup><mfrac><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mo>&#x0002F;</mo><mn>2</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>n</mi></msup></mrow><mrow><msup><mi>n</mi><mn>2</mn></msup></mrow></mfrac></mrow></math> 收敛性。",
        "a": "m=(λ−1)(λ+2)²，初等因子 λ−1、(λ+2)²，不变因子 1,1,m。级数条件收敛。",
        "steps": [
          "右下块为 −2I 加非零平方零阵，故 J=diag(1,J₂(−2))。除以 2 后块阶数不变，得 diag(1/2,J₂(−1))。",
          "对角项除以 n² 后绝对收敛。原下三角块的次对角项为 3n(−1)ⁿ⁻¹/2，除以 n² 后是交错调和级数的 3/2 倍，收敛但不绝对收敛。"
        ],
        "topic": "边界上的级数",
        "cat": "矩阵级数",
        "link": "4-18",
        "summary": "先看谱半径和标量级数的收敛域。边界上的重根还要检查 Jordan 块引入的多项式因子。",
        "ref": "课程复习 · 级数收敛与绝对收敛",
        "sec": "解答题",
        "label": "5",
        "type": "解答",
        "page": "46",
        "pts": 17
      },
      {
        "q": "最小式为 (x−2)²，用余式求解析函数 f(A) 和 cos(πA)。",
        "a": "f(A)=f(2)I+f′(2)(A−2I)，余弦为 I。",
        "steps": [
          "令余式 a+b(x−2)。在 2 处函数值和一阶导数吻合，解得 a=f(2)、b=f′(2)。代余弦得 a=1，b=0。"
        ],
        "topic": "重根插值",
        "cat": "矩阵函数",
        "link": "7-14",
        "summary": "先找最小多项式。若某根在其中重数为 s，插值时要匹配函数值和前 s−1 阶导数。",
        "ref": "课程复习 · 矩阵函数与插值",
        "sec": "解答题",
        "label": "6(1)",
        "type": "解答",
        "page": "47",
        "pts": 8
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>1</span><span>2</span><span>0</span></span>，求正奇异值与奇异值分解，并写出 A⁺ 的简化奇异分解。",
        "a": "奇异值 √5、1。A=U diag(√5,1)，A⁺=diag(1/√5,1)Uᵀ。",
        "steps": [
          "AᵀA=diag(5,1)，故 V=I。U 两列为 (1,0,2)ᵀ/√5 与 (0,1,0)ᵀ。",
          "交换左右向量并取奇异值倒数即得伪逆分解。若要求降序，同时交换左右两列。",
          "完整分解在 U 右侧补入 (−2,0,1)ᵀ/√5，Σ 下方补零行，右侧仍为 I₂。"
        ],
        "topic": "简化分解与伪逆",
        "cat": "奇异值分解与极分解",
        "link": "7-10",
        "summary": "对非零奇异值取倒数，再交换左右奇异向量即可得到伪逆。零奇异值仍对应零。",
        "ref": "课程复习 · 奇异值分解与极分解",
        "sec": "解答题",
        "label": "6(2)",
        "type": "解答",
        "page": "47",
        "pts": 8,
        "more": [
          "3-6"
        ]
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>−3</span><span>4</span><span>2</span><span>−2</span><span>3</span><span>1</span><span>−2</span><span>2</span><span>2</span></span>，b(t)=(exp t,0,exp(2t))ᵀ，C=(0,1,0)ᵀ。求 exp(tA)、初值 C 的齐次解，推导常数变易公式并求非齐次解。",
        "a": "记 u=exp(t)，h=u−1。指数为 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1−3h</span><span>4h</span><span>2h</span><span>−2h</span><span>1+3h</span><span>h</span><span>−2h</span><span>2h</span><span>1+2h</span></span>。齐次解为第二列，非齐次解为该列加下述积分。",
        "steps": [
          "直接乘得 A²=A，故 exp(tA)=(I−A)+uA。齐次解乘 C 即取第二列。",
          "非齐次方程左乘 exp(−tA) 后，左边合并成 [exp(−tA)x]′。积分得 <math><mrow><mi>x</mi><mo>&#x0003D;</mo><msup><mi>e</mi><mrow><mi>t</mi><mi>A</mi></mrow></msup><mi>C</mi><mo>&#x0002B;</mo><msubsup><mo>&#x0222B;</mo><mn>0</mn><mi>t</mi></msubsup><msup><mi>e</mi><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>t</mi><mo>&#x02212;</mo><mi>s</mi><mo stretchy=\"false\">&#x00029;</mo><mi>A</mi></mrow></msup><mi>b</mi><mo stretchy=\"false\">&#x00028;</mo><mi>s</mi><mo stretchy=\"false\">&#x00029;</mo><mspace width=\"0.167em\" /><mi>d</mi><mi>s</mi></mrow></math>。",
          "投影分开后，积分为 (I−A)<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>h</span><span>0</span><span>(u²−1)/2</span></span>+A<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>tu</span><span>0</span><span>uh</span></span>。相加即完整解。"
        ],
        "topic": "非齐次方程",
        "cat": "微分方程",
        "link": "6-10",
        "summary": "先计算齐次系统的矩阵指数。非齐次项需要先乘传播矩阵，再从初始时刻积分到 t。",
        "ref": "课程复习 · 正交化与常系数系统",
        "sec": "解答题",
        "label": "7",
        "type": "解答",
        "page": "47",
        "pts": 16,
        "more": [
          "4-26"
        ]
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "12a",
    "title": "2012.01.05 · A 卷",
    "note": "填空按原卷计分。其余题未见完整分值，按练习分配。 汇编第 48–52 页。",
    "src": "北航矩阵论历年真题汇编 2004–2026",
    "items": [
      {
        "q": "三阶 A≠I，A²−2A+I=0，求 Jordan 形。",
        "a": "diag(J₂(1),1)。",
        "steps": [
          "A−I 非零而平方为零，最大块恰为二阶，剩余一阶。"
        ],
        "topic": "幂零指数",
        "cat": "Jordan 标准形",
        "link": "3-29",
        "summary": "先按特征值分组。几何重数给出块数，最小多项式中的指数给出最大块阶数。",
        "ref": "课程复习 · Jordan 块的数量和大小",
        "sec": "填空题",
        "label": "1",
        "type": "填空",
        "page": "49",
        "pts": 2
      },
      {
        "q": "求 (A⊗B)⁺−A⁺⊗B⁺。若 A 可逆，求 A⁺−A⁻¹。",
        "a": "均为零矩阵。",
        "steps": [
          "直积的 SVD 由两个 SVD 直积给出，非零奇异值乘积取倒数等于分别取倒数再乘。可逆阵的逆满足全部 Penrose 方程。"
        ],
        "topic": "广义逆",
        "cat": "广义逆",
        "link": "3-6",
        "summary": "用 AXA=A、XAX=X 及 AX、XA 均自伴来验证伪逆。只有满秩条件合适时才能直接使用单侧逆公式。",
        "ref": "课程复习 · 伪逆的简化",
        "sec": "填空题",
        "label": "2",
        "type": "填空",
        "page": "49",
        "pts": 2
      },
      {
        "q": "求 exp(A)⁺exp(−A)exp(2A) 与 exp(−tr A)det(exp A)。",
        "a": "I，1。",
        "steps": [
          "指数可逆，首项为 exp(−A)，三个指数互相可交换，指数和为零。由行列式等于迹的指数得第二空。"
        ],
        "topic": "指数的逆",
        "cat": "矩阵指数",
        "link": "4-20",
        "summary": "矩阵指数的常数项是 I。可交换的矩阵之和可以拆成指数的乘积，幂零部分的级数会截断。",
        "ref": "课程复习 · 矩阵函数",
        "sec": "填空题",
        "label": "3",
        "type": "填空",
        "page": "49",
        "pts": 2
      },
      {
        "q": "A=A²=Aᴴ，求 A⁺。",
        "a": "A。",
        "steps": [
          "取 X=A，有 AXA=XAX=A³=A。",
          "AX=XA=A 自伴，满足全部四条 Penrose 方程。"
        ],
        "topic": "自伴投影",
        "cat": "广义逆",
        "link": "3-6",
        "summary": "用 AXA=A、XAX=X 及 AX、XA 均自伴来验证伪逆。只有满秩条件合适时才能直接使用单侧逆公式。",
        "ref": "课程复习 · 伪逆的简化",
        "sec": "填空题",
        "label": "4",
        "type": "填空",
        "page": "49",
        "pts": 2
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>2</span><span>2</span></span>，B=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>a</span><span>0</span><span>1</span><span>b</span></span>。求 A⊗B 的特征根。",
        "a": "a、b、2a、2b。",
        "steps": [
          "块下三角阵对角块为 B 和 2B，读出对角元。"
        ],
        "topic": "直积",
        "cat": "Kronecker 积",
        "link": "2-10",
        "summary": "Kronecker 积 A⊗B 是以 aᵢⱼB 为块的矩阵。两个方阵直积的特征值是两组特征值的所有两两乘积。",
        "ref": "课程复习 · 相似不变量与乘积",
        "sec": "填空题",
        "label": "5",
        "type": "填空",
        "page": "49",
        "pts": 2
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2/5</span><span>1/5</span><span>1/5</span><span>1/4</span><span>2/4</span><span>1/4</span><span>1/3</span><span>1/3</span><span>1/3</span></span>，估计谱半径。",
        "a": "4/5&lt;ρ(A)&lt;1。",
        "steps": [
          "行和是 4/5、1、1，矩阵严格正且行和不同，故严格介于两端之间。"
        ],
        "topic": "行和估计",
        "cat": "谱半径",
        "link": "4-12",
        "summary": "谱半径是特征值模的最大值。估计时可以用矩阵范数作上界，计算时要先取模再比较。",
        "ref": "课程复习 · 谱半径",
        "sec": "填空题",
        "label": "6",
        "type": "填空",
        "page": "49",
        "pts": 2
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>−1</span><span>1</span><span>0</span></span>，求 det(exp(πA))。",
        "a": "1。",
        "steps": [
          "tr A=0，故 det(exp(πA))=exp(π tr A)=1。"
        ],
        "topic": "行列式",
        "cat": "矩阵指数",
        "link": "4-20",
        "summary": "矩阵指数的常数项是 I。可交换的矩阵之和可以拆成指数的乘积，幂零部分的级数会截断。",
        "ref": "课程复习 · 矩阵函数",
        "sec": "填空题",
        "label": "7",
        "type": "填空",
        "page": "49",
        "pts": 2
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>−1</span><span>−1</span><span>1</span></span>，求 A⁺。",
        "a": "A/4。",
        "steps": [
          "A/2 是自伴幂等阵。把投影的非零系数 2 取倒数，即得 A/4。"
        ],
        "topic": "伪逆",
        "cat": "广义逆",
        "link": "3-6",
        "summary": "用 AXA=A、XAX=X 及 AX、XA 均自伴来验证伪逆。只有满秩条件合适时才能直接使用单侧逆公式。",
        "ref": "课程复习 · 伪逆的简化",
        "sec": "填空题",
        "label": "8",
        "type": "填空",
        "page": "49",
        "pts": 2
      },
      {
        "q": "若 A 的各列都能用 B 的列线性表示，存在 P 使 BP 等于什么？",
        "a": "A。",
        "steps": [
          "逐列表示 aⱼ=Bpⱼ。",
          "把坐标列 pⱼ 顺序拼成 P 即得 BP=A。"
        ],
        "topic": "列空间包含",
        "cat": "基本子空间",
        "link": "7-5",
        "summary": "矩阵乘积的每一列都是左因子各列的线性组合。",
        "ref": "课程复习 · 四个基本子空间",
        "sec": "填空题",
        "label": "9",
        "type": "填空",
        "page": "49",
        "pts": 2
      },
      {
        "q": "谱半径 ρ(A) 与矩阵范数的关系是什么？",
        "a": "ρ(A)≤‖A‖。",
        "steps": [
          "取特征向量 x，把它作为矩阵 X 第一列，其余列为零。",
          "由 AX=λX 得 ∣λ∣‖X‖≤‖A‖‖X‖，约去正数后取最大值。"
        ],
        "topic": "谱半径界",
        "cat": "谱半径",
        "link": "4-12",
        "summary": "谱半径是特征值模的最大值。估计时可以用矩阵范数作上界，计算时要先取模再比较。",
        "ref": "课程复习 · 谱半径",
        "sec": "填空题",
        "label": "10",
        "type": "填空",
        "page": "49",
        "pts": 2
      },
      {
        "q": "对正整数 k 比较 ‖Aᵏ‖ 与 ‖A‖ᵏ。",
        "a": "‖Aᵏ‖≤‖A‖ᵏ。",
        "steps": [
          "将 Aᵏ 写为 Aᵏ⁻¹A，逐次应用次乘性至 k=1。"
        ],
        "topic": "范数的幂",
        "cat": "范数相容性",
        "link": "4-8",
        "summary": "相容性要求矩阵作用后向量的长度至多为矩阵范数乘原长度。矩阵范数的次乘性则用于估计矩阵乘积。",
        "ref": "课程复习 · 相容性与向量范数",
        "sec": "填空题",
        "label": "11",
        "type": "填空",
        "page": "49",
        "pts": 2
      },
      {
        "q": "求 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>1</span><span>3</span><span>3</span><span>3</span><span>6</span><span>6</span><span>6</span></span> 的满秩分解。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>1</span><span>3</span><span>6</span></span><span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>1</span></span>。",
        "steps": [
          "三列相同，取第一列为基，系数均为 1，两个因子皆秩一。"
        ],
        "topic": "秩一分解",
        "cat": "满秩分解",
        "link": "3-5",
        "summary": "用行最简形找主元位置，左因子取原矩阵对应列，右因子取行最简形的非零行。",
        "ref": "课程复习 · 满秩分解",
        "sec": "填空题",
        "label": "12",
        "type": "填空",
        "page": "49",
        "pts": 2
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>1</span><span>0</span></span>，求 I+tA+(tA)²/2!+(tA)³/3!+… 。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>t</span><span>1</span><span>0</span><span>t²/2</span><span>t</span><span>1</span></span>。",
        "steps": [
          "A² 仅左下角为 1，A³=0，保留前三项。"
        ],
        "topic": "指数级数",
        "cat": "矩阵指数",
        "link": "4-20",
        "summary": "矩阵指数的常数项是 I。可交换的矩阵之和可以拆成指数的乘积，幂零部分的级数会截断。",
        "ref": "课程复习 · 矩阵函数",
        "sec": "填空题",
        "label": "13",
        "type": "填空",
        "page": "49",
        "pts": 2
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0.5</span><span>0</span><span>1</span><span>0.5</span></span>，求 <math><mrow><mo stretchy=\"false\">&#x00028;</mo><mi>I</mi><mo>&#x02212;</mo><mi>A</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mn>2</mn></msup><msubsup><mo>&#x02211;</mo><mrow><mi>k</mi><mo>&#x0003D;</mo><mn>0</mn></mrow><mo>&#x0221E;</mo></msubsup><msup><mi>A</mi><mi>k</mi></msup></mrow></math>。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0.5</span><span>0</span><span>−1</span><span>0.5</span></span>。",
        "steps": [
          "谱半径 0.5，级数和 (I−A)⁻¹。约掉一个因子即 I−A。"
        ],
        "topic": "几何和",
        "cat": "矩阵级数",
        "link": "4-18",
        "summary": "先看谱半径和标量级数的收敛域。边界上的重根还要检查 Jordan 块引入的多项式因子。",
        "ref": "课程复习 · 级数收敛与绝对收敛",
        "sec": "解答题",
        "label": "2(1)",
        "type": "解答",
        "page": "50",
        "pts": 6
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>1</span><span>4</span><span>0</span><span>2</span><span>0</span><span>0</span><span>3</span><span>1</span></span>，B=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>c</span><span>c</span><span>c</span><span>0</span><span>c</span><span>c</span><span>c</span><span>0</span></span>。求两者指数的行列式和谱半径。",
        "a": "依次为 e⁵、e²、1、exp(max{2Re c,−Re c})。",
        "steps": [
          "按中行展开得 A 的特征根 2,2,1。B 对全一向量作用为 2c 倍，在正交补上为 −c 倍。",
          "行列式取迹的指数。谱半径为特征根实部最大值的指数。"
        ],
        "topic": "指数的谱",
        "cat": "谱半径",
        "link": "4-12",
        "summary": "谱半径是特征值模的最大值。估计时可以用矩阵范数作上界，计算时要先取模再比较。",
        "ref": "课程复习 · 谱半径",
        "sec": "解答题",
        "label": "2(2)",
        "type": "解答",
        "page": "50",
        "pts": 8
      },
      {
        "q": "三阶正规矩阵的特征值为 λ₁、λ₂、λ₃，写出 A⁺ 的特征值与 A 的奇异值。",
        "a": "非零 λⱼ 取倒数，零仍为零。奇异值为各 λⱼ 的模。",
        "steps": [
          "写 A=UΛUᴴ，按四个 Penrose 条件得到 A⁺=UΛ⁺Uᴴ，而 AᴴA 的对角化给出模平方，开方即得。"
        ],
        "topic": "正规矩阵",
        "cat": "正规矩阵",
        "link": "3-18",
        "summary": "正规性要求矩阵与其共轭转置可交换。在复数域上，这等价于可酉相似对角化。",
        "ref": "课程复习 · 正规矩阵谱定理",
        "sec": "解答题",
        "label": "2(3)",
        "type": "解答",
        "page": "50",
        "pts": 6
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>0</span><span>−4</span><span>0</span><span>1</span><span>−4</span><span>0</span><span>1</span><span>−2</span><span>−2</span></span>。求最小多项式与 Jordan 形。判断 <math><mrow><mi>f</mi><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><msubsup><mo>&#x02211;</mo><mrow><mi>n</mi><mo>&#x0003D;</mo><mn>0</mn></mrow><mo>&#x0221E;</mo></msubsup><mo stretchy=\"false\">&#x00028;</mo><mi>A</mi><mo>&#x0002F;</mo><mn>3</mn><msup><mo stretchy=\"false\">&#x00029;</mo><mi>n</mi></msup></mrow></math> 是否收敛，并直接求其谱半径。",
        "a": "m=(λ+2)²，J=diag(J₂(−2),−2)，收敛，ρ(f(A))=3/5。",
        "steps": [
          "N=A+2I 的三行均为 (1,−2,0) 的倍数，直接相乘 N²=0 且 N≠0，最大块为二阶。",
          "ρ(A/3)=2/3，故收敛。按谱映射，唯一特征值为 1/(1+2/3)=3/5。"
        ],
        "topic": "几何级数的谱",
        "cat": "矩阵级数",
        "link": "4-18",
        "summary": "先看谱半径和标量级数的收敛域。边界上的重根还要检查 Jordan 块引入的多项式因子。",
        "ref": "课程复习 · 级数收敛与绝对收敛",
        "sec": "解答题",
        "label": "三",
        "type": "解答",
        "page": "50",
        "pts": 12
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>1</span><span>1</span><span>1</span></span>，b=(1,1,2)ᵀ。求完整及简化 SVD，用其计算 A⁺，求极小范数解或极小二乘解。",
        "a": "A⁺=⅓<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>−1</span><span>1</span><span>−1</span><span>2</span><span>1</span></span>，极小范数解 (1,1)ᵀ。",
        "steps": [
          "AᵀA=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>1</span><span>1</span><span>2</span></span>，特征值 3,1，V 取 (1,1)ᵀ/√2、(1,−1)ᵀ/√2。",
          "按 Avⱼ/σⱼ 得 u₁=(1,1,2)ᵀ/√6，u₂=(1,−1,0)ᵀ/√2，故简化式 (u₁,u₂)diag(√3,1)Vᵀ。补 (1,1,−1)ᵀ/√3，Σ 添零行即完整式。",
          "用 V diag(1/√3,1)(u₁,u₂)ᵀ 得伪逆。乘 b 得 (1,1)ᵀ，代回成立且列满秩，解唯一。"
        ],
        "topic": "SVD 与求解",
        "cat": "奇异值分解与极分解",
        "link": "7-10",
        "summary": "对非零奇异值取倒数，再交换左右奇异向量即可得到伪逆。零奇异值仍对应零。",
        "ref": "课程复习 · 奇异值分解与极分解",
        "sec": "解答题",
        "label": "四",
        "type": "解答",
        "page": "51",
        "pts": 14,
        "more": [
          "3-6"
        ]
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>4</span><span>3</span><span>2</span></span>，B=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>0</span><span>0</span><span>1</span><span>1</span><span>1</span><span>1</span><span>−1</span><span>3</span></span>，D=diag(A,B)。求 exp(tA)、其逆、exp(tB)、exp(tD)。",
        "a": "记 u=exp(5t)，v=exp(−2t)。exp(tA)=⅐<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>3u+4v</span><span>4u−4v</span><span>3u−3v</span><span>4u+3v</span></span>，逆将 t 换成 −t。exp(tB)=exp(2t)<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>t</span><span>1−t</span><span>t</span><span>t</span><span>−t</span><span>1+t</span></span>。",
        "steps": [
          "A 的特征方程 λ²−3λ−10=0，投影 P=(A+2I)/7，Q=I−P，所以指数为 uP+vQ。",
          "B−2I 非零且平方为零，指数只保留常数与一次项，再乘 exp(2t)。",
          "D 的各次幂逐块计算，所以 exp(tD)=diag(exp(tA),exp(tB))。"
        ],
        "topic": "分块指数",
        "cat": "矩阵指数",
        "link": "4-20",
        "summary": "矩阵指数的常数项是 I。可交换的矩阵之和可以拆成指数的乘积，幂零部分的级数会截断。",
        "ref": "课程复习 · 矩阵函数",
        "sec": "解答题",
        "label": "五",
        "type": "解答",
        "page": "52",
        "pts": 16
      },
      {
        "q": "证明 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>A</span><span>C</span><span>0</span><span>B</span></span> 正规当且仅当 A、B 均正规且 C=0。",
        "a": "充要条件成立。",
        "steps": [
          "比较与共轭转置两种乘积的左上块得 AAᴴ+CCᴴ=AᴴA。取迹得 tr(CCᴴ)=0，故 C=0。",
          "此时两种乘积均为块对角阵，分别比较两对角块即得 A、B 正规。反向逐块相乘即可。"
        ],
        "topic": "分块正规性",
        "cat": "正规矩阵",
        "link": "3-18",
        "summary": "正规性要求矩阵与其共轭转置可交换。在复数域上，这等价于可酉相似对角化。",
        "ref": "课程复习 · 正规矩阵谱定理",
        "sec": "解答题",
        "label": "六",
        "type": "解答",
        "page": "52",
        "pts": 12
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "13a",
    "title": "2013.01 · A 卷",
    "note": "判断题原为 25 个题号、30 个判断，分开判分。其余按各大题总分分配练习分。 汇编第 53–58 页。",
    "src": "北航矩阵论历年真题汇编 2004–2026",
    "items": [
      {
        "q": "对任意同阶 A 和单位阵 I，有 exp(tI)=exp(t)I 且 exp(t(A+I))=exp(tI)exp(tA)=exp(t)exp(tA)。",
        "a": "对",
        "steps": [
          "I 的各次幂仍为 I，故第一式由展开得到。I 与 A 交换，因此和的指数可拆成指数乘积。"
        ],
        "topic": "可交换指数",
        "cat": "矩阵指数",
        "link": "4-20",
        "summary": "矩阵指数的常数项是 I。可交换的矩阵之和可以拆成指数的乘积，幂零部分的级数会截断。",
        "ref": "课程复习 · 矩阵函数",
        "sec": "判断题",
        "label": "1",
        "type": "判断",
        "page": "53",
        "pts": 1
      },
      {
        "q": "B 列满秩、C 行满秩，则 B⁺B=I，CC⁺=I。",
        "a": "对",
        "steps": [
          "分别用 (BᴴB)⁻¹Bᴴ 和 Cᴴ(CCᴴ)⁻¹ 代入，两个可逆 Gram 阵与逆抵消。"
        ],
        "topic": "左右逆",
        "cat": "广义逆",
        "link": "3-6",
        "summary": "用 AXA=A、XAX=X 及 AX、XA 均自伴来验证伪逆。只有满秩条件合适时才能直接使用单侧逆公式。",
        "ref": "课程复习 · 伪逆的简化",
        "sec": "判断题",
        "label": "2",
        "type": "判断",
        "page": "53",
        "pts": 1
      },
      {
        "q": "B 列满秩、C 行满秩，则 B⁺=(BᴴB)⁻¹Bᴴ，C⁺=Cᴴ(CCᴴ)⁻¹。",
        "a": "对",
        "steps": [
          "满秩保证两个逆存在。前者是左逆，后者为右逆，反向乘积都是自伴投影，故各满足四条方程。"
        ],
        "topic": "伪逆公式",
        "cat": "广义逆",
        "link": "3-6",
        "summary": "用 AXA=A、XAX=X 及 AX、XA 均自伴来验证伪逆。只有满秩条件合适时才能直接使用单侧逆公式。",
        "ref": "课程复习 · 伪逆的简化",
        "sec": "判断题",
        "label": "3",
        "type": "判断",
        "page": "53",
        "pts": 1
      },
      {
        "q": "A=BC 为满秩分解，则 A⁺=C⁺B⁺。",
        "a": "对",
        "steps": [
          "取 X=C⁺B⁺，由 CC⁺=B⁺B=I 得 AX=BB⁺，XA=C⁺C，均自伴。再乘得 AXA=A、XAX=X，故成立。"
        ],
        "topic": "逆序律",
        "cat": "广义逆",
        "link": "3-6",
        "summary": "用 AXA=A、XAX=X 及 AX、XA 均自伴来验证伪逆。只有满秩条件合适时才能直接使用单侧逆公式。",
        "ref": "课程复习 · 伪逆的简化",
        "sec": "判断题",
        "label": "4",
        "type": "判断",
        "page": "53",
        "pts": 1
      },
      {
        "q": "复矩阵 A 秩为 1，则 <math><mrow><msup><mi>A</mi><mo>&#x0002B;</mo></msup><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><msub><mo>&#x02211;</mo><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>&#x0007C;</mo><msub><mi>a</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><msup><mo>&#x0007C;</mo><mn>2</mn></msup><msup><mo stretchy=\"false\">&#x00029;</mo><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup><msup><mi>A</mi><mi>H</mi></msup><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><msub><mo>&#x02211;</mo><mrow><mi>i</mi><mi>j</mi></mrow></msub><msubsup><mi>a</mi><mrow><mi>i</mi><mi>j</mi></mrow><mn>2</mn></msubsup><msup><mo stretchy=\"false\">&#x00029;</mo><mrow><mo>&#x02212;</mo><mn>1</mn></mrow></msup><msup><mi>A</mi><mi>H</mi></msup></mrow></math>。",
        "a": "错",
        "steps": [
          "第一个分母为唯一非零奇异值的平方，正确。取 A=[i]，模平方为 1，普通平方为 −1，两个结果分别是 −i 和 i。"
        ],
        "topic": "复数模平方",
        "cat": "广义逆",
        "link": "3-6",
        "summary": "用 AXA=A、XAX=X 及 AX、XA 均自伴来验证伪逆。只有满秩条件合适时才能直接使用单侧逆公式。",
        "ref": "课程复习 · 伪逆的简化",
        "sec": "判断题",
        "label": "5",
        "type": "判断",
        "page": "53",
        "pts": 1
      },
      {
        "q": "tr(AᴴA)=tr(AAᴴ)=所有矩阵元素模平方之和。",
        "a": "对",
        "steps": [
          "左侧两个迹分别先按列和先按行求平方模，再对所有列或行求和，覆盖全部元素一次。"
        ],
        "topic": "迹恒等式",
        "cat": "基本子空间",
        "link": "4-6",
        "summary": "列向量的内积组成 Gram 矩阵，其对角元是列长度的平方。矩阵与其 Gram 矩阵有相同的零空间。",
        "ref": "课程复习 · Frobenius 范数",
        "sec": "判断题",
        "label": "6",
        "type": "判断",
        "page": "53",
        "pts": 1
      },
      {
        "q": "A²=0 时可能有 A≠0。",
        "a": "对",
        "steps": [
          "取 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>1</span><span>0</span><span>0</span></span>，非零但平方为零。"
        ],
        "topic": "幂零阵",
        "cat": "最小多项式",
        "link": "3-15",
        "summary": "任一零化多项式都被最小多项式整除。最小多项式能分裂为互异的一次因式时，矩阵可对角化。",
        "ref": "课程复习 · 最小多项式",
        "sec": "判断题",
        "label": "7a",
        "type": "判断",
        "page": "53",
        "pts": 1
      },
      {
        "q": "tr(AᴴA)=0 时可能有 A≠0。",
        "a": "错",
        "steps": [
          "迹是所有元素模平方的和，各项非负，总和为零则全部元素为零。"
        ],
        "topic": "正定性",
        "cat": "基本子空间",
        "link": "7-5",
        "summary": "列向量的内积组成 Gram 矩阵，其对角元是列长度的平方。矩阵与其 Gram 矩阵有相同的零空间。",
        "ref": "课程复习 · 四个基本子空间",
        "sec": "判断题",
        "label": "7b",
        "type": "判断",
        "page": "53",
        "pts": 1
      },
      {
        "q": "任意复方阵 A 的特征值模平方和不超过全体元素模平方和。",
        "a": "对",
        "steps": [
          "酉相似化为上三角阵，F 范数不变。仅保留对角元的模平方之和就得到左端，去掉的都是非负项。"
        ],
        "topic": "Schur 不等式",
        "cat": "正规矩阵",
        "link": "3-18",
        "summary": "正规性要求矩阵与其共轭转置可交换。在复数域上，这等价于可酉相似对角化。",
        "ref": "课程复习 · 正规矩阵谱定理",
        "sec": "判断题",
        "label": "8",
        "type": "判断",
        "page": "53",
        "pts": 1
      },
      {
        "q": "A 为酉矩阵，则 A⁺=A⁻¹=Aᴴ。",
        "a": "对",
        "steps": [
          "AᴴA=AAᴴ=I，故共轭转置就是逆。通常逆满足四条伪逆方程。"
        ],
        "topic": "酉矩阵",
        "cat": "酉矩阵与正交矩阵",
        "link": "2-13",
        "summary": "本题考查酉矩阵。下方列出相关定义和判据。",
        "ref": "课程复习 · 酉矩阵与正交矩阵",
        "sec": "判断题",
        "label": "9",
        "type": "判断",
        "page": "53",
        "pts": 1
      },
      {
        "q": "若 AᴴA=I，则 A⁺=Aᴴ。",
        "a": "对",
        "steps": [
          "列满秩公式中 (AᴴA)⁻¹=I，直接得到。"
        ],
        "topic": "列酉矩阵",
        "cat": "广义逆",
        "link": "3-6",
        "summary": "用 AXA=A、XAX=X 及 AX、XA 均自伴来验证伪逆。只有满秩条件合适时才能直接使用单侧逆公式。",
        "ref": "课程复习 · 伪逆的简化",
        "sec": "判断题",
        "label": "10a",
        "type": "判断",
        "page": "53",
        "pts": 1
      },
      {
        "q": "若 AᴴA=I，则 A⁻¹=Aᴴ。",
        "a": "错",
        "steps": [
          "取 A=(1,0)ᵀ，有 AᴴA=1，但 AAᴴ=diag(1,0)。长方阵没有通常的双侧逆。"
        ],
        "topic": "左逆与逆",
        "cat": "广义逆",
        "link": "3-6",
        "summary": "用 AXA=A、XAX=X 及 AX、XA 均自伴来验证伪逆。只有满秩条件合适时才能直接使用单侧逆公式。",
        "ref": "课程复习 · 伪逆的简化",
        "sec": "判断题",
        "label": "10b",
        "type": "判断",
        "page": "53",
        "pts": 1
      },
      {
        "q": "若 A 正规，P 酉，则 PᴴAP 正规。",
        "a": "对",
        "steps": [
          "记 B=PᴴAP，则 BᴴB=PᴴAᴴAP=PᴴAAᴴP=BBᴴ。"
        ],
        "topic": "酉相似",
        "cat": "正规矩阵",
        "link": "3-18",
        "summary": "正规性要求矩阵与其共轭转置可交换。在复数域上，这等价于可酉相似对角化。",
        "ref": "课程复习 · 正规矩阵谱定理",
        "sec": "判断题",
        "label": "11",
        "type": "判断",
        "page": "53",
        "pts": 1
      },
      {
        "q": "A 正规且 f 是多项式，则 f(A) 正规。",
        "a": "对",
        "steps": [
          "取酉对角化 A=UΛUᴴ，得 f(A)=Uf(Λ)Uᴴ，仍可酉对角化。"
        ],
        "topic": "正规阵多项式",
        "cat": "正规矩阵",
        "link": "3-18",
        "summary": "正规性要求矩阵与其共轭转置可交换。在复数域上，这等价于可酉相似对角化。",
        "ref": "课程复习 · 正规矩阵谱定理",
        "sec": "判断题",
        "label": "12",
        "type": "判断",
        "page": "53",
        "pts": 1
      },
      {
        "q": "若 A,B 为同阶正规矩阵，则 AB、A+B 一定正规。",
        "a": "错",
        "steps": [
          "取 A=diag(1,0)，B=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>i</span><span>i</span><span>0</span></span>，二者均正规。AB=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>i</span><span>0</span><span>0</span></span> 的两个 Gram 阵分别为 diag(0,1) 和 diag(1,0)，故已否定命题。"
        ],
        "topic": "和与积",
        "cat": "正规矩阵",
        "link": "3-18",
        "summary": "正规性要求矩阵与其共轭转置可交换。在复数域上，这等价于可酉相似对角化。",
        "ref": "课程复习 · 正规矩阵谱定理",
        "sec": "判断题",
        "label": "13",
        "type": "判断",
        "page": "53",
        "pts": 1
      },
      {
        "q": "A 正规则存在酉阵 P 使 PᴴAP 为对角阵。",
        "a": "对",
        "steps": [
          "Schur 分解先化成上三角阵。正规性使首行与首列长度相同，首行非对角元全为零，递推得对角阵。"
        ],
        "topic": "正规阵定理",
        "cat": "正规矩阵",
        "link": "3-18",
        "summary": "正规性要求矩阵与其共轭转置可交换。在复数域上，这等价于可酉相似对角化。",
        "ref": "课程复习 · 正规矩阵谱定理",
        "sec": "判断题",
        "label": "14",
        "type": "判断",
        "page": "53",
        "pts": 1
      },
      {
        "q": "Schur 定理说明任意 n 阶复方阵均酉相似于对角阵。",
        "a": "错",
        "steps": [
          "只保证上三角阵。反例 J₂(0) 只有一条独立特征向量，连通常相似对角化都做不到。"
        ],
        "topic": "Schur 定理",
        "cat": "对角化",
        "link": "3-16",
        "summary": "每个特征值都要有足够多的独立特征向量。把它们按列排好，列序与对角元的顺序一致。",
        "ref": "课程复习 · 单纯矩阵",
        "sec": "判断题",
        "label": "15",
        "type": "判断",
        "page": "53",
        "pts": 1
      },
      {
        "q": "正规阵 A 的奇异值就是全部特征值的模。",
        "a": "对",
        "steps": [
          "在酉特征基下 AᴴA 的对角元为 ∣λⱼ∣²，取非负平方根。"
        ],
        "topic": "正规阵奇异值",
        "cat": "奇异值分解",
        "link": "7-10",
        "summary": "先求 Gram 矩阵的特征值并取非负平方根。左右奇异向量必须和相同的奇异值配对。",
        "ref": "课程复习 · 奇异值分解与极分解",
        "sec": "判断题",
        "label": "16",
        "type": "判断",
        "page": "53",
        "pts": 1
      },
      {
        "q": "det(exp A)=exp(tr A)，且 exp(−A)exp(A)=I。",
        "a": "对",
        "steps": [
          "三角化后指数的对角元是原对角元的指数，乘积即迹的指数。A 与 −A 交换，乘积为 exp(0)=I。"
        ],
        "topic": "指数性质",
        "cat": "矩阵指数",
        "link": "4-20",
        "summary": "矩阵指数的常数项是 I。可交换的矩阵之和可以拆成指数的乘积，幂零部分的级数会截断。",
        "ref": "课程复习 · 矩阵函数",
        "sec": "判断题",
        "label": "17",
        "type": "判断",
        "page": "53",
        "pts": 1
      },
      {
        "q": "exp(A)⁺=exp(A)⁻¹=exp(−A)。",
        "a": "对",
        "steps": [
          "指数总可逆，逆是负指数，且通常逆满足伪逆的全部条件。"
        ],
        "topic": "指数伪逆",
        "cat": "矩阵指数",
        "link": "4-20",
        "summary": "矩阵指数的常数项是 I。可交换的矩阵之和可以拆成指数的乘积，幂零部分的级数会截断。",
        "ref": "课程复习 · 矩阵函数",
        "sec": "判断题",
        "label": "18",
        "type": "判断",
        "page": "53",
        "pts": 1
      },
      {
        "q": "对任意 A,B 有 (A⊗B)ᴴ=Aᴴ⊗Bᴴ，(A⊗B)⁺=A⁺⊗B⁺。",
        "a": "对",
        "steps": [
          "共轭转置由分块定义得到。用混合乘积法则可将伪逆四条方程分别拆到两个因子上。"
        ],
        "topic": "直积性质",
        "cat": "Kronecker 积",
        "link": "2-10",
        "summary": "Kronecker 积 A⊗B 是以 aᵢⱼB 为块的矩阵。两个方阵直积的特征值是两组特征值的所有两两乘积。",
        "ref": "课程复习 · 相似不变量与乘积",
        "sec": "判断题",
        "label": "19a",
        "type": "判断",
        "page": "53",
        "pts": 1
      },
      {
        "q": "A,B 均可逆，则 A⁺=A⁻¹。",
        "a": "对",
        "steps": [
          "两侧乘 A⁻¹ 都得到单位阵，四个 Penrose 条件成立。"
        ],
        "topic": "通常逆",
        "cat": "广义逆",
        "link": "3-6",
        "summary": "用 AXA=A、XAX=X 及 AX、XA 均自伴来验证伪逆。只有满秩条件合适时才能直接使用单侧逆公式。",
        "ref": "课程复习 · 伪逆的简化",
        "sec": "判断题",
        "label": "19b",
        "type": "判断",
        "page": "53",
        "pts": 1
      },
      {
        "q": "若 A、B 均可逆，(A⊗B)⁻¹=B⁻¹⊗A⁻¹。",
        "a": "错",
        "steps": [
          "正确顺序应是 A⁻¹⊗B⁻¹。取 A=diag(1,2)，B=I₂，正确结果第二对角元是 1，题给的是 1/2。"
        ],
        "topic": "顺序",
        "cat": "Kronecker 积",
        "link": "2-10",
        "summary": "Kronecker 积 A⊗B 是以 aᵢⱼB 为块的矩阵。两个方阵直积的特征值是两组特征值的所有两两乘积。",
        "ref": "课程复习 · 相似不变量与乘积",
        "sec": "判断题",
        "label": "19c",
        "type": "判断",
        "page": "53",
        "pts": 1
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>2</span><span>0</span><span>2</span></span>，B=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>a</span><span>3</span><span>0</span><span>b</span></span>，则 A⊗B 的特征根为 a,b,2a,2b。",
        "a": "对",
        "steps": [
          "上三角直积的两个对角块为 B、2B，读取对角元。"
        ],
        "topic": "直积根",
        "cat": "Kronecker 积",
        "link": "2-10",
        "summary": "Kronecker 积 A⊗B 是以 aᵢⱼB 为块的矩阵。两个方阵直积的特征值是两组特征值的所有两两乘积。",
        "ref": "课程复习 · 相似不变量与乘积",
        "sec": "判断题",
        "label": "20",
        "type": "判断",
        "page": "54",
        "pts": 1
      },
      {
        "q": "若 λ 是 A 的特征值，则 ∣λ∣≤ρ(A)≤‖A‖。",
        "a": "对",
        "steps": [
          "第一步由最大模定义。以特征向量为首列其余为零组成 X，AX=λX，按次乘性约去 ‖X‖ 后对 λ 取最大模。"
        ],
        "topic": "谱半径上界",
        "cat": "谱半径",
        "link": "4-12",
        "summary": "谱半径是特征值模的最大值。估计时可以用矩阵范数作上界，计算时要先取模再比较。",
        "ref": "课程复习 · 谱半径",
        "sec": "判断题",
        "label": "21",
        "type": "判断",
        "page": "54",
        "pts": 1
      },
      {
        "q": "对矩阵范数必有 ‖I‖≥1。",
        "a": "对",
        "steps": [
          "‖I‖=‖I²‖≤‖I‖²，约去正因子即得。"
        ],
        "topic": "单位阵",
        "cat": "范数相容性",
        "link": "4-8",
        "summary": "相容性要求矩阵作用后向量的长度至多为矩阵范数乘原长度。矩阵范数的次乘性则用于估计矩阵乘积。",
        "ref": "课程复习 · 相容性与向量范数",
        "sec": "判断题",
        "label": "22a",
        "type": "判断",
        "page": "54",
        "pts": 1
      },
      {
        "q": "矩阵范数可以满足 ‖I‖&lt;1。",
        "a": "错",
        "steps": [
          "若 0&lt;‖I‖&lt;1，则 ‖I²‖≤‖I‖²&lt;‖I‖，与 I²=I 矛盾。"
        ],
        "topic": "单位阵",
        "cat": "范数相容性",
        "link": "4-8",
        "summary": "相容性要求矩阵作用后向量的长度至多为矩阵范数乘原长度。矩阵范数的次乘性则用于估计矩阵乘积。",
        "ref": "课程复习 · 相容性与向量范数",
        "sec": "判断题",
        "label": "22b",
        "type": "判断",
        "page": "54",
        "pts": 1
      },
      {
        "q": "A 为 m×n，B 为 n×m，则 tr(AB)=tr(BA)，且 tr((AB)²)=tr((BA)²)。",
        "a": "对",
        "steps": [
          "展开两迹均为 ∑ᵢⱼaᵢⱼbⱼᵢ。再把 ABAB 的首个 A 移到末尾得 BABA，第二式也成立。"
        ],
        "topic": "迹的轮换",
        "cat": "特征值",
        "link": "2-9",
        "summary": "本题考查迹的轮换。下方列出相关定义和判据。",
        "ref": "课程复习 · 特征方程",
        "sec": "判断题",
        "label": "23",
        "type": "判断",
        "page": "54",
        "pts": 1
      },
      {
        "q": "若 A²=0，则 exp(tA)=I+tA。",
        "a": "对",
        "steps": [
          "所有二次及以上项含 A²，均为零。"
        ],
        "topic": "指数截断",
        "cat": "矩阵指数",
        "link": "4-20",
        "summary": "矩阵指数的常数项是 I。可交换的矩阵之和可以拆成指数的乘积，幂零部分的级数会截断。",
        "ref": "课程复习 · 矩阵函数",
        "sec": "判断题",
        "label": "24",
        "type": "判断",
        "page": "54",
        "pts": 1
      },
      {
        "q": "若 A³=0，则 exp(tA)=I+tA。",
        "a": "错",
        "steps": [
          "取 A=J₃(0)，A² 的右上角为 1。t=1 时指数还含 A²/2 项。"
        ],
        "topic": "截断阶数",
        "cat": "矩阵指数",
        "link": "4-20",
        "summary": "矩阵指数的常数项是 I。可交换的矩阵之和可以拆成指数的乘积，幂零部分的级数会截断。",
        "ref": "课程复习 · 矩阵函数",
        "sec": "判断题",
        "label": "25",
        "type": "判断",
        "page": "54",
        "pts": 1
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>a</span><span>1</span><span>0</span><span>a</span></span>，∣a∣&lt;1。求 S 为从 k=0 起 Aᵏ 之和，以及 (I−A)²S。",
        "a": "设 h=1/(1−a)，则 S=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>h</span><span>h²</span><span>0</span><span>h</span></span>，第二式为 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1−a</span><span>−1</span><span>0</span><span>1−a</span></span>。",
        "steps": [
          "谱半径为 ∣a∣&lt;1，故 S=(I−A)⁻¹。三角阵求逆得所列两项，代入第二式抵消一次。"
        ],
        "topic": "非对角级数",
        "cat": "矩阵级数",
        "link": "4-18",
        "summary": "先看谱半径和标量级数的收敛域。边界上的重根还要检查 Jordan 块引入的多项式因子。",
        "ref": "课程复习 · 级数收敛与绝对收敛",
        "sec": "解答题",
        "label": "2(1)",
        "type": "解答",
        "page": "54",
        "pts": 5
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>i</span><span>0</span><span>1</span><span>i</span><span>0</span><span>1</span></span>，说明 A⁺=(AᴴA)⁻¹Aᴴ 的条件并求 A⁺。",
        "a": "列满秩。A⁺=⅓<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>−2i</span><span>1</span><span>−i</span><span>1</span><span>−i</span><span>2</span></span>。",
        "steps": [
          "AᴴA=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>i</span><span>−i</span><span>2</span></span>，行列式为 3，故列满秩。",
          "求逆为 ⅓<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>2</span><span>−i</span><span>i</span><span>2</span></span>，右乘 Aᴴ 即得。"
        ],
        "topic": "复矩阵左逆",
        "cat": "广义逆",
        "link": "3-6",
        "summary": "用 AXA=A、XAX=X 及 AX、XA 均自伴来验证伪逆。只有满秩条件合适时才能直接使用单侧逆公式。",
        "ref": "课程复习 · 伪逆的简化",
        "sec": "解答题",
        "label": "2(2)",
        "type": "解答",
        "page": "54",
        "pts": 5
      },
      {
        "q": "exp(tA)=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>cos 3t</span><span>sin 3t</span><span>−sin 3t</span><span>cos 3t</span></span>，求其导数及 A。",
        "a": "导数为 3<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>−sin 3t</span><span>cos 3t</span><span>−cos 3t</span><span>−sin 3t</span></span>，A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>3</span><span>−3</span><span>0</span></span>。",
        "steps": [
          "各项用链式法则求导，再取 t=0 时的导数 A exp(0)=A。"
        ],
        "topic": "旋转生成元",
        "cat": "函数矩阵的微积分",
        "link": "7-15",
        "summary": "矩阵函数对标量 t 求导可以逐项进行。已知指数或正弦矩阵时，在零点求导即可读出生成矩阵。",
        "ref": "课程复习 · 函数矩阵的微积分",
        "sec": "解答题",
        "label": "2(3)",
        "type": "解答",
        "page": "54",
        "pts": 5
      },
      {
        "q": "P 酉，A=P diag(λ₁,λ₂)Pᴴ。求 Aᴴ、AᴴA、奇异值。",
        "a": "共用基 P，两个对角阵分别为特征值的共轭及模平方。奇异值为 ∣λ₁∣、∣λ₂∣。",
        "steps": [
          "写 Λ=diag(λ₁,λ₂)。取共轭转置 Aᴴ=PΛᴴPᴴ，相乘 AᴴA=PΛᴴΛPᴴ，按定义开方。"
        ],
        "topic": "正规阵",
        "cat": "正规矩阵",
        "link": "3-18",
        "summary": "正规性要求矩阵与其共轭转置可交换。在复数域上，这等价于可酉相似对角化。",
        "ref": "课程复习 · 正规矩阵谱定理",
        "sec": "解答题",
        "label": "3(1)",
        "type": "解答",
        "page": "55",
        "pts": 6
      },
      {
        "q": "求 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>i</span><span>1</span><span>1</span><span>i</span></span> 的奇异值与 SVD。",
        "a": "两奇异值均为 √2，U=A/√2，Σ=√2I，V=I。",
        "steps": [
          "两列内积 −i+i=0，长度均为 √2，故 AᴴA=2I。把两列同时归一化即得酉矩阵 U。"
        ],
        "topic": "正交列",
        "cat": "奇异值分解",
        "link": "7-10",
        "summary": "先求 Gram 矩阵的特征值并取非负平方根。左右奇异向量必须和相同的奇异值配对。",
        "ref": "课程复习 · 奇异值分解与极分解",
        "sec": "解答题",
        "label": "3(2)",
        "type": "解答",
        "page": "55",
        "pts": 6
      },
      {
        "q": "三阶 A 对角元为 0，非对角元全为复数 c。求特征值、谱半径、det(exp A)、几何级数收敛条件，并说明正规性及奇异值。",
        "a": "2c,−c,−c，ρ=2∣c∣，行列式为 1，收敛当且仅当 ∣c∣&lt;1/2。奇异值 2∣c∣,∣c∣,∣c∣。",
        "steps": [
          "令 u=(1,1,1)ᵀ。A=c(uuᵀ−I)，在 u 上为 2c 倍，在其正交补为 −c 倍，故有标准正交特征基。",
          "正规阵奇异值为特征值模。迹为零，故指数行列式为 1。几何级数要求谱半径严格小于 1。"
        ],
        "topic": "复参数矩阵",
        "cat": "矩阵级数",
        "link": "4-18",
        "summary": "先看谱半径和标量级数的收敛域。边界上的重根还要检查 Jordan 块引入的多项式因子。",
        "ref": "课程复习 · 级数收敛与绝对收敛",
        "sec": "解答题",
        "label": "3(3)",
        "type": "解答",
        "page": "55",
        "pts": 6
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span><span>2</span><span>0</span><span>0</span><span>1</span><span>1</span></span>，验证单纯性，求最小式和 sin(πA)。",
        "a": "可对角化，m=(x−1)(x−2)，sin(πA)=0。",
        "steps": [
          "P=A−I 满足 P²=P，秩一，故 A 有特征值 1、2 且无高阶块。正弦在 π、2π 处均为零。"
        ],
        "topic": "最小式",
        "cat": "最小多项式",
        "link": "3-15",
        "summary": "任一零化多项式都被最小多项式整除。最小多项式能分裂为互异的一次因式时，矩阵可对角化。",
        "ref": "课程复习 · 最小多项式",
        "sec": "解答题",
        "label": "4(1)",
        "type": "解答",
        "page": "56",
        "pts": 6
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>−1</span><span>−2</span><span>6</span><span>−1</span><span>0</span><span>3</span><span>−1</span><span>−1</span><span>4</span></span>，求 (A−I)²、ρ(A)。用定义推出 exp(t(A−I)) 和 exp(tA)。",
        "a": "0，1。exp(tA)=exp(t)<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1−2t</span><span>−2t</span><span>6t</span><span>−t</span><span>1−t</span><span>3t</span><span>−t</span><span>−t</span><span>1+3t</span></span>。",
        "steps": [
          "N=A−I=(2,1,1)ᵀ(−1,−1,3) 满足 N²=0，故 A 的特征值全为 1。",
          "级数截断得 exp(tN)=I+tN。由于 I 与 N 交换，乘 exp(t) 即得。"
        ],
        "topic": "幂零分解",
        "cat": "矩阵指数",
        "link": "4-20",
        "summary": "矩阵指数的常数项是 I。可交换的矩阵之和可以拆成指数的乘积，幂零部分的级数会截断。",
        "ref": "课程复习 · 矩阵函数",
        "sec": "解答题",
        "label": "4(2)",
        "type": "解答",
        "page": "56",
        "pts": 6
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>0</span><span>0</span><span>1</span><span>1</span><span>1</span><span>1</span><span>−1</span><span>3</span></span>，求最小式、exp(tA)，并解 x′=Ax，x(0)=(0,0,1)ᵀ。",
        "a": "m=(λ−2)²。exp(tA)=exp(2t)<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>0</span><span>t</span><span>1−t</span><span>t</span><span>t</span><span>−t</span><span>1+t</span></span>，x=exp(2t)(0,t,1+t)ᵀ。",
        "steps": [
          "N=A−2I 的后两行相同，非零且 N²=0，故极小式为二次。",
          "指数为 exp(2t)(I+tN)，乘初值就是取第三列。"
        ],
        "topic": "指数与初值",
        "cat": "微分方程",
        "link": "6-10",
        "summary": "先计算齐次系统的矩阵指数。非齐次项需要先乘传播矩阵，再从初始时刻积分到 t。",
        "ref": "课程复习 · 正交化与常系数系统",
        "sec": "解答题",
        "label": "五",
        "type": "解答",
        "page": "57",
        "pts": 8,
        "more": [
          "4-26"
        ]
      },
      {
        "q": "B=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>3</span><span>3</span><span>3</span><span>1</span><span>1</span><span>1</span></span>，D=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>1</span><span>1</span><span>1</span></span>，A=diag(B,D)，b=(1,0,0,1)ᵀ。求 A⁺ 与相应的极小范数解或最佳极小二乘解。",
        "a": "A⁺=diag(Bᵀ/30,D/4)，最佳极小二乘解 (1/10,1/10,1/10,1/4,1/4)ᵀ。",
        "steps": [
          "两个块均秩一，分别除以元素平方和 30 与 4 得各自转置的系数。",
          "D 的两行完全相同，末两分量要求 0 与 1，故不相容。将伪逆乘 b 即得最小范数最小二乘解。"
        ],
        "topic": "分块最小二乘",
        "cat": "最小二乘",
        "link": "6-9",
        "summary": "最小二乘解使残差垂直于列空间。其中垂直于零空间的那个解范数最小。",
        "ref": "课程复习 · 满秩分解与广义逆",
        "sec": "解答题",
        "label": "六",
        "type": "解答",
        "page": "57",
        "pts": 7
      },
      {
        "q": "证明 tr(AᴴA)=0 则 A=0。",
        "a": "A 必为零矩阵。",
        "steps": [
          "AᴴA 的每个对角元为对应列模长的平方。迹为零迫使所有列长度均为零，故每列都是零向量。"
        ],
        "topic": "元素模平方和",
        "cat": "基本子空间",
        "link": "4-6",
        "summary": "列向量的内积组成 Gram 矩阵，其对角元是列长度的平方。矩阵与其 Gram 矩阵有相同的零空间。",
        "ref": "课程复习 · Frobenius 范数",
        "sec": "解答题",
        "label": "7(1)",
        "type": "解答",
        "page": "58",
        "pts": 2
      },
      {
        "q": "证明若 A²=AᴴA，则 A 是 Hermite 矩阵。",
        "a": "A=Aᴴ。",
        "steps": [
          "设 D=A−Aᴴ。由假设取共轭转置得 (Aᴴ)²=AᴴA。",
          "展开 tr(DᴴD)=tr(AᴴA)−tr((Aᴴ)²)−tr(A²)+tr(AAᴴ)=0。由第一问 D=0，故得证。"
        ],
        "topic": "自伴性",
        "cat": "正定性与三角分解",
        "link": "1-9",
        "summary": "自伴矩阵与其共轭转置相等。要证矩阵为零，可证它的所有元素模平方和为零。",
        "ref": "课程复习 · Hermite 二次型",
        "sec": "解答题",
        "label": "7(2)",
        "type": "解答",
        "page": "58",
        "pts": 8
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "16b",
    "title": "2015–2016 · 矩阵论 B",
    "note": "第一大题按可见 7 道填空分组，各组按空数计分。第 2 题的因子次数与个数矛盾，解析中说明。 汇编第 59–60 页。",
    "src": "北航矩阵论历年真题汇编 2004–2026",
    "items": [
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>2</span><span>−2</span><span>0</span><span>−1</span><span>0</span><span>0</span><span>−1</span><span>0</span><span>−2</span><span>1</span><span>1</span><span>0</span><span>1</span><span>−2</span></span>，求秩与零度。",
        "a": "4，0。",
        "steps": [
          "第三行加第一行得 (0,0,0,−1)，第四行减第一行得 (0,0,−1,0)。",
          "交换末两行得到四个非零主元，因此满秩，核维数为 4−4。"
        ],
        "topic": "秩与零度",
        "cat": "单侧逆与秩",
        "link": "3-4",
        "summary": "本题考查秩与零度。下方列出相关定义和判据。",
        "ref": "课程复习 · 单侧逆与秩",
        "sec": "填空题",
        "label": "1",
        "type": "填空",
        "page": "59",
        "pts": 4
      },
      {
        "q": "特征矩阵的不变因子列为 1、λ²+1、(λ²+1)(λ+1)²，求实、复初等因子、最小多项式与 Jordan 形。",
        "a": "按非单位因子解读，m=(λ²+1)(λ+1)²，J=diag(i,i,−i,−i,J₂(−1))。",
        "steps": [
          "实域中 λ²+1 不可约，出现两次，另有 (λ+1)²。复域将前者拆成 λ−i、λ+i，各两次。",
          "最大不变因子即最小多项式，各初等因子逐一写块。",
          "注意所列次数和为 6，若为六阶特征矩阵，完整列表应有四个单位因子。若题面三个因子已是全部，则不存在这样的 A。"
        ],
        "topic": "因子与 Jordan 形",
        "cat": "不变因子",
        "link": "3-26",
        "summary": "同一特征值的初等因子按指数升序右对齐，再逐列相乘得到不变因子。最大不变因子就是最小多项式。",
        "ref": "课程复习 · 不变因子与初等因子",
        "sec": "填空题",
        "label": "2",
        "type": "填空",
        "page": "59",
        "pts": 8
      },
      {
        "q": "正交矩阵 A 的 ρ(A) 和 ρ(A⁵) 为何？",
        "a": "均为 1。",
        "steps": [
          "正交矩阵保二范数，故每个复特征值的模为 1。",
          "五次幂的特征值为原根五次方，模仍为 1。"
        ],
        "topic": "正交矩阵的谱",
        "cat": "谱半径",
        "link": "4-12",
        "summary": "谱半径是特征值模的最大值。估计时可以用矩阵范数作上界，计算时要先取模再比较。",
        "ref": "课程复习 · 谱半径",
        "sec": "填空题",
        "label": "3",
        "type": "填空",
        "page": "59",
        "pts": 4
      },
      {
        "q": "E 为幂等矩阵，特征值可能是什么？若迹为 5，求秩。",
        "a": "0 或 1，秩为 5。",
        "steps": [
          "E²=E 给出无重根零化式 λ(λ−1)，故可对角化。",
          "对角形中 1 的个数既是迹又是秩。"
        ],
        "topic": "幂等矩阵",
        "cat": "最小多项式",
        "link": "3-15",
        "summary": "任一零化多项式都被最小多项式整除。最小多项式能分裂为互异的一次因式时，矩阵可对角化。",
        "ref": "课程复习 · 最小多项式",
        "sec": "填空题",
        "label": "4",
        "type": "填空",
        "page": "59",
        "pts": 4
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>−1</span><span>0</span><span>0</span><span>1</span><span>0</span><span>2</span><span>1</span><span>0</span><span>0</span><span>1</span><span>2</span><span>0</span><span>1</span><span>0</span><span>0</span><span>−1</span></span>，x=(1,2,3,4)ᵀ。求 ‖A‖F、‖A‖₂、‖Ax‖∞。",
        "a": "√14，3，8。",
        "steps": [
          "所有元素平方和为 4+10=14。把第 1、4 维和第 2、3 维分别合并，两个对称块的特征值是 0,−2 和 3,1，最大模为 3。",
          "Ax=(3,7,8,−3)ᵀ，最大模为 8。"
        ],
        "topic": "不同范数",
        "cat": "范数",
        "link": "4-10",
        "summary": "先分清向量与矩阵的范数。向量二范数是模平方和的平方根，矩阵谱范数是最大奇异值。",
        "ref": "课程复习 · 列和、行和与谱范数",
        "sec": "填空题",
        "label": "5",
        "type": "填空",
        "page": "59",
        "pts": 6
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>−1</span><span>1</span><span>0</span><span>−4</span><span>3</span><span>0</span><span>1</span><span>0</span><span>2</span></span>，求 A⁷−A⁵−19A⁴+28A³+6A−4I。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>−21</span><span>16</span><span>0</span><span>−64</span><span>43</span><span>0</span><span>19</span><span>−3</span><span>24</span></span>。",
        "steps": [
          "特征多项式为 (x−1)²(x−2)。原式对应 f 满足 f(1)=11、f′(1)=16、f(2)=24。",
          "设余式 ax²+bx+c，列 a+b+c=11，2a+b=16，4a+2b+c=24，解得 −3、22、−8。代 −3A²+22A−8I。"
        ],
        "topic": "矩阵高次降幂",
        "cat": "Cayley–Hamilton 定理",
        "link": "3-14",
        "summary": "本题考查矩阵高次降幂。下方列出相关定义和判据。",
        "ref": "课程复习 · Cayley–Hamilton 定理",
        "sec": "填空题",
        "label": "6",
        "type": "填空",
        "page": "59",
        "pts": 2
      },
      {
        "q": "A=⅛<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>−3</span><span>6</span><span>10</span></span>，求 <math><mrow><msubsup><mo>&#x02211;</mo><mrow><mi>k</mi><mo>&#x0003D;</mo><mn>1</mn></mrow><mrow><mo>&#x0221E;</mo></mrow></msubsup><mi>k</mi><msup><mi>A</mi><mi>k</mi></msup></mrow></math>。",
        "a": "<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>−52</span><span>−54</span><span>108</span><span>110</span></span>。",
        "steps": [
          "解特征方程得 1/2、7/8，故绝对收敛。记和为 S，错位相减得 (I−A)S=A(I−A)⁻¹。",
          "代入 (I−A)⁻¹=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>−4</span><span>−6</span><span>12</span><span>14</span></span>，计算 S=A(I−A)⁻²。"
        ],
        "topic": "加权级数",
        "cat": "矩阵级数",
        "link": "4-18",
        "summary": "先看谱半径和标量级数的收敛域。边界上的重根还要检查 Jordan 块引入的多项式因子。",
        "ref": "课程复习 · 级数收敛与绝对收敛",
        "sec": "填空题",
        "label": "7",
        "type": "填空",
        "page": "59",
        "pts": 2
      },
      {
        "q": "求 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2</span><span>2</span><span>1</span><span>0</span><span>2</span><span>2</span><span>2</span><span>1</span><span>2</span></span> 的 QR 分解。",
        "a": "Q 的列为 (1,0,1)ᵀ/√2、(1,4,−1)ᵀ/(3√2)、(−2,1,2)ᵀ/3。R=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>2√2</span><span>3√2/2</span><span>3√2/2</span><span>0</span><span>3√2/2</span><span>7√2/6</span><span>0</span><span>0</span><span>4/3</span></span>。",
        "steps": [
          "第一列归一化得 q₁。从第二列减去 q₁(q₁ᵀa₂)，得 (1/2,2,−1/2)ᵀ，归一化为 q₂。",
          "从第三列依次扣除投影 (3√2/2)q₁ 与 (7√2/6)q₂，余向量为 (−8,4,8)ᵀ/9，归一化为 q₃。",
          "取 R=QᵀA，三列的投影系数及余向量长度即上述各列。"
        ],
        "topic": "Gram–Schmidt",
        "cat": "QR 分解",
        "link": "3-10",
        "summary": "按列扣除在前面单位向量上的正交投影，再把剩余向量单位化。投影系数和余向量长度构成 R。",
        "ref": "课程复习 · QR 分解",
        "sec": "解答题",
        "label": "二",
        "type": "解答",
        "page": "59",
        "pts": 10
      },
      {
        "q": "V₁={(a,a,a,b)}，V₂=L((1,0,1,0),(0,1,0,1))。求和与交的基和维数。",
        "a": "交基为 (1,1,1,1)，维数 1。和基为 (1,0,1,0)、(0,1,0,1)、(0,0,0,1)，维数 3。",
        "steps": [
          "V₂ 中向量形为 (s,t,s,t)，要在 V₁ 内需 s=t，故求得交基。",
          "维数公式给出 2+2−1=3。在 V₂ 基外补 V₁ 中不属于 V₂ 的末单位向量即得。"
        ],
        "topic": "交与和",
        "cat": "子空间与直和",
        "link": "1-13",
        "summary": "交空间的向量要同时满足两组条件。和空间可将两组生成向量拼接后选出极大无关组。",
        "ref": "课程复习 · 交空间求基",
        "sec": "解答题",
        "label": "三",
        "type": "解答",
        "page": "59",
        "pts": 10
      },
      {
        "q": "求 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>−3</span><span>3</span><span>3</span><span>−5</span><span>3</span><span>6</span><span>−6</span><span>4</span></span> 的谱分解。",
        "a": "A=4P−2Q，其中 P=½<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>−1</span><span>1</span><span>1</span><span>−1</span><span>1</span><span>2</span><span>−2</span><span>2</span></span>，Q=I−P。",
        "steps": [
          "A+2I=3(1,1,2)ᵀ(1,−1,1)，两向量内积为 2，故 (A+2I)²=6(A+2I)。",
          "P=(A+2I)/6 是秩一投影，Q 是秩二投影。AP=4P，AQ=−2Q，且 PQ=0。"
        ],
        "topic": "互补谱投影",
        "cat": "谱分解",
        "link": "6-5",
        "summary": "可对角化时，每个不同的特征值对应一个投影。先求投影，再把特征值代入函数，投影保持不变。",
        "ref": "课程复习 · 谱分解与逆矩阵估计",
        "sec": "解答题",
        "label": "四",
        "type": "解答",
        "page": "59",
        "pts": 10
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>−1</span><span>1</span><span>2</span><span>1</span><span>−1</span><span>0</span><span>1</span></span>，b(t)=exp(2t)(−1,0,1)ᵀ。求 exp(tA) 和 x′=Ax+b，x(0)=(0,1,0)ᵀ 的解。",
        "a": "记 u=exp(2t)，指数为 ½<span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1+u</span><span>0</span><span>1−u</span><span>u−1</span><span>2u</span><span>u−1</span><span>1−u</span><span>0</span><span>1+u</span></span>，x=u<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>−t</span><span>1</span><span>t</span></span>。",
        "steps": [
          "相乘得 A²=2A，故指数为 I+(u−1)A/2。",
          "令 v=(−1,0,1)ᵀ，Av=2v，Ax₀=2x₀。常数变易积分中 exp((t−s)A)exp(2s)v=uv。",
          "从 0 积到 t 得 tuv，加齐次解 ux₀。"
        ],
        "topic": "共振项",
        "cat": "微分方程",
        "link": "6-10",
        "summary": "先计算齐次系统的矩阵指数。非齐次项需要先乘传播矩阵，再从初始时刻积分到 t。",
        "ref": "课程复习 · 正交化与常系数系统",
        "sec": "解答题",
        "label": "五",
        "type": "解答",
        "page": "60",
        "pts": 10,
        "more": [
          "4-26"
        ]
      },
      {
        "q": "用盖尔圆隔离 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span><span>9</span><span>1.3</span><span>−2</span><span>1</span><span>0</span><span>15</span><span>1.4</span><span>0</span><span>−1</span><span>0</span><span>4</span></span> 的特征值，要求画图表示。",
        "a": "四个实特征值各落在一个区间内，分别为 [0,2]、[3,5]、[5.1,12.9]、[13,17]。",
        "steps": [
          "行圆心为 1、9、15、4，半径为 1、4.3、2.4、1。第一盘孤立，其余三盘连通。<figure class=\"discs\"><figcaption>原矩阵的行盖尔圆盘</figcaption><svg viewBox=\"0 0 610 370\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　1，半径 1。D₂　9，半径 4.3。D₃　15，半径 2.4。D₄　4，半径 1\"><rect width=\"610\" height=\"370\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V345\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"364\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M101.62 17 V345\" stroke=\"#dae6eb\"/><text x=\"101.62\" y=\"364\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M160.24 17 V345\" stroke=\"#dae6eb\"/><text x=\"160.24\" y=\"364\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M218.86 17 V345\" stroke=\"#dae6eb\"/><text x=\"218.86\" y=\"364\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M277.48 17 V345\" stroke=\"#dae6eb\"/><text x=\"277.48\" y=\"364\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M336.1 17 V345\" stroke=\"#dae6eb\"/><text x=\"336.1\" y=\"364\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">10</text><path d=\"M394.72 17 V345\" stroke=\"#dae6eb\"/><text x=\"394.72\" y=\"364\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">12</text><path d=\"M453.34 17 V345\" stroke=\"#dae6eb\"/><text x=\"453.34\" y=\"364\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">14</text><path d=\"M511.97 17 V345\" stroke=\"#dae6eb\"/><text x=\"511.97\" y=\"364\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">16</text><path d=\"M570.59 17 V345\" stroke=\"#dae6eb\"/><text x=\"570.59\" y=\"364\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">18</text><path d=\"M32 302.24 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"308.24\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−4</text><path d=\"M32 243.62 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"249.62\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 185.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"191.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 126.38 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"132.38\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 67.76 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"73.76\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M31 185.0 H589 l-9 -4 m9 4 l-9 4 M43.0 345 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"175.0\">Re</text><text x=\"52.0\" y=\"22\">Im</text></g><circle cx=\"306.79\" cy=\"185.0\" r=\"126.03\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"306.79\" cy=\"185.0\" r=\"4\" fill=\"#365ec0\"/><text x=\"306.79\" y=\"46.97\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"482.66\" cy=\"185.0\" r=\"70.34\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"482.66\" cy=\"185.0\" r=\"4\" fill=\"#a44c10\"/><text x=\"482.66\" y=\"102.66\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"72.31\" cy=\"185.0\" r=\"29.31\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"72.31\" cy=\"185.0\" r=\"4\" fill=\"#006d66\"/><text x=\"72.31\" y=\"143.69\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"160.24\" cy=\"185.0\" r=\"29.31\" fill=\"#814298\" fill-opacity=\".11\" stroke=\"#814298\" stroke-width=\"2.6\"/><circle cx=\"160.24\" cy=\"185.0\" r=\"4\" fill=\"#814298\"/><text x=\"160.24\" y=\"143.69\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#814298\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₄</text><g class=\"eigmarks\"><path d=\"M62.730000000000004 179.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M143.17 179.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M315.82 179.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M476.28 179.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　1，半径 1</span><span style=\"color:#365ec0\">D₂　9，半径 4.3</span><span style=\"color:#a44c10\">D₃　15，半径 2.4</span><span style=\"color:#814298\">D₄　4，半径 1</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 0.878，3.622，9.513，14.987。这些近似值仅用于核对图形。</p></details></figure>",
          "取 D=diag(5/3,1,1,1)，左乘 D 放大第一行，右乘 D⁻¹ 缩小第一列。所得相似阵为 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>5/3</span><span>0</span><span>0</span><span>0.6</span><span>9</span><span>1.3</span><span>−2</span><span>0.6</span><span>0</span><span>15</span><span>1.4</span><span>0</span><span>−1</span><span>0</span><span>4</span></span>。",
          "新半径依次为 5/3、3.9、2、1。按圆心从小到大，邻盘圆心距 3、5、6 都严格大于半径和 8/3、4.9、5.9。<figure class=\"discs\"><figcaption>隔离后的行盖尔圆盘</figcaption><svg viewBox=\"0 0 610 343\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　1，半径 5/3。D₂　9，半径 3.9。D₃　15，半径 2。D₄　4，半径 1\"><rect width=\"610\" height=\"343\" fill=\"#fbfdfd\"/><path d=\"M62.25 17 V318\" stroke=\"#dae6eb\"/><text x=\"62.25\" y=\"337\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M119.98 17 V318\" stroke=\"#dae6eb\"/><text x=\"119.98\" y=\"337\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M177.72 17 V318\" stroke=\"#dae6eb\"/><text x=\"177.72\" y=\"337\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M235.45 17 V318\" stroke=\"#dae6eb\"/><text x=\"235.45\" y=\"337\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M293.19 17 V318\" stroke=\"#dae6eb\"/><text x=\"293.19\" y=\"337\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M350.92 17 V318\" stroke=\"#dae6eb\"/><text x=\"350.92\" y=\"337\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">10</text><path d=\"M408.66 17 V318\" stroke=\"#dae6eb\"/><text x=\"408.66\" y=\"337\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">12</text><path d=\"M466.4 17 V318\" stroke=\"#dae6eb\"/><text x=\"466.4\" y=\"337\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">14</text><path d=\"M524.13 17 V318\" stroke=\"#dae6eb\"/><text x=\"524.13\" y=\"337\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">16</text><path d=\"M32 286.97 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"292.97\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−4</text><path d=\"M32 229.24 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"235.24\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 171.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"177.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 113.76 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"119.76\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 56.03 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"62.03\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">4</text><path d=\"M31 171.5 H589 l-9 -4 m9 4 l-9 4 M62.25 318 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"161.5\">Re</text><text x=\"71.25\" y=\"22\">Im</text></g><circle cx=\"322.06\" cy=\"171.5\" r=\"112.58\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"322.06\" cy=\"171.5\" r=\"4\" fill=\"#365ec0\"/><text x=\"322.06\" y=\"46.92\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"495.26\" cy=\"171.5\" r=\"57.74\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"495.26\" cy=\"171.5\" r=\"4\" fill=\"#a44c10\"/><text x=\"495.26\" y=\"101.75999999999999\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"91.11\" cy=\"171.5\" r=\"48.11\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"91.11\" cy=\"171.5\" r=\"4\" fill=\"#006d66\"/><text x=\"91.11\" y=\"111.39\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"177.72\" cy=\"171.5\" r=\"28.87\" fill=\"#814298\" fill-opacity=\".11\" stroke=\"#814298\" stroke-width=\"2.6\"/><circle cx=\"177.72\" cy=\"171.5\" r=\"4\" fill=\"#814298\"/><text x=\"177.72\" y=\"130.63\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#814298\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₄</text><g class=\"eigmarks\"><path d=\"M81.59 165.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M160.81 165.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M330.85 165.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M488.9 165.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　1，半径 5/3</span><span style=\"color:#365ec0\">D₂　9，半径 3.9</span><span style=\"color:#a44c10\">D₃　15，半径 2</span><span style=\"color:#814298\">D₄　4，半径 1</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 0.878，3.622，9.513，14.987。这些近似值仅用于核对图形。</p></details></figure>",
          "四个新盘各含一个根。因 A 实且圆心均实，非实根会与共轭根同盘，故四根均实。第一盘还可用原孤立盘缩到 [0,2]。"
        ],
        "topic": "盖尔圆隔离",
        "cat": "盖尔圆盘",
        "link": "4-15",
        "summary": "画圆盘时取对角元为圆心、同行其余元素的模之和为半径。各盘都避开原点就能判定可逆，孤立盘恰含一个根。",
        "ref": "课程复习 · 隔离定理与单纯矩阵",
        "sec": "解答题",
        "label": "六",
        "type": "解答",
        "page": "60",
        "pts": 10
      },
      {
        "q": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>0</span><span>3</span><span>0</span><span>2</span><span>−4</span><span>0</span><span>2</span><span>0</span><span>0</span><span>6</span><span>0</span><span>−3</span><span>6</span><span>0</span></span>，b=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>1</span><span>2</span><span>2</span><span>−3</span></span>。求满秩分解和 A⁺。判断 Ax=b 是否相容，并求极小范数解或极小最小二乘解。",
        "a": "F=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>2</span><span>2</span><span>0</span><span>0</span><span>−3</span></span>，G=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>0</span><span>3</span><span>0</span><span>1</span><span>−2</span><span>0</span></span>，A⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1/50</span><span>0</span><span>1/25</span><span>0</span><span>0</span><span>2/65</span><span>0</span><span>−3/65</span><span>0</span><span>−4/65</span><span>0</span><span>6/65</span><span>3/50</span><span>0</span><span>3/25</span><span>0</span></span>。相容，极小范数解为 <span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>1/10</span><span>1/5</span><span>−2/5</span><span>3/10</span></span>。",
        "steps": [
          "对 A 行化简得 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>0</span><span>3</span><span>0</span><span>1</span><span>−2</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span><span>0</span></span>，主元列为第 1、2 列。取原矩阵这些列为 F，取最简形非零行为 G。",
          "F=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1</span><span>0</span><span>0</span><span>2</span><span>2</span><span>0</span><span>0</span><span>−3</span></span>，G=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>0</span><span>3</span><span>0</span><span>1</span><span>−2</span><span>0</span></span>。G 的每列是原列关于 F 的坐标，故 FG=A，两个因子均满秩。",
          "计算 FᵀF=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>5</span><span>0</span><span>0</span><span>13</span></span>，GGᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>10</span><span>0</span><span>0</span><span>5</span></span>。",
          "分别求逆得 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1/5</span><span>0</span><span>0</span><span>1/13</span></span> 和 <span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>1/10</span><span>0</span><span>0</span><span>1/5</span></span>。按逆序相乘 A⁺=Gᵀ(GGᵀ)⁻¹(FᵀF)⁻¹Fᵀ=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1/50</span><span>0</span><span>1/25</span><span>0</span><span>0</span><span>2/65</span><span>0</span><span>−3/65</span><span>0</span><span>−4/65</span><span>0</span><span>6/65</span><span>3/50</span><span>0</span><span>3/25</span><span>0</span></span>。",
          "计算 x₀=A⁺b=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>1/10</span><span>1/5</span><span>−2/5</span><span>3/10</span></span>，代回 Ax₀=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>1</span><span>2</span><span>2</span><span>−3</span></span>=b。故方程组相容，极小范数解为 x₀。",
          "这是因为 Aᵀ(Ax₀−b)=0，且 x₀ 属于 Aᵀ 的列空间，与任意齐次解垂直，加上非零齐次解只会增大长度。"
        ],
        "topic": "满秩分解与最小范数",
        "cat": "满秩分解与广义逆",
        "link": "6-9",
        "summary": "用列满秩和行满秩因子分别计算伪逆，再逆序相乘。将 A⁺b 代回原方程可区分相容与不相容。",
        "ref": "课程复习 · 满秩分解与广义逆",
        "sec": "解答题",
        "label": "七",
        "type": "解答",
        "page": "60",
        "pts": 10,
        "more": [
          "3-5"
        ]
      },
      {
        "q": "W 由 f₁=1+t³、f₂=t+t²、f₃=1+t²、f₄=t+t³ 张成。对 <math><mrow><mi>f</mi><mo>&#x0003D;</mo><msubsup><mo>&#x02211;</mo><mrow><mi>j</mi><mo>&#x0003D;</mo><mn>0</mn></mrow><mn>3</mn></msubsup><msub><mi>a</mi><mi>j</mi></msub><msup><mi>t</mi><mi>j</mi></msup></mrow></math>，定义 T(f)=(a₀+a₁−a₂−a₃)+a₁t+(a₂−a₃)t²+(a₀+2a₁−2a₂)t³。求 W 的基、T 在此基下的矩阵及使之对角化的基。",
        "a": "取 (f₁,f₂,f₃)，矩阵为 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>0</span><span>−1</span><span>0</span><span>1</span><span>0</span><span>−1</span><span>0</span><span>1</span></span>。取 (f₁+f₃,f₂,f₃−f₁) 得 diag(0,1,2)。",
        "steps": [
          "有 f₄=f₁+f₂−f₃，前三者比较 t³、t、常数项得线性无关。",
          "逐个代入得 Tf₁=f₁−f₃，Tf₂=f₂，Tf₃=f₃−f₁，坐标按列排出。",
          "两端相加像为零，相减像为自身两倍，中间向量不变。故新基分别对应 0、1、2。"
        ],
        "topic": "多项式空间换基",
        "cat": "对角化",
        "link": "3-16",
        "summary": "每个特征值都要有足够多的独立特征向量。把它们按列排好，列序与对角元的顺序一致。",
        "ref": "课程复习 · 单纯矩阵",
        "sec": "解答题",
        "label": "八",
        "type": "解答",
        "page": "60",
        "pts": 10
      }
    ],
    "course": "矩阵理论"
  },
  {
    "id": "compvar",
    "title": "2021、2025 · 汇编异题对照",
    "note": "原卷版本保留在对应年份。这里单独练习数据或设问有差异的题目，均按 1 分自评。 汇编第 111–112、165–168 页。",
    "src": "北航矩阵论历年真题汇编 2004–2026",
    "items": [
      {
        "q": "B 与 <span class=\"pmat\" style=\"grid-template-columns:repeat(3,auto)\"><span>1</span><span>1</span><span>0</span><span>0</span><span>1</span><span>0</span><span>0</span><span>0</span><span>−2</span></span> 相似。求最小多项式、不变因子及初等因子。",
        "a": "m=(λ−1)²(λ+2)，不变因子 1,1,m，初等因子 (λ−1)²、λ+2。",
        "steps": [
          "与旧版末项 2 不同，汇编右下角为 −2，故对应因式是 λ+2。另一个块是 J₂(1)。",
          "两初等因子互素，最小公倍式就是乘积。次数为 3，故前两个不变因子均为 1。"
        ],
        "topic": "2021.01.14 · 负号差异",
        "cat": "不变因子",
        "link": "3-26",
        "summary": "同一特征值的初等因子按指数升序右对齐，再逐列相乘得到不变因子。最大不变因子就是最小多项式。",
        "ref": "课程复习 · 不变因子与初等因子",
        "sec": "填空题",
        "label": "1",
        "type": "填空",
        "page": "111",
        "pts": 1
      },
      {
        "q": "B 可逆，A=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>B</span><span>0</span><span>0</span></span>。求满秩分解和 A⁺。",
        "a": "A=<span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>B</span><span>0</span></span><span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>I</span></span>，A⁺=<span class=\"pmat\" style=\"grid-template-columns:repeat(2,auto)\"><span>0</span><span>0</span><span>B⁻¹</span><span>0</span></span>。",
        "steps": [
          "左因子列满秩，右因子行满秩。其伪逆分别是 (B⁻¹,0) 和 <span class=\"pmat\" style=\"grid-template-columns:repeat(1,auto)\"><span>0</span><span>I</span></span>。",
          "逆序相乘得到所列矩阵。检验 AA⁺=diag(I,0)，A⁺A=diag(0,I)，均自伴，且 AA⁺A=A、A⁺AA⁺=A⁺。"
        ],
        "topic": "2021.01.14 · 分块伪逆",
        "cat": "满秩分解",
        "link": "3-5",
        "summary": "用行最简形找主元位置，左因子取原矩阵对应列，右因子取行最简形的非零行。",
        "ref": "课程复习 · 满秩分解",
        "sec": "填空题",
        "label": "8",
        "type": "填空",
        "page": "112",
        "pts": 1
      },
      {
        "q": "在基 ξ 下 T 的矩阵为 A=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>2</span><span>1</span><span>−1</span><span>2</span><span>1</span><span>3</span><span>1</span><span>1</span><span>2</span><span>5</span><span>2</span><span>−2</span><span>1</span><span>−2</span></span>。η₁=ξ₁−ξ₂+ξ₄，η₂=3ξ₂−ξ₃−ξ₄，η₃=ξ₃+ξ₄，η₄=4ξ₄。证明 η 构成基，求新矩阵、核与像及其维数。",
        "a": "B=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>2</span><span>−3</span><span>3</span><span>4</span><span>2/3</span><span>−1/3</span><span>7/3</span><span>16/3</span><span>17/3</span><span>−13/3</span><span>28/3</span><span>76/3</span><span>−5/4</span><span>1/2</span><span>−11/4</span><span>−8</span></span>。核维数 1，像维数 3。",
        "steps": [
          "把 η 在 ξ 下的坐标按列排列，η=ξC，C=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>0</span><span>0</span><span>−1</span><span>3</span><span>0</span><span>0</span><span>0</span><span>−1</span><span>1</span><span>0</span><span>1</span><span>−1</span><span>1</span><span>4</span></span>。det C=12，故 η 为基。",
          "由 Tη=ξAC=ξCB 得 CB=AC。先算 AC=<span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>2</span><span>−3</span><span>3</span><span>4</span><span>0</span><span>2</span><span>4</span><span>12</span><span>5</span><span>−4</span><span>7</span><span>20</span><span>2</span><span>−5</span><span>−1</span><span>−8</span></span>。",
          "按行解下三角方程。记 AC 第 j 行为 dⱼ，则 b₁=d₁，b₂=(d₂+b₁)/3，b₃=d₃+b₂，b₄=(d₄−b₁+b₂−b₃)/4，得 B。",
          "A 行最简形为 <span class=\"pmat\" style=\"grid-template-columns:repeat(4,auto)\"><span>1</span><span>0</span><span>0</span><span>11/3</span><span>0</span><span>1</span><span>0</span><span>4</span><span>0</span><span>0</span><span>1</span><span>−4/3</span><span>0</span><span>0</span><span>0</span><span>0</span></span>，核由 −11ξ₁−12ξ₂+4ξ₃+3ξ₄ 张成。像的一组基为 Tξ₁,Tξ₂,Tξ₃，对应原 A 的前三列。"
        ],
        "topic": "2025 · 换基异题",
        "cat": "换基与相似",
        "link": "2-8",
        "summary": "过渡矩阵的第 j 列是第 j 个新基向量在旧基下的坐标。先统一坐标系，再比较映射前后的矩阵。",
        "ref": "课程复习 · 换基与相似",
        "sec": "解答题",
        "label": "三",
        "type": "解答",
        "page": "165",
        "pts": 1
      },
      {
        "q": "实矩阵 A 的第 j 个对角元为 2j，非对角元均为 1/n。用盖尔圆证明有 n 个互异实特征根且 det A&gt;1·3·5⋯(2n−1)。",
        "a": "每个根 λⱼ 均在 (2j−1,2j+1) 内，故乘积严格大于所给下界。",
        "steps": [
          "每行半径均为 (n−1)/n&lt;1。两圆心距至少为 2，大于半径和，故每个孤立圆盘恰含一根。下图取 n=4。<figure class=\"discs\"><figcaption>行盖尔圆盘</figcaption><svg viewBox=\"0 0 610 208\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　2，半径 0.75。D₂　4，半径 0.75。D₃　6，半径 0.75。D₄　8，半径 0.75\"><rect width=\"610\" height=\"208\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V183\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"202\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M101.29 17 V183\" stroke=\"#dae6eb\"/><text x=\"101.29\" y=\"202\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1</text><path d=\"M159.57 17 V183\" stroke=\"#dae6eb\"/><text x=\"159.57\" y=\"202\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M217.86 17 V183\" stroke=\"#dae6eb\"/><text x=\"217.86\" y=\"202\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M276.14 17 V183\" stroke=\"#dae6eb\"/><text x=\"276.14\" y=\"202\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M334.43 17 V183\" stroke=\"#dae6eb\"/><text x=\"334.43\" y=\"202\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">5</text><path d=\"M392.71 17 V183\" stroke=\"#dae6eb\"/><text x=\"392.71\" y=\"202\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M451.0 17 V183\" stroke=\"#dae6eb\"/><text x=\"451.0\" y=\"202\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">7</text><path d=\"M509.29 17 V183\" stroke=\"#dae6eb\"/><text x=\"509.29\" y=\"202\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M567.57 17 V183\" stroke=\"#dae6eb\"/><text x=\"567.57\" y=\"202\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">9</text><path d=\"M32 162.29 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"168.29\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1</text><path d=\"M32 104.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"110.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 45.71 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"51.71\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1</text><path d=\"M31 104.0 H589 l-9 -4 m9 4 l-9 4 M43.0 183 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"94.0\">Re</text><text x=\"52.0\" y=\"22\">Im</text></g><circle cx=\"159.57\" cy=\"104.0\" r=\"43.71\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"159.57\" cy=\"104.0\" r=\"4\" fill=\"#006d66\"/><text x=\"159.57\" y=\"48.29\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"276.14\" cy=\"104.0\" r=\"43.71\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"276.14\" cy=\"104.0\" r=\"4\" fill=\"#365ec0\"/><text x=\"276.14\" y=\"48.29\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"392.71\" cy=\"104.0\" r=\"43.71\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"392.71\" cy=\"104.0\" r=\"4\" fill=\"#a44c10\"/><text x=\"392.71\" y=\"48.29\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"509.29\" cy=\"104.0\" r=\"43.71\" fill=\"#814298\" fill-opacity=\".11\" stroke=\"#814298\" stroke-width=\"2.6\"/><circle cx=\"509.29\" cy=\"104.0\" r=\"4\" fill=\"#814298\"/><text x=\"509.29\" y=\"48.29\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#814298\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₄</text><g class=\"eigmarks\"><path d=\"M150.68 98.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M268.88 98.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M387.1 98.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M507.05999999999995 98.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　2，半径 0.75</span><span style=\"color:#365ec0\">D₂　4，半径 0.75</span><span style=\"color:#a44c10\">D₃　6，半径 0.75</span><span style=\"color:#814298\">D₄　8，半径 0.75</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 1.95，3.978，6.007，8.065。这些近似值仅用于核对图形。</p></details></figure>",
          "矩阵实对称，根均实。因此对应根 λⱼ≥2j−(n−1)/n&gt;2j−1，全为正数。逐项相乘即证。"
        ],
        "topic": "2025 · 等半径圆盘",
        "cat": "盖尔圆盘",
        "link": "4-14",
        "summary": "画圆盘时取对角元为圆心、同行其余元素的模之和为半径。各盘都避开原点就能判定可逆，孤立盘恰含一个根。",
        "ref": "课程复习 · 盖尔圆盘定理",
        "sec": "解答题",
        "label": "四",
        "type": "解答",
        "page": "168",
        "pts": 1
      }
    ],
    "course": "矩阵理论"
  }
];
