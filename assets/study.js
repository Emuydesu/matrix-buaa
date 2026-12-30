'use strict';

/* ===== 知识点及来源 ===== */
const knowledge = (() => {
  const notes={
 "1-2": [
  "线性空间的数域",
  "先确定允许哪些标量，再检验加法和数乘。维数依赖数域，例如 ℂ 在 ℂ 上是一维，在 ℝ 上以 1、i 为基，是二维。"
 ],
 "1-3": [
  "线性表示与矩阵幂",
  "把待表示对象写成基向量的线性组合，逐项比较系数。矩阵可按元素展开成向量，若 A²=aA+bI，则以后每一阶幂都可化到 I、A 的张成空间中。"
 ],
 "1-4": [
  "子空间判据",
  "非空子集 W 是子空间，当且仅当任取 u、v∈W 和标量 a、b 都有 au+bv∈W。找反例时先查零向量，再查加法。两个奇异矩阵之和完全可能可逆。"
 ],
 "1-5": [
  "并集与基本子空间",
  "N(A) 是齐次方程的解集，R(A) 是各列的张成空间，二者都是子空间。两个子空间的并只有在一方包含另一方时才仍是子空间。"
 ],
 "1-6": [
  "基与坐标",
  "一组基既线性无关又张成全空间。把基列成 E，解 Ec=x 得坐标 c。对向量组做行消元能确定主元位置，选基要回到原矩阵取对应列。"
 ],
 "1-8": [
  "内积和维数",
  "复内积可写为 ⟨x,y⟩=yᴴGx，其中 G 为 Hermite 正定阵。令 y=x 后必须得到非负实数，且仅零向量取零。另有 dim(U+V)=dim U+dim V−dim(U∩V)。"
 ],
 "1-9": [
  "Hermite 二次型",
  "Aᴴ=A 保证 xᴴAx 为实数。若对一切非零 x 都严格为正，则 A 正定，等价于全部特征值为正。半正定允许零特征值。"
 ],
 "1-10": [
  "度量矩阵",
  "将基向量按列排成 E，原内积为标准内积时 G=EᴴE。坐标为 c、d 的向量内积为 dᴴGc，换基 E′=EP 后 G′=PᴴGP。"
 ],
 "1-11": [
  "正交与夹角",
  "柯西–施瓦茨不等式为 ∣⟨x,y⟩∣≤‖x‖₂‖y‖₂，等号对应线性相关。若内积为零，勾股公式给出 ‖x+y‖₂²=‖x‖₂²+‖y‖₂²。"
 ],
 "1-12": [
  "正交基展开",
  "正交基下 x=∑cⱼuⱼ。两边与 uⱼ 做内积，其他项消失，得到 cⱼ=⟨x,uⱼ⟩/⟨uⱼ,uⱼ⟩。只有标准正交基才可直接取内积作坐标。"
 ],
 "1-13": [
  "交空间求基",
  "若 U=R(F)、V=R(G)，解 Fc=Gd 后取公共向量 Fc 并去除相关项。若两空间由齐次方程定义，则把两个系数矩阵上下拼接后求核。"
 ],
 "2-4": [
  "线性映射的检验",
  "直接验证 T(αx+βy)=αT(x)+βT(y)。线性映射必把零向量送到零向量，但仅验证 T(0)=0 还不够，例如实数上的平方函数。"
 ],
 "2-5": [
  "投影与单射",
  "P²=P 表示投影，再有 Pᴴ=P 才是正交投影。判断线性映射是否单射可查核是否仅含零向量，即 Tx=Ty 是否必然推出 x=y。"
 ],
 "2-6": [
  "核、像与秩",
  "A 为 m×n 时，N(A)⊆ℂⁿ，R(A)⊆ℂᵐ，dim N(A)+rank A=n。由 ABx=A(Bx) 可知 R(AB)⊆R(A)，而 Bx=0 必推出 ABx=0。"
 ],
 "2-7": [
  "由基向量的像确定映射",
  "每个向量都能唯一写成 x=∑cⱼαⱼ。因此指定各基向量的像后，线性映射只能取 T(x)=∑cⱼT(αⱼ)。其矩阵第 j 列为第 j 个像在目标基下的坐标。"
 ],
 "2-8": [
  "换基与相似",
  "新基由旧基右乘 P 得到，旧坐标等于 P 乘新坐标。若旧矩阵是 A，新矩阵就是 P⁻¹AP。迹、行列式及各特征值对应的 Jordan 块都保持不变。"
 ],
 "2-9": [
  "特征方程",
  "求 det(λI−A)=0 得特征值，再解 (A−λI)x=0 求特征子空间。三角矩阵的根就是对角元，重复出现的次数给出代数重数。"
 ],
 "2-10": [
  "相似不变量与乘积",
  "相似矩阵满足 B−λI=P⁻¹(A−λI)P，故对应各次幂秩相同。对两个相容矩阵，由分块行列式可得 det(I+AB)=det(I+BA)，因此非零谱按重数相同。"
 ],
 "2-12": [
  "正交变换的矩阵表示",
  "正交变换保持内积。坐标内积写成 yᵀGx 时，变换后为 yᵀCᵀGCx，因此 CᵀGC=G。标准正交基给出 G=I，在一般基下不能直接删去 G。"
 ],
 "2-13": [
  "酉矩阵与正交矩阵",
  "UᴴU=I 表示各列标准正交，此时 U⁻¹=Uᴴ，长度不变。代入 Ux=λx 得 ∣λ∣=1。对实矩阵将共轭转置写成转置即可。"
 ],
 "2-14": [
  "Householder 反射",
  "对非零 v，H=I−2vvᴴ/(vᴴv)。分解为平行和垂直 v 的两部分后，前者变号而后者不变，故 Hᴴ=H 且 H²=I。实向量 x、y 等长且不同时取 v=x−y 即可把 x 映到 y。"
 ],
 "3-3": [
  "常数矩阵的相抵",
  "左右乘可逆矩阵分别对应初等行、列变换。同型常数矩阵相抵当且仅当秩相等，其标准形的非零部分为 Iᵣ。对多项式矩阵还要检查不变因子。"
 ],
 "3-4": [
  "单侧逆与秩",
  "列满秩 P 有左逆 L，使 LP=I。由 B=L(PB) 得 rank B≤rank(PB)，反向不等式来自乘积秩上界。行满秩 Q 同理使 rank(BQ)=rank B。"
 ],
 "3-5": [
  "满秩分解",
  "若 rank A=r，写 A=BC，B 有 r 个线性无关列，C 有 r 个线性无关行。B 单射、C 满射，所以 N(A)=N(C)，R(A)=R(B)。共轭转置后交换两因子的顺序再用一次。"
 ],
 "3-6": [
  "伪逆的简化",
  "列满秩 B 有 B⁺=(BᴴB)⁻¹Bᴴ，行满秩 C 有 C⁺=Cᴴ(CCᴴ)⁻¹。满秩分解时 (BC)⁺=C⁺B⁺。一般乘积不保证满足这个反序公式。"
 ],
 "3-9": [
  "正定性与三角分解",
  "Hermite 阵正定当且仅当所有顺序主子式均为正，也等价于有唯一正对角下三角 L 使 A=LLᴴ。判半正定时只看顺序主子式不够。"
 ],
 "3-10": [
  "QR 分解",
  "依次从第 j 列减去在已有标准正交列上的投影，所得向量归一化成 qⱼ。于是 QᴴQ=I，R=QᴴA 为上三角。列满秩并约定 R 对角元为正时，简化 QR 唯一。"
 ],
 "3-13": [
  "三角化与谱映射",
  "复方阵可写成 A=UTUᴴ，T 上三角。p(T) 对角元为 p(λⱼ)，因此 p(A) 的特征值为 p(λⱼ)，无需假设 A 可对角化。"
 ],
 "3-14": [
  "Cayley–Hamilton 定理",
  "把 A 代入自身特征多项式得到零矩阵，常数项要乘 I。计算 Aᵏ 可先将 λᵏ 除以特征多项式，再把次数低于 n 的余式代入 A。"
 ],
 "3-15": [
  "最小多项式",
  "m 是使 m(A)=0 的首一非零多项式中次数最低的一个。将任意零化多项式除以 m，余式也会零化 A，只能为零。若 deg m=d，则 I 到 A 的 d−1 次幂线性无关。"
 ],
 "3-16": [
  "单纯矩阵",
  "复方阵可对角化等价于有 n 个线性无关的特征向量，也等价于最小多项式无重根。特征多项式有重根仍可对角化，例如单位矩阵。"
 ],
 "3-17": [
  "无重根零化式",
  "只要找到一个分裂且没有重根的零化多项式，最小多项式也无重根。例如 A²=A 时 λ(λ−1) 零化 A。实对称阵与 Hermite 阵还能取标准正交特征基。"
 ],
 "3-18": [
  "正规矩阵谱定理",
  "AᴴA=AAᴴ 等价于 A 可酉对角化。若正规阵 A、B 可交换，则 A 的每个特征子空间都被 B 保持，B 在这些正交块上分别正规。逐块取标准正交特征基，就能用同一个 U 对角化两者。"
 ],
 "3-19": [
  "正交矩阵的谱",
  "实正交矩阵的非实根成共轭对，每对乘积为 1，实根只能是 ±1。因此行列式为 −1 时必有特征值 −1，矩阵加 I 后必奇异。"
 ],
 "3-22": [
  "正交投影",
  "P²=P 时空间分解为 R(P) 与 N(P) 的直和。若 P 还自伴，这两部分正交。以列满秩 F 的列张成目标空间，正交投影矩阵为 F(FᴴF)⁻¹Fᴴ。"
 ],
 "3-24": [
  "多项式矩阵的可逆性",
  "在多项式环上，逆矩阵的元素也必须是多项式，所以行列式必须是非零常数。满秩只保证行列式不是零多项式，例如 [λ] 满秩但逆含 1/λ。"
 ],
 "3-25": [
  "行列式因子",
  "取所有 k 阶子式的首一最大公因式 Dₖ，约定 D₀=1。只要发现一个非零常数子式，就能断定 Dₖ=1。第 k 个非零不变因子为 Dₖ/Dₖ₋₁。"
 ],
 "3-26": [
  "不变因子与初等因子",
  "Smith 形中非零对角元按整除关系排列。把每个非常数不变因子拆成互素的不可约因子幂，就是初等因子。不同位置相同的幂要重复计数。"
 ],
 "3-27": [
  "相抵与相似的联系",
  "同阶方阵 A、B 相似，当且仅当 λI−A 与 λI−B 在多项式环上相抵，也即不变因子完全相同。仅知道特征多项式与最小多项式一般不够。"
 ],
 "3-28": [
  "初等因子与对角化",
  "在复数域上，每个 (λ−a)ˢ 对应一个 s 阶 Jordan 块。全部初等因子为一次式时，每个块都只有一阶，可取完整特征基。"
 ],
 "3-29": [
  "Jordan 块的数量和大小",
  "对特征值 λ，块数为 dim N(A−λI)，块阶数之和为代数重数。记 dₖ=dim N((A−λI)ᵏ)，则 dₖ−dₖ₋₁ 是阶数至少为 k 的块数。相似要求每个特征值对应的块大小也逐一相同。"
 ],
 "3-30": [
  "两种多项式的区别",
  "对同一特征值，特征多项式的指数为全部块的阶数和，最小多项式的指数为最大块阶数。分拆 2+2 和 2+1+1 同为总阶数 4、最大阶 2，块数却不同。"
 ],
 "4-3": [
  "向量 p 范数",
  "p≥1 时，先把每个分量的模取 p 次幂，求和后开 p 次方。p=∞ 时取最大分量模。若 0<p<1，用两个不同的标准基向量相加即可发现三角不等式失效。"
 ],
 "4-4": [
  "范数比较",
  "‖x‖∞≤‖x‖₂≤‖x‖₁≤√n‖x‖₂，最后一步由柯西–施瓦茨不等式得到。Hölder 不等式要求两个指数互为共轭指数，Minkowski 不等式给出 p 范数的三角不等式。"
 ],
 "4-6": [
  "Frobenius 范数",
  "‖A‖F²=∑ᵢⱼ∣aᵢⱼ∣²=tr(AᴴA)=∑σⱼ²。对复数元素先取模再平方。左右乘酉矩阵不改变这个量。"
 ],
 "4-7": [
  "迹与次乘性",
  "把 B 看成列向量组 bⱼ，则 ‖AB‖F²=∑‖Abⱼ‖₂²≤‖A‖₂²‖B‖F²。再用 ‖A‖₂≤‖A‖F 即得 F 范数的次乘性。"
 ],
 "4-8": [
  "相容性与向量范数",
  "相容是指对任意 x 有 ‖Ax‖ᵥ≤‖A‖ₘ‖x‖ᵥ。给定满足次乘性的方阵范数，可取固定的非零列 u，令 ‖x‖ᵥ=‖xuᵀ‖ₘ 来构造相容的向量范数。"
 ],
 "4-9": [
  "算子范数与单位阵",
  "给定向量范数，从属矩阵范数是 ‖Ax‖ᵥ/‖x‖ᵥ 在 x≠0 时的最大值。它是相容不等式中的最小常数，且 ‖I‖=1。"
 ],
 "4-10": [
  "列和、行和与谱范数",
  "‖A‖₁ 取最大列绝对值和，‖A‖∞ 取最大行绝对值和。‖A‖₂ 是最大奇异值，即 AᴴA 的最大特征值的平方根。计算复矩阵时先对元素取模。"
 ],
 "4-11": [
  "Rayleigh 商与逆矩阵估计",
  "Hermite 阵 H 的 Rayleigh 商 xᴴHx/(xᴴx) 介于最小与最大特征值之间。若 ‖E‖<1，则 I−E 可逆，且 ‖(I−E)⁻¹‖≤‖I‖/(1−‖E‖)。从属范数下 ‖I‖=1。"
 ],
 "4-12": [
  "谱半径",
  "ρ(A)=max∣λⱼ∣，所以 ρ(Aᵏ)=ρ(A)ᵏ。三角阵只需看对角元的模。正规阵的谱半径等于最大奇异值，一般方阵仅能保证 ρ(A)≤‖A‖₂。"
 ],
 "4-14": [
  "盖尔圆盘定理",
  "每行用 aᵢᵢ 作圆心，用其余元素模之和作半径。所有特征值落在圆盘并集中，即每个根至少在一个盘内。两个闭盘严格分离的判据是圆心距大于半径和，相等时两盘仍有公共点。"
 ],
 "4-15": [
  "隔离定理与单纯矩阵",
  "若一组 k 个圆盘组成与其他圆盘分离的连通分支，该分支恰有 k 个特征值，按代数重数计。若 n 个盘两两分离，便有 n 个互异特征值，对应的特征向量线性无关，故矩阵可相似对角化。"
 ],
 "4-17": [
  "矩阵幂的极限",
  "Aᵏ→0 当且仅当 ρ(A)<1。若只要求幂有极限，单位圆上只允许特征值 1，且它的 Jordan 块都必须是一阶。极限 B 满足 AB=BA=B、B²=B。"
 ],
 "4-18": [
  "级数收敛与绝对收敛",
  "矩阵级数收敛可逐元素检查，绝对收敛要求各项范数之和有限。二阶 Jordan 块的 k 次幂会产生 kλᵏ⁻¹，因此对角项绝对收敛时还要检查上方非对角项。"
 ],
 "4-19": [
  "几何级数与收敛边界",
  "当 ρ(A)<1 时，∑ₖ₌₀^∞ Aᵏ=(I−A)⁻¹。一般幂级数落在收敛圆边界时要单独判断。例如 ∑(−1)ᵏ/k 收敛，而 ∑1/k 发散。"
 ],
 "4-20": [
  "矩阵函数",
  "幂级数的常数项乘 I。转置可逐项进行，所以 f(A)ᵀ=f(Aᵀ)。若 Aᵀ=−A，利用奇偶性可知 sin A 反对称、cos A 对称，且 (eᴬ)ᵀ=e⁻ᴬ。"
 ],
 "4-21": [
  "Jordan 块上的矩阵函数",
  "把 Jordan 块写成 λI+N。若 Nˢ=0，则 Taylor 展开仅保留零阶至 s−1 阶项。例如 N²=0 时，f(λI+N)=f(λ)I+f′(λ)N。"
 ],
 "4-23": [
  "最小多项式与谱上插值",
  "若最小多项式次数为 m，则解析矩阵函数可由次数小于 m 的多项式表示。对最小多项式中的 s 重根 λ，插值多项式应在 λ 处与原函数的零阶至 s−1 阶导数均一致。"
 ],
 "4-26": [
  "矩阵指数求导与积分",
  "常矩阵 A 满足 d exp(tA)/dt=A exp(tA)，代 t=0 就得到 A。若 A 可逆，从 0 到 1 积分得 A⁻¹(exp A−I)，下限对应单位矩阵。"
 ],
 "4-27": [
  "矩阵变量与标量函数的梯度",
  "对实矩阵 X 的标量函数 f，按 xᵢⱼ 的位置排列偏导数得到 G，等价于 df=tr(GᵀdX)。相应地对 Xᵀ 求导要交换下标。对实向量有 ∇(xᵀAx)=(A+Aᵀ)x。"
 ],
 "4-28": [
  "正规方程与零空间",
  "xᴴAᴴAx=‖Ax‖₂²，所以 N(AᴴA)=N(A)。最小二乘法要求残差与每一列正交，得到 AᴴAx=Aᴴb。列满秩时解唯一。"
 ],
 "5-1": [
  "坐标变换方向",
  "若新基 β=αP，则第 j 列是 βⱼ 在 α 下的坐标。由 αx=βy 得 x=Py，从旧坐标去新坐标就要乘 P⁻¹。"
 ],
 "5-2": [
  "同一映射的两种表示",
  "设 T 在 α 下为 A，在 β=αP 下为 B。用两种方法表示各新基向量的像得到 AP=PB，因此 B=P⁻¹AP。可用迹和行列式先做快速核对。"
 ],
 "5-5": ["过渡矩阵与变换矩阵", "过渡矩阵的列给出新基在旧基下的坐标，变换矩阵的列给出基向量的像在同一组基下的坐标。先求 AP，再解 PB=AP，可避免写反方向。"],
 "5-6": ["由坐标还原核与像", "用新基下的矩阵求出零空间的基和列空间的基后，每个坐标列都要按新基作线性组合。若题目中的向量是多项式，答案也要写成多项式。"],
 "5-7": ["在子空间内换基", "四个系数描述一个三次多项式，子空间的维数由独立向量的个数决定。三维子空间的两组基之间使用三阶过渡矩阵。"],
 "5-4": [
  "任何基下表示都相同",
  "若对所有可逆 P 都有 P⁻¹AP=A，则 A 与所有换基矩阵都可交换。先用对角缩放排除非对角项，再用换位矩阵使所有对角元相等，得到 A=cI。"
 ],
 "6-3": [
  "从基向量的像求矩阵",
  "把基列成 E，把各基向量的像列成 Y，二者都用标准坐标。基下矩阵 C 满足 EC=Y，标准基下矩阵 M 满足 ME=Y。可用同一向量的两套坐标验算。"
 ],
 "6-4": [
  "Smith 形到 Jordan 形",
  "求 λI−A 的行列式因子，再取相邻商得到不变因子。将同一根的初等因子按次数从小到大靠右排列，各列相乘可反求不变因子。所有初等因子的次数之和等于矩阵阶数。"
 ],
 "6-5": [
  "谱分解与逆矩阵估计",
  "若 A 可对角化，对不同特征值 λⱼ 有谱投影 Pⱼ，满足 ∑Pⱼ=I、Pⱼ²=Pⱼ、PᵢPⱼ=0（i≠j）。于是 f(A)=∑f(λⱼ)Pⱼ。估计逆矩阵时也可用 X=(I−A)⁻¹=I+AX。"
 ],
 "6-6": [
  "判断题的反例与前提",
  "判断全称命题时可从标量阵、二阶 Jordan 块或非标准正交基入手。例如 A=πI 可逆而 sin A=0。证明不等式则可把两边写成同一组非负量再比较。"
 ],
 "6-7": [
  "填空题 · 解空间、投影与谱",
  "解空间的交可上下拼接方程组再求核。判单纯矩阵可检验行盖尔圆盘是否两两分离。单位向量 u 给出投影 P=uuᴴ。I−P 将 u 变成零向量，I−2P 将 u 变成 −u，二者都固定 u 的正交补。前者不可逆，后者是 Householder 反射。"
 ],
 "6-8": [
  "幂级数的边界",
  "令 J=λI+N，其中 N 是 Jordan 块的幂零部分。展开 Jᵏ 时第 j 条超对角线上有二项式系数乘 λ 的 k−j 次幂。先检查各项是否趋零，再分别判断标量级数是否收敛。"
 ],
 "6-9": [
  "满秩分解与广义逆",
  "Moore–Penrose 逆 X 满足 AXA=A、XAX=X，且 AX 与 XA 都是 Hermite 阵。由满秩分解 A=FG 可算 X=G⁺F⁺。Xb 是最小范数最小二乘解，AXb=b 时也是原方程的解。"
 ],
 "6-10": [
  "正交化与常系数系统",
  "正交化时从当前向量减去在各已得正交方向上的投影，再归一化。若内积为 yᴴGx，则 R(F) 的正交补为 N(FᴴG)。常系数系统 x′=Ax 的基础解矩阵可取 exp(tA)，初值 x₀ 给出 x(t)=exp(tA)x₀。"
 ],
 "7-2": [
  "维数与直和",
  "将两个空间的基并列为 [F G]，其秩就是和空间维数。交空间维数为两维数之和减去该秩。交空间仅有零向量时是直和，此时分解唯一。"
 ],
 "7-5": [
  "四个基本子空间",
  "R(A) 的正交补是 N(Aᴴ)，R(Aᴴ) 的正交补是 N(A)。求特征子空间时将 A 换为 A−λI，所得零空间维数就是几何重数。"
 ],
 "7-6": [
  "特征值与对角化",
  "按代数重数计，迹是所有根之和，行列式是所有根之积。n 个互异特征值足以保证可对角化。遇到重根，要核对每个根的几何重数是否等于代数重数。"
 ],
 "7-7": [
  "多项式矩阵与 Jordan 块",
  "多项式矩阵可逆要求行列式为非零常数。对常数方阵，特征值 λ 对应的 Jordan 块数是 n−rank(A−λI)。不能把块数直接当成代数重数。"
 ],
 "7-8": [
  "Jordan 链",
  "先取非零特征向量 v₁，再逐级解 (A−λI)vⱼ=vⱼ₋₁。链长给出块阶数。对实矩阵，非实根和共轭根对应的 Jordan 块大小相同。"
 ],
 "7-9": [
  "Schur 分解与正规阵",
  "任意复方阵可酉相似到上三角阵。若 A 正规，三角阵也是正规阵，从第一行和第一列的模平方和相等开始逐行消去非对角元，得到对角阵。Hermite 阵是特征值全实的正规阵。"
 ],
 "7-10": [
  "奇异值分解与极分解",
  "写 A=UΣVᴴ，V 的列是 AᴴA 的标准正交特征向量，正奇异值 σⱼ 对应 uⱼ=Avⱼ/σⱼ。正奇异值个数等于秩。可逆方阵可写成 A=QH，其中 H=(AᴴA)¹ᐟ²，Q=AH⁻¹ 为酉矩阵。"
 ],
 "7-11": [
  "向量范数公理",
  "检验正定性、绝对齐次性和三角不等式。齐次性要求 ‖αx‖=∣α∣‖x‖，不能漏掉绝对值。例如 ‖x‖₂² 在 x 翻倍时变成四倍，故不构成范数。"
 ],
 "7-12": [
  "矩阵范数与奇异值",
  "谱范数 ‖A‖₂=√λₘₐₓ(AᴴA)=σ₁。F 范数 ‖A‖F=√tr(AᴴA)=√(∑σⱼ²)。若秩为 r，则 ‖A‖₂≤‖A‖F≤√r‖A‖₂。左边等号当且仅当 r≤1，右边等号在所有正奇异值相等时成立，零矩阵也成立。矩阵 1 范数取最大绝对列和，∞ 范数取最大绝对行和。"
 ],
 "7-13": [
  "对角占优与级数",
  "若每行对角元的模都严格大于其余元素的模之和，所有行盖尔圆都避开 0，矩阵可逆。判断矩阵级数时，先检查通项趋零，绝对收敛则可用范数比较。"
 ],
 "7-14": [
  "矩阵函数与插值",
  "在 J=λI+N、Nˢ=0 上，f(J)=f(λ)I+f′(λ)N+⋯+f⁽ˢ⁻¹⁾(λ)Nˢ⁻¹/(s−1)!。因此在每个根上要匹配到最大块阶数减一阶的导数。若只问 f(A) 可逆，检查所有 f(λ) 是否非零即可。"
 ],
 "7-15": [
  "函数矩阵的微积分",
  "对标量 t 逐项求导或积分，乘积求导保持矩阵顺序。对矩阵变量的标量函数，先写微分并整理成 df=tr(GᵀdX)，实矩阵情形下 G 就是按元素排列的梯度。"
 ],
 "7-17": [
  "判断题中的常见条件",
  "满秩要先区分行满秩和列满秩。可对角化只要求相似变换，可酉对角化还要求正规。判相似要对照每个根的全部 Jordan 块，单看迹、行列式或最小多项式都不足。"
 ]
};
  const add=(at,tag,cls,value)=>{
    const x=document.createElement(tag);x.className=cls;
    if(value)x.textContent=value;
    at.append(x);return x;
  };
  function attach(parent,ids,localSources){
    const local=!!localSources;
    for(const [n,id] of [...new Set(ids)].entries()){
      if(!notes[id])continue;
      const [title,text]=notes[id], [chapter,page]=id.split('-');
      const item=add(parent,'details','knowledge');
      item.open=n===0;
      const label=add(item,'summary','',title);
      add(label,'span','expand-hint','展开');
      const body=add(item,'div','k-text');
      const sentences=text.match(/[^。]+。?/g)||[text];
      for(const s of sentences){
        const row=add(body,'div','k-line');
        for(const bit of s.split(/(‖[^‖]{1,14}‖[F₂₁∞])/g)){
          if(!bit.startsWith('‖')||!/^‖[^‖]+‖[F₂₁∞]$/.test(bit)){row.append(bit);continue}
          const norm=add(row,'span','pnorm',bit.slice(0,-1));
          add(norm,'sub','',({'₂':'2','₁':'1'})[bit.slice(-1)]||bit.slice(-1));
        }
      }
      const source=localSources?.[id];
      const doc=source?.[0]||['','第一章','第二章','第三章','第四章','换基与相似','历年卷分析','期末复习考点清单'][chapter];
      const line=add(item,'div','k-source');
      const locationText=doc+' · 第 '+page+' 页';
      if(!local){add(line,'span','ref',locationText);continue}
      const href=source?.[3]||(chapter==='6'?'复习/pdf/exam-review.pdf':'复习/pdf/chapter-04.pdf')+'#page='+page;
      const anchor=add(line,'a','ref',locationText+' ↗');
      anchor.href=href;anchor.target='_blank';anchor.rel='noopener';
      const toggle=add(line,'button','k-preview','预览讲义原页');
      toggle.type='button';toggle.setAttribute('aria-expanded','false');
      let frame;
      toggle.onclick=()=>{
        if(!frame){
          frame=add(item,'div','k-frame');
          const zoom=add(frame,'button','k-zoom','放大原页');
          const scroller=add(frame,'div','k-scroll');
          const img=add(scroller,'img','');
          img.alt=locationText;img.src='复习/知识点原页/'+id+'.webp';
          img.onerror=()=>{frame.textContent='未找到原页预览，请点击上方页码打开 PDF。'};
          zoom.onclick=()=>{zoom.textContent=scroller.classList.toggle('magnify')?'适应宽度':'放大原页'};
        }else frame.hidden=!frame.hidden;
        toggle.textContent=frame.hidden?'预览讲义原页':'收起原页';
        toggle.setAttribute('aria-expanded',String(!frame.hidden));
      };
    }
  }
  function sourceLabel(q){
    const tag=document.getElementById('tag');
    tag.parentElement.nextElementSibling?.classList.contains('quiz-source') && tag.parentElement.nextElementSibling.remove();
    if(!q)return;
    const label=document.createElement('div');label.className='quiz-source';
    label.textContent='题目来源：雨X堂'+(q.slot?' · 日常第 '+q.num+' 题':chapterLabel(q))+(/补拟|改编/.test(q.n||'')?' · '+q.n:'');
    tag.parentElement.after(label);
  }
  return {attach,sourceLabel};
})();

