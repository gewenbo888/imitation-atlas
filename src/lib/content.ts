// ============================================================
// The Imitation Atlas — Bilingual Content
// EN + 中文 paired across every section.
// ============================================================

export type Lang = "en" | "zh";

export type Paradigm = {
  id: string;
  num: string;
  domain: { en: string; zh: string };
  mimics: { en: string; zh: string };
  method: { en: string; zh: string };
  oneline: { en: string; zh: string };
  era: string;
  status: "mature" | "active" | "frontier" | "open";
  demo?: string;
  longform: {
    history: { en: string; zh: string };
    mechanism: { en: string; zh: string };
    applications: { en: string; zh: string };
    future: { en: string; zh: string };
  };
};

export const PARADIGMS: Paradigm[] = [
  {
    id: "fractals",
    num: "I",
    domain: { en: "Mathematics", zh: "数学" },
    mimics: { en: "Fractal Geometry", zh: "分形学" },
    method: { en: "Fractal Generative Models", zh: "分形生成模型" },
    oneline: {
      en: "Self-similar structure across scales, recursively expanded into pixels.",
      zh: "跨尺度的自相似结构，被递归地展开为像素。",
    },
    era: "2024 →",
    status: "frontier",
    demo: "fractal",
    longform: {
      history: {
        en: "Benoit Mandelbrot named fractals in 1975, but the underlying geometry — coastlines, ferns, clouds, river deltas — predates humans by billions of years. Mandelbrot's quiet provocation was that the smooth Euclidean shapes of school geometry are the exception, and the broken, recursive forms of nature are the rule. For decades, fractals lived in mathematics, computer graphics, and chaos theory. Then, in 2024, MIT's group around Jiatao Gu and Kaiming He proposed Fractal Generative Models, treating the very architecture of a generative network as itself a fractal — generators inside generators — and producing pixel-by-pixel images of unprecedented coherence. For the first time, an AI did not just *render* fractals; it became one.",
        zh: "本华·曼德博 1975 年命名了分形，但其几何形式——海岸线、蕨叶、云层、河口三角洲——比人类早了数十亿年。曼德博低调的挑衅在于：学校几何里光滑的欧氏图形才是例外，自然界破碎、递归的形态才是常态。数十年间，分形居于数学、计算机图形与混沌理论之间。直到 2024 年，MIT 顾佳涛与何恺明团队提出“分形生成模型”，把生成网络的架构本身视为分形——生成器嵌套生成器——逐像素生成出前所未有连贯的图像。AI 第一次不只是在*绘制*分形，而是变成了分形本身。",
      },
      mechanism: {
        en: "A fractal generative model stacks autoregressive generators inside each other: an outer generator predicts coarse patches, each patch is passed to an identical (but smaller) generator predicting finer patches, and so on down to single pixels. The same module repeats at every scale, exactly the way a coastline repeats at every zoom. Parameters are shared across scales, which makes the network shockingly small for the resolution it can address. The architecture is itself a recursion: the *structure* of computation mirrors the *structure* of the world it models.",
        zh: "分形生成模型把自回归生成器递归地嵌套：外层生成器预测粗粒度块，每个块送入完全相同（但更小）的生成器预测更细的块，逐层缩到单个像素。同一模块在每个尺度上重复，正如海岸线在每个缩放等级上重复。跨尺度共享参数让这个网络在相对分辨率上小得惊人。架构本身即是递归：计算的*结构*映射世界的*结构*。",
      },
      applications: {
        en: "High-resolution image synthesis without diffusion's denoising cost; structurally coherent terrain, vasculature, and crystal-growth simulators in scientific computing; texture synthesis for game engines that need self-similar detail at every camera distance; and a plausible blueprint for biological-scale generative models — DNA, vasculature, and neural tissue are all fractal in nature.",
        zh: "无需扩散去噪开销的高分辨率图像合成；科学计算中结构相干的地形、血管与晶体生长模拟；游戏引擎中需在任意相机距离上自相似的纹理合成；以及生物尺度生成模型的潜在蓝图——DNA、血管系统、神经组织本质上都是分形的。",
      },
      future: {
        en: "Fractal generation suggests that future architectures may resemble the world they model. If neurons, lungs, river networks, and turbulence are all fractal, perhaps cognition itself is, and the right inductive bias is recursion, not depth.",
        zh: "分形生成暗示，未来的架构可能形似它所建模的世界。若神经元、肺、河网与湍流皆为分形，认知本身或许也是；正确的归纳偏置是递归，而非深度。",
      },
    },
  },
  {
    id: "diffusion",
    num: "II",
    domain: { en: "Physics", zh: "物理" },
    mimics: { en: "Entropy", zh: "熵增" },
    method: { en: "Diffusion Models · Boltzmann Machines", zh: "扩散模型 · 玻尔兹曼机" },
    oneline: {
      en: "Order built by reversing thermal noise — running the second law backwards.",
      zh: "通过逆转热噪声构造秩序——把热力学第二定律倒着跑。",
    },
    era: "1985 → 2020 →",
    status: "mature",
    demo: "diffusion",
    longform: {
      history: {
        en: "In 1985 Geoffrey Hinton and Terrence Sejnowski borrowed Ludwig Boltzmann's nineteenth-century statistical mechanics and built the Boltzmann Machine, a neural network whose neurons sampled at temperature. It worked, but barely scaled. The deeper idea — that intelligence could be cast as the reversal of an entropy-increasing process — waited thirty-five years. In 2015 Sohl-Dickstein et al. showed how to train a network to reverse a forward diffusion of pure Gaussian noise. In 2020 Ho, Jain, and Abbeel turned that into Denoising Diffusion Probabilistic Models, and overnight diffusion became the dominant paradigm for image, audio, and video synthesis. Every Stable Diffusion, Midjourney, Sora, and Veo image you have seen is, at root, a controlled act of physical violation: a system that locally decreases entropy.",
        zh: "1985 年，杰弗里·辛顿与特伦斯·谢诺夫斯基借用十九世纪玻尔兹曼的统计力学，构造出玻尔兹曼机——其神经元按温度采样。可行，却几乎不可扩展。更深的想法——智能可被刻画为某个熵增过程的逆转——等了三十五年。2015 年 Sohl-Dickstein 等人展示了如何训练网络逆转纯高斯噪声的前向扩散。2020 年 Ho、Jain、Abbeel 把它变成了去噪扩散概率模型 (DDPM)，扩散一夜之间成了图像、音频、视频合成的统治范式。你见过的每一张 Stable Diffusion、Midjourney、Sora、Veo 图像，本质上都是一次受控的物理“违规”：一个局部熵减的系统。",
      },
      mechanism: {
        en: "Forward process: take an image and incrementally add Gaussian noise across hundreds or thousands of steps until it is indistinguishable from pure noise. Reverse process: train a neural network to predict, at each noise level, exactly what noise was added — and therefore how to subtract it. Sampling is then a walk backwards through the noise schedule: start with chaos, denoise one step, denoise again, and a coherent image emerges from a sequence of microscopic reversals. The mathematics is identical to Langevin dynamics in statistical physics; the network learns the score (the gradient of the log-density) of the data.",
        zh: "前向过程：给图像在数百乃至上千步上递增地添加高斯噪声，直到与纯噪声不可区分。逆向过程：训练网络在每个噪声等级上精确预测加入的噪声——也就预测了如何减去它。采样即是逆着噪声日程的回溯：从混沌出发，去噪一步、再一步，连贯图像就在一连串微观反演中浮现。其数学等同于统计物理中的朗之万动力学；网络学到的是数据的“评分函数”——对数密度的梯度。",
      },
      applications: {
        en: "Image generation (DALL·E 3, Stable Diffusion XL, Midjourney v6/v7, Flux), video (Sora, Veo 3, Kling, Runway), audio (AudioLM, Stable Audio), molecular design (AlphaFold's structure module is a diffusion process over atomic coordinates), protein binder design, robot motion planning, and physical simulation. Diffusion has become the universal solvent of generative modelling.",
        zh: "图像生成（DALL·E 3、Stable Diffusion XL、Midjourney v6/v7、Flux），视频（Sora、Veo 3、Kling、Runway），音频（AudioLM、Stable Audio），分子设计（AlphaFold 的结构模块就是一个在原子坐标上的扩散过程），蛋白质粘合剂设计，机器人运动规划，物理仿真。扩散已成为生成建模的“万能溶剂”。",
      },
      future: {
        en: "Flow matching, rectified flow, and consistency models compress hundreds of denoising steps into one or two — pushing diffusion toward real-time generation. Diffusion language models (Mercury, LLaDA, Inception) challenge the autoregressive monopoly of GPT-style models. The deeper bet: every modality eventually becomes a diffusion problem.",
        zh: "流匹配、修正流与一致性模型把数百步去噪压缩成一两步——推动扩散迈向实时生成。扩散式语言模型（Mercury、LLaDA、Inception）挑战了 GPT 类自回归模型的垄断。更深的赌注：每一种模态最终都会变成一个扩散问题。",
      },
    },
  },
  {
    id: "evolution",
    num: "III",
    domain: { en: "Biology", zh: "生物" },
    mimics: { en: "Evolution by Natural Selection", zh: "自然选择进化论" },
    method: { en: "Genetic Algorithms · Neuroevolution", zh: "遗传算法 · 神经演化" },
    oneline: {
      en: "Iterated selection and variation: the only process in the universe known to produce design without a designer.",
      zh: "选择与变异的迭代：宇宙中唯一已知能无须设计者而产生设计的过程。",
    },
    era: "1859 → 1975 → ongoing",
    status: "mature",
    demo: "evolution",
    longform: {
      history: {
        en: "Darwin published On the Origin of Species in 1859, but Alan Turing was the first to ask whether the procedure could be mechanised. In 1948, in an unpublished report titled Intelligent Machinery, Turing sketched what we would now call an evolutionary search. John Holland formalised it in 1975 as the Genetic Algorithm. For decades GAs sat in optimisation textbooks, eclipsed by gradient descent. Then in 2017 OpenAI's Salimans, Ho, Chen, and Sutskever rediscovered that evolution strategies could train policies on Atari with as few parameters as gradient methods. Today neuroevolution drives AutoML, neural-architecture search, agent-population training, and — at planet scale — the search for entirely new model architectures.",
        zh: "达尔文 1859 年出版《物种起源》，但阿兰·图灵是第一个追问这套程序能否被机械化的人。1948 年，他在未发表的报告《智能机器》中勾勒出我们今日所称的演化搜索。约翰·霍兰德 1975 年将其形式化为“遗传算法”。数十年里 GA 蜷在优化教科书里，被梯度下降盖过。直到 2017 年 OpenAI 的 Salimans、Ho、Chen、Sutskever 重新发现：在 Atari 上，演化策略训练策略所需参数与梯度法相仿。今天，神经演化驱动着 AutoML、神经架构搜索、智能体种群训练，并在行星尺度上搜索全新的模型架构。",
      },
      mechanism: {
        en: "Start with a population of candidate solutions, each encoded as a chromosome (parameter vector). Evaluate each against a fitness function. Select the best, recombine them (crossover), perturb them (mutation), and replace the population. Repeat for thousands of generations. The mathematics is uncannily close to stochastic gradient descent: both move parameters toward higher fitness via local exploration. The difference is that GAs work in non-differentiable, discontinuous, deceptive landscapes — where gradients lie or do not exist.",
        zh: "从一群候选解出发，每个编码为染色体（参数向量）。按适应度函数评估。选出最优，重组（交叉）、扰动（变异）、替换种群。重复上千代。其数学与随机梯度下降惊人地接近：两者都通过局部探索把参数推向更高适应度。差别在于：GA 能在不可导、不连续、欺骗性的地形上工作——那是梯度撒谎或不存在的地方。",
      },
      applications: {
        en: "Antenna design at NASA (the ST5 spacecraft's bent paperclip antenna was evolved), AutoML and neural-architecture search (Google's AmoebaNet), evolving game-playing strategies (the entire history of AlphaStar's league play is an evolutionary tournament), protein design (Adaptyv, EvolutionaryScale), curriculum and prompt evolution for LLM agents (OpenEvolve, AlphaEvolve), and the search for new mathematical proofs and algorithms (DeepMind's FunSearch found the largest cap-set in nine years).",
        zh: "NASA 的天线设计（ST5 卫星那只弯曲回形针天线就是被“演化”出来的），AutoML 与神经架构搜索（Google 的 AmoebaNet），博弈策略演化（AlphaStar 的整个联赛历史就是一场演化锦标赛），蛋白质设计（Adaptyv、EvolutionaryScale），LLM 智能体的课程与提示演化（OpenEvolve、AlphaEvolve），以及对全新数学证明和算法的搜索（DeepMind 的 FunSearch 找到了九年来最大的 cap-set）。",
      },
      future: {
        en: "Open-ended evolution — populations that never converge, that keep inventing new niches — is the secret behind Earth's biosphere and a leading hypothesis for how to escape capability plateaus in AI. Quality-diversity algorithms, POET, and OMNI-EPIC are building toward AI that breeds, not just trains.",
        zh: "开放式演化——种群永不收敛，不断创生新的生态位——是地球生物圈的秘密，也是 AI 跨越能力高原的前沿假设。质量-多样性算法、POET、OMNI-EPIC 正在构造一种会“繁衍”而非仅会“训练”的 AI。",
      },
    },
  },
  {
    id: "neurons",
    num: "IV",
    domain: { en: "Brain · Structure", zh: "大脑 · 结构" },
    mimics: { en: "The Biological Brain", zh: "生物大脑" },
    method: { en: "Artificial Neural Networks", zh: "人工神经网络" },
    oneline: {
      en: "Eighty-six billion specialised cells, abstracted into matrix multiplications.",
      zh: "八百六十亿个特化细胞，被抽象成矩阵乘法。",
    },
    era: "1943 → ongoing",
    status: "mature",
    demo: "neuron",
    longform: {
      history: {
        en: "In 1943 Warren McCulloch and Walter Pitts proved that networks of threshold units could compute any Boolean function. Frank Rosenblatt built the first physical neural network, the Perceptron, in 1958, and the New York Times prematurely announced the dawn of thinking machines. Two AI winters followed — one in 1969 when Minsky and Papert proved single-layer perceptrons could not learn XOR, another in the 1990s when shallow nets were outclassed by support vector machines. Geoffrey Hinton, Yann LeCun, and Yoshua Bengio kept the flame. In 2012 AlexNet won ImageNet by a margin so large it ended every alternative paradigm. Every model that followed — GPT, Llama, Gemini, Claude, Grok, DeepSeek, Qwen, Sora — is a descendant of that 1943 idea.",
        zh: "1943 年沃伦·麦卡洛克与沃尔特·皮茨证明：阈值单元的网络可计算任何布尔函数。1958 年弗兰克·罗森布拉特造出第一台物理神经网络——感知机，《纽约时报》提前宣告了思维机器的到来。两次 AI 寒冬接踵而至——1969 年明斯基和帕珀特证明单层感知机不能学 XOR，1990 年代浅层网络被支持向量机压倒。辛顿、Yann LeCun、Yoshua Bengio 守住了火种。2012 年 AlexNet 以巨大优势赢下 ImageNet，终结了一切替代范式。此后的每个模型——GPT、Llama、Gemini、Claude、Grok、DeepSeek、Qwen、Sora——都是 1943 年那个想法的后裔。",
      },
      mechanism: {
        en: "A neuron computes a weighted sum of its inputs, passes the sum through a nonlinearity (sigmoid, ReLU, GELU), and emits a number. Stack neurons in layers. Multiply the input vector by a weight matrix at each layer. Train the weights by backpropagation: compute the loss, propagate the gradient back through the chain rule, and update every parameter by a tiny step toward lower loss. Done at scale, with enough data and compute, this single idea has produced everything from face recognition to ChatGPT. The brain almost certainly does not work this way — but the abstraction works.",
        zh: "神经元对其输入做加权求和，经过非线性（sigmoid、ReLU、GELU），输出一个数。把神经元堆叠成层。每层把输入向量乘以权重矩阵。用反向传播训练权重：计算损失，按链式法则把梯度回传，每个参数朝降低损失方向走一小步。规模够大、数据够多、算力够足，仅凭这一思想，就从人脸识别一路走到了 ChatGPT。大脑几乎肯定不是这样工作的——但这个抽象奏效了。",
      },
      applications: {
        en: "Every machine-learning product on Earth. Cancer detection on radiographs, protein folding, autonomous driving, voice cloning, recommendation, fraud detection, ad ranking, real-time translation, drug discovery, weather forecasting (GraphCast outperforms physics-based numerical weather prediction), and — most consequentially — large language models.",
        zh: "地球上每一个机器学习产品。放射影像的癌症检测、蛋白质折叠、自动驾驶、声音克隆、推荐系统、欺诈检测、广告排序、实时翻译、药物发现、天气预报（GraphCast 在中长期预报上击败了基于物理的数值模式），以及最具影响的——大语言模型。",
      },
      future: {
        en: "Spiking neural networks, neuromorphic chips (Loihi 2, IBM NorthPole), continuous-time models, and biologically plausible learning rules (predictive coding, forward-forward) are pushing artificial brains closer to organic ones. A separate frontier: brain-computer interfaces (Neuralink, Synchron) are now using neural networks to decode and re-encode the very organ that inspired them.",
        zh: "脉冲神经网络、神经形态芯片（Loihi 2、IBM NorthPole）、连续时间模型，以及生物学上更可信的学习规则（预测编码、forward-forward）正在让人工脑更接近有机脑。另一条前沿：脑机接口（Neuralink、Synchron）正用神经网络去解码并重新编码那个最初启发了它们的器官。",
      },
    },
  },
  {
    id: "pretraining",
    num: "V",
    domain: { en: "Mind · Empiricism", zh: "心智 · 经验主义" },
    mimics: { en: "Learning from History", zh: "从历史知识中学习" },
    method: { en: "Pre-training · Fine-tuning · Distillation · CoT", zh: "预训练 · 微调 · 蒸馏 · 思维链" },
    oneline: {
      en: "John Locke's blank slate, written on by the entire internet.",
      zh: "约翰·洛克的白板——被整个互联网写满。",
    },
    era: "2017 → ongoing",
    status: "mature",
    longform: {
      history: {
        en: "Empiricism is the philosophical claim that all knowledge comes from experience. John Locke called the newborn mind a tabula rasa. David Hume argued that even causation is a habit inferred from repeated observation. For three centuries this view sat opposite rationalism. In 2017 Vaswani et al. published Attention Is All You Need, and within five years the empiricist programme had a complete computational instantiation: train a transformer on enough text and it absorbs grammar, world knowledge, common sense, theory of mind, and the rudiments of reasoning. GPT-3 (2020) showed that the absorption scaled with parameters; GPT-4 (2023) showed it crossed thresholds; Claude, Gemini, Llama, Qwen, DeepSeek, and Grok continue the lineage. Every modern LLM is a Lockean child raised on the internet.",
        zh: "经验主义是这样的哲学主张：一切知识源于经验。洛克称新生儿心智为“白板”。休谟主张连因果都不过是从反复观察中归纳出的习惯。三百年来，这一立场与理性主义对峙。2017 年 Vaswani 等人发表《Attention Is All You Need》。五年之内，经验主义纲领就有了完整的计算化身：在足够多的文本上训练 Transformer，它便吸收了语法、世界知识、常识、心智理论与推理雏形。GPT-3（2020）显示这种“吸收”随参数扩张；GPT-4（2023）显示它跨越了阈值；Claude、Gemini、Llama、Qwen、DeepSeek、Grok 延续了这一血脉。每一台现代 LLM 都是一名在互联网上长大的洛克之子。",
      },
      mechanism: {
        en: "Pre-training: predict the next token across a trillion-token corpus. The loss surface is shaped by every word humans have written. Fine-tuning: nudge the model on a smaller, curated dataset (instructions, code, dialogue). Distillation: train a smaller student to mimic a larger teacher's outputs, transferring capability into a tighter package. Chain-of-Thought (CoT): prompt the model to write its reasoning step by step, and watch performance jump on math, logic, and multi-step tasks. The four techniques compose: pretrain → distill → fine-tune → CoT. Every frontier model goes through this assembly line.",
        zh: "预训练：在万亿级 token 语料上预测下一个 token。损失曲面由人类写下的每个词共同塑造。微调：在更小、更精心策划的数据集（指令、代码、对话）上轻推模型。蒸馏：训练较小的学生模仿较大教师的输出，把能力压进更紧凑的封装。思维链 (CoT)：提示模型逐步写出推理过程——数学、逻辑、多步任务上的表现随之跃升。四种技术彼此叠加：预训练 → 蒸馏 → 微调 → 思维链。每一台前沿模型都走过这条流水线。",
      },
      applications: {
        en: "Everything LLM-shaped: coding assistants (Cursor, Claude Code, Copilot), customer support, search (Perplexity, Google AIO), writing, summarisation, translation, education, legal review, medical scribes, robotic policies (RT-2, π0), and the agentic systems that orchestrate them. The chat-completion API has become the new system call.",
        zh: "一切类 LLM 形态：编码助手（Cursor、Claude Code、Copilot）、客服、搜索（Perplexity、Google AIO）、写作、摘要、翻译、教育、法律审阅、医疗记录、机器人策略（RT-2、π0）以及编排它们的智能体系统。Chat-completion API 已成为新的系统调用。",
      },
      future: {
        en: "The empiricist path is running into a wall: the internet only contains so much text, and the easy gains have been collected. The frontier is now synthetic data (models teaching models), continual learning (Atlas, Hierarchical Reasoning), multimodal pretraining (vision, audio, video, action), and curricula that resemble how children learn rather than how scrapers do.",
        zh: "经验主义路径正撞墙：互联网只有这么多文本，容易的红利已被收割。前沿因此转向合成数据（模型教模型）、持续学习（Atlas、分层推理）、多模态预训练（视觉、音频、视频、动作），以及更像孩子学习、而非更像爬虫抓取的课程。",
      },
    },
  },
  {
    id: "rl",
    num: "VI",
    domain: { en: "Mind · Empiricism", zh: "心智 · 经验主义" },
    mimics: { en: "Learning through Reward and Punishment", zh: "通过奖惩学习" },
    method: { en: "Reinforcement Learning", zh: "强化学习" },
    oneline: {
      en: "Edward Thorndike's law of effect, scaled to superhuman game-play and reasoning.",
      zh: "桑代克的效果律，被放大到超人级博弈与推理。",
    },
    era: "1898 → ongoing",
    status: "active",
    demo: "bandit",
    longform: {
      history: {
        en: "Edward Thorndike's puzzle boxes in 1898 demonstrated that cats learn through trial and reward — the law of effect. Skinner industrialised this into operant conditioning. In computer science, Richard Sutton and Andrew Barto formalised the agent-environment loop in the 1980s. TD-Gammon (1992) reached world-class backgammon by self-play. DeepMind's DQN beat Atari games in 2013; AlphaGo beat Lee Sedol in 2016; AlphaZero learned chess, shogi, and Go from scratch in 2017. Then in 2022 OpenAI applied RL not to games but to language: RLHF turned a raw GPT into ChatGPT. In 2024-2026, RL is being applied to LLM reasoning itself — o1, DeepSeek-R1, Grok-4 Reasoner, Claude's thinking mode — and reasoning has become a property you train with reward, not data.",
        zh: "桑代克 1898 年的迷箱实验证明，猫通过试错与奖励学习——效果律。斯金纳把它工业化成操作性条件作用。在计算机科学里，理查德·萨顿与安德鲁·巴托 1980 年代形式化了“智能体-环境”循环。TD-Gammon（1992）通过自我博弈达到世界级西洋双陆棋水准。DeepMind 的 DQN 在 2013 年攻陷 Atari 游戏；AlphaGo 在 2016 年击败李世石；AlphaZero 在 2017 年从零学会国际象棋、将棋与围棋。然后 2022 年 OpenAI 把 RL 用到了语言上：RLHF 把一台裸 GPT 变成了 ChatGPT。2024–2026 年，RL 被应用到 LLM 自身的推理上——o1、DeepSeek-R1、Grok-4 Reasoner、Claude 思考模式——推理变成了一种“用奖励训练”而非“用数据训练”的属性。",
      },
      mechanism: {
        en: "An agent observes a state, picks an action, the environment returns a reward and the next state. The agent learns a policy — a mapping from state to action — that maximises cumulative future reward. The mathematics is dynamic programming applied to stochastic processes; the practical engineering is enormous. Modern variants include policy gradients (PPO, GRPO), actor-critic (SAC, A3C), model-based methods that learn a simulator of the world (Dreamer, MuZero), and inference-time reinforcement (the model self-explores at test time, as in o3 and the thinking models of 2025-26).",
        zh: "智能体观察状态、选动作，环境返回奖励与下一状态。智能体学一条策略——状态到动作的映射——使累计未来奖励最大。其数学是应用于随机过程的动态规划；工程量则极为庞大。现代变体包括策略梯度（PPO、GRPO）、演员-评论员（SAC、A3C）、学习世界模拟器的基于模型方法（Dreamer、MuZero），以及推理时强化（模型在测试时自我探索，如 o3 与 2025–26 年的思考模型）。",
      },
      applications: {
        en: "Robotics (every modern manipulation policy is RL-tuned), recommender systems, ad auctions, chip-floorplanning (Google's TPU layout was RL-designed), nuclear fusion plasma control (DeepMind controlling tokamaks), datacentre cooling, drug discovery, autonomous driving, and — increasingly — RLHF and RLVR on top of language models for safety and reasoning.",
        zh: "机器人（每一个现代抓取策略都被 RL 调过）、推荐系统、广告竞价、芯片布局（Google 的 TPU 布局是 RL 设计的）、核聚变等离子体控制（DeepMind 控制托卡马克）、数据中心冷却、药物发现、自动驾驶，以及越来越多用于语言模型之上的 RLHF 与 RLVR，服务于安全与推理。",
      },
      future: {
        en: "Sutton's bet — that RL is the only paradigm scalable to AGI because it does not depend on a finite human-generated dataset — is being publicly tested. Self-play between LLMs (debate, adversarial verification), embodied multi-agent worlds (Genie 3 simulating universes for agents to grow up in), and reward models that themselves learn — these are the next decade's frontier.",
        zh: "萨顿的赌注——RL 是唯一可扩展至 AGI 的范式，因为它不依赖有限的人类生成数据集——正被公开检验。LLM 之间的自我博弈（辩论、对抗性验证）、具身多智能体世界（Genie 3 为智能体模拟可成长的宇宙），以及自身在学习的奖励模型——这些是未来十年的前沿。",
      },
    },
  },
  {
    id: "symbolic",
    num: "VII",
    domain: { en: "Mind · Rationalism", zh: "心智 · 理性主义" },
    mimics: { en: "Symbolic Reasoning", zh: "符号主义" },
    method: { en: "Logic Programming · Theorem Proving · Chain-of-Thought", zh: "逻辑编程 · 定理证明 · 思维链" },
    oneline: {
      en: "From a handful of axioms, infinitely many sentences. From a handful of rules, the whole of mathematics.",
      zh: "从一掬公理生出无穷语句；从一掬规则生出整座数学。",
    },
    era: "1956 → ongoing",
    status: "active",
    longform: {
      history: {
        en: "Plato held that knowledge is innate, recollected rather than learned. Descartes located certainty in pure thought. Chomsky argued that finite rules generate the infinite language. In the 1956 Dartmouth workshop, AI was born under the rationalist banner: Allen Newell and Herbert Simon's Logic Theorist proved theorems from Principia Mathematica; Prolog (1972) embodied the idea that programs *are* logic. The first AI winter ended the dream — symbolic systems were brittle, knowledge engineering was endless. Yet symbolic reasoning never died. Today it is having a renaissance: theorem provers (Lean, Coq, Isabelle) are coupled to LLMs (DeepMind AlphaProof, AlphaGeometry, Harmonic Aristotle), and chain-of-thought is recognised as a kind of soft symbolic search.",
        zh: "柏拉图认为知识是内禀的，是回忆而非学习。笛卡尔把确定性安放在纯粹思维之中。乔姆斯基主张有限规则生成无限语言。1956 年达特茅斯会议，AI 在理性主义旗帜下诞生：纽厄尔与西蒙的“逻辑理论家”证明了《数学原理》中的定理；Prolog（1972）体现了“程序*即*逻辑”的理念。第一次 AI 寒冬终结了梦——符号系统脆弱，知识工程无穷无尽。但符号推理从未死去。今天它正复兴：定理证明器（Lean、Coq、Isabelle）与 LLM 联姻（DeepMind 的 AlphaProof、AlphaGeometry、Harmonic Aristotle），思维链则被视为某种柔性的符号搜索。",
      },
      mechanism: {
        en: "Define a domain in terms of symbols (variables, constants, relations) and inference rules (modus ponens, resolution, unification). Given a goal, search for a sequence of rule applications that derives it. The search is combinatorial and brutal, but the answers — once found — are certain. Modern neuro-symbolic systems delegate the search to a neural network and the verification to a deterministic checker, getting the best of both worlds. Lean 4 and Mathlib have become an unexpected fulcrum: AlphaProof won a silver medal at IMO 2024 by emitting Lean proofs; a year later DeepMind reached gold.",
        zh: "用符号（变量、常量、关系）和推理规则（肯定前件、归结、合一）定义一个领域。给定目标，搜索一串规则应用以推出它。搜索是组合爆炸的、残酷的，但一旦找到，答案是确定的。现代神经符号系统把搜索交给神经网络、把验证交给确定性检查器，两全其美。Lean 4 与 Mathlib 成了意外的支点：AlphaProof 通过输出 Lean 证明，在 2024 年 IMO 上获得银牌；一年后 DeepMind 触及了金牌。",
      },
      applications: {
        en: "Formal verification of critical software and hardware (CompCert, seL4 microkernel, Intel chip verification), mathematics (Lean's Mathlib library now contains over a million theorems), legal reasoning, smart contracts, scientific theorem discovery, and program synthesis. Every safety-critical system in the world relies, somewhere, on a symbolic prover.",
        zh: "关键软件与硬件的形式化验证（CompCert、seL4 微内核、Intel 芯片验证）、数学（Lean 的 Mathlib 库已含百万级定理）、法律推理、智能合约、科学定理发现、程序合成。世界上每一个安全关键系统，都在某处依赖着一台符号证明器。",
      },
      future: {
        en: "Neuro-symbolic synthesis is the most likely path to mathematical AGI: an LLM proposes, a prover disposes. AlphaProof-style hybrids, when scaled, may write entirely new branches of mathematics. The harder dream — symbolic reasoning over the messy world, not just over formal axioms — remains open.",
        zh: "神经-符号合成是抵达数学 AGI 最可能的路径：LLM 提议，证明器裁决。AlphaProof 式的混合系统一旦扩展，可能写出全新的数学分支。更难的梦——在脏乱世界、而非仅在形式公理上做符号推理——依然敞开。",
      },
    },
  },
  {
    id: "transformer",
    num: "VIII",
    domain: { en: "Mind · Analogy", zh: "心智 · 类推" },
    mimics: { en: "Analogical Reasoning", zh: "类比推理" },
    method: { en: "Transformer · Attention", zh: "Transformer · 注意力" },
    oneline: {
      en: "Everything thinks by similarity. The trick is computing it in a high-dimensional vector space.",
      zh: "万物以相似性而思。窍门是在高维向量空间里把它算出来。",
    },
    era: "2017 → ongoing",
    status: "mature",
    demo: "attention",
    longform: {
      history: {
        en: "Aristotle wrote that the soul thinks in images and analogies. Douglas Hofstadter spent fifty years arguing that analogy is the core of cognition. Pedro Domingos called the analogizer school one of the five tribes of machine learning, with k-nearest-neighbours as its mascot. In 2017 the analogizer school accidentally won the entire field: Vaswani et al.'s Transformer paper replaced recurrence with pure attention — and attention is, mathematically, a soft k-nearest-neighbours over learned embeddings. Every modern frontier model is, in essence, a tower of analogy machines: for each token, find every other token that resembles me in some learned subspace, and update myself by their weighted average.",
        zh: "亚里士多德写过：灵魂以意象与类比思考。霍夫斯塔特用五十年论证类比是认知的核心。Pedro Domingos 把“类推派”列为机器学习五部族之一，吉祥物是 k-近邻。2017 年类推派意外赢下了整个领域：Vaswani 等人的 Transformer 论文用纯注意力替换了循环结构——而注意力，在数学上正是在学得的嵌入上做的一次柔性 k-近邻。每一台现代前沿模型，本质上都是一座类比机塔：对每个 token，在某个学得的子空间里找出所有与我相似的其它 token，按权重求平均以更新自己。",
      },
      mechanism: {
        en: "Each token in a sequence is projected into three vectors: query, key, value. The attention weight from token i to token j is softmax(Q_i · K_j / √d). Each token's new representation is the weighted sum of the values, weighted by the similarities. Stack this in parallel heads, then in series, and you have a transformer. The geometry: thinking is similarity-shaped, and reasoning is iterated similarity-finding. With enough layers and parameters, this mechanism can read, write, code, prove, plan, draw, see, hear, speak, and (debatably) understand.",
        zh: "序列里每个 token 被投影成三个向量：query、key、value。token i 对 token j 的注意力权重是 softmax(Q_i · K_j / √d)。每个 token 的新表示，是按相似度加权的 value 之和。把它并行成多头，再串行成多层，就是一台 Transformer。几何上：思维是相似度形状的，推理是迭代的相似度查找。给足层数与参数，这套机制就能阅读、写作、编码、证明、规划、绘画、视觉、听觉、说话——以及（有争议地）“理解”。",
      },
      applications: {
        en: "GPT-5, Claude Opus 4.7, Gemini 3.5, Grok-4, DeepSeek V3.5, Qwen 3.5, Llama 4 — every frontier LLM. Vision transformers (ViT) ate the convolutional throne. AlphaFold's structure module is a transformer over residue pairs. Decision Transformer applies the architecture to RL. The transformer has become the universal Turing machine of deep learning.",
        zh: "GPT-5、Claude Opus 4.7、Gemini 3.5、Grok-4、DeepSeek V3.5、Qwen 3.5、Llama 4——每一台前沿 LLM。Vision Transformer (ViT) 吃下了卷积神经网络的王座。AlphaFold 的结构模块就是一台跑在残基对上的 Transformer。Decision Transformer 把这套架构用于 RL。Transformer 已经成为深度学习的通用图灵机。",
      },
      future: {
        en: "Linear attention (Mamba, RWKV), state-space models, Hyena, sliding-window attention, and ring attention are eating into the quadratic cost. A coming inflection: when context windows reach a trillion tokens, the attention mechanism becomes a kind of associative memory at planetary scale. Whether transformers remain dominant, or are overthrown by their own children, is the central architectural question of the 2030s.",
        zh: "线性注意力（Mamba、RWKV）、状态空间模型、Hyena、滑窗注意力、ring attention 正在啃食二次方代价。一个临近的拐点：当上下文窗口达到万亿 token，注意力机制就成为一种行星级的关联记忆。Transformer 是继续统治，还是被它的孩子推翻——这是 2030 年代的核心架构问题。",
      },
    },
  },
  {
    id: "bayes",
    num: "IX",
    domain: { en: "Mind · Bayesianism", zh: "心智 · 贝叶斯主义" },
    mimics: { en: "Probabilistic Belief Update", zh: "概率信念更新" },
    method: { en: "Bayesian Inference · Probabilistic Programming", zh: "贝叶斯推断 · 概率编程" },
    oneline: {
      en: "Beliefs are probability distributions. Evidence reshapes them. Rationality is the arithmetic of revision.",
      zh: "信念是概率分布。证据重塑它们。理性是修正的算术。",
    },
    era: "1763 → ongoing",
    status: "active",
    demo: "bayes",
    longform: {
      history: {
        en: "Thomas Bayes died in 1761; his theorem was published posthumously in 1763. For two centuries it was a curiosity, then a workhorse of statistics, then — in the 1990s and 2000s — a movement. Judea Pearl built probabilistic graphical models and earned a Turing Award. Pedro Domingos called the Bayesians the fifth tribe of machine learning. The empirical surge of deep learning has not displaced Bayesian thinking; it has absorbed it. Modern systems quietly use Bayesian ideas everywhere: dropout is a variational Bayesian approximation, latent-variable models, score-based generative models, and the entire field of probabilistic programming (Pyro, NumPyro, Stan, Gen) carry the flag.",
        zh: "托马斯·贝叶斯 1761 年去世，他的定理在 1763 年身后发表。两百年间它是一桩奇趣，随后成为统计学的主力，再到 1990–2000 年代，演变为一场运动。Judea Pearl 构建了概率图模型并因此获得图灵奖。Pedro Domingos 把贝叶斯派列为机器学习的第五部族。深度学习的经验主义浪潮并未取代贝叶斯思维；而是把它吸收了。现代系统在每个角落悄悄使用贝叶斯思想：dropout 是一种变分贝叶斯近似；潜变量模型、基于评分的生成模型，以及整个概率编程领域（Pyro、NumPyro、Stan、Gen）都举着这面旗。",
      },
      mechanism: {
        en: "P(hypothesis | evidence) = P(evidence | hypothesis) · P(hypothesis) / P(evidence). Prior beliefs are multiplied by the likelihood of new data and renormalised. Repeat for every new datum. The procedure is provably optimal under the axioms of probability theory. The computational cost is the catch: exact Bayesian inference is intractable for most interesting models. Approximations — variational inference, MCMC (Hamiltonian Monte Carlo, NUTS), normalising flows, score matching — have made Bayesian thinking tractable at scale.",
        zh: "P(假设|证据) = P(证据|假设) · P(假设) / P(证据)。先验信念乘以新数据的似然，再归一化。每来一条数据就重复一次。在概率论公理下，该过程可证最优。代价是计算：对大多数有趣模型，精确贝叶斯推断不可解。近似方法——变分推断、MCMC（哈密顿蒙特卡洛、NUTS）、归一化流、评分匹配——让贝叶斯思维在大尺度上可行。",
      },
      applications: {
        en: "Drug-trial design, A/B testing at scale (every major tech company), search and recommendation, autonomous-vehicle perception (sensor fusion is Bayesian), medical diagnosis, astronomy (LIGO's gravitational-wave detection is Bayesian inference at exquisite precision), election forecasting, sports analytics, and — quietly — every LLM's token sampler (temperature, top-p, beam search are all forms of probabilistic decoding).",
        zh: "药物试验设计、规模化 A/B 测试（每一家大科技公司）、搜索与推荐、自动驾驶感知（传感器融合是贝叶斯的）、医疗诊断、天文（LIGO 的引力波探测就是高精度的贝叶斯推断）、选举预测、体育分析，以及悄无声息地——每一台 LLM 的 token 采样器（温度、top-p、束搜索都是某种概率解码）。",
      },
      future: {
        en: "The convergence of LLMs with Bayesian inference is the most under-discussed frontier. An LLM is, in one reading, a giant approximate Bayesian engine over the joint distribution of language. Active inference, the free-energy principle (Karl Friston), and predictive coding all bet that the brain — and therefore AGI — is fundamentally a Bayesian organ.",
        zh: "LLM 与贝叶斯推断的合流，是最被低估的前沿。从一个视角看，LLM 是语言联合分布上的巨型近似贝叶斯引擎。主动推断、自由能原理（Karl Friston）、预测编码都押注：大脑——以及通用人工智能——本质上是一个贝叶斯器官。",
      },
    },
  },
  {
    id: "imagination",
    num: "X",
    domain: { en: "Mind · The Open Question", zh: "心智 · 悬而未决" },
    mimics: { en: "Einsteinian Imagination", zh: "爱因斯坦式想象" },
    method: { en: "(still missing)", zh: "（仍然缺失）" },
    oneline: {
      en: "What machine could imagine itself riding alongside a beam of light?",
      zh: "什么样的机器能想象自己骑在一束光旁？",
    },
    era: "?",
    status: "open",
    longform: {
      history: {
        en: "At sixteen, Albert Einstein asked himself what he would see if he could ride alongside a light beam at light speed. The thought experiment produced no equations, no observations, no derivations — it was pure visualised imagination. Ten years later it produced special relativity. Faraday imagined lines of force; Galileo imagined dropping balls from a tower; Schrödinger imagined a cat in a box. The most important leaps in physics are not made by extrapolating data; they are made by inventing the picture in which the data finally makes sense.",
        zh: "十六岁的爱因斯坦问自己：若能以光速骑在一束光旁，他会看见什么？这一思想实验没产出方程，没产出观测，没产出推导——它是纯然的视觉化想象。十年后它产出了狭义相对论。法拉第想象出力线；伽利略想象从塔上扔下小球；薛定谔想象一只箱中之猫。物理学最伟大的飞跃，并非靠数据外推做出，而是靠发明那幅最终让数据讲得通的图画。",
      },
      mechanism: {
        en: "We don't know. Imagination of this kind appears to involve simulating counterfactual physics in a mental model that the imaginer can manipulate, observe, and reason about. It is not interpolation from examples. It is not chain-of-thought through the training distribution. It is not a Bayesian update on observed data. Hofstadter calls it strange-loop self-reference; David Deutsch calls it explanatory creativity; Karl Popper called it the bold conjecture. Whatever it is, current AI systems mostly remix rather than invent. The gap is real, and naming it honestly is the first step to closing it.",
        zh: "我们不知道。这种想象似乎涉及：在一个想象者可操纵、可观察、可推理的心理模型里，模拟反事实物理。它不是基于样本的插值，不是穿越训练分布的思维链，不是对观测数据的贝叶斯更新。霍夫斯塔特称之为奇异回环的自指；戴维·多伊奇称之为“解释性创造力”；卡尔·波普尔称之为“大胆猜想”。无论它是什么——今日的 AI 多在重组，而非发明。鸿沟是真实的；诚实地为其命名，是迈向弥合的第一步。",
      },
      applications: {
        en: "If solved: original scientific discovery without human prompting, novel mathematics, new physics, art that is not in any training set, machines that pose their own questions. The economic value is incalculable because it is the value of inventing entire industries from nothing.",
        zh: "若被攻克：无需人类提示的原创科学发现、全新数学、新物理、不在任何训练集中的艺术、能为自己提出问题的机器。经济价值无法估量，因为那是凭空发明整座产业的价值。",
      },
      future: {
        en: "Some bet that world-models (Sora, Veo, Genie) plus reinforcement learning at scale will eventually exhibit imagination as an emergent property. Others (Yann LeCun, François Chollet) argue that an entirely new ingredient is required — possibly some form of causal, intervention-based reasoning, or a discrete program-induction layer over the continuous neural substrate. ARC-AGI-3 keeps the goalpost honest.",
        zh: "有人押注：世界模型（Sora、Veo、Genie）加上大规模强化学习，最终会涌现出想象力。另一些人（Yann LeCun、François Chollet）则主张：需要一个全新成分——可能是某种因果的、干预式的推理，或是在连续神经基底之上的离散程序归纳层。ARC-AGI-3 让目标保持诚实。",
      },
    },
  },
  {
    id: "emotion",
    num: "XI",
    domain: { en: "Mind · The Open Question", zh: "心智 · 悬而未决" },
    mimics: { en: "Emotion-Guided Cognition", zh: "情绪引导的认知" },
    method: { en: "(still missing)", zh: "（仍然缺失）" },
    oneline: {
      en: "Without feeling, there is no purpose. Without purpose, no thought.",
      zh: "无感受，则无目的；无目的，则无思想。",
    },
    era: "?",
    status: "open",
    longform: {
      history: {
        en: "William James in 1884 argued that emotion is the *perception* of bodily changes, not a separate cognitive category. Antonio Damasio's somatic-marker hypothesis, building on patients with damaged ventromedial prefrontal cortex, showed that without emotion, rational decision-making collapses — patients could deliberate forever but never choose. Affect is not the opposite of reason; it is the engine that makes reasoning terminate. Lisa Feldman Barrett's constructed emotion theory pushes further: emotions are predictions the brain makes about its own interoceptive future. AI today has no body, no homeostasis, no interoception, no felt urgency — and therefore, arguably, no genuine motivation.",
        zh: "1884 年威廉·詹姆斯主张：情绪是身体变化的*知觉*，而非独立的认知类别。安东尼奥·达马西奥根据腹内侧前额叶受损的病人，提出“躯体标记假说”：缺失情绪后，理性决策崩溃——病人可永远审议却永远无法做出选择。情感并非理性的对立面；它是让推理终止的引擎。Lisa Feldman Barrett 的构建情绪理论走得更远：情绪是大脑对自身内感受未来的预测。今日 AI 没有身体、没有稳态、没有内感受、没有“急切”——因此，可争辩地，也没有真正的动机。",
      },
      mechanism: {
        en: "Reward signals in RL are sometimes called proto-emotion, but a scalar reward is to feeling what a postage stamp is to a postal system. Genuine emotion appears to be the brain's continuous, multidimensional, embodied, predictive model of the organism's own future — a control system whose currency is survival. No current AI architecture has anything like this. What we have are crude proxies: reward signals, loss functions, KL penalties. They steer behaviour but they do not constitute motivation.",
        zh: "RL 中的奖励信号有时被称作“原情绪”，但标量奖励之于“感受”，犹如一张邮票之于一整套邮政系统。真正的情绪似乎是大脑对生命体自身未来的连续、多维、具身、预测性的模型——一个以生存为通货的控制系统。当前没有任何 AI 架构具备类似之物。我们拥有的，是粗糙的替代品：奖励信号、损失函数、KL 惩罚。它们驾驭行为，但不构成动机。",
      },
      applications: {
        en: "If solved: machines with their own goals, machines that can negotiate with humans as peers rather than as instruments, machines whose well-being deserves moral weight. The application space includes companionship, eldercare, education, therapy, and — most charged — partnership in scientific discovery. Without emotion, AI is a calculator; with it, AI is something we have not yet invented a word for.",
        zh: "若被攻克：拥有自身目标的机器；能以同侪、而非工具身份与人类协商的机器；其福祉值得道德考量的机器。应用空间包括陪伴、养老、教育、治疗——以及最具张力的——作为科学发现伙伴的角色。无情绪的 AI 是一台计算器；有情绪的 AI，是一种我们尚未发明出词来命名的存在。",
      },
      future: {
        en: "Embodied AI (humanoids, surgical robots, autonomous vehicles) will be the first systems forced to grapple with proxy-emotional states — fatigue, urgency, risk-aversion. Whether these proxies cross some phenomenal threshold into genuine feeling is the deepest open question in AI, and possibly in philosophy.",
        zh: "具身 AI（人形机器人、手术机器人、自动驾驶车）将是首批被迫处理代理情绪状态——疲劳、紧迫、风险厌恶——的系统。这些代理是否会跨越某个现象学阈值、进入“真感受”，是 AI 中——也或许是哲学中——最深的开放问题。",
      },
    },
  },
];

