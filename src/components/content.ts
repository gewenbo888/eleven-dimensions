import { Bi } from "./lang";

export type Panel = { t: Bi; d: Bi };

/* ═══════════════════════════════ THE TEN SYSTEMS ═══════════════════════════════
   Each section is one chamber in the Eleven-Dimensional Universe Engine. id maps
   to a dedicated visualization in DimensionsEngine.tsx. */

export interface Section {
  num: string;
  id: string;
  kicker: Bi;
  title: Bi;
  sub: Bi;
  body: Bi;
  ask: Bi;
}

export const SECTIONS: Section[] = [
  {
    num: "01",
    id: "dim",
    kicker: { en: "System I · the ladder", zh: "系统一 · 阶梯" },
    title: { en: "What Is a Dimension?", zh: "维度是什么？" },
    sub: { en: "Climb the ladder from a single point to four-dimensional spacetime", zh: "从一个点向上攀升，直至四维时空" },
    body: {
      en: "A dimension is an independent direction of freedom: one more number you need to pin a thing down. A point needs none. A line needs one. A plane needs two. A volume needs three. Add time and you need four: every event is fixed by where and when. This isn't yet exotic physics — it's just bookkeeping for everything that can happen. The strangeness starts when the count keeps going. Once you accept that 'dimension' means 'independent direction of variation', nothing forbids more: the dimensions of a piece of music are pitch and time; the dimensions of an economy are millions of prices. The question of how many dimensions reality actually has becomes a question about how many independent directions of variation the universe quietly admits, beneath the three our bodies can walk through.",
      zh: "维度是一种独立的自由方向：你为确定一个事物所多需的一个数。一个点不需要。一条线需要一个。一个平面需要两个。一块体积需要三个。把时间加进来则需要四个：每一个事件，由『何处』与『何时』共同确定。这还不算什么奇异的物理——它只是为一切可能发生之事所做的记账。奇异之处，从计数继续往上累加开始。一旦你接受『维度』意味着『独立的变化方向』，便没有什么禁止它更多：一段音乐的维度是音高与时间；一个经济体的维度是数以百万计的价格。于是『现实究竟有多少个维度』，便变成了一个关于宇宙在我们身体所能走过的那三维之下、悄悄容许多少独立的变化方向的问题。",
    },
    ask: { en: "Is dimension a property of the world, or only of our models?", zh: "维度是世界的属性，还是仅仅是我们模型的属性？" },
  },
  {
    num: "02",
    id: "time",
    kicker: { en: "System II · the fourth", zh: "系统二 · 第四维" },
    title: { en: "The 4th Dimension — Time & Spacetime", zh: "第四维 · 时间与时空" },
    sub: { en: "Why time is a dimension — but not quite like the others", zh: "时间为何是一维——却又不完全像其他维" },
    body: {
      en: "Einstein's special relativity in 1905 stitched space and time into one four-dimensional fabric. The speed of light is the same for every observer, which means moving clocks run slow, moving rulers shrink, and 'now' is no longer universal — two events that look simultaneous to me may not to you. General relativity added a second twist: mass and energy curve this fabric, and what we feel as gravity is matter rolling along its straightest path through that curvature. Yet time is not just a fourth spatial axis. Its sign in the spacetime metric is opposite the three spatial ones, which is why a 'light cone' divides the universe into past, future and elsewhere. You can stand still in space; you cannot stand still in time. That single asymmetry is why causality, entropy and memory all run only one way.",
      zh: "1905 年，爱因斯坦的狭义相对论把空间与时间缝合为单一的四维织物。光速对每个观察者都相同，这意味着运动的钟会变慢，运动的尺会收缩，而『此刻』不再普适——在我看来同时的两个事件，对你可能并非如此。广义相对论又添了一道转折：质量与能量弯曲这块织物，我们感受为引力之物，正是物质沿那弯曲中最直的路径前行。然而时间，并非只是第四根空间轴。它在时空度规中的符号与三根空间轴相反，正因如此，『光锥』把宇宙划分为过去、未来与他处。你可以在空间中停下；却无法在时间中停下。正是这一道不对称，使因果、熵与记忆，都只朝一个方向奔流。",
    },
    ask: { en: "Is time real movement, or just an order we read off a static block?", zh: "时间是真实的流动，还是我们从一个静态块中读出的次序？" },
  },
  {
    num: "03",
    id: "string",
    kicker: { en: "System III · vibration", zh: "系统三 · 振动" },
    title: { en: "String Theory & Vibrational Reality", zh: "弦论与振动的现实" },
    sub: { en: "Particles as the tunes of tiny strings", zh: "粒子，是微小弦的曲调" },
    body: {
      en: "String theory proposes that the most elementary thing in the universe is not a point particle but a tiny, one-dimensional vibrating string — perhaps as small as 10⁻³⁵ m, the Planck length. Each mode of vibration shows up to our coarse instruments as a different particle: an electron is one note, a quark another, a photon another, and the graviton — the still-hypothetical messenger of gravity — appears as a closed string spinning at a particular frequency. From this single object, the strangely separate worlds of matter and force start to look like the same instrument, played in different keys. Whether or not the universe actually does this is unsettled. The mathematics is breathtaking; the experimental verdict is not in. But as a frame, vibrating strings turn particle physics from a list of species into a song.",
      zh: "弦论提出，宇宙中最基本之物，并非一个点粒子，而是一根一维的、微小振动的弦——或许小至 10⁻³⁵ 米，普朗克长度。每一种振动模式，在我们粗糙的仪器看来，便是一种不同的粒子：电子是一个音，夸克是另一个，光子是又一个，而引力子——那仍属假设的引力信使——则作为以特定频率自旋的闭弦出现。从这单一的对象出发，原本看似不同世界的物质与力，开始像同一件乐器，被以不同的调弹奏。宇宙是否真的如此运作，尚未尘埃落定。数学令人屏息；实验的裁决，尚未抵达。但作为一种框架，振动的弦把粒子物理学，从一份物种清单，变成了一首歌。",
    },
    ask: { en: "If everything is a vibration, what is doing the vibrating?", zh: "若万物皆是振动，那振动之物又是什么？" },
  },
  {
    num: "04",
    id: "needeleven",
    kicker: { en: "System IV · the count", zh: "系统四 · 那个数" },
    title: { en: "Why String Theory Needs 10 or 11 Dimensions", zh: "弦论为何需要 10 或 11 维" },
    sub: { en: "The mathematics that demands extra room", zh: "那些索取额外空间的数学" },
    body: {
      en: "The extra dimensions aren't a creative choice — they're a constraint. When you write down a quantum theory of a vibrating string and ask it to be consistent (no negative probabilities, no fields that tear themselves apart, Lorentz symmetry intact), the math only closes in specific numbers of spacetime dimensions. The early bosonic string theory required 26. Superstring theories — the ones with fermions, the particles that make matter — require 10. In 1995 Edward Witten showed that the five seemingly different superstring theories were all limits of a single 11-dimensional theory, which he called M-theory. The eleven is not metaphysics. It is the number at which the equations stop fighting themselves. The metaphysical question — what those extra directions actually are — is a separate, harder one. The mathematics insists they are there; it is far less explicit about what they are.",
      zh: "额外的维度并非创造性的选择——而是一种约束。当你写下一根振动弦的量子理论，并要求它自洽（不出现负概率、不出现自我撕裂的场、洛伦兹对称完好），数学只在特定的时空维数上闭合。早期的玻色弦论需要 26 维。超弦论——那些包含费米子、即构成物质之粒子的理论——需要 10 维。1995 年，爱德华·威滕证明，五种看似不同的超弦论，都是同一个 11 维理论的极限，他称之为 M 理论。这个『11』并非形而上学。它是方程不再与自身相战的那个数。形而上的问题——那些额外方向究竟是什么——是另一个、更艰难的问题。数学坚称它们在那里；至于它们是什么，数学远不那么直白。",
    },
    ask: { en: "Is dimension number a property of nature, or only of our theories of nature?", zh: "维度的个数，是自然的属性，还是仅仅是我们自然理论的属性？" },
  },
  {
    num: "05",
    id: "seven",
    kicker: { en: "System V · the centerpiece", zh: "系统五 · 重心所在" },
    title: { en: "The Extra 7 Dimensions — What Are They?", zh: "那额外的 7 维——它们是什么？" },
    sub: { en: "Probably not rooms next door. Probably something stranger.", zh: "或许不是隔壁的房间。或许是某种更奇怪之物。" },
    body: {
      en: "Take the part of this site most seriously, and most lightly, here. The extra seven dimensions of M-theory are not — almost certainly not — 'parallel rooms' you could walk into. They are degrees of freedom: extra independent directions in which a string can vibrate, a configuration can vary, or a probability can spread. Different speakers will give them different meanings. A working physicist will say: tiny compactified spatial directions, curled up into Calabi-Yau manifolds far smaller than any particle. A landscape theorist will say: configuration spaces, in which the same theory takes on different vacuum states and different effective physics. An information theorist will say: probability and possibility manifolds — the space of what-could-have-been, in which our particular history is a single trajectory. We give a careful, frankly speculative interpretive map below — 'Dimension 5: branching possibilities', 'Dimension 6: histories', and so on — labeled in the spirit of philosophy, not physics. Read those as metaphors disciplined by mathematics, not as established facts. The mathematics demands seven; nature has not told us what to call them yet.",
      zh: "请在此处，最严肃地、也最轻松地对待这个站点。M 理论中那额外的七维——几乎可以肯定——并非你可以走进去的『平行房间』。它们是自由度：弦可以在其中振动、配置可以在其中变化、概率可以在其中扩散的、额外的独立方向。不同的发言者会赋予它们不同的含义。一位工作中的物理学家会说：微小的、紧致化的空间方向，蜷曲为远小于任何粒子的卡拉比-丘流形。一位『景观』理论家会说：配置空间，在其中同一个理论会取出不同的真空态和不同的有效物理。一位信息论者会说：概率与可能性的流形——『本可如何』的空间，我们这一段特定的历史只是其中一条轨迹。我们将在下面给出一张审慎、坦率地标明为推测性的诠释图——『第 5 维：分支的可能性』、『第 6 维：历史』，依此类推——以哲学、而非物理的精神标记。把它们当作受数学约束的隐喻，而非已确立的事实。数学要求是七；自然，尚未告诉我们该如何称呼它们。",
    },
    ask: { en: "When the math forces something to exist, what kind of existence is that?", zh: "当数学迫使某物存在时，那是何种存在？" },
  },
  {
    num: "06",
    id: "calabi",
    kicker: { en: "System VI · the compact", zh: "系统六 · 紧致之物" },
    title: { en: "Calabi-Yau Manifolds & Compactified Space", zh: "卡拉比-丘流形与紧致化的空间" },
    sub: { en: "Six dimensions, curled small enough to vanish", zh: "六维，蜷曲得小到消失" },
    body: {
      en: "Why don't we see the extra dimensions? Because, in the standard picture, six of them are compactified — curled up into shapes so small that no current experiment can resolve them. Imagine a garden hose: from far away it looks like a one-dimensional line; up close it has a circular cross-section, a hidden second dimension. Now multiply: at every point of our familiar 3D space, attach a tiny six-dimensional shape called a Calabi-Yau manifold. Its geometry — how many holes it has, how its handles twist — is not cosmetic. It determines which particles exist, what their masses are, how many generations of matter you get, and the strengths of the forces. Different Calabi-Yau shapes give different physics; the number of consistent options is colossally large — perhaps 10⁵⁰⁰ — and which one corresponds to our universe is, presently, unknown. The shape of the hidden, in this picture, is the shape of the visible.",
      zh: "我们为何看不见额外的维度？因为在标准图景中，其中的六维已被紧致化——蜷曲为如此微小的形状，以至任何当下的实验都无法分辨。想象一根花园水管：从远处看，它像一条一维的线；凑近看，它有一个圆形的横截面，一道隐藏的第二维度。现在把这个推而广之：在我们熟悉的三维空间的每一个点上，附上一个微小的、被称为卡拉比-丘流形的六维形状。它的几何——它有多少个洞、它的把手如何扭转——并非装饰。它决定了哪些粒子存在、它们的质量、有多少代物质、以及各种力的强度。不同的卡拉比-丘形状给出不同的物理；自洽选项的数量极其庞大——或许 10⁵⁰⁰ 种——而其中哪一种对应于我们的宇宙，目前尚不可知。在此图景中，所隐藏者的形状，正是所可见者的形状。",
    },
    ask: { en: "If the hidden shape sets the visible laws, can we ever 'see' that shape?", zh: "若隐藏的形状设定了可见的定律，我们能否『看见』那形状？" },
  },
  {
    num: "07",
    id: "brane",
    kicker: { en: "System VII · membranes", zh: "系统七 · 膜" },
    title: { en: "Branes, M-Theory & Multiverses", zh: "膜、M 理论与多重宇宙" },
    sub: { en: "Our universe as a sheet floating in a larger bulk", zh: "我们的宇宙，是漂浮在更大体空间中的一张薄片" },
    body: {
      en: "M-theory's eleventh dimension brings a new object: the brane — short for 'membrane', though they come in many dimensions (a p-brane is p-dimensional). The bold idea is that what we call our universe is a three-dimensional brane embedded in a larger eleven-dimensional 'bulk'. Particles like quarks and electrons are stuck to the brane and cannot travel through the bulk. Gravity — uniquely — leaks out. This would explain why gravity feels so feeble compared to the other forces: its strength is diluted across extra dimensions we never see. Other branes could be other universes, parallel to our own and ordinarily invisible. The collision of two such branes has even been proposed as a mechanism for the Big Bang. Like much of high-energy speculation, none of this has direct evidence yet — but it shows what 'parallel universes' might mean inside a precise mathematical framework rather than as fiction: not other Earths, but other sheets, separated by a direction perpendicular to anything we can point at.",
      zh: "M 理论的第十一维带来一个新对象：膜——『membrane』的简称，尽管它们出现在多种维度（一个 p-膜是 p 维的）。一个大胆的想法是：我们称之为宇宙的，是嵌在一个更大的 11 维『体空间』之中的一张三维膜。像夸克与电子这样的粒子被粘在膜上，无法穿越体空间。引力——独特地——会泄漏出去。这或许能解释，为何引力与其他力相比如此孱弱：它的强度，被稀释在我们从未见过的额外维度之中。其他的膜，可能是其他的宇宙，平行于我们自己的、通常不可见。两张这样的膜的碰撞，甚至被提出作为大爆炸的机制。和高能物理的许多推测一样，这些目前都还没有直接证据——但它们展示了在一个精确的数学框架之中、而非小说之中，『平行宇宙』可能意味着什么：不是另一些地球，而是另一些薄片，被一道垂直于我们所能指向之一切的方向所分开。",
    },
    ask: { en: "Is what we call 'the universe' a sheet — and what is it floating in?", zh: "我们所称的『宇宙』，是一张薄片吗——而它，又在何处漂浮？" },
  },
  {
    num: "08",
    id: "info",
    kicker: { en: "System VIII · the bit", zh: "系统八 · 比特" },
    title: { en: "Information, Quantum Mechanics & Reality", zh: "信息、量子力学与现实" },
    sub: { en: "What if dimensions and space are made of qubits?", zh: "若维度与空间，是由量子比特构成的呢？" },
    body: {
      en: "Run the dimension question through quantum information theory and the picture twists again. In quantum mechanics, the 'state' of a system lives in an abstract space of possibilities — for a single qubit, two complex dimensions; for n qubits, 2ⁿ. The 'space' a quantum computer works in is exponentially huge in this sense, even though the machine sits on a tabletop. Black holes appear to obey a bound — the Bekenstein-Hawking entropy — that says the information inside a region is proportional to the area of its boundary, not its volume. That is upside-down compared to ordinary objects, and it inspired the holographic principle: a universe with gravity in d dimensions is fully encoded by a quantum theory without gravity on its (d−1)-dimensional boundary. AdS/CFT — Maldacena, 1997 — made this concrete in one mathematical setting. If something like it is true of our universe, then space itself is not fundamental: it emerges from the entanglement of more primitive quantum bits, and 'dimension' is not a fixed property of reality but a feature of how those bits are correlated.",
      zh: "把『维度』这个问题放进量子信息论中，图景又一次扭转。在量子力学中，一个系统的『态』活在一个抽象的可能性空间里——对单一量子比特而言，是二维复空间；对 n 个量子比特而言，是 2ⁿ。一台量子计算机所处的『空间』，在这种意义上呈指数级巨大，纵使那机器只坐在一张桌面上。黑洞似乎遵守一个上限——贝肯斯坦-霍金熵——它说，一块区域内的信息，正比于其边界的面积，而非体积。这与普通对象正好颠倒，由此激发了全息原理：一个在 d 维中含引力的宇宙，可被其 (d−1) 维边界上一个不含引力的量子理论完整编码。AdS/CFT——马尔达西那，1997——在一个数学情境中把这一切落到实处。若某种类似之物对我们的宇宙也成立，那么空间本身便不是基本的：它从更原始的量子比特的纠缠中涌现，而『维度』也不是现实的某种固定属性，而是那些比特如何相互关联的一个特征。",
    },
    ask: { en: "Is dimension a feature of reality, or of how reality is correlated with itself?", zh: "维度是现实的特征，还是现实如何与自身相关联的方式？" },
  },
  {
    num: "09",
    id: "mind",
    kicker: { en: "System IX · the observer", zh: "系统九 · 观察者" },
    title: { en: "Consciousness & Higher-Dimensional Perception", zh: "意识与高维感知" },
    sub: { en: "Why we only ever see three", zh: "我们为何只看到三维" },
    body: {
      en: "Biology gave us a body that has to find food, mates and shelter in three spatial dimensions; our sensory systems were not optimised for accuracy at the Planck scale or fluency in eleven directions. We're built to compress an extravagantly high-dimensional world into a low-dimensional model of objects, surfaces and trajectories. Even our intuition about the fourth dimension, time, is famously bad: we feel a present moving forward, while physics describes a static block. The interesting question is not whether 'higher beings' perceive eleven directions — that's science fiction — but how much of any system's apparent reality is a projection. A mathematician who works with high-dimensional spaces routinely 'feels' relationships in eleven dimensions through analogy and notation, without seeing them. A more advanced civilisation, biological or artificial, might extend that habit drastically: not new sense organs, but better mathematical, computational and conceptual instruments for navigating possibility-spaces whose shape humans currently only glimpse.",
      zh: "生物学给了我们一具必须在三维空间中觅食、求偶与寻所的身体；我们的感官系统并未被优化为在普朗克尺度上准确，或在十一个方向上流畅。我们被造就来把一个极其高维的世界，压缩为一个由对象、表面与轨迹构成的低维模型。即便是我们对第四维——时间——的直觉，也是出了名地糟糕：我们感到一个『此刻』在向前移动，而物理却描述一个静态的块。有趣的问题不是『更高的存在』是否感知到十一个方向——那是科幻——而是：任何系统的表观现实，有多少是投影？一位与高维空间打交道的数学家，会经常借助类比与符号，在十一个维度中『感受』关系，纵使无法看见它们。一个更先进的文明，无论生物的还是人工的，或许会大大延展这一习惯：不是新的感官，而是更好的数学、计算与概念工具，用以在那些目前人类只能瞥见其形的可能性空间中航行。",
    },
    ask: { en: "Is perception a window on reality, or a low-dimensional rendering of it?", zh: "感知，是面向现实的窗口，还是它的低维渲染？" },
  },
  {
    num: "10",
    id: "future",
    kicker: { en: "System X · the synthesis", zh: "系统十 · 综合" },
    title: { en: "The Unified Reality Model", zh: "统一现实模型" },
    sub: { en: "Geometry + information + vibration + topology + probability + observer + higher-D", zh: "几何 + 信息 + 振动 + 拓扑 + 概率 + 观察者 + 高维" },
    body: {
      en: "Set aside the slogan 'theory of everything' for a moment. The honest synthesis emerging across relativity, quantum theory, string and M-theory, holography, and quantum information looks less like one master equation and more like a shape. Reality, in this composite picture, is at once geometric (curved spacetime, compactified manifolds), informational (states, entanglement, holographic encodings), vibrational (strings and fields as the modes of something), topological (what is connected to what), probabilistic (amplitudes, not certainties), observer-involving (measurement matters), and higher-dimensional (more degrees of freedom than we walk through). No piece of this is yet finished. None of it is established as the last word. But the directions are converging: geometry from entanglement, dimension from probability, particles from vibration, time from entropy. A future physics may well not look like more dimensions added to the same picture, but like a new picture in which 'dimension' itself is a derived quantity, and what we call the universe is the projection that survives onto the three directions our eyes happened to be built for.",
      zh: "暂且把『万物之理』这一口号搁置一旁。在相对论、量子理论、弦论与 M 理论、全息原理与量子信息之间正在浮现的、诚实的综合，看起来不太像一个主方程，而更像一个形状。在这一复合图景中，现实同时是几何的（弯曲的时空、紧致化的流形）、信息的（态、纠缠、全息编码）、振动的（弦与场，作为某物的模式）、拓扑的（何者与何者相连）、概率的（振幅，而非确定性）、与观察者相涉的（测量重要）、与高维的（比我们所能走过的更多自由度）。其中没有一块已经完工。没有一块被立为最终定论。但方向正在汇聚：几何从纠缠而出，维度从概率而出，粒子从振动而出，时间从熵而出。未来的物理或许根本不会像在同一幅图景上加更多维度，而是像一幅全新的图景，其中『维度』本身是一个导出量，而我们称之为宇宙的，是在我们眼睛碰巧被造就来识别的那三个方向上，所幸存的投影。",
    },
    ask: { en: "Is the universe an eleven-dimensional thing seen through a three-dimensional aperture?", zh: "宇宙，是一件十一维的事物，从一道三维的孔径中被看见吗？" },
  },
];

