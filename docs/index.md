---
template: home.html
statistics: false

# ── 基本信息 ─────────────────────────────────
name:   Yihang Chen
email:  shiqingchuan888@gmail.com
github: sqc-cyh
scholar: https://scholar.google.com/citations?hl=zh-CN&user=60Q-Oh8AAAAJ

# ── 个人简介（每条是一个段落，支持 HTML 标签）──
bio:
  - 'I am a first-year Ph.D. student at the Hong Kong University of Science and Technology (HKUST),
    advised by <a href="https://justimyhxu.github.io/" target="_blank" rel="noopener">Prof. Yinghao Xu</a>.
    I received my B.Eng. degree in Software Engineering from Zhejiang University (ZJU).'
  - 'Previously, I gained research experience at the State Key Lab of CAD&amp;CG
    with <a href="http://www.cad.zju.edu.cn/home/zhpcui/" target="_blank" rel="noopener">Prof. Zhaopeng Cui</a>
    and at the International Design Institute (IDI)
    with <a href="https://person.zju.edu.cn/sly" target="_blank" rel="noopener">Prof. Lingyun Sun</a>.'

# ── 新闻动态（最新消息在前）──────────────────
news:
  - date: "2026-11"
    text: 'We released the base model and <a href="https://github.com/Robbyant/lingbot-map-v2" target="_blank" rel="noopener">inference code</a> for <a href="https://technology.robbyant.com/lingbot-map-v2" target="_blank" rel="noopener">LingBot-Map 2.0</a>.'
  - date: "2026-09"
    text: '<a href="https://robbyant-research.github.io/PosePlaner/" target="_blank" rel="noopener">PosePlaner</a> was accepted to NeurIPS 2026.'
  - date: "2026-09"
    text: 'I started my Ph.D. at HKUST under the supervision of <a href="https://justimyhxu.github.io/" target="_blank" rel="noopener">Prof. Yinghao Xu</a>.'
  - date: "2026-06"
    text: 'I graduated from Zhejiang University and was named an Outstanding Graduate of Zhejiang Province.'
  - date: "2026-06"
    text: '<a href="https://technology.robbyant.com/lingbot-map" target="_blank" rel="noopener">LingBot-Map</a> (Best Paper Candidate) and <a href="https://zju3dv.github.io/MeGAS/" target="_blank" rel="noopener">MeGAS</a> were accepted to ECCV 2026.'