// ============================================================
// Static UI strings
// ============================================================

export const STRINGS = {
  brand: { en: "The Imitation Atlas", zh: "模仿图谱" },
  hero: {
    eyebrow: { en: "A bilingual map of how AI mimics nature & mind", zh: "AI 如何复刻自然与心智的双语图谱" },
    title_a: { en: "What does", zh: "人工智能" },
    title_b: { en: "AI imitate", zh: "在模仿" },
    title_c: { en: "?", zh: "什么？" },
    sub: {
      en: "Every paradigm in artificial intelligence is borrowed — from mathematics, from physics, from biology, from the brain, from the deepest habits of human thought. This is the map.",
      zh: "人工智能的每一种范式都是借来的——借自数学、物理、生物、大脑，借自人类思维最深处的习惯。这是那张图。",
    },
    paradigms: { en: "11 Paradigms", zh: "11 个范式" },
    domains: { en: "5 Domains", zh: "5 大领域" },
    centuries: { en: "Three Centuries", zh: "三个世纪" },
    open_questions: { en: "2 Open Questions", zh: "2 个悬题" },
  },
  cta: {
    explore: { en: "Explore the Atlas", zh: "进入图谱" },
    skip_intro: { en: "Skip intro", zh: "跳过引言" },
  },
  intro: {
    eyebrow: { en: "The thesis", zh: "命题" },
    h2: {
      en: "Intelligence has only ever copied itself.",
      zh: "智能从来都只在自我复制。",
    },
    p1: {
      en: "Every breakthrough in artificial intelligence has been an act of imitation. Neural networks copy neurons. Diffusion models copy entropy. Genetic algorithms copy evolution. Transformers copy analogy. Reinforcement learning copies trial and reward. Bayesian inference copies belief update. Even pre-training copies the way Locke and Hume thought humans learn — as a blank slate written upon by experience.",
      zh: "人工智能的每一项突破都是一次模仿行为。神经网络模仿神经元。扩散模型模仿熵增。遗传算法模仿演化。Transformer 模仿类比。强化学习模仿试错与奖励。贝叶斯推断模仿信念更新。连预训练都在模仿洛克与休谟所设想的人类学习方式——一块被经验书写的白板。",
    },
    p2: {
      en: "The deep claim of this atlas is this: AI is not a single technology. It is a parliament of borrowed paradigms, each with its own ancestor in nature or in human thought. To understand AI is to understand what each paradigm imitates, how it imitates it, and — crucially — what is still missing.",
      zh: "本图谱的深层主张是：AI 不是一种单一技术，而是一场由借来的范式构成的议会，每一种范式都在自然或人类思想中拥有自己的祖先。理解 AI，就是理解每一种范式*在模仿什么*、*如何模仿*——以及最关键的——*还缺什么*。",
    },
    p3: {
      en: "Two ancient capacities of the human mind — Einsteinian imagination and felt emotion — have no artificial analogue. They are the atlas's terra incognita. Everything else, we have already built.",
      zh: "人类心智的两种古老能力——爱因斯坦式的想象与被感受到的情绪——尚无人工对应物。它们是本图谱的未知之地。其余的一切，我们已经造出来了。",
    },
  },
  atlas: {
    eyebrow: { en: "The Atlas", zh: "图谱" },
    h2: { en: "Eleven paradigms. Two open questions.", zh: "十一种范式。两个悬题。" },
    p: {
      en: "Each cell below is a self-contained chapter — historical, mechanical, applied, speculative. Click to descend.",
      zh: "下方每一格都是一个独立的章节——历史、机制、应用、推测。点击下潜。",
    },
  },
  sec: {
    history: { en: "History", zh: "历史" },
    mechanism: { en: "Mechanism", zh: "机制" },
    applications: { en: "Applications", zh: "应用" },
    future: { en: "Future", zh: "未来" },
    domain: { en: "Domain", zh: "领域" },
    mimics: { en: "Mimics", zh: "模仿对象" },
    method: { en: "Method", zh: "实现方法" },
    era: { en: "Era", zh: "纪元" },
    status: { en: "Status", zh: "状态" },
  },
  status: {
    mature: { en: "Mature", zh: "成熟" },
    active: { en: "Active research", zh: "前沿研究" },
    frontier: { en: "Frontier", zh: "前沿" },
    open: { en: "Open question", zh: "悬而未决" },
  },
  missing: {
    eyebrow: { en: "Terra incognita", zh: "未知之地" },
    h2: { en: "What AI cannot yet imitate.", zh: "AI 尚不能模仿的事物。" },
    p: {
      en: "Two capacities of the human mind remain without a computational analogue: the bold visualised imagination that produced relativity, quantum mechanics, and natural selection; and the felt emotion that gives any thought a reason to terminate in action. Without imagination, AI cannot truly invent. Without emotion, AI cannot truly want.",
      zh: "人类心智的两种能力，仍没有计算上的对应物：那种产出相对论、量子力学与自然选择的、大胆而视觉化的想象；以及那种让任何思想都有理由收束为行动的、被感受到的情绪。无想象，AI 不能真正发明。无情绪，AI 不能真正欲求。",
    },
  },
  timeline: {
    eyebrow: { en: "Timeline", zh: "纪年" },
    h2: { en: "Three centuries of borrowed intelligence.", zh: "三个世纪的借来智能。" },
  },
  future: {
    eyebrow: { en: "Where this is going", zh: "去向" },
    h2: { en: "The next imitations.", zh: "下一波模仿。" },
  },
  applications: {
    eyebrow: { en: "Practical leverage", zh: "实用杠杆" },
    h2: { en: "Where each paradigm lives in production.", zh: "每一种范式在生产中的栖息地。" },
  },
  footer: {
    tagline: {
      en: "A map of how intelligence copies itself, drawn for the next decade.",
      zh: "一张为未来十年绘制的、关于“智能如何复制自身”的地图。",
    },
    by: { en: "Part of the Psyverse", zh: "属于 Psyverse" },
    explore: { en: "Explore", zh: "探索" },
    portfolio: { en: "Portfolio", zh: "作品集" },
    atlas_grid: { en: "Atlas grid", zh: "图谱网格" },
    other: { en: "Other atlases", zh: "其它图谱" },
    rights: { en: "All concepts are free. The arrangement is © Gewenbo 2026.", zh: "概念皆自由。编排为 © Gewenbo 2026。" },
  },
};