/* ═══════════════════════════════ THE DIMENSIONS DIAL ═══════════════════════════════
   Marquee interactive. Three lenses, each computes a real or honest-toy quantity. */

export interface DialLens {
  id: string;
  index: string;
  name: Bi;
  poleA: Bi;
  poleB: Bi;
  intro: Bi;
}

export const DIAL_LENSES: DialLens[] = [
  {
    id: "count",
    index: "I",
    name: { en: "Dimensions → Consistency", zh: "维数 → 自洽性" },
    poleA: { en: "3 + 1 (familiar)", zh: "3 + 1（熟悉的）" },
    poleB: { en: "10 / 11 (M-theory)", zh: "10 / 11（M 理论）" },
    intro: {
      en: "Slide the dimension count and watch which theory the math will tolerate. At 3+1 you have ordinary spacetime and the Standard Model — and a gravity that refuses to be quantised. Climb to 10, superstring theory becomes self-consistent. Climb to 11, the five superstring theories merge into M-theory. The price is six or seven directions you cannot see.",
      zh: "滑动维度的个数，观察数学能容忍哪一种理论。在 3+1 处，你拥有普通的时空与标准模型——以及一个拒绝被量子化的引力。升到 10，超弦论变得自洽。升到 11，五种超弦论汇合为 M 理论。代价是六或七个你看不见的方向。",
    },
  },
  {
    id: "compact",
    index: "II",
    name: { en: "Compactification → Particles", zh: "紧致化 → 粒子" },
    poleA: { en: "Uncurled", zh: "未蜷曲" },
    poleB: { en: "Calabi-Yau", zh: "卡拉比-丘" },
    intro: {
      en: "Wrap six of the ten spatial dimensions into a Calabi-Yau manifold and see how the spectrum of particles changes shape. Different shapes produce different gauge groups, masses and matter generations. Of an estimated 10⁵⁰⁰ admissible shapes, which one — if any — corresponds to our universe is the deepest unanswered question of the framework.",
      zh: "把十个空间维度中的六个，蜷曲为一个卡拉比-丘流形，看粒子的频谱如何改换形状。不同的形状产生不同的规范群、质量与物质代。在大约 10⁵⁰⁰ 种可允许的形状中，哪一种——若有——对应于我们的宇宙，是这一框架中最深的未解之问。",
    },
  },
  {
    id: "scale",
    index: "III",
    name: { en: "Scale → Regime", zh: "尺度 → 区域" },
    poleA: { en: "Planck length", zh: "普朗克长度" },
    poleB: { en: "Observable universe", zh: "可观测宇宙" },
    intro: {
      en: "Zoom across 61 orders of magnitude. At the Planck scale extra dimensions, foamy spacetime and strings appear; at meters you get classical physics; at gigaparsecs you get cosmology and dark sectors. No single theory yet stretches across this whole ladder — the gaps are the field's open frontier.",
      zh: "横跨 61 个数量级缩放。在普朗克尺度处，额外维度、起泡的时空与弦悉数登场；在米的尺度处，是经典物理；在十亿秒差距处，是宇宙学与暗的部门。至今没有任何单一理论能贯穿这整道阶梯——那些缺口，正是这个领域开放的前沿。",
    },
  },
];