/* ===== 章节、题号与例图 ===== */
// One daily ID may occur at several positions, even within a single chapter.
const chapterNames=['全部章节','第一章','第二章','第三章','第四章'];
const chapterLists=[[],[],[],[],[]];
function chapterOnly(){return Number(document.getElementById('chapter').value)}
function practiceScope(){return chapterLists[chapterOnly()]}
function questionNumber(q){return q.chapterNumber ?? q.num}
function slotLabel(slot){
  const [c,n]=slot.split('-');
  return chapterNames[c]+'第 '+n+' 题';
}
function chapterLabel(q){
  const slots=q.slot?[q.slot]:q.slots||[];
  return slots.map(slot=>' · '+slotLabel(slot)).join('');
}
function setChapter(c){
  c=Number(c);
  document.getElementById('chapter').value=String(c);
  const search=document.getElementById('search');
  search.placeholder=(c?chapterNames[c]:'日常')+'题号、题干或考点';
  const hash=c?'#chapter'+c:'#practice';
  if(hash!==location.hash && (c || /^#chapter[1-4]$/.test(location.hash))){
    try{history.replaceState(null,'',hash)}catch{}
  }
}
function setupChapter(refresh){
  const picker=document.getElementById('chapter');
  chapterLists[0]=db;
  const versions=new Set(['3-25','3-52','3-66','3-70','3-79','3-80']);
  for(const q of db){
    for(const slot of q.slots||[]){
      const [c,n]=slot.split('-').map(Number);
      chapterLists[c].push({...q,slot,chapterNumber:n,defaultAlt:versions.has(slot)});
    }
  }
  for(const [c,items] of chapterLists.entries()){
    if(c)items.sort((a,b)=>a.chapterNumber-b.chapterNumber);
    picker.add(new Option(chapterNames[c]+' · '+items.length+' 题',String(c)));
  }
  const fromHash=()=>Number(location.hash.match(/^#chapter([1-4])$/)?.[1]||0);
  setChapter(fromHash());
  picker.onchange=()=>{
    document.getElementById('search').value='';
    setChapter(chapterOnly());
    refresh();
  };
  window.addEventListener('hashchange',()=>{
    if(location.hash && location.hash!=='#practice' && !fromHash())return;
    if(fromHash()!==chapterOnly()){
      picker.value=String(fromHash());
      picker.onchange();
    }
  });
}

function showChapterNotes(box,q){
  const clarification={
    '3-25':'本题与第 2 题交换了 A、B。正确表述为“初等因子全为一次”，按当前选项顺序判分。',
    '3-38':'原记录与本章第 79 题判分相反。两者命题相同，下方反例说明均应判错。',
    '3-87':'平台判对。满秩分解不唯一，下方反例说明等式与正规性并不等价。',
    '1-21':'原题只写“投影”。沿 W₁ 投到 W₂ 得 (0,1,0)ᵀ。本练习明确为正交投影，故按 (1,1,0)ᵀ 判定。'
  }[q.slot];
  if(clarification){
    const el=document.createElement('div');
    el.className='ch-dispute';el.textContent=clarification;
    box.querySelector('.result').after(el);
  }
  if(!q.ch4)return;
  const notice={
    12:'平台原题判「错」。本题将等号左边的 x 修正为 ‖x‖ₚ，按修正后的公式判「对」。',
    35:'平台答案为 A。按题图，A 项产生调和级数，B 项产生交错调和级数。本题按 B 判分。'
  }[q.ch4];
  if(notice){
    const note=document.createElement('div');
    note.className='ch-dispute';note.textContent=notice;
    box.querySelector('.result').after(note);
  }
  // Only fixed diagrams generated from the course matrices are used here.
  for(const [index,diagram] of chapterFigures[q.ch4]||[]){
    const step=box.querySelectorAll('ol > li')[index-1];
    if(step)step.insertAdjacentHTML('beforeend',diagram);
  }
}
const chapterFigures = {
  "29": [
    [
      2,
      "<figure class=\"discs\"><figcaption>示例 · 负对角元对应的列盘完全在左半平面</figcaption><svg viewBox=\"0 0 610 264\" role=\"img\" aria-label=\"复平面上的列盖尔圆盘。D₁　−6，半径 1。D₂　−2，半径 1\"><rect width=\"610\" height=\"264\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V239\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"258\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−7</text><path d=\"M79.43 17 V239\" stroke=\"#dae6eb\"/><text x=\"79.43\" y=\"258\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−6.5</text><path d=\"M115.86 17 V239\" stroke=\"#dae6eb\"/><text x=\"115.86\" y=\"258\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−6</text><path d=\"M152.29 17 V239\" stroke=\"#dae6eb\"/><text x=\"152.29\" y=\"258\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−5.5</text><path d=\"M188.71 17 V239\" stroke=\"#dae6eb\"/><text x=\"188.71\" y=\"258\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−5</text><path d=\"M225.14 17 V239\" stroke=\"#dae6eb\"/><text x=\"225.14\" y=\"258\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−4.5</text><path d=\"M261.57 17 V239\" stroke=\"#dae6eb\"/><text x=\"261.57\" y=\"258\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−4</text><path d=\"M298.0 17 V239\" stroke=\"#dae6eb\"/><text x=\"298.0\" y=\"258\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−3.5</text><path d=\"M334.43 17 V239\" stroke=\"#dae6eb\"/><text x=\"334.43\" y=\"258\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−3</text><path d=\"M370.86 17 V239\" stroke=\"#dae6eb\"/><text x=\"370.86\" y=\"258\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−2.5</text><path d=\"M407.29 17 V239\" stroke=\"#dae6eb\"/><text x=\"407.29\" y=\"258\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−2</text><path d=\"M443.71 17 V239\" stroke=\"#dae6eb\"/><text x=\"443.71\" y=\"258\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−1.5</text><path d=\"M480.14 17 V239\" stroke=\"#dae6eb\"/><text x=\"480.14\" y=\"258\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−1</text><path d=\"M516.57 17 V239\" stroke=\"#dae6eb\"/><text x=\"516.57\" y=\"258\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−0.5</text><path d=\"M553.0 17 V239\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"258\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M32 204.86 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"210.86\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1</text><path d=\"M32 168.43 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"174.43\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−0.5</text><path d=\"M32 132.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"138.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 95.57 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"101.57\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0.5</text><path d=\"M32 59.14 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"65.14\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1</text><path d=\"M31 132.0 H589 l-9 -4 m9 4 l-9 4 M553.0 239 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"122.0\">Re</text><text x=\"562.0\" y=\"22\">Im</text></g><circle cx=\"115.86\" cy=\"132.0\" r=\"72.86\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"115.86\" cy=\"132.0\" r=\"4\" fill=\"#006d66\"/><text x=\"115.86\" y=\"47.14\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"407.29\" cy=\"132.0\" r=\"72.86\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"407.29\" cy=\"132.0\" r=\"4\" fill=\"#365ec0\"/><text x=\"407.29\" y=\"47.14\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><g class=\"eigmarks\"><path d=\"M92.66 126.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M418.48 126.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　−6，半径 1</span><span style=\"color:#365ec0\">D₂　−2，半径 1</span></div><p>以矩阵 (−6, 1; 1, −2) 为例。两盘最右端分别为 −5 和 −1，均在虚轴左侧。</p><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 −6.236，−1.764。这些近似值仅用于核对图形。</p></details></figure>"
    ]
  ],
  "45": [
    [
      1,
      "<figure class=\"discs\"><figcaption>示例 · 三个实圆心，每盘各有一个根</figcaption><svg viewBox=\"0 0 610 220\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　−4，半径 1。D₂　0，半径 1。D₃　4，半径 1\"><rect width=\"610\" height=\"220\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V195\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"214\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−5</text><path d=\"M94.0 17 V195\" stroke=\"#dae6eb\"/><text x=\"94.0\" y=\"214\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−4</text><path d=\"M145.0 17 V195\" stroke=\"#dae6eb\"/><text x=\"145.0\" y=\"214\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−3</text><path d=\"M196.0 17 V195\" stroke=\"#dae6eb\"/><text x=\"196.0\" y=\"214\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−2</text><path d=\"M247.0 17 V195\" stroke=\"#dae6eb\"/><text x=\"247.0\" y=\"214\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−1</text><path d=\"M298.0 17 V195\" stroke=\"#dae6eb\"/><text x=\"298.0\" y=\"214\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M349.0 17 V195\" stroke=\"#dae6eb\"/><text x=\"349.0\" y=\"214\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1</text><path d=\"M400.0 17 V195\" stroke=\"#dae6eb\"/><text x=\"400.0\" y=\"214\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M451.0 17 V195\" stroke=\"#dae6eb\"/><text x=\"451.0\" y=\"214\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M502.0 17 V195\" stroke=\"#dae6eb\"/><text x=\"502.0\" y=\"214\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M553.0 17 V195\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"214\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">5</text><path d=\"M32 161.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"167.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1</text><path d=\"M32 110.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"116.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 59.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"65.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1</text><path d=\"M31 110.0 H589 l-9 -4 m9 4 l-9 4 M298.0 195 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"100.0\">Re</text><text x=\"307.0\" y=\"22\">Im</text></g><circle cx=\"94.0\" cy=\"110.0\" r=\"51.0\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"94.0\" cy=\"110.0\" r=\"4\" fill=\"#006d66\"/><text x=\"94.0\" y=\"47.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"298.0\" cy=\"110.0\" r=\"51.0\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"298.0\" cy=\"110.0\" r=\"4\" fill=\"#365ec0\"/><text x=\"298.0\" y=\"47.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"502.0\" cy=\"110.0\" r=\"51.0\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"502.0\" cy=\"110.0\" r=\"4\" fill=\"#a44c10\"/><text x=\"502.0\" y=\"47.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><g class=\"eigmarks\"><path d=\"M89.61 104.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M288.81 104.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M497.58 104.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　−4，半径 1</span><span style=\"color:#365ec0\">D₂　0，半径 1</span><span style=\"color:#a44c10\">D₃　4，半径 1</span></div><p>仅作示例。一般结论见本题证明。</p><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 −3.968，−0.063，4.031。这些近似值仅用于核对图形。</p></details></figure>"
    ]
  ],
  "52": [
    [
      4,
      "<figure class=\"discs\"><figcaption>缩放前 · 第 2、3 个行盘相交</figcaption><svg viewBox=\"0 0 610 394\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　20，半径 4。D₂　10，半径 4。D₃　0，半径 9\"><rect width=\"610\" height=\"394\" fill=\"#fbfdfd\"/><path d=\"M15.43 17 V369\" stroke=\"#dae6eb\"/><text x=\"15.43\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−12</text><path d=\"M56.78 17 V369\" stroke=\"#dae6eb\"/><text x=\"56.78\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−9</text><path d=\"M98.14 17 V369\" stroke=\"#dae6eb\"/><text x=\"98.14\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−6</text><path d=\"M139.49 17 V369\" stroke=\"#dae6eb\"/><text x=\"139.49\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−3</text><path d=\"M180.84 17 V369\" stroke=\"#dae6eb\"/><text x=\"180.84\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M222.19 17 V369\" stroke=\"#dae6eb\"/><text x=\"222.19\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M263.54 17 V369\" stroke=\"#dae6eb\"/><text x=\"263.54\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M304.89 17 V369\" stroke=\"#dae6eb\"/><text x=\"304.89\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">9</text><path d=\"M346.24 17 V369\" stroke=\"#dae6eb\"/><text x=\"346.24\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">12</text><path d=\"M387.59 17 V369\" stroke=\"#dae6eb\"/><text x=\"387.59\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">15</text><path d=\"M428.95 17 V369\" stroke=\"#dae6eb\"/><text x=\"428.95\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">18</text><path d=\"M470.3 17 V369\" stroke=\"#dae6eb\"/><text x=\"470.3\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">21</text><path d=\"M511.65 17 V369\" stroke=\"#dae6eb\"/><text x=\"511.65\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">24</text><path d=\"M553.0 17 V369\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">27</text><path d=\"M32 362.41 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"368.41\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−12</text><path d=\"M32 321.05 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"327.05\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−9</text><path d=\"M32 279.7 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"285.7\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−6</text><path d=\"M32 238.35 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"244.35\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−3</text><path d=\"M32 197.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"203.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 155.65 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"161.65\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">3</text><path d=\"M32 114.3 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"120.3\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">6</text><path d=\"M32 72.95 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"78.95\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">9</text><path d=\"M32 31.59 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"37.59\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">12</text><path d=\"M31 197.0 H589 l-9 -4 m9 4 l-9 4 M180.84 369 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"187.0\">Re</text><text x=\"189.84\" y=\"22\">Im</text></g><circle cx=\"180.84\" cy=\"197.0\" r=\"124.05\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"180.84\" cy=\"197.0\" r=\"4\" fill=\"#a44c10\"/><text x=\"180.84\" y=\"60.95\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"456.51\" cy=\"197.0\" r=\"55.14\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"456.51\" cy=\"197.0\" r=\"4\" fill=\"#006d66\"/><text x=\"456.51\" y=\"129.86\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"318.68\" cy=\"197.0\" r=\"55.14\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"318.68\" cy=\"197.0\" r=\"4\" fill=\"#365ec0\"/><text x=\"318.68\" y=\"129.86\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><g class=\"eigmarks\"><path d=\"M175.28 191.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M296.99 191.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M465.76 191.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　20，半径 4</span><span style=\"color:#365ec0\">D₂　10，半径 4</span><span style=\"color:#a44c10\">D₃　0，半径 9</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 0.032，8.862，21.106。这些近似值仅用于核对图形。</p></details></figure>"
    ],
    [
      5,
      "<figure class=\"discs\"><figcaption>缩放后 · 三个行盘分离</figcaption><svg viewBox=\"0 0 610 394\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　20，半径 6。D₂　10，半径 10/3。D₃　0，半径 19/3\"><rect width=\"610\" height=\"394\" fill=\"#fbfdfd\"/><path d=\"M15.43 17 V369\" stroke=\"#dae6eb\"/><text x=\"15.43\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−12</text><path d=\"M56.78 17 V369\" stroke=\"#dae6eb\"/><text x=\"56.78\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−9</text><path d=\"M98.14 17 V369\" stroke=\"#dae6eb\"/><text x=\"98.14\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−6</text><path d=\"M139.49 17 V369\" stroke=\"#dae6eb\"/><text x=\"139.49\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−3</text><path d=\"M180.84 17 V369\" stroke=\"#dae6eb\"/><text x=\"180.84\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M222.19 17 V369\" stroke=\"#dae6eb\"/><text x=\"222.19\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M263.54 17 V369\" stroke=\"#dae6eb\"/><text x=\"263.54\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M304.89 17 V369\" stroke=\"#dae6eb\"/><text x=\"304.89\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">9</text><path d=\"M346.24 17 V369\" stroke=\"#dae6eb\"/><text x=\"346.24\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">12</text><path d=\"M387.59 17 V369\" stroke=\"#dae6eb\"/><text x=\"387.59\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">15</text><path d=\"M428.95 17 V369\" stroke=\"#dae6eb\"/><text x=\"428.95\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">18</text><path d=\"M470.3 17 V369\" stroke=\"#dae6eb\"/><text x=\"470.3\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">21</text><path d=\"M511.65 17 V369\" stroke=\"#dae6eb\"/><text x=\"511.65\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">24</text><path d=\"M553.0 17 V369\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"388\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">27</text><path d=\"M32 362.41 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"368.41\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−12</text><path d=\"M32 321.05 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"327.05\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−9</text><path d=\"M32 279.7 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"285.7\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−6</text><path d=\"M32 238.35 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"244.35\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−3</text><path d=\"M32 197.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"203.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 155.65 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"161.65\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">3</text><path d=\"M32 114.3 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"120.3\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">6</text><path d=\"M32 72.95 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"78.95\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">9</text><path d=\"M32 31.59 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"37.59\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">12</text><path d=\"M31 197.0 H589 l-9 -4 m9 4 l-9 4 M180.84 369 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"187.0\">Re</text><text x=\"189.84\" y=\"22\">Im</text></g><circle cx=\"180.84\" cy=\"197.0\" r=\"87.3\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"180.84\" cy=\"197.0\" r=\"4\" fill=\"#a44c10\"/><text x=\"180.84\" y=\"97.7\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"456.51\" cy=\"197.0\" r=\"82.7\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"456.51\" cy=\"197.0\" r=\"4\" fill=\"#006d66\"/><text x=\"456.51\" y=\"102.3\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"318.68\" cy=\"197.0\" r=\"45.95\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"318.68\" cy=\"197.0\" r=\"4\" fill=\"#365ec0\"/><text x=\"318.68\" y=\"139.05\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><g class=\"eigmarks\"><path d=\"M175.28 191.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M296.99 191.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M465.76 191.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　20，半径 6</span><span style=\"color:#365ec0\">D₂　10，半径 10/3</span><span style=\"color:#a44c10\">D₃　0，半径 19/3</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 0.032，8.862，21.106。这些近似值仅用于核对图形。</p></details></figure>"
    ]
  ],
  "60": [
    [
      2,
      "<figure class=\"discs\"><figcaption>示例 · 复数圆心也可得到三个互异根</figcaption><svg viewBox=\"0 0 610 628\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　2+2i，半径 1。D₂　−2+1i，半径 1。D₃　−2i，半径 1\"><rect width=\"610\" height=\"628\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−3</text><path d=\"M85.5 17 V603\" stroke=\"#dae6eb\"/><text x=\"85.5\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−2.5</text><path d=\"M128.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"128.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−2</text><path d=\"M170.5 17 V603\" stroke=\"#dae6eb\"/><text x=\"170.5\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−1.5</text><path d=\"M213.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"213.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−1</text><path d=\"M255.5 17 V603\" stroke=\"#dae6eb\"/><text x=\"255.5\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−0.5</text><path d=\"M298.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"298.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M340.5 17 V603\" stroke=\"#dae6eb\"/><text x=\"340.5\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0.5</text><path d=\"M383.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"383.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1</text><path d=\"M425.5 17 V603\" stroke=\"#dae6eb\"/><text x=\"425.5\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1.5</text><path d=\"M468.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"468.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M510.5 17 V603\" stroke=\"#dae6eb\"/><text x=\"510.5\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2.5</text><path d=\"M553.0 17 V603\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"622\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M32 569.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"575.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−3</text><path d=\"M32 526.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"532.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2.5</text><path d=\"M32 484.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"490.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 441.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"447.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1.5</text><path d=\"M32 399.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"405.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1</text><path d=\"M32 356.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"362.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−0.5</text><path d=\"M32 314.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"320.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 271.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"277.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0.5</text><path d=\"M32 229.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"235.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1</text><path d=\"M32 186.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"192.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1.5</text><path d=\"M32 144.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"150.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 101.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"107.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2.5</text><path d=\"M32 59.0 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"65.0\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">3</text><path d=\"M31 314.0 H589 l-9 -4 m9 4 l-9 4 M298.0 603 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"304.0\">Re</text><text x=\"307.0\" y=\"22\">Im</text></g><circle cx=\"468.0\" cy=\"144.0\" r=\"85.0\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"468.0\" cy=\"144.0\" r=\"4\" fill=\"#006d66\"/><text x=\"468.0\" y=\"47.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"128.0\" cy=\"229.0\" r=\"85.0\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"128.0\" cy=\"229.0\" r=\"4\" fill=\"#365ec0\"/><text x=\"128.0\" y=\"132.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"298.0\" cy=\"484.0\" r=\"85.0\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"298.0\" cy=\"484.0\" r=\"4\" fill=\"#a44c10\"/><text x=\"298.0\" y=\"387.0\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><g class=\"eigmarks\"><path d=\"M126.16999999999999 219.0l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M286.72 477.48l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M463.11 142.52l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　2+2i，半径 1</span><span style=\"color:#365ec0\">D₂　−2+1i，半径 1</span><span style=\"color:#a44c10\">D₃　−2i，半径 1</span></div><p>仅作示例。一般结论见本题证明。</p><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 −1.951+1.047i，−0.062−1.994i，2.013+1.947i。这些近似值仅用于核对图形。</p></details></figure>"
    ]
  ],
  "66": [
    [
      1,
      "<figure class=\"discs\"><figcaption>按行 · 前两盘重叠</figcaption><svg viewBox=\"0 0 610 257\" role=\"img\" aria-label=\"复平面上的行盖尔圆盘。D₁　0.9，半径 0.13。D₂　0.8，半径 0.14。D₃　0.4，半径 0.03\"><rect width=\"610\" height=\"257\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V232\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"251\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M92.51 17 V232\" stroke=\"#dae6eb\"/><text x=\"92.51\" y=\"251\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0.1</text><path d=\"M142.03 17 V232\" stroke=\"#dae6eb\"/><text x=\"142.03\" y=\"251\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0.2</text><path d=\"M191.54 17 V232\" stroke=\"#dae6eb\"/><text x=\"191.54\" y=\"251\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0.3</text><path d=\"M241.06 17 V232\" stroke=\"#dae6eb\"/><text x=\"241.06\" y=\"251\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0.4</text><path d=\"M290.57 17 V232\" stroke=\"#dae6eb\"/><text x=\"290.57\" y=\"251\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0.5</text><path d=\"M340.09 17 V232\" stroke=\"#dae6eb\"/><text x=\"340.09\" y=\"251\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0.6</text><path d=\"M389.6 17 V232\" stroke=\"#dae6eb\"/><text x=\"389.6\" y=\"251\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0.7</text><path d=\"M439.12 17 V232\" stroke=\"#dae6eb\"/><text x=\"439.12\" y=\"251\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0.8</text><path d=\"M488.63 17 V232\" stroke=\"#dae6eb\"/><text x=\"488.63\" y=\"251\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0.9</text><path d=\"M538.15 17 V232\" stroke=\"#dae6eb\"/><text x=\"538.15\" y=\"251\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1</text><path d=\"M32 227.53 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"233.53\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−0.2</text><path d=\"M32 178.01 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"184.01\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−0.1</text><path d=\"M32 128.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"134.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 78.99 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"84.99\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0.1</text><path d=\"M32 29.47 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"35.47\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0.2</text><path d=\"M31 128.5 H589 l-9 -4 m9 4 l-9 4 M43.0 232 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"118.5\">Re</text><text x=\"52.0\" y=\"22\">Im</text></g><circle cx=\"439.12\" cy=\"128.5\" r=\"69.32\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"439.12\" cy=\"128.5\" r=\"4\" fill=\"#365ec0\"/><text x=\"439.12\" y=\"47.18000000000001\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"488.63\" cy=\"128.5\" r=\"64.37\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"488.63\" cy=\"128.5\" r=\"4\" fill=\"#006d66\"/><text x=\"488.63\" y=\"52.129999999999995\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"241.06\" cy=\"128.5\" r=\"14.85\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"241.06\" cy=\"128.5\" r=\"4\" fill=\"#a44c10\"/><text x=\"241.06\" y=\"101.65\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><g class=\"eigmarks\"><path d=\"M230.82 122.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M435.24 122.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M484.74 122.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　0.9，半径 0.13</span><span style=\"color:#365ec0\">D₂　0.8，半径 0.14</span><span style=\"color:#a44c10\">D₃　0.4，半径 0.03</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 0.391，0.804，0.904。这些近似值仅用于核对图形。</p></details></figure>"
    ],
    [
      2,
      "<figure class=\"discs\"><figcaption>按列 · 三盘两两分离</figcaption><svg viewBox=\"0 0 610 395\" role=\"img\" aria-label=\"复平面上的列盖尔圆盘。D₁　0.9，半径 0.02。D₂　0.8，半径 0.03。D₃　0.4，半径 0.25\"><rect width=\"610\" height=\"395\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V370\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"389\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M98.43 17 V370\" stroke=\"#dae6eb\"/><text x=\"98.43\" y=\"389\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0.1</text><path d=\"M153.87 17 V370\" stroke=\"#dae6eb\"/><text x=\"153.87\" y=\"389\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0.2</text><path d=\"M209.3 17 V370\" stroke=\"#dae6eb\"/><text x=\"209.3\" y=\"389\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0.3</text><path d=\"M264.74 17 V370\" stroke=\"#dae6eb\"/><text x=\"264.74\" y=\"389\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0.4</text><path d=\"M320.17 17 V370\" stroke=\"#dae6eb\"/><text x=\"320.17\" y=\"389\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0.5</text><path d=\"M375.61 17 V370\" stroke=\"#dae6eb\"/><text x=\"375.61\" y=\"389\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0.6</text><path d=\"M431.04 17 V370\" stroke=\"#dae6eb\"/><text x=\"431.04\" y=\"389\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0.7</text><path d=\"M486.48 17 V370\" stroke=\"#dae6eb\"/><text x=\"486.48\" y=\"389\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0.8</text><path d=\"M541.91 17 V370\" stroke=\"#dae6eb\"/><text x=\"541.91\" y=\"389\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0.9</text><path d=\"M32 363.8 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"369.8\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−0.3</text><path d=\"M32 308.37 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"314.37\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−0.2</text><path d=\"M32 252.93 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"258.93\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−0.1</text><path d=\"M32 197.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"203.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 142.07 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"148.07\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0.1</text><path d=\"M32 86.63 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"92.63\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0.2</text><path d=\"M32 31.2 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"37.2\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0.3</text><path d=\"M31 197.5 H589 l-9 -4 m9 4 l-9 4 M43.0 370 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"187.5\">Re</text><text x=\"52.0\" y=\"22\">Im</text></g><circle cx=\"264.74\" cy=\"197.5\" r=\"138.59\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"264.74\" cy=\"197.5\" r=\"4\" fill=\"#a44c10\"/><text x=\"264.74\" y=\"46.91\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"486.48\" cy=\"197.5\" r=\"16.63\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"486.48\" cy=\"197.5\" r=\"4\" fill=\"#365ec0\"/><text x=\"486.48\" y=\"168.87\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><circle cx=\"541.91\" cy=\"197.5\" r=\"11.09\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"541.91\" cy=\"197.5\" r=\"4\" fill=\"#006d66\"/><text x=\"541.91\" y=\"174.41\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><g class=\"eigmarks\"><path d=\"M254.0 191.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M482.86 191.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M538.27 191.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　0.9，半径 0.02</span><span style=\"color:#365ec0\">D₂　0.8，半径 0.03</span><span style=\"color:#a44c10\">D₃　0.4，半径 0.25</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 0.391，0.804，0.904。这些近似值仅用于核对图形。</p></details></figure>"
    ]
  ],
  "72": [
    [
      2,
      "<figure class=\"discs\"><figcaption>列盖尔圆盘 · 圆心为 0 的盘独自分离</figcaption><svg viewBox=\"0 0 610 353\" role=\"img\" aria-label=\"复平面上的列盖尔圆盘。D₁　0，半径 2。D₂　4，半径 1。D₃　6，半径 2。D₄　8，半径 3\"><rect width=\"610\" height=\"353\" fill=\"#fbfdfd\"/><path d=\"M43.0 17 V328\" stroke=\"#dae6eb\"/><text x=\"43.0\" y=\"347\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−2</text><path d=\"M82.23 17 V328\" stroke=\"#dae6eb\"/><text x=\"82.23\" y=\"347\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">−1</text><path d=\"M121.46 17 V328\" stroke=\"#dae6eb\"/><text x=\"121.46\" y=\"347\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">0</text><path d=\"M160.69 17 V328\" stroke=\"#dae6eb\"/><text x=\"160.69\" y=\"347\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">1</text><path d=\"M199.92 17 V328\" stroke=\"#dae6eb\"/><text x=\"199.92\" y=\"347\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">2</text><path d=\"M239.15 17 V328\" stroke=\"#dae6eb\"/><text x=\"239.15\" y=\"347\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">3</text><path d=\"M278.38 17 V328\" stroke=\"#dae6eb\"/><text x=\"278.38\" y=\"347\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">4</text><path d=\"M317.62 17 V328\" stroke=\"#dae6eb\"/><text x=\"317.62\" y=\"347\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">5</text><path d=\"M356.85 17 V328\" stroke=\"#dae6eb\"/><text x=\"356.85\" y=\"347\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">6</text><path d=\"M396.08 17 V328\" stroke=\"#dae6eb\"/><text x=\"396.08\" y=\"347\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">7</text><path d=\"M435.31 17 V328\" stroke=\"#dae6eb\"/><text x=\"435.31\" y=\"347\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">8</text><path d=\"M474.54 17 V328\" stroke=\"#dae6eb\"/><text x=\"474.54\" y=\"347\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">9</text><path d=\"M513.77 17 V328\" stroke=\"#dae6eb\"/><text x=\"513.77\" y=\"347\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">10</text><path d=\"M553.0 17 V328\" stroke=\"#dae6eb\"/><text x=\"553.0\" y=\"347\" text-anchor=\"middle\" font-size=\"19\" fill=\"#445c69\">11</text><path d=\"M32 294.19 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"300.19\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−3</text><path d=\"M32 254.96 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"260.96000000000004\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−2</text><path d=\"M32 215.73 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"221.73\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">−1</text><path d=\"M32 176.5 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"182.5\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">0</text><path d=\"M32 137.27 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"143.27\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">1</text><path d=\"M32 98.04 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"104.04\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">2</text><path d=\"M32 58.81 H584\" stroke=\"#dae6eb\"/><text x=\"27\" y=\"64.81\" text-anchor=\"end\" font-size=\"18\" fill=\"#445c69\">3</text><path d=\"M31 176.5 H589 l-9 -4 m9 4 l-9 4 M121.46 328 V14 l-4 9 m4 -9 l4 9\" stroke=\"#57737d\" stroke-width=\"1.6\" fill=\"none\"/><g fill=\"#34525e\" font-size=\"19\"><text x=\"582\" y=\"166.5\">Re</text><text x=\"130.45999999999998\" y=\"22\">Im</text></g><circle cx=\"435.31\" cy=\"176.5\" r=\"117.69\" fill=\"#814298\" fill-opacity=\".11\" stroke=\"#814298\" stroke-width=\"2.6\"/><circle cx=\"435.31\" cy=\"176.5\" r=\"4\" fill=\"#814298\"/><text x=\"435.31\" y=\"46.81\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#814298\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₄</text><circle cx=\"121.46\" cy=\"176.5\" r=\"78.46\" fill=\"#006d66\" fill-opacity=\".11\" stroke=\"#006d66\" stroke-width=\"2.6\"/><circle cx=\"121.46\" cy=\"176.5\" r=\"4\" fill=\"#006d66\"/><text x=\"121.46\" y=\"86.04\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#006d66\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₁</text><circle cx=\"356.85\" cy=\"176.5\" r=\"78.46\" fill=\"#a44c10\" fill-opacity=\".11\" stroke=\"#a44c10\" stroke-width=\"2.6\"/><circle cx=\"356.85\" cy=\"176.5\" r=\"4\" fill=\"#a44c10\"/><text x=\"356.85\" y=\"86.04\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#a44c10\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₃</text><circle cx=\"278.38\" cy=\"176.5\" r=\"39.23\" fill=\"#365ec0\" fill-opacity=\".11\" stroke=\"#365ec0\" stroke-width=\"2.6\"/><circle cx=\"278.38\" cy=\"176.5\" r=\"4\" fill=\"#365ec0\"/><text x=\"278.38\" y=\"125.27000000000001\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"600\" fill=\"#365ec0\" stroke=\"#fbfdfd\" stroke-width=\"5\" paint-order=\"stroke\">D₂</text><g class=\"eigmarks\"><path d=\"M108.44 170.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M263.37 170.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M330.43 170.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/><path d=\"M465.75 170.5l12 12m-12 0l12 -12\" stroke=\"#b51539\" stroke-width=\"4\" fill=\"none\"/></g></svg><div class=\"disc-key\"><span style=\"color:#006d66\">D₁　0，半径 2</span><span style=\"color:#365ec0\">D₂　4，半径 1</span><span style=\"color:#a44c10\">D₃　6，半径 2</span><span style=\"color:#814298\">D₄　8，半径 3</span></div><details><summary>验算 · 标出特征值位置</summary><p>红色 × 标出数值计算结果，保留至多三位小数。按重数列出为 −0.179，3.77，5.48，8.929。这些近似值仅用于核对图形。</p></details></figure>"
    ]
  ]
};

/* ===== 考试范围筛选 ===== */
// Only syllabus coverage is estimated here. These values do not affect grading.
const courseFit=(()=>{
  const bands={100:'直接覆盖',90:'直接应用',80:'紧密相关',65:'部分覆盖',45:'延伸方法',25:'仅概括提及',10:'未见明确要求'};
  const get=id=>courseCriteria[courseKeys[id]];
  function picker(id,after){
    const select=document.createElement('select');
    select.id=id;
    select.setAttribute('aria-label','按考试范围相关度筛选');
    for(const [v,t] of [['','全部相关度'],['100','100% · 直接覆盖'],['90','90% 及以上'],['80','80% 及以上'],['mid','65% – 80%'],['low','低于 65%']]){
      select.add(new Option(t,v));
    }
    after.after(select);
    return select;
  }
  function accepts(id,selection){
    if(!selection)return true;
    const n=get(id)?.[0];
    if(selection==='low')return n<65;
    if(selection==='mid')return n>=65&&n<=80;
    return n>=Number(selection);
  }
  function tile(button,id){
    const row=get(id);
    if(!row)return;
    const score=row[0]+'%';
    const label='考试范围相关度 '+score;
    button.dataset.fit=score;
    button.title=[button.title,label].filter(Boolean).join(' · ');
    button.setAttribute('aria-label',(button.getAttribute('aria-label')||button.textContent)+' · '+label);
  }
  function show(before,id,q){
    const old=before.previousElementSibling;
    if(old?.classList.contains('scope-fit'))old.remove();
    if(!q)return;
    const row=get(id);
    if(!row)return;
    const [n,area,item,reason]=row;
    const panel=document.createElement('details');
    panel.className='scope-fit';
    panel.dataset.tier=n>=90?'high':n>=65?'mid':'low';
    const summary=document.createElement('summary');
    const badge=document.createElement('strong');
    badge.textContent='考试范围相关度 '+n+'%';
    summary.append(badge,' '+bands[n]);
    const info=document.createElement('div');
    const topic=document.createElement('b');
    topic.textContent='本题考点 · '+q.topic;
    const target=document.createElement('p');
    target.textContent='大纲对照 · '+area+' / '+item;
    const note=document.createElement('p');
    note.textContent=reason;
    const ref=document.createElement('small');
    ref.textContent='依据《矩阵理论与应用 I》教学大纲第 2–3 页。百分比为考点与教学要求的匹配估计，不代表出题概率、题目难度或分值。综合题按整题的主要任务评估。';
    info.append(topic,target,note,ref);
    panel.append(summary,info);
    panel.addEventListener('keydown',event=>event.stopPropagation());
    before.before(panel);
  }
  return {picker,accepts,tile,show};
})();

/* ===== 盖尔圆缩放演示 ===== */
// The family D A D⁻¹ with D = diag(t, 1, 1, 1).
// Load the demonstration only when the student opens it.
(() => {
  function init(panel) {
    const centers = [1, 4, 9, 15];
    const colors = ['#136957', '#7657b0', '#1e609d', '#ae541a'];
    const box = document.createElement('div');
    box.style.cssText = 'background:#f6faf9;border-radius:12px;padding:10px;margin:8px 0;color:#193743;font:15px/1.6 system-ui,sans-serif;text-align:left;';
    box.innerHTML = '<div style="display:flex;justify-content:space-between"><strong>缩放倍率</strong><output></output></div>' +
      '<input type="range" aria-label="第一行放大倍率" min="1" max="2.25" step="any" style="display:block;width:100%;margin:6px 0;min-height:32px;accent-color:#116858">' +
      '<div style="display:flex;gap:5px;flex-wrap:wrap"></div>' +
      '<svg viewBox="0 0 520 252" style="width:100%;display:block;margin:8px 0" role="img" aria-label="按实轴位置排列的四个盖尔圆盘">' +
      '<path d="M8 126H512M65 4V248" stroke="#adbec4" stroke-width="1.4"/>' +
      centers.map((c,i) => '<circle cx="' + (65+c*24) + '" cy="126" stroke="' + colors[i] + '" fill="' + colors[i] + '" fill-opacity=".10" stroke-width="3"/>').join('') +
      centers.map((c,i) => '<text x="' + (65+c*24) + '" y="133" text-anchor="middle" fill="' + colors[i] + '" font-size="24" font-weight="700" stroke="white" stroke-width="4" paint-order="stroke">' + c + '</text>').join('') +
      '</svg><div role="status" style="font-weight:700"></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;text-align:center;margin-top:8px;gap:4px"></div>' +
      '<small>间距 = 圆心距 − 半径和。三项都大于零时，四个闭圆盘两两分离。</small>';
    const slider = box.querySelector('input');
    const [buttons,status,table] = Array.from(box.children).filter(el=>el.tagName==='DIV').slice(1);
    const circles = box.querySelectorAll('circle');
    const cells = centers.slice(1).map((c,i) => {
      const cell = document.createElement('div');
      cell.style.cssText = 'background:white;border-radius:6px;padding:4px 0';
      cell.textContent = centers[i] + ' 与 ' + c;
      const value = document.createElement('strong');
      value.style.display='block';
      cell.append(value);
      table.append(cell);
      return value;
    });
    const show = x => Math.abs(x)<1e-9 ? '0' : Math.abs(x)<.001 ? (x<0?'＜0':'＞0') : String(+x.toFixed(3));
    function draw(t,label) {
      const radii = [t,1,3.3+1/t,1.4+1/t];
      const gaps = radii.slice(1).map((r,i)=>centers[i+1]-centers[i]-r-radii[i]);
      const least = Math.min(...gaps);
      box.querySelector('output').textContent='t = '+(label || t.toFixed(3));
      circles.forEach((circle,i)=>circle.setAttribute('r',radii[i]*24));
      cells.forEach((cell,i)=>{
        cell.textContent = show(gaps[i]);
        cell.style.color = gaps[i]>1e-9 ? '#116858' : '#ad4225';
      });
      status.textContent=least>1e-9?'四盘分离，每盘恰有一个根':least < -1e-9?'圆盘有重叠，尚未完全隔离':'闭圆盘相切，尚未完全隔离';
      status.style.color=least>1e-9?'#116858':'#ad4225';
    }
    for (const [t,label] of [[1,'1'],[20/13,'20/13'],[5/3,'5/3'],[2,'2']]) {
      const button = document.createElement('button');
      button.type='button';
      button.style.cssText='min-height:36px;flex:1;padding:3px;font-size:14px;border:1px solid #aecbc7;border-radius:7px;color:#105d53;background:white';
      button.textContent=label;
      button.addEventListener('click',()=>{slider.value=t;draw(t,label)});
      buttons.append(button);
    }
    slider.addEventListener('input',()=>draw(+slider.value));
    slider.value=5/3;
    draw(5/3,'5/3');
    panel.append(box);
  }
  document.addEventListener('toggle',e=>{
    const panel=e.target;
    if(panel.matches?.('details[data-disc-scale]') && panel.open && !panel.querySelector('input')) init(panel);
  },true);
})();