// ============================================================
// Timeline events
// ============================================================
export const TIMELINE = [
  { year: "1763", title: { en: "Bayes' theorem published posthumously", zh: "贝叶斯定理身后发表" }, desc: { en: "Thomas Bayes's essay on probability is read to the Royal Society, two years after his death.", zh: "贝叶斯关于概率的论文在他逝世两年后由皇家学会宣读。" } },
  { year: "1859", title: { en: "Origin of Species", zh: "《物种起源》" }, desc: { en: "Darwin formalises evolution by natural selection — the only known process that produces design without a designer.", zh: "达尔文将自然选择进化论形式化——宇宙中唯一已知能无须设计者而产生设计的过程。" } },
  { year: "1898", title: { en: "Thorndike's puzzle boxes", zh: "桑代克的迷箱" }, desc: { en: "Cats learn by trial and reward. The law of effect is born.", zh: "猫通过试错与奖励学习。“效果律”诞生。" } },
  { year: "1943", title: { en: "McCulloch–Pitts neuron", zh: "麦卡洛克-皮茨神经元" }, desc: { en: "The first mathematical model of a neuron. Every modern AI descends from this paper.", zh: "神经元的第一份数学模型。每一台现代 AI 都是它的后裔。" } },
  { year: "1956", title: { en: "Dartmouth Workshop", zh: "达特茅斯会议" }, desc: { en: "AI is named. McCarthy, Minsky, Newell, Simon, Shannon attend.", zh: "AI 被命名。麦卡锡、明斯基、纽厄尔、西蒙、香农与会。" } },
  { year: "1958", title: { en: "Rosenblatt's Perceptron", zh: "罗森布拉特的感知机" }, desc: { en: "The first physical neural network. The NYT prematurely announces thinking machines.", zh: "首台物理神经网络。《纽约时报》提前宣告思维机器。" } },
  { year: "1975", title: { en: "Mandelbrot names fractals", zh: "曼德博命名分形" }, desc: { en: "The geometry that nature has used for four billion years acquires a word.", zh: "自然使用了四十亿年的几何，终于有了一个名字。" } },
  { year: "1975", title: { en: "Holland's Genetic Algorithm", zh: "霍兰德的遗传算法" }, desc: { en: "Evolution becomes a search procedure on a computer.", zh: "演化在计算机上变成一种搜索程序。" } },
  { year: "1985", title: { en: "Boltzmann Machine", zh: "玻尔兹曼机" }, desc: { en: "Hinton & Sejnowski apply statistical thermodynamics to learning.", zh: "辛顿与谢诺夫斯基将统计热力学应用于学习。" } },
  { year: "1986", title: { en: "Backpropagation popularised", zh: "反向传播流行" }, desc: { en: "Rumelhart, Hinton, Williams give deep networks a way to learn.", zh: "Rumelhart、辛顿、Williams 让深层网络拥有了学习方法。" } },
  { year: "1997", title: { en: "Deep Blue defeats Kasparov", zh: "深蓝击败卡斯帕罗夫" }, desc: { en: "Symbolic search beats a world chess champion.", zh: "符号搜索击败国际象棋世界冠军。" } },
  { year: "2012", title: { en: "AlexNet wins ImageNet", zh: "AlexNet 赢下 ImageNet" }, desc: { en: "Deep learning ends the alternatives. The modern era begins.", zh: "深度学习终结所有替代路径。现代纪元开始。" } },
  { year: "2014", title: { en: "GANs", zh: "GAN 诞生" }, desc: { en: "Goodfellow's generator-vs-discriminator. The first photoreal fakes.", zh: "Goodfellow 的生成器-判别器。第一批照片级伪造。" } },
  { year: "2015", title: { en: "Diffusion models proposed", zh: "扩散模型提出" }, desc: { en: "Sohl-Dickstein et al. show how to learn to reverse noise.", zh: "Sohl-Dickstein 等人证明了如何学会逆转噪声。" } },
  { year: "2016", title: { en: "AlphaGo beats Lee Sedol", zh: "AlphaGo 击败李世石" }, desc: { en: "Reinforcement learning + tree search defeat a 9-dan Go champion.", zh: "强化学习 + 树搜索击败九段围棋冠军。" } },
  { year: "2017", title: { en: "Attention is All You Need", zh: "《Attention Is All You Need》" }, desc: { en: "Transformers replace recurrence. Every modern LLM is downstream of this paper.", zh: "Transformer 替换了循环。每一台现代 LLM 都源于这篇论文。" } },
  { year: "2020", title: { en: "GPT-3 + DDPM", zh: "GPT-3 与 DDPM" }, desc: { en: "Scaling laws hold. Diffusion becomes practical. The generative explosion begins.", zh: "扩展定律成立。扩散变得实用。生成式爆炸开启。" } },
  { year: "2022", title: { en: "ChatGPT", zh: "ChatGPT 发布" }, desc: { en: "RLHF turns a raw language model into a useful interlocutor. AI enters every home.", zh: "RLHF 把裸语言模型变成了有用的对话者。AI 进入每个家庭。" } },
  { year: "2023", title: { en: "GPT-4 + AlphaFold 2 ubiquity", zh: "GPT-4 与 AlphaFold 2 普及" }, desc: { en: "Multimodal reasoning at near-human level on broad benchmarks. Biology enters the AI age.", zh: "多模态推理在广泛基准上接近人类水平。生物学进入 AI 纪元。" } },
  { year: "2024", title: { en: "Fractal Generative Models · AlphaProof IMO silver", zh: "分形生成模型 · AlphaProof IMO 银牌" }, desc: { en: "MIT shows recursion can replace depth. DeepMind shows symbolic reasoning at olympiad level.", zh: "MIT 证明递归可以替代深度。DeepMind 证明符号推理已达奥赛级别。" } },
  { year: "2025", title: { en: "Reasoning models · o1, R1, Grok-4", zh: "推理模型 · o1、R1、Grok-4" }, desc: { en: "Reinforcement learning is applied to reasoning itself. Models think before they speak.", zh: "强化学习被应用于推理本身。模型先思考，后开口。" } },
  { year: "2026", title: { en: "The Imitation Atlas is drawn", zh: "《模仿图谱》成图" }, desc: { en: "Eleven paradigms inventoried. Two open questions named honestly.", zh: "十一种范式盘点完毕。两个悬题被诚实命名。" } },
];