/* ═══════════════════════════════ META-MODEL RADAR ═══════════════════════════════
   Reality = Geometry + Information + Vibration + Topology + Probability +
   Conscious Observation + Higher-Dimensional Structure + Computation. Eight axes. */

export const META_AXES: Bi[] = [
  { en: "Geometry", zh: "几何" },
  { en: "Information", zh: "信息" },
  { en: "Vibration", zh: "振动" },
  { en: "Topology", zh: "拓扑" },
  { en: "Probability", zh: "概率" },
  { en: "Observer", zh: "观察者" },
  { en: "Higher-D", zh: "高维" },
  { en: "Computation", zh: "计算" },
];

export const META_AXIS_NOTES: Bi[] = [
  { en: "How strongly curvature, distance and shape are part of what reality is, not just where it happens.", zh: "曲率、距离与形状被当作『现实是什么』本身、而非仅仅是『现实在何处发生』的程度。" },
  { en: "How central bits, entanglement and encoding are to the description of physical things.", zh: "比特、纠缠与编码，对物理事物的描述有多核心。" },
  { en: "How much the world is modelled as modes of oscillation — strings, fields, waves.", zh: "世界在多大程度上被建模为振动的模式——弦、场、波。" },
  { en: "How important global connectivity (handles, holes, branes) is, not just local detail.", zh: "整体的连通性（把手、洞、膜）有多重要，而不只是局部细节。" },
  { en: "How fundamentally the laws speak in amplitudes and odds, not in deterministic positions.", zh: "定律以振幅与几率发声、而非以确定性的位置发声的根本程度。" },
  { en: "How big a role the observer, measurement or reference frame plays in fixing the facts.", zh: "观察者、测量或参考系，在确定事实中所扮演角色之大。" },
  { en: "How many dimensions are in play, and whether they are fixed, emergent or compactified.", zh: "有多少维在起作用，以及它们是固定的、涌现的，还是紧致化的。" },
  { en: "How much reality is modelled as information being processed — states, rules, complexity.", zh: "现实在多大程度上被建模为被处理的信息——状态、规则、复杂度。" },
];

export interface RegimeProfile { name: Bi; color: string; scores: number[]; note: Bi; }

export const REGIME_PROFILES: RegimeProfile[] = [
  {
    name: { en: "Newtonian", zh: "牛顿式" },
    color: "#86f1ff",
    scores: [0.2, 0.05, 0.15, 0.1, 0.1, 0.1, 0.2, 0.1],
    note: { en: "Absolute space, absolute time, deterministic mechanics. A fixed three-dimensional stage with no extra room.", zh: "绝对的空间、绝对的时间、决定论的力学。一个固定的三维舞台，没有任何额外余地。" },
  },
  {
    name: { en: "Relativistic (GR)", zh: "相对论（广义）" },
    color: "#ffd277",
    scores: [0.95, 0.25, 0.2, 0.65, 0.2, 0.25, 0.5, 0.2],
    note: { en: "Spacetime is dynamic geometry curved by mass and energy. Four dimensions in play; gravity is shape.", zh: "时空是被质量与能量弯曲的动态几何。四维参与；引力即形状。" },
  },
  {
    name: { en: "Quantum", zh: "量子" },
    color: "#9b6cff",
    scores: [0.25, 0.7, 0.5, 0.35, 0.95, 0.9, 0.35, 0.55],
    note: { en: "Probabilistic, discrete, observer-entangled. State spaces explode dimensionally, but spacetime remains a background.", zh: "概率的、离散的、与观察者纠缠的。态空间在维度上爆炸式增长，但时空仍是背景。" },
  },
  {
    name: { en: "String / M-theory", zh: "弦论 / M 理论" },
    color: "#ff93b6",
    scores: [0.85, 0.7, 0.98, 0.85, 0.85, 0.55, 0.95, 0.6],
    note: { en: "Particles as vibrations in 10–11 dimensions, with six compactified into Calabi-Yau shapes. Vibration and topology rise.", zh: "粒子是 10–11 维中的振动，其中六维被紧致化为卡拉比-丘形状。振动与拓扑跃居前台。" },
  },
  {
    name: { en: "Holographic / informational", zh: "全息 / 信息论" },
    color: "#86ffd0",
    scores: [0.8, 0.98, 0.5, 0.85, 0.75, 0.7, 0.85, 0.95],
    note: { en: "Geometry emerges from entanglement; dimension is a feature of correlations; the world is, partly, the computation of itself.", zh: "几何由纠缠涌现；维度是相关性的一种特征；世界，部分地，是它自身的计算。" },
  },
];

/* ═══════════════════════════════ HISTORY TIMELINE (section 01 — the climb) ═══════════════════════════════ */

export interface Era {
  when: Bi;
  who: Bi;
  shift: Bi;
  detail: Bi;
  color: string;
}