# ── 论文成果（顺序即展示顺序）─────────────────
publications:
  - title: "LingBot-Map 2.0: Reconsolidatable Streaming 3D Reconstruction"
    venue: "Technical report, 2026"
    authors: >-
      <strong>Yihang Chen</strong>, Lin-Zhuo Chen, Jian Gao, Jiacheng Dong, Yao Yao,
      Nan Xue, Xing Zhu, Yujun Shen, Yinghao Xu
    image: https://raw.githubusercontent.com/Robbyant/lingbot-map-v2/main/assets/demo-preview.jpg
    image_alt: LingBot-Map 2.0 streaming 3D reconstruction and camera trajectory
    video_url: https://github.com/user-attachments/assets/57b41dfa-0281-4b09-8b57-e2cddf8cb659
    paper_url: https://arxiv.org/abs/2611.36099
    website_url: https://technology.robbyant.com/lingbot-map-v2
    code_url: https://github.com/Robbyant/lingbot-map-v2
    stars: 838

  - title: "Map2SLAM: From Streaming Map Prediction to Real-Time SLAM"
    venue: "arXiv preprint arXiv:2611.11169"
    authors: >-
      Jian Gao, Lin-Zhuo Chen, <strong>Yihang Chen</strong>, Jiagang Chen, Jiacheng Dong,
      Xun Cao, Nan Xue, Yinghao Xu, Yao Yao
    image: images/map2slam-kitti.jpg
    image_alt: Map2SLAM reconstruction and camera trajectory on KITTI sequence 00
    paper_url: https://arxiv.org/abs/2611.11169
    website_url: https://robbyant-research.github.io/Map2SLAM/
    code_url: https://github.com/robbyant-research/Map2SLAM
    stars: 76
    video_url: videos/map2slam-kitti.mp4

  - title: "PosePlaner: Denoising Any Feed-Forward Pose Predictor from Pairwise Planar Geometry"
    venue: "NeurIPS 2026"
    authors: >-
      <strong>Yihang Chen</strong>, Bin Tan, Yujun Shen, Yinghao Xu, Nan Xue
    image: https://robbyant-research.github.io/PosePlaner/assets/teaser.webp
    image_alt: PosePlaner refines initial camera poses using cross-view planar correspondences
    image_style: figure
    paper_url: https://arxiv.org/abs/2610.34845
    website_url: https://robbyant-research.github.io/PosePlaner/
    code_url: https://github.com/robbyant-research/PosePlaner
    stars: 6

  - title: "LingBot-Map: Geometric Context Transformer for Streaming 3D Reconstruction"
    venue: "ECCV 2026"
    distinction: "Best Paper Candidate"
    authors: >-
      Lin-Zhuo Chen, Jian Gao, Shangzhan Zhang, <strong>Yihang Chen</strong>, Ka Leong Cheng,
      Yipengjing Sun, Liangxiao Hu, Nan Xue, Xing Zhu, Yujun Shen, Yao Yao, Yinghao Xu
    image: https://raw.githubusercontent.com/Robbyant/lingbot-map/main/assets/teaser.webp
    image_alt: LingBot-Map streaming reconstruction demo
    paper_url: https://arxiv.org/abs/2604.14141
    website_url: https://technology.robbyant.com/lingbot-map
    code_url: https://github.com/Robbyant/lingbot-map
    stars: 19731
    video_url: https://gw.alipayobjects.com/v/huamei_vaouhm/afts/video/rhbsRJeVl1UAAAAAhIAAAAgAfoeUAQBr

  - title: "MeGAS: Thermomechanical Dynamic Gaussian Splatting for Thermophysical Scene Editing"
    venue: "ECCV 2026"
    authors: >-
      Zesong Yang, Yuanhang Lei, Liyuan Cui, <strong>Yihang Chen</strong>, Jiaer Huang,
      Boming Zhao, Peter Yichen Chen, Hujun Bao, Zhaopeng Cui
    image: https://zju3dv.github.io/MeGAS/sources/images/teaser.png
    image_alt: MeGAS thermophysical scene editing demo
    paper_url: https://arxiv.org/abs/2606.23455
    website_url: https://zju3dv.github.io/MeGAS/
    code_url: https://github.com/zju3dv/MeGAS
    stars: 22
    video_url: https://zju3dv.github.io/MeGAS/sources/videos/teaser.mp4

  - title: "Advancing Open-source World Models"
    venue: "arXiv preprint arXiv:2601.20540"
    authors: >-
      Robbyant Team, Zelin Gao, Qiuyu Wang, Yanhong Zeng, Jiapeng Zhu, Ka Leong Cheng,
      Yixuan Li, Hanlin Wang, Yinghao Xu, Shuailei Ma, <strong>Yihang Chen</strong>, Jie Liu,
      Yansong Cheng, Yao Yao, Jiayi Zhu, Yihao Meng, Kecheng Zheng, Qingyan Bai,
      Jingye Chen, Zehong Shen, Yue Yu, Xing Zhu, Yujun Shen, Hao Ouyang
    image: https://raw.githubusercontent.com/Robbyant/lingbot-world/main/assets/teaser.png
    image_alt: LingBot-World demo preview
    paper_url: https://arxiv.org/abs/2601.20540
    website_url: https://technology.robbyant.com/lingbot-world
    code_url: https://github.com/Robbyant/lingbot-world
    stars: 4618
    video_url: https://gw.alipayobjects.com/v/huamei_u94ywh/afts/video/8BJMTq46GEMAAAAAggAAAAgAfoeUAQBr

# ── 经历（顺序即展示顺序）────────────────────
experience:
  - org:    Ant Group
    role:   Research Intern
    mentor:     Dr. Nan Xue
    mentor_url: https://xuenan.net/
    period: "Sep 2025 – Jul 2026"
    logo:   images/ant-group.svg
    badge:  [ANT]
    color:  ant

# ── 荣誉奖项 ──────────────────────────────────
honors:
  - title: Outstanding Graduate of Zhejiang Province
    year: "2026"
  - title: Top 10 Students in Computer Science Department, Zhejiang University
    year: "2025"
  - title: National Scholarship
    year: "2025"
  - title: National Scholarship
    year: "2023"

# ── 教育经历 ──────────────────────────────────
education:
  - org:    Hong Kong University of Science and Technology
    degree: "Ph.D. in Computer Science & Engineering"
    advisor: Prof. Yinghao Xu
    advisor_url: https://justimyhxu.github.io/
    period: "2026 – Present"
    logo:   images/hkust2.png
    badge:  [HK, UST]
    color:  hkust

  - org:    Zhejiang University
    degree: B.Eng. in Software Engineering
    period: "2022 – 2026"
    logo:   images/zju1.png
    badge:  [ZJU]
    color:  zju
---