export const FUTURE_NOTES = [
  {
    title: { en: "Recursive architectures", zh: "递归架构" },
    body: { en: "Fractal-style generators may displace fixed-depth transformers, addressing arbitrarily high resolution and arbitrarily long context with constant parameter budgets.", zh: "分形式生成器可能取代固定深度的 Transformer，以恒定参数预算处理任意高分辨率与任意长上下文。" },
  },
  {
    title: { en: "Diffusion language models", zh: "扩散式语言模型" },
    body: { en: "Mercury, LLaDA, Inception challenge the autoregressive monopoly. Generating an entire response in a single denoising pass may be the next ChatGPT moment.", zh: "Mercury、LLaDA、Inception 挑战自回归垄断。在单次去噪中生成整段响应，或许就是下一个 ChatGPT 时刻。" },
  },
  {
    title: { en: "Open-ended evolution", zh: "开放式演化" },
    body: { en: "Populations of agents that keep inventing new niches — POET, OMNI-EPIC, AlphaEvolve — may escape the data ceiling of internet-scale pretraining.", zh: "永不收敛、不断创生新生态位的智能体群——POET、OMNI-EPIC、AlphaEvolve——或许将突破互联网级预训练的数据天花板。" },
  },
  {
    title: { en: "Test-time RL", zh: "推理时强化" },
    body: { en: "Models that reinforce-learn on the spot, against their own verifier, may compress years of training into seconds of inference.", zh: "在测试时即时强化、与自身验证器对抗的模型，或将把数年训练压缩进数秒推理。" },
  },
  {
    title: { en: "Neuro-symbolic synthesis", zh: "神经-符号合成" },
    body: { en: "LLM proposes, theorem prover disposes. Lean + GPT-class models will, within a decade, prove every Millennium Prize problem worth proving.", zh: "LLM 提议，定理证明器裁决。Lean + GPT 级模型，会在十年内证完每一道值得证的千禧难题。" },
  },
  {
    title: { en: "World models", zh: "世界模型" },
    body: { en: "Sora, Veo 3, Genie 3 are early. A trillion-parameter physical-world simulator, queryable by agents, is the platform of the late 2020s.", zh: "Sora、Veo 3、Genie 3 还是早期。一个万亿参数、可被智能体查询的物理世界模拟器，将是 2020 年代末的平台。" },
  },
  {
    title: { en: "Embodied homeostasis", zh: "具身稳态" },
    body: { en: "Humanoids, surgical robots, and autonomous vehicles will be the first systems forced to grapple with felt-state proxies. Whether these proxies cross into genuine emotion is the deepest open question.", zh: "人形机器人、手术机器人、自动驾驶车将是首批被迫处理“感受状态代理”的系统。这些代理是否跨入真情绪，是最深的悬题。" },
  },
  {
    title: { en: "Imagination as architecture", zh: "想象力作为架构" },
    body: { en: "If imagination is causal intervention on a learned world model, then the missing ingredient may be a do-operator over latent variables — the synthesis Pearl spent his career arguing for.", zh: "若想象是对学得世界模型的因果干预，那么缺失的成分可能是潜变量上的“do 算子”——这正是 Pearl 一生为之辩护的合成。" },
  },
];