export const HISTORY: Era[] = [
  { when: { en: "c. 300 BCE", zh: "约公元前 300" }, who: { en: "Euclid", zh: "欧几里得" }, shift: { en: "Three flat dimensions, axiomatised", zh: "三维平直空间，被公理化" }, detail: { en: "Euclid's Elements treats space as three independent flat directions where parallels never meet. It is the picture of space humanity will live inside, unquestioned, for two thousand years.", zh: "欧几里得《几何原本》把空间当作三个独立的、平直的方向，其中平行线永不相交。这是人类毫无怀疑地居住其中、长达两千年的那幅空间图景。" }, color: "#86f1ff" },
  { when: { en: "1637", zh: "1637" }, who: { en: "Descartes", zh: "笛卡尔" }, shift: { en: "Numbers can be space", zh: "数即可为空间" }, detail: { en: "Coordinate geometry. Each point becomes an ordered tuple of numbers; each shape, an equation. 'Dimension' begins to mean 'how many numbers you need to pin a thing down' — quietly opening the door to more than three.", zh: "坐标几何。每一个点都变成一个有序的数组；每一个形状，则是一个方程。『维度』开始意味着『确定一个事物所需的数的个数』——悄悄打开了通向多于三维的大门。" }, color: "#86f1ff" },
  { when: { en: "1854", zh: "1854" }, who: { en: "Riemann", zh: "黎曼" }, shift: { en: "Geometry in any number of dimensions", zh: "任意维度的几何学" }, detail: { en: "In a lecture at Göttingen, Riemann generalises geometry to n-dimensional curved manifolds. Higher dimensions become a fully respectable mathematical object — half a century before any physicist will need them.", zh: "在哥廷根的一次演讲中，黎曼把几何推广到 n 维的弯曲流形。高维成为完全可敬的数学对象——比任何物理学家需要它，早了半个世纪。" }, color: "#9b6cff" },
  { when: { en: "1905 · 1908", zh: "1905 · 1908" }, who: { en: "Einstein · Minkowski", zh: "爱因斯坦 · 闵可夫斯基" }, shift: { en: "Time becomes the fourth dimension", zh: "时间成为第四维" }, detail: { en: "Special relativity. Minkowski's lecture: 'Henceforth space by itself, and time by itself, are doomed to fade away into mere shadows.' Spacetime — a four-dimensional manifold — is born as the proper home of physics.", zh: "狭义相对论。闵可夫斯基的演讲：『从此以后，空间本身与时间本身都注定要褪入纯粹的影子。』时空——一个四维流形——作为物理的真正家园，由此诞生。" }, color: "#ffd277" },
  { when: { en: "1919", zh: "1919" }, who: { en: "Kaluza", zh: "卡鲁扎" }, shift: { en: "A fifth dimension unifies forces", zh: "第五维统一诸力" }, detail: { en: "Theodor Kaluza writes general relativity in five dimensions and finds Maxwell's electromagnetism appearing as a piece of the geometry. Klein later proposes the fifth dimension is rolled up, too small to see. The seed of all 'extra dimensions unify physics' programs.", zh: "西奥多·卡鲁扎在五维中重写广义相对论，发现麦克斯韦电磁学，作为几何的一部分浮现出来。克莱因稍后提出，那第五维被卷起，小到看不见。一切『额外维度统一物理』之纲领的种子。" }, color: "#ffd277" },
  { when: { en: "1968 – 1974", zh: "1968 – 1974" }, who: { en: "Veneziano · Nambu · Susskind", zh: "维尼齐亚诺 · 南部 · 苏斯金" }, shift: { en: "The first string theory", zh: "第一代弦论" }, detail: { en: "Trying to fit hadron scattering, Veneziano writes down an amplitude that Nambu, Nielsen and Susskind reinterpret: particles as one-dimensional vibrating strings. Bosonic string theory requires 26 dimensions to stay quantum-consistent.", zh: "为了拟合强子散射，维尼齐亚诺写下一个振幅，南部、尼尔森与苏斯金重新诠释它：粒子是一维振动的弦。玻色弦论需要 26 维以保持量子自洽。" }, color: "#9b6cff" },
  { when: { en: "1984 – 1985", zh: "1984 – 1985" }, who: { en: "Green · Schwarz · Witten", zh: "格林 · 施瓦茨 · 威滕" }, shift: { en: "The first superstring revolution", zh: "第一次超弦革命" }, detail: { en: "Anomaly cancellation in superstring theory works only in 10 dimensions. Suddenly, a candidate theory of everything has a precise dimension count — and a serious bench of physicists. Five distinct 10D string theories appear in quick succession.", zh: "超弦论中的反常对消，只在 10 维下成立。突然之间，一个候选的万物理论拥有了一个精确的维度数——并吸引了一批严肃的物理学家。五种截然不同的 10 维弦论，相继涌现。" }, color: "#ff93b6" },
  { when: { en: "1985", zh: "1985" }, who: { en: "Candelas · Horowitz · Strominger · Witten", zh: "坎德拉斯 · 霍洛维茨 · 斯特罗明格 · 威滕" }, shift: { en: "Six extra dimensions, curled up", zh: "六个额外维度，被蜷曲" }, detail: { en: "The famous CHSW paper shows that compactifying six of string theory's ten dimensions on a Calabi-Yau manifold can reproduce the rough features of the Standard Model. Geometry — the choice of manifold — sets physics.", zh: "著名的 CHSW 论文证明，把弦论 10 维中的 6 维紧致化在一个卡拉比-丘流形上，可以复现标准模型的粗略特征。几何——流形的选择——设定了物理。" }, color: "#ff93b6" },
  { when: { en: "1995", zh: "1995" }, who: { en: "Witten", zh: "威滕" }, shift: { en: "M-theory and 11 dimensions", zh: "M 理论与 11 维" }, detail: { en: "At Strings '95, Edward Witten argues that the five 10D superstring theories are limits of a single 11-dimensional parent theory — M-theory — and introduces branes as full citizens of the framework. The second superstring revolution.", zh: "在 Strings '95 会议上，爱德华·威滕论证，五种 10 维超弦论是单一 11 维母理论——M 理论——的极限，并把膜作为该框架的正式公民引入。第二次超弦革命。" }, color: "#86ffd0" },
  { when: { en: "1997", zh: "1997" }, who: { en: "Maldacena", zh: "马尔达西那" }, shift: { en: "Holography made precise (AdS/CFT)", zh: "全息原理被精确化（AdS/CFT）" }, detail: { en: "A theory of gravity in d-dimensional anti-de Sitter space equals a quantum theory without gravity on its (d−1)-dimensional boundary. The first concrete realisation that 'dimension' itself can be encoded — and decoded — from a lower-dimensional system.", zh: "在 d 维反德西特空间中的引力理论，等价于其 (d−1) 维边界上不含引力的量子理论。这是『维度』本身可以被编码——并被解码——自一个低维系统的、第一次具体实现。" }, color: "#86ffd0" },
  { when: { en: "2003", zh: "2003" }, who: { en: "Susskind · KKLT", zh: "苏斯金 · KKLT" }, shift: { en: "The string landscape", zh: "弦论的『景观』" }, detail: { en: "Counting consistent Calabi-Yau compactifications yields a number perhaps as large as 10⁵⁰⁰. Each is a separate vacuum, with its own effective physics. 'The landscape' makes the problem brutally concrete: which one are we in, and can we ever know?", zh: "把自洽的卡拉比-丘紧致化逐一清点，得到的数字或许大至 10⁵⁰⁰。每一个都是一个独立的真空，拥有自己的有效物理。『景观』把问题极尖锐地落到实处：我们身处其中的哪一个，而我们又能否知道？" }, color: "#9b6cff" },
  { when: { en: "2015 – today", zh: "2015 至今" }, who: { en: "ER = EPR · holographic entanglement", zh: "ER = EPR · 全息纠缠" }, shift: { en: "Geometry from entanglement", zh: "几何源于纠缠" }, detail: { en: "Maldacena and Susskind conjecture that wormhole connections (Einstein-Rosen bridges) are the geometric image of quantum entanglement (EPR pairs). Spacetime, in this view, is sewn together by quantum information.", zh: "马尔达西那与苏斯金猜测，虫洞连接（爱因斯坦-罗森桥）是量子纠缠（EPR 对）的几何图像。在此视角下，时空，是被量子信息缝合而成的。" }, color: "#86ffd0" },
];

/* ═══════════════════════════════ DIMENSION LADDER (section 01) ═══════════════════════════════ */

export interface DimRung { d: string; name: Bi; note: Bi; }
export const DIMENSIONS: DimRung[] = [
  { d: "0D", name: { en: "Point", zh: "点" }, note: { en: "No extension. A location, the seed of all geometry. Zero numbers needed to specify where.", zh: "无延展。一个位置，一切几何的种子。指定『何处』需 0 个数。" } },
  { d: "1D", name: { en: "Line", zh: "线" }, note: { en: "Length alone. Sweep a point and you get a line; one number locates you. A worm's universe.", zh: "仅有长度。扫过一个点便得一条线；一个数即可定位你。一条虫的宇宙。" } },
  { d: "2D", name: { en: "Plane", zh: "面" }, note: { en: "A surface. Two numbers. Flatland — and the home of the holographic principle.", zh: "一个表面。两个数。平面国——也是全息原理的家园。" } },
  { d: "3D", name: { en: "Volume", zh: "体积" }, note: { en: "Length, width, height. Three numbers. The world a body can walk through.", zh: "长、宽、高。三个数。一具身体可以走进的世界。" } },
  { d: "4D", name: { en: "Spacetime", zh: "时空" }, note: { en: "Add time. Four numbers. Events, not just places. Special and general relativity live here.", zh: "把时间加进来。四个数。是事件，不只是地点。狭义与广义相对论住在此处。" } },
  { d: "5D", name: { en: "Branches", zh: "分支" }, note: { en: "Possible-world axis — speculative: state paths a system could have taken from the same beginning.", zh: "可能世界之轴——推测性的：一个系统从同一开端本可走过的状态路径。" } },
  { d: "6D", name: { en: "Histories", zh: "历史" }, note: { en: "Possible-timeline axis — speculative: the bundle of consistent histories of a many-worlds-style branching.", zh: "可能时间线之轴——推测性的：多世界式分支的、自洽历史之束。" } },
  { d: "7D", name: { en: "Initial conditions", zh: "初始条件" }, note: { en: "Initial-condition space — speculative: variation in the starting state of an entire universe.", zh: "初始条件空间——推测性的：一整个宇宙起始态的变化。" } },
  { d: "8D", name: { en: "Configurations", zh: "配置" }, note: { en: "Higher configuration space — variations in fundamental fields and their settings.", zh: "更高的配置空间——基本场与其设定的变化。" } },
  { d: "9D", name: { en: "Law-space", zh: "定律空间" }, note: { en: "The space of possible physical laws — speculative: where different vacua sit and the constants drift.", zh: "可能物理定律的空间——推测性的：不同真空所处之地，以及常数漂移之所。" } },
  { d: "10D", name: { en: "String space", zh: "弦空间" }, note: { en: "Where superstring equations close. Six of these are usually curled into a Calabi-Yau manifold.", zh: "超弦方程在此闭合。其中六维通常蜷曲为一个卡拉比-丘流形。" } },
  { d: "11D", name: { en: "M-theory", zh: "M 理论" }, note: { en: "Witten's unifying eleventh direction. Branes — including possibly our universe — live in this bulk.", zh: "威滕统一性的第十一个方向。膜——可能包括我们的宇宙——栖于这片体空间之中。" } },
];

/* ═══════════════════════════════ EXTRA-DIMENSION INTERPRETATIONS (section 05) ═══════════════════════════════
   The honest, openly-speculative map of D5 → D11. Each row shows the philosophical
   reading next to the disciplined physics reading. */

export interface ExtraDimRead {
  d: string;
  name: Bi;
  poetic: Bi;
  physics: Bi;
}

export const EXTRA_DIMENSIONS: ExtraDimRead[] = [
  {
    d: "D5",
    name: { en: "Branching possibilities", zh: "分支的可能性" },
    poetic: { en: "An axis of alternate state paths the system could have taken from the same start. The choices that didn't happen, treated as a direction.", zh: "一根轴，沿着它，系统本可从同一起点走过的不同状态路径。那些未曾发生的选择，被当作一道方向。" },
    physics: { en: "Mathematically: an additional configuration coordinate, or a label for branches in a many-worlds-style state space. Not a 'parallel room'.", zh: "数学上：一根额外的配置坐标，或多世界式态空间中分支的一个标号。不是『平行房间』。" },
  },
  {
    d: "D6",
    name: { en: "Possible histories", zh: "可能的历史" },
    poetic: { en: "The bundle of timelines consistent with the same physical laws. Different pasts ending in different presents.", zh: "与同一套物理定律相容的、时间线之束。不同的过去，终于不同的当下。" },
    physics: { en: "Roughly: path-integral histories, summed in quantum mechanics; or branches in decoherent histories. Already routine in physics, only here lifted to 'direction'.", zh: "粗略地说：量子力学中被求和的路径积分历史；或退相干历史中的分支。它在物理中早已是常态，只是在此处被提升为『方向』。" },
  },
  {
    d: "D7",
    name: { en: "Initial conditions", zh: "初始条件" },
    poetic: { en: "How would the universe look if it had begun differently? An axis along which we vary the starting state.", zh: "若宇宙以另一种方式开始，它会是什么模样？一根轴，沿着它，我们变更起始的状态。" },
    physics: { en: "Initial-condition space: in cosmology, multiverse models often parameterise this as a real degree of freedom of the underlying theory.", zh: "初始条件空间：在宇宙学中，多重宇宙模型常把这一项参数化为底层理论的真实自由度。" },
  },
  {
    d: "D8",
    name: { en: "Configuration space", zh: "配置空间" },
    poetic: { en: "Higher-order arrangements — patterns of how the fundamental fields and forces are 'set' across an entire cosmos.", zh: "更高阶的排列——基本场与基本力在一整个宇宙中如何被『设定』的图样。" },
    physics: { en: "Field configuration spaces are standard tools in quantum field theory; here imagined as another macroscopic axis.", zh: "场配置空间，是量子场论中的标准工具；此处则被想象为又一根宏观的轴。" },
  },
  {
    d: "D9",
    name: { en: "Law-space", zh: "定律空间" },
    poetic: { en: "A direction along which the laws themselves vary — different constants, different couplings, different symmetries.", zh: "一根方向，沿之，定律本身在变——不同的常数、不同的耦合、不同的对称。" },
    physics: { en: "Closely related to 'the landscape' — the space of possible string-theory vacua and effective laws. Not physically visited, but mathematically real.", zh: "与『景观』密切相关——可能的弦论真空与有效定律的空间。物理上未被造访，数学上却真实存在。" },
  },
  {
    d: "D10",
    name: { en: "String possibility space", zh: "弦的可能性空间" },
    poetic: { en: "The full space the equations of a 10D superstring theory live in — the canvas where vibrations paint particles.", zh: "10 维超弦论方程所栖身的完整空间——一张画布，振动在此处绘出粒子。" },
    physics: { en: "Spacetime in superstring theory: 9 spatial + 1 time. Six of the spatial directions are usually compactified into Calabi-Yau geometry.", zh: "超弦论中的时空：9 个空间维 + 1 个时间维。其中 6 个空间方向通常被紧致化为卡拉比-丘几何。" },
  },
  {
    d: "D11",
    name: { en: "M-theory membrane reality", zh: "M 理论的膜现实" },
    poetic: { en: "The unifying eleventh direction. Branes are the basic objects; our 3D world might be a slice of an 11-dimensional bulk.", zh: "统一性的第十一道方向。膜是基本对象；我们的三维世界，或许是一个 11 维体空间的一道切片。" },
    physics: { en: "11D supergravity is the long-wavelength limit of M-theory. Branes (especially M2 and M5) are the fundamental dynamical objects. Still without direct experimental tests.", zh: "11 维超引力是 M 理论的长波长极限。膜（特别是 M2 与 M5）是基本的动力学对象。至今仍无直接的实验检验。" },
  },
];

/* ═══════════════════════════════ STRING VIBRATION MODES (section 03) ═══════════════════════════════ */

export interface StringMode { id: string; name: Bi; pattern: Bi; product: Bi; }
export const STRING_MODES: StringMode[] = [
  { id: "open-fundamental", name: { en: "Open · fundamental", zh: "开 · 基模" }, pattern: { en: "Endpoints fixed; lowest vibration.", zh: "端点固定；最低振动。" }, product: { en: "Light gauge bosons — photon-like force carriers.", zh: "轻规范玻色子——类似光子的力载体。" } },
  { id: "open-higher", name: { en: "Open · higher harmonic", zh: "开 · 高次谐波" }, pattern: { en: "Open string, more nodes along its length.", zh: "开弦，沿其长度有更多节。" }, product: { en: "Heavier massive states — short-lived, far above the Standard Model.", zh: "更重的质量态——寿命极短，远在标准模型之上。" } },
  { id: "closed", name: { en: "Closed loop", zh: "闭环" }, pattern: { en: "A loop spinning with two units of angular momentum.", zh: "一个带两单位角动量的旋转圈。" }, product: { en: "Graviton — the hypothetical messenger of gravity, falling out automatically.", zh: "引力子——引力的假设性信使，自动从中浮现。" } },
  { id: "twisted", name: { en: "Twisted / wound", zh: "扭转 / 缠绕" }, pattern: { en: "String wound around a compact extra dimension.", zh: "弦缠绕在一个紧致的额外维度上。" }, product: { en: "Kaluza-Klein towers — particles whose mass is set by the size of the hidden direction.", zh: "卡鲁扎-克莱因塔——其质量由隐藏方向之大小所设定的粒子。" } },
  { id: "supersymmetric", name: { en: "Supersymmetric partner", zh: "超对称伙伴" }, pattern: { en: "Vibration paired by supersymmetry: same energy, different statistics.", zh: "由超对称配对的振动：能量相同，统计性不同。" }, product: { en: "Predicted partners of Standard Model particles — none detected yet at the LHC.", zh: "标准模型粒子的预言伙伴——至今 LHC 尚未探测到。" } },
];

/* ═══════════════════════════════ CALABI-YAU FACTS (section 06) ═══════════════════════════════ */

export interface CalabiFact { id: string; name: Bi; line: Bi; }
export const CALABI_FACTS: CalabiFact[] = [
  { id: "what", name: { en: "What it is", zh: "它是什么" }, line: { en: "A six-dimensional complex manifold, Ricci-flat, satisfying conditions that preserve supersymmetry under compactification.", zh: "一个六维复流形，里奇平坦，满足在紧致化下保持超对称的条件。" } },
  { id: "size", name: { en: "Its size", zh: "它的大小" }, line: { en: "Estimated to sit somewhere near the Planck scale, 10⁻³⁵ m — utterly invisible to any conceivable particle accelerator built within a planetary economy.", zh: "估计大致位于普朗克尺度附近，10⁻³⁵ 米——对任何在一颗行星经济中可能建造的粒子加速器而言，皆完全不可见。" } },
  { id: "shape-sets", name: { en: "Its shape sets physics", zh: "它的形状设定物理" }, line: { en: "The number of holes, handles and the way it twists determine which particles exist, their masses and the gauge groups of the forces.", zh: "它的洞、把手的个数与扭转的方式，决定了哪些粒子存在、它们的质量与诸力的规范群。" } },
  { id: "landscape", name: { en: "The landscape", zh: "『景观』" }, line: { en: "There are perhaps 10⁵⁰⁰ admissible Calabi-Yau choices — each a different universe with different effective laws.", zh: "或许有 10⁵⁰⁰ 种可允许的卡拉比-丘选择——每一种都是一个具有不同有效定律的宇宙。" } },
  { id: "selection", name: { en: "How is ours selected?", zh: "我们的那一个，是如何被选中的？" }, line: { en: "Unknown. Anthropic, dynamical and observational arguments compete; none yet wins.", zh: "未知。人择、动力学与观测的论证彼此竞争；尚无胜者。" } },
];

/* ═══════════════════════════════ BRANE COSMOLOGY (section 07) ═══════════════════════════════ */