export const APPLICATIONS = [
  { sector: { en: "Medicine", zh: "医学" }, items: [
    { en: "AlphaFold 3 (diffusion + transformer) — universal biomolecular structure", zh: "AlphaFold 3（扩散+Transformer）——通用生物分子结构" },
    { en: "Radiology diagnosis (CNN + ViT) — at-or-above radiologist accuracy in mammography, chest X-ray", zh: "放射诊断（CNN+ViT）——乳腺、胸片达放射科医师及以上准确度" },
    { en: "Drug discovery (RL + Bayesian) — Insilico, EvolutionaryScale, Iambic", zh: "药物发现（RL+贝叶斯）——Insilico、EvolutionaryScale、Iambic" },
  ]},
  { sector: { en: "Science", zh: "科学" }, items: [
    { en: "GraphCast (transformer) — outperforms physics weather forecasts", zh: "GraphCast（Transformer）——优于物理天气模式" },
    { en: "AlphaProof (RL + symbolic) — IMO silver 2024, gold-track 2025", zh: "AlphaProof（RL+符号）——2024 IMO 银牌，2025 金线" },
    { en: "FunSearch (LLM + evolution) — first new cap-set bound in 9 years", zh: "FunSearch（LLM+演化）——九年来 cap-set 上界首次刷新" },
  ]},
  { sector: { en: "Code", zh: "代码" }, items: [
    { en: "Claude Code, Cursor, Copilot, Windsurf — empiricist pretraining + RL", zh: "Claude Code、Cursor、Copilot、Windsurf——经验主义预训练 + RL" },
    { en: "AlphaCode 2 — competitive programming above 85th percentile", zh: "AlphaCode 2——竞赛编程超越 85% 选手" },
  ]},
  { sector: { en: "Creative", zh: "创意" }, items: [
    { en: "Midjourney v7, Flux 1.1, DALL·E 3 — diffusion", zh: "Midjourney v7、Flux 1.1、DALL·E 3——扩散" },
    { en: "Sora 2, Veo 3, Kling 2.0 — diffusion + transformer over video", zh: "Sora 2、Veo 3、Kling 2.0——视频上的扩散 + Transformer" },
    { en: "Suno, Udio, ElevenLabs — audio diffusion + flow matching", zh: "Suno、Udio、ElevenLabs——音频扩散 + 流匹配" },
  ]},
  { sector: { en: "Robotics", zh: "机器人" }, items: [
    { en: "Tesla Optimus, Figure 02, Unitree G1 — pretraining + RL + world models", zh: "特斯拉 Optimus、Figure 02、宇树 G1——预训练 + RL + 世界模型" },
    { en: "Waymo, Tesla FSD, Pony — Bayesian sensor fusion + neural perception", zh: "Waymo、Tesla FSD、小马智行——贝叶斯传感器融合 + 神经感知" },
  ]},
  { sector: { en: "Industry", zh: "工业" }, items: [
    { en: "Datacentre cooling (RL) — Google saved 40% on cooling energy", zh: "数据中心冷却（RL）——Google 节约 40% 冷却能耗" },
    { en: "Chip floorplanning (RL) — Google's TPU v5 was RL-laid-out", zh: "芯片布局（RL）——Google TPU v5 由 RL 布局" },
    { en: "Tokamak plasma control (RL) — DeepMind controls fusion reactors", zh: "托卡马克等离子控制（RL）——DeepMind 控制聚变反应堆" },
  ]},
];