export interface BraneFact { id: string; name: Bi; line: Bi; color: string; }
export const BRANE_FACTS: BraneFact[] = [
  { id: "p-brane", name: { en: "p-branes", zh: "p-膜" }, line: { en: "Generalised membranes: a 0-brane is a particle, a 1-brane a string, a 2-brane a sheet — branes come in many dimensions.", zh: "广义化的膜：0-膜是粒子，1-膜是弦，2-膜是一张片——膜出现在多种维度。" }, color: "#ff93b6" },
  { id: "d-brane", name: { en: "D-branes", zh: "D-膜" }, line: { en: "Surfaces on which open strings can end. Gauge fields live on D-branes; our visible Standard Model may sit on one.", zh: "开弦可以在其上终结的表面。规范场住在 D-膜上；我们可见的标准模型，可能就坐落在某一张之上。" }, color: "#ffd277" },
  { id: "bulk", name: { en: "The bulk", zh: "体空间" }, line: { en: "The full higher-dimensional space that contains the branes. Only gravity can propagate freely through it.", zh: "包含诸膜的完整高维空间。只有引力能在其中自由传播。" }, color: "#86f1ff" },
  { id: "weak-gravity", name: { en: "Why gravity is weak", zh: "引力为何孱弱" }, line: { en: "Gravity leaks into the bulk while other forces stay glued to our brane — diluting it relative to electromagnetism by a factor 10⁴⁰.", zh: "引力泄漏入体空间，而其他力则被胶着在我们的膜上——使其相对电磁力被稀释 10⁴⁰ 倍。" }, color: "#9b6cff" },
  { id: "collision", name: { en: "Brane collisions", zh: "膜碰撞" }, line: { en: "Ekpyrotic and cyclic cosmologies propose that the Big Bang was the collision of two branes — speculative but mathematically explicit.", zh: "Ekpyrotic 与循环宇宙学提出，大爆炸是两张膜的一次碰撞——推测性的，却在数学上明确。" }, color: "#86ffd0" },
];

/* ═══════════════════════════════ DIMENSIONS APPROACHES (section 04 / 06) ═══════════════════════════════ */

export interface UniApproach { name: Bi; idea: Bi; }
export const UNIFICATION: UniApproach[] = [
  { name: { en: "Bosonic string theory", zh: "玻色弦论" }, idea: { en: "The first string theory — needs 26 dimensions, contains only bosons. Has a tachyon problem; superseded.", zh: "最早的弦论——需要 26 维，只含玻色子。有快子问题；已被取代。" } },
  { name: { en: "Type I superstring", zh: "I 型超弦" }, idea: { en: "10D, with both open and closed strings, gauge group SO(32). One of the five 10D superstring theories.", zh: "10 维，包含开弦与闭弦，规范群为 SO(32)。五种 10 维超弦论之一。" } },
  { name: { en: "Type IIA / IIB", zh: "IIA / IIB 型" }, idea: { en: "10D, only closed strings; two distinct theories with different chiralities, both contain massless gravitons.", zh: "10 维，只含闭弦；两种不同手性的理论，均含无质量引力子。" } },
  { name: { en: "Heterotic SO(32) / E8×E8", zh: "杂化 SO(32) / E8×E8" }, idea: { en: "10D hybrids of bosonic and superstring, large enough gauge groups to contain the Standard Model.", zh: "10 维玻色弦与超弦的杂化，规范群足够大，能容下标准模型。" } },
  { name: { en: "M-theory (11D)", zh: "M 理论（11 维）" }, idea: { en: "Witten's unification: all five 10D superstring theories are limits of a single 11D theory. Branes are fundamental.", zh: "威滕的统一：五种 10 维超弦论，都是单一 11 维理论的极限。膜是基本的。" } },
  { name: { en: "Loop quantum gravity", zh: "圈量子引力" }, idea: { en: "A rival programme: quantises space itself into discrete loops; lives in 4D, no extra dimensions required.", zh: "一种对手纲领：直接把空间本身量子化为离散的圈；活在 4 维中，不需要额外维度。" } },
];

/* ═══════════════════════════════ COSMIC EPOCHS — UNIVERSE DIMENSIONAL TIMELINE ═══════════════════════════════ */

export interface Epoch { t: Bi; name: Bi; desc: Bi; }
export const COSMIC_EPOCHS: Epoch[] = [
  { t: { en: "10⁻⁴³ s", zh: "10⁻⁴³ 秒" }, name: { en: "Planck era", zh: "普朗克时代" }, desc: { en: "All four forces — possibly all dimensions — unified in a single quantum-gravitational regime. The frame of M-theory.", zh: "全部四种力——也许全部维度——统一于一个量子引力区域之中。M 理论的舞台。" } },
  { t: { en: "10⁻³⁶ s", zh: "10⁻³⁶ 秒" }, name: { en: "Inflation / decompactification", zh: "暴胀 / 解紧致化" }, desc: { en: "Three spatial dimensions expand explosively; the other six (or seven) stay curled. Brane-collision scenarios place the Big Bang itself here.", zh: "三个空间维度爆炸式扩张；其余六（或七）个保持蜷曲。膜碰撞情境把大爆炸本身置于此处。" } },
  { t: { en: "380,000 yr", zh: "38 万年" }, name: { en: "First light", zh: "最初的光" }, desc: { en: "The CMB. Strong evidence that classical 4D spacetime is firmly in place; whatever extra dimensions exist have stayed small.", zh: "宇宙微波背景。强烈证据表明，经典的 4 维时空已稳定落定；无论何种额外维度存在，皆保持微小。" } },
  { t: { en: "1 Gyr – 13.8 Gyr", zh: "10 亿年 – 138 亿年" }, name: { en: "Structure & observers", zh: "结构与观察者" }, desc: { en: "Galaxies, stars, planets, life, mathematics — and a species that begins to suspect the world it walks through is a low-dimensional slice.", zh: "星系、恒星、行星、生命、数学——以及一个物种，它开始怀疑自己穿行其中的那个世界，是一道低维的切片。" } },
];

/* ═══════════════════════════════ REALITY VIEWS (section 08 / 09) ═══════════════════════════════ */

export const PANELS: Record<string, Panel[]> = {
  info: [
    { t: { en: "Entropy = missing information", zh: "熵 = 缺失的信息" }, d: { en: "The thermodynamic entropy of a system equals, precisely, the number of bits needed to pin down its exact microstate.", zh: "一个系统的热力学熵，精确地等于确定其确切微观态所需的比特数。" } },
    { t: { en: "Bekenstein bound", zh: "贝肯斯坦上限" }, d: { en: "The information any region of space can hold is bounded by its surface area, not its volume — the first whisper of holography.", zh: "任何空间区域所能容纳的信息，由其表面积、而非体积所束缚——全息的最初耳语。" } },
    { t: { en: "Holographic principle", zh: "全息原理" }, d: { en: "A bulk universe in d dimensions can be fully encoded on its (d−1)-dimensional boundary. Dimension itself becomes encodable.", zh: "一个 d 维的体宇宙，可被其 (d−1) 维边界完整编码。维度本身，变得可编码。" } },
    { t: { en: "AdS/CFT", zh: "AdS/CFT" }, d: { en: "Maldacena's correspondence: a gravitational theory equals a quantum theory without gravity on its boundary. The cleanest concrete realisation of holography.", zh: "马尔达西那对偶：一个引力理论，等价于其边界上一个不含引力的量子理论。全息原理最干净的具体实现。" } },
    { t: { en: "ER = EPR", zh: "ER = EPR" }, d: { en: "Wormhole connections between regions and quantum entanglement between particles may be the same thing in different language.", zh: "区域之间的虫洞连接，与粒子之间的量子纠缠，或许是同一件事在不同语言中的两种说法。" } },
    { t: { en: "It from qubit", zh: "万物源于量子比特" }, d: { en: "If geometry is built of entanglement, dimension is a feature of correlations — a derived quantity, not a primitive one.", zh: "若几何由纠缠构成，维度便是相关性的一种特征——一个导出量，而非原始量。" } },
  ],
  mind: [
    { t: { en: "Three is enough, biologically", zh: "三维，于生物学已足够" }, d: { en: "Eyes, ears, vestibular system, motor cortex — every sense is calibrated to a three-dimensional spatial world plus a one-dimensional time.", zh: "眼、耳、前庭系统、运动皮层——每一种感官都被校准于一个三维的空间世界加一道一维的时间。" } },
    { t: { en: "Models compress dimensions", zh: "模型压缩维度" }, d: { en: "A brain encodes a vast high-dimensional sensory stream into a small, structured low-dimensional model of objects and intentions.", zh: "大脑把一道宏大的高维感官流，编码进一个小巧、结构化的、关于对象与意图的低维模型。" } },
    { t: { en: "Mathematics extends the body", zh: "数学延展身体" }, d: { en: "We work with n-dimensional spaces fluently in symbols even though we cannot 'see' them — a prosthetic for the senses.", zh: "我们能在符号中流畅地处理 n 维空间，纵使无法『看见』它们——一种为感官而设的义肢。" } },
    { t: { en: "Imagination as projection", zh: "想象，作为投影" }, d: { en: "Daydreaming, planning and memory all 'project' lower-dimensional pictures from a higher-dimensional space of possibilities.", zh: "白日梦、计划与记忆，皆从一个高维的可能性空间中『投影』出低维的图像。" } },
    { t: { en: "Higher beings?", zh: "更高的存在？" }, d: { en: "Honestly speculative. More plausible than literal beings 'in 11D' is a civilisation with better tools — mathematical, computational — for navigating high-dimensional structure.", zh: "坦率地说，是推测性的。比起字面意义上『在 11 维中』的存在，更可信的是一个拥有更好工具——数学的、计算的——用以在高维结构中航行的文明。" } },
    { t: { en: "The honest line", zh: "诚实的界线" }, d: { en: "Consciousness as 'multidimensional perceiver' is a metaphor that should be marked as such — interesting, evocative, not yet a finding.", zh: "把意识视为『多维感知者』是一个隐喻，应当如实标明——有趣、富于启发，但尚不算一项发现。" } },
  ],
};

export interface RealityView { name: Bi; desc: Bi; color: string; }
export const REALITY_VIEWS: RealityView[] = [
  { name: { en: "Compactified extra dimensions", zh: "紧致化的额外维度" }, desc: { en: "Standard string-theory reading: six or seven extra spatial directions, curled too small to see, with their shape setting physics.", zh: "弦论的标准读法：六或七个额外的空间方向，蜷曲得太小而不可见，其形状设定物理。" }, color: "#ffd277" },
  { name: { en: "Brane / bulk multiverse", zh: "膜 / 体空间多重宇宙" }, desc: { en: "Our universe as a 3-brane in an 11D bulk; other branes are other universes, separated by a direction we cannot point at.", zh: "我们的宇宙是 11 维体空间中的一张 3-膜；其他的膜是其他的宇宙，被一道我们无法指向的方向所分开。" }, color: "#ff93b6" },
  { name: { en: "Holographic / emergent", zh: "全息 / 涌现" }, desc: { en: "Geometry — including dimension itself — emerges from the entanglement of more primitive quantum bits.", zh: "几何——包括维度本身——从更原始量子比特的纠缠中涌现。" }, color: "#86ffd0" },
  { name: { en: "Possibility manifolds", zh: "可能性流形" }, desc: { en: "Philosophical reading: extra dimensions as probability and configuration spaces — directions of what-could-have-been.", zh: "哲学读法：额外维度，作为概率与配置空间——『本可如何』之方向。" }, color: "#9b6cff" },
];

/* ═══════════════════════════════ RECURSIVE ENGINE (section 10) ═══════════════════════════════
   Toggleable domains, each contributing weighted mastery of higher-dimensional reality. */

export interface Domain { id: string; name: Bi; short: Bi; weight: number; }
export const DOMAINS: Domain[] = [
  { id: "relativity", name: { en: "Relativity", zh: "相对论" }, short: { en: "spacetime", zh: "时空" }, weight: 0.10 },
  { id: "quantum", name: { en: "Quantum mechanics", zh: "量子力学" }, short: { en: "probability", zh: "概率" }, weight: 0.10 },
  { id: "strings", name: { en: "String theory", zh: "弦论" }, short: { en: "vibration", zh: "振动" }, weight: 0.10 },
  { id: "mtheory", name: { en: "M-theory", zh: "M 理论" }, short: { en: "branes", zh: "膜" }, weight: 0.10 },
  { id: "calabi", name: { en: "Compactification", zh: "紧致化" }, short: { en: "shape", zh: "形状" }, weight: 0.10 },
  { id: "holography", name: { en: "Holography", zh: "全息" }, short: { en: "boundary", zh: "边界" }, weight: 0.10 },
  { id: "info", name: { en: "Information", zh: "信息" }, short: { en: "qubits", zh: "比特" }, weight: 0.10 },
  { id: "computation", name: { en: "Computation", zh: "计算" }, short: { en: "simulation", zh: "模拟" }, weight: 0.10 },
  { id: "topology", name: { en: "Topology", zh: "拓扑" }, short: { en: "connection", zh: "连通" }, weight: 0.10 },
  { id: "observer", name: { en: "Conscious observer", zh: "意识观察者" }, short: { en: "perception", zh: "感知" }, weight: 0.10 },
];

export const ENGINE_STATES: { min: number; title: Bi; body: Bi }[] = [
  {
    min: 0,
    title: { en: "Three-dimensional creature", zh: "三维生物" },
    body: { en: "Reality is taken at face value: three directions plus a flowing time. A civilization in this state can navigate the world but reads no deeper than the surface. Most of history lives here.", zh: "现实被照单全收：三个方向加一道流动的时间。处于此态的文明能在世界中航行，但读不到比表面更深之处。历史的大部分都停留于此。" },
  },
  {
    min: 0.3,
    title: { en: "Four-dimensional modeler", zh: "四维建模者" },
    body: { en: "Spacetime is grasped as a single fabric. Relativity, fields and quantum theory click into place as one extended description. The world begins to look like geometry plus probability — but only four directions are taken seriously.", zh: "时空被把握为单一织物。相对论、场与量子理论作为一段延续的描述咬合就位。世界开始看上去像几何加概率——但只有四个方向被认真对待。" },
  },
  {
    min: 0.55,
    title: { en: "Higher-dimensional explorer", zh: "高维探索者" },
    body: { en: "Strings, branes, holography and information take the lead. The civilization is comfortable saying that dimension itself may be emergent, that compactified directions shape physics, that geometry can be encoded on a boundary. Tools — mathematical, computational — extend the senses upward.", zh: "弦、膜、全息与信息走到前台。这个文明开始坦然地说：维度本身或许是涌现的，紧致化的方向塑造物理，几何可以被编码在一道边界上。工具——数学的、计算的——把感官向上延展。" },
  },
  {
    min: 0.8,
    title: { en: "Multidimensional architect", zh: "多维建筑师" },
    body: { en: "A speculative horizon. A working theory of quantum gravity, computed at scales that engineer geometry rather than only describe it; perception, mathematics and machinery aligned to navigate spaces no body could walk through. Whether physics permits any of this, and at what cost, is the open question — and the live edge of every program at once.", zh: "一道推测性的地平线。一个可用的量子引力理论，被计算到足以建造几何、而非仅仅描述几何的尺度；感知、数学与机器对齐起来，以航行任何身体都无法走过的空间。物理是否允许其中任何一项，又以何种代价允许，这是那个开放的问题——也是每一种纲领同时活生生的边缘。" },
  },
];

/* ═══════════════════════════════ REALITY ANALYST — multi-lens AI layer ═══════════════════════════════ */

export interface Lens { id: string; role: Bi; }
export const LENSES: Lens[] = [
  { id: "physicist", role: { en: "Theoretical physicist", zh: "理论物理学家" } },
  { id: "cosmologist", role: { en: "Cosmologist", zh: "宇宙学家" } },
  { id: "mathematician", role: { en: "Mathematician", zh: "数学家" } },
  { id: "philosopher", role: { en: "Philosopher", zh: "哲学家" } },
  { id: "information", role: { en: "Information theorist", zh: "信息论者" } },
  { id: "consciousness", role: { en: "Consciousness researcher", zh: "意识研究者" } },
];

export interface AnalystQ { q: Bi; answers: Record<string, Bi>; }
export const ANALYST: AnalystQ[] = [
  {
    q: { en: "Why exactly 11 dimensions — not 10, not 26, not infinite?", zh: "为何恰是 11 维——而不是 10 维、26 维，或无限维？" },
    answers: {
      physicist: { en: "Eleven is the maximum number of spacetime dimensions in which supergravity is self-consistent. Combine that with the requirement that the five 10D superstring theories be different limits of one parent theory, and 11 falls out as the unique answer. It is not chosen; it is forced by mutual consistency.", zh: "11 是超引力自洽的时空维数上限。把这与五种 10 维超弦论必须是同一母理论的不同极限这一要求结合起来，11 便作为唯一答案落定。它不是被选择的；它由相互自洽性所迫。" },
      cosmologist: { en: "Cosmology cares less about 11 as a target and more about the question: of the 10⁵⁰⁰ vacua a higher-dimensional theory permits, which one corresponds to ours? The dimension count is settled; the selection problem isn't.", zh: "宇宙学并不那么在意把 11 当作目标，而更在意这个问题：一个高维理论所允许的 10⁵⁰⁰ 种真空中，哪一种对应于我们的？维度数已尘埃落定；选择问题，则没有。" },
      mathematician: { en: "From the math side, 11 is the largest dimension in which a supersymmetric extension of gravity can exist without producing massless particles of spin greater than two. Higher spins create pathologies. Eleven is, literally, the last room with closed equations.", zh: "从数学的一面，11 是超对称引力可以存在、且不产生自旋大于 2 的无质量粒子的最高维度。更高的自旋会产生病态。11，字面意义上，是方程仍能闭合的最后一间房间。" },
      philosopher: { en: "It is striking that pure mathematical consistency — no experiment, no measurement — can hand physicists a precise integer. It raises the old question of whether mathematical structures discover or constitute reality. 'Eleven' is the same kind of number-of-the-world that 'three' once was.", zh: "纯粹的数学自洽性——没有实验、没有测量——竟能把一个精确的整数交到物理学家手中，这本身就令人震动。它重提了那个古老的问题：数学结构是发现现实，还是构成现实。『11』，是从前『3』曾是的那种『世界之数』。" },
      information: { en: "The interesting framing for an information theorist: each extra direction is another degree of freedom in the underlying state space. Eleven says: 'this is how many independent labels you need before the description closes'. Less dramatic than 'eleven worlds', much more honest.", zh: "对信息论者，引人入胜的框定是：每一个额外的方向，都是底层态空间中又一个自由度。『11』说：『这是描述能够闭合之前你所需的独立标号之数』。比『十一个世界』戏剧性小得多，也诚实得多。" },
      consciousness: { en: "From a perception-of-reality angle, 11 is mostly a number we will never directly perceive. The honest reading is that it tells us something about the structure underlying perception, not that any being is wandering through eleven directions like rooms.", zh: "从感知现实的角度，11 主要是我们将永远无法直接感知的一个数。诚实的读法是：它揭示了感知所依托的结构，而不是说有任何存在像在房间之间漫步那样、在十一个方向上漫步。" },
    },
  },
  {
    q: { en: "Are the extra dimensions real, or just mathematical bookkeeping?", zh: "那些额外的维度，是真实存在的，还是只是数学上的记账？" },
    answers: {
      physicist: { en: "Honest answer: we don't know. They are required by the equations to keep the theory consistent. Whether 'required by the math' implies 'physically real' is the same question we faced with imaginary numbers in electromagnetism — eventually accepted as physical, after the math kept working. The verdict here isn't in.", zh: "诚实的回答：我们不知道。它们被方程所要求，以保持理论自洽。『被数学所要求』是否意味着『物理上真实』，与我们当年在电磁学中面对虚数时的问题相同——在数学持续奏效之后，虚数最终被接受为物理的。此处的裁决，尚未到达。" },
      cosmologist: { en: "If they were as big as a millimeter, we could feel deviations from Newton's inverse-square law at that scale. We don't. So either they're sub-Planckian or compactified into very small geometries, or they're not literal spatial directions at all.", zh: "若它们大如一毫米，我们应能在该尺度上感到偏离牛顿平方反比律的现象。我们感不到。所以它们要么处于次普朗克尺度、被紧致化为非常小的几何，要么根本不是字面意义上的空间方向。" },
      mathematician: { en: "Mathematics treats them as fully real — full-fledged manifolds with curvature, topology and the same dignity as the three directions we walk in. Whether that mathematical reality is the same as 'something we could in principle stand inside' is exactly the gap physics is asked to close.", zh: "数学把它们当作完全真实之物——具有曲率、拓扑、与我们行走于其中的那三维同等尊严的、完备的流形。这种数学上的真实，是否等同于『一个原则上我们可以站立其中之物』，正是物理学被要求弥合的鸿沟。" },
      philosopher: { en: "An older question disguised: when a theory's machinery is more abundant than what observers can ever touch, is the surplus part of reality? Epistemic conservatives say no; structural realists say the math is closer to the world than the imagery we paint over it.", zh: "一个被乔装过的老问题：当一个理论的机件，比观察者所能触及之物更丰盈时，那剩余之物算是现实的一部分吗？认识论的保守派说不算；结构实在论者则说，数学比我们覆盖其上的图像更贴近世界。" },
      information: { en: "For an information theorist the distinction softens. 'Real' is whatever the theory has to model to predict and compress observations. By that criterion, if seven extra dimensions are doing computational work — setting masses, controlling spectra — they are as real as anything else in the theory.", zh: "对信息论者，这一区分会软化。『真实』即理论必须建模、以预测并压缩观测之物。按此标准，若七维额外方向正在做计算上的工作——设定质量、控制频谱——它们与理论中任何其他事物一样真实。" },
      consciousness: { en: "We can't perceive them, but we couldn't directly perceive electrons or magnetic fields either, until instruments let us infer them. 'Inference' rather than 'perception' is how mature physics relates to most of what it claims is real. Extra dimensions, if they survive, will be of that kind.", zh: "我们感知不到它们，但电子或磁场，也并非我们能直接感知——直到仪器允许我们推断它们。『推断』而非『感知』，是成熟的物理学与它声称为真实之物相处的方式。额外维度，若能存活下来，便将属于此类。" },
    },
  },
  {
    q: { en: "Is spacetime fundamental, or does it emerge from something deeper?", zh: "时空是基本的，还是从更深之物中涌现？" },
    answers: {
      physicist: { en: "A growing body of work — AdS/CFT, ER=EPR, holographic entanglement — treats spacetime as emergent: woven from the entanglement of a more primitive quantum system. We don't have a fully background-independent version yet, but the direction of travel is strong.", zh: "越来越多的工作——AdS/CFT、ER=EPR、全息纠缠——把时空当作涌现之物：由一个更原始量子系统的纠缠所编织。我们尚未拥有一个完全背景无关的版本，但前进的方向，已相当坚定。" },
      cosmologist: { en: "If spacetime is emergent, the Big Bang may not be the beginning of time but a phase transition — the moment a smooth geometry crystallised out of a pre-geometric state. Inflation already hints that 'time' is regional. We have suggestions, no confirmed first-instant theory.", zh: "若时空是涌现的，大爆炸或许并非时间的开端，而是一次相变——一个平滑的几何，从前几何态中结晶出来的时刻。暴胀已暗示『时间』是区域性的。我们有提示，却没有被证实的『最初一瞬』理论。" },
      mathematician: { en: "Mathematical structures hosting emergence are now standard: tensor networks, spin networks, causal sets. In each, a low-dimensional 'space' arises as a coarse-graining of connections in a more abstract graph. Geometry-as-bookkeeping is becoming a respectable formal idea.", zh: "承载涌现的数学结构如今已成标配：张量网络、自旋网络、因果集。在每一种中，一个低维的『空间』，都作为一张更抽象的图中之连接的粗粒化而升起。把几何当作记账，正成为一种可敬的形式构想。" },
      philosopher: { en: "It would be a profound reversal. For centuries space and time were the containers of everything else. Finding them emerging from a layer of pure relations makes 'where' and 'when' derived, not given — and forces us to ask what the deeper layer is 'in', if anything.", zh: "那将是一次深刻的反转。数个世纪以来，空间与时间是一切其他事物的容器。若发现它们从一层纯粹的关系中涌现，便会使『何处』与『何时』成为导出的、而非给定的——并迫使我们追问，那更深的层若有所栖身，又栖身于何处。" },
      information: { en: "The cleanest version is 'it from qubit': start with a network of quantum bits and their entanglement; geometry and dimension appear as patterns in how strongly they are linked. Space is then a map of correlations; gravity is how that map flexes.", zh: "最干净的版本是『万物源于量子比特』：从一个量子比特及其纠缠的网络出发；几何与维度，作为它们相互链接强弱的图样而显现。于是空间是关联的地图；引力，是那张地图弯折的方式。" },
      consciousness: { en: "Worth noting: in the emergent picture, the observer is not optional. Whether 'where' and 'when' supervene on relations between things or on relations between things and observers becomes a live question — not just metaphysics, but a constraint on candidate theories.", zh: "值得注意：在涌现图景中，观察者并非可有可无。『何处』与『何时』，究竟是附随于事物之间的关系，还是附随于事物与观察者之间的关系，会变成一个活生生的问题——不只是形而上学，而是对候选理论的一种约束。" },
    },
  },
  {
    q: { en: "Could a 4D being — us — ever 'see' the extra seven dimensions?", zh: "一个 4 维的存在——我们——能否『看见』那额外的七维？" },
    answers: {
      physicist: { en: "Not by direct perception. Possibly by indirect detection: deviations from Newtonian gravity at small scales, Kaluza-Klein particle towers at high energies, or subtle effects on cosmological observables. Current experiments push the size of any extra dimensions well below a millimeter and rule out the easiest models.", zh: "无法直接感知。或许可以间接探测：小尺度上对牛顿引力的偏离、高能下的卡鲁扎-克莱因粒子塔，或对宇宙学可观测量的微妙效应。当下的实验把任何额外维度的尺度压到远小于一毫米，并排除了最容易的模型。" },
      cosmologist: { en: "Cosmology is the natural microscope. Imprints in the CMB, the abundance of primordial black holes, gravitational-wave backgrounds — if extra dimensions or branes were active in the early universe, faint fingerprints could still be there to find.", zh: "宇宙学是天然的显微镜。微波背景中的印迹、原初黑洞的丰度、引力波背景——若额外维度或膜在早期宇宙中是活跃的，微弱的指纹或许仍在那里、等待被找到。" },
      mathematician: { en: "Mathematically we 'see' them all the time, via projection. The same way we visualise a four-dimensional hypercube as a wireframe in three dimensions, we visualise higher-dimensional shapes by their cross-sections and shadows. It is a kind of seeing — disciplined and second-order, but seeing.", zh: "在数学上我们时常『看见』它们，借助投影。我们把一个四维超立方体视觉化为三维中的一张线框；同样地，我们也通过截面与影子来视觉化更高维的形状。那是一种『看见』——审慎的、二阶的，但仍是看见。" },
      philosopher: { en: "It depends on what 'see' means. Direct sensory contact — almost certainly never. Disciplined inference, mathematical visualisation, modelled experience — already happening every day in physics departments. Most of mature physics is seeing-by-inference.", zh: "这取决于『看见』意味着什么。直接的感官接触——几乎肯定永远不会。审慎的推断、数学的视觉化、被建模的体验——在物理系中早已每日发生。成熟物理学的大部分，都是『藉推断而看见』。" },
      information: { en: "We see them as compressions. Every physical theory we accept is a way of compressing observations; if extra dimensions help compress more data with fewer parameters than rival theories, that compression is, in a real sense, vision.", zh: "我们以『压缩』的方式看见它们。我们接受的每一个物理理论，都是对观测的某种压缩；若额外维度，能比对手理论以更少的参数压缩更多的数据，那种压缩，便是某种真实意义上的视觉。" },
      consciousness: { en: "Biological vision, unlikely. Mathematically- and computationally-augmented perception, plausible. The harder question is what 'perception' even means when the thing being perceived has no shape you could colour in.", zh: "生物意义上的视觉，不太可能。数学与计算增强的感知，是可信的。更困难的问题是：当被感知之物没有任何你能上色的形状时，『感知』究竟意味着什么。" },
    },
  },
  {
    q: { en: "If branes collide, are 'parallel universes' a real possibility?", zh: "若膜会碰撞，『平行宇宙』是否真有可能？" },
    answers: {
      physicist: { en: "In M-theory, multiple 3-branes within an 11D bulk are mathematically allowed. Whether any actually exist — and whether they're ever observable — is a different question. Ekpyrotic and cyclic cosmologies make this concrete: the Big Bang as a brane collision. Provocative; no decisive evidence yet.", zh: "在 M 理论中，11 维体空间中的多张 3-膜在数学上被允许。是否真有任何一张存在——以及它们是否曾可被观测——是另外的问题。Ekpyrotic 与循环宇宙学把它落到实处：大爆炸即一次膜碰撞。极具挑衅；至今尚无决定性证据。" },
      cosmologist: { en: "A brane collision would leave imprints — particular patterns in the CMB power spectrum, characteristic gravitational-wave signatures. Searches have constrained the most flagrant versions; subtler ones remain compatible with data.", zh: "一次膜碰撞会留下印迹——微波背景功率谱中的特定图样、特征性的引力波信号。搜索已对最显眼的版本作出约束；更微妙的版本，仍与数据相容。" },
      mathematician: { en: "It's important to keep the math distinct from the imagery. 'Parallel universes' in M-theory aren't other Earths with different versions of you — they are other 3-branes, separated by a direction perpendicular to anything inside any of them.", zh: "把数学与图像分开，很重要。M 理论中的『平行宇宙』，并非有着另一个你的另一些地球——而是其他的 3-膜，被一道垂直于其中任何一者之内一切之物的方向所分开。" },
      philosopher: { en: "Two distinct claims often get bundled together: (1) multiple universes in M-theory's bulk, (2) multiple branches in many-worlds quantum mechanics. They are very different programmes; both are 'parallel universes' in name only.", zh: "两种截然不同的主张常被混为一谈：(1) M 理论体空间中的多个宇宙；(2) 多世界量子力学中的多个分支。它们是截然不同的纲领；二者皆只是名义上的『平行宇宙』。" },
      information: { en: "It's tempting to treat other branes as 'parallel computations'. The technical truth is more modest: in some models, brane states are described by separate Hilbert spaces with no operators mapping one onto another. Whether that counts as 'parallel' or 'disjoint' is a definition.", zh: "把其他膜视为『平行的计算』，很有诱惑力。技术上的真相则更克制：在某些模型中，膜的态由彼此独立、且没有算子互相映射的希尔伯特空间来描述。这究竟算『平行』还是『不交』，是一个定义问题。" },
      consciousness: { en: "Even if other branes exist, there is no known mechanism by which a being on one could communicate with a being on another except through gravity — and gravity is the weakest channel we have. Practically, they would be as inaccessible as if they did not exist.", zh: "纵使其他的膜存在，也没有任何已知机制可让其上的一个存在，与另一张膜上的存在通信，除非通过引力——而引力，是我们手中最弱的信道。实际上，它们将如同不存在一般不可触及。" },
    },
  },
];
