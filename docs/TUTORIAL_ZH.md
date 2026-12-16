# MSIM 1.1.2 使用教程（中文）

这份教程对应 **MSIM 1.1.2**。本版本的根目录 `index.html` 已经把 CSS、成就、Quest、BSIM 校园目录和界面模块全部打包在 HTML 内，正常情况下只需要打开这一个文件即可，不再依赖旁边的 `src/` 文件夹来显示大学下拉框。

## 1. 下载和打开

### 方法 A：直接打开独立版（最简单）

1. 下载完整工程 ZIP 并解压。
2. 进入解压后的 `msim-living-campus` 文件夹。
3. 双击根目录的 `index.html`。
4. 推荐使用最新版 Chrome、Edge 或 Firefox。
5. 页面顶部应显示 `MSIM 1.1.2`；大学选择框下方应显示“已成功加载 BSIM 的全部16所校园”。

> 请打开 ZIP 解压后根目录的 `index.html`，不要只复制旧版本的 HTML 文件。0.5.1 的根目录 HTML 是独立打包版。

### 方法 B：通过本地服务器打开（推荐用于长期游玩和开发）

**macOS / Linux**

```bash
cd /path/to/msim-living-campus
python3 -m http.server 4173
```

然后在浏览器打开：`http://localhost:4173/`

**Windows PowerShell**

```powershell
cd C:\path\to\msim-living-campus
py -m http.server 4173
```

然后在浏览器打开：`http://localhost:4173/`

运行服务器的终端窗口需要保持打开。停止时按 `Ctrl + C`。

## 2. 选择 BSIM 校园

MSIM 完整继承 BSIM 1.6.0 的16所可玩虚构校园。BSIM 的初始 `Campus30.schools` 数组包含9所，后续 `Campus30.schools.push()` 又追加7所；本版本已全部纳入。

1. Metropolitan Research University
2. Lakeside School of Business
3. Regional Research University
4. Northbridge Institute of Technology
5. Cedar Behavioral Science University
6. Capital Policy & Economics University
7. Harbor Graduate School of Management
8. Prairie Comprehensive University
9. Summit Interdisciplinary University
10. Redwood University
11. Crown School of Economics
12. Riverbend Agricultural & Policy University
13. Atlantic International Business School
14. Granite Analytics University
15. Willow College of Management
16. Meridian University

BSIM 的92个真实大学名称属于模拟教职招聘市场，不是可玩校园，不会混入 MSIM 入学选择。

选择大学后：

- 页面会显示研究资源、行业网络、学费指数和月生活成本。
- 硕士项目下拉框会自动筛选该校配置支持的项目。
- 切换大学时，如果当前项目在新校园不可用，系统会选择该校园的第一个可用项目。
- 目前默认选中 Northbridge Institute of Technology，适合测试 MFE、MEng、数量和计算方向。

如果看到大学下拉框为空，先看下方的校园状态提示。0.5.1 会明确显示加载成功或失败，不再静默留空。排查方法见本文第11节。

## 3. 创建角色

入学前设置包括：

- 姓名与头像：可以随机生成头像，也可以单独重抽发型、服装或配饰。
- 大学：从16所 BSIM 校园中选择。
- 硕士项目：项目列表随大学变化。
- 学制：以该项目提供的选项为准。
- 本科背景与 GPA：影响初始技能和申请准备度。
- 主要目标：可以选择 Finance Predoc、Economics Predoc、直接 PhD、行业、咨询、科技、政策、创业或自由探索。
- 学费资助：奖学金比例会影响实际学费负担。

点击 **Start Journey** 开始游戏。

## 4. 理解每月回合

游戏按月推进。每个月先查看 Overview：

- 当前月份和剩余学制；
- 可用 AP；
- GPA、压力、精力和资金；
- 课程截止日期、研究任务和招聘进展；
- 本月可采取的行动。

行动点用于额外投入，例如复习、阅读论文、参加 Seminar、联系教授、准备申请和社交。RA / TA 合同中的固定工作会自动推进，不应重复消耗 AP。

每月结束时点击 **End Month**。系统会结算课程、岗位、收入、压力、研究进度和 Quest / Achievement 证据。

## 5. 选课与毕业要求

进入 Academic Center：

1. 查看项目要求和 Degree Audit。
2. 打开 Course Catalog 查看可选课程、学分、难度、工作量和先修要求。
3. 注册当前学期开放且满足先修条件的课程。
4. 在 Academic Progress 查看成绩、学分和 GPA。
5. 如果必修课未达到项目要求，查看重修或 Academic Recovery 选项。

注意：当前版本是机制原型。完整的多 Section 时间表、教室冲突、Waitlist、复杂 Add/Drop 仍在后续开发中。不要把原型中的虚构课程和学分当成现实学校的正式培养方案。

## 6. 寻找 RA、TA 和研究机会

进入 Research Hub：

- 浏览教授和研究方向。
- 阅读教授论文，提升研究熟悉度。
- 参加 Research Seminar，建立初步联系。
- 通过主动联系教授，探索未公开机会。
- 使用 Research Search 发现 RA 岗位。
- 根据职位要求准备课程、技能、Writing Sample 或 Coding Sample。

获得 RA / TA / Grader Offer 后，在申请记录中接受岗位。岗位会形成固定工作时间、薪资和经历记录。

Independent Study 可以作为主动创造研究机会的路径。完成研究任务后，相关证据会进入 Academic Portfolio。

## 7. Predoc、PhD 与行业申请

进入 Pathways / Applications：

- 先检查硬性资格，例如课程、技能、研究经历和推荐人。
- 再准备 CV、Writing Sample、Research Proposal、Coding Sample 等材料。
- 可以同时考虑 Predoc、PhD 和行业岗位。
- MFE、MEng、MiM 等专业不会被学位名称锁定；系统根据桥接课程、技能和研究证据判断跨领域匹配。

Predoc 是毕业后的全职研究岗位，不是普通硕士兼职；PhD 是独立的博士教育阶段。两者都不是所有学生必须走的路线。

## 8. Campus & Cohort：同学、校友与校园生活

进入左侧 **Campus & Cohort** 页面。每局会根据你的大学、项目和随机种子生成12位同学、4位校友，以及该校园可加入的社团和动态活动。

### 同学 / Cohort
- **Coffee Chat**：建立熟悉度、信任和友谊。
- **Offer Help**：帮助同学，增加信任。
- **Study Group**：选择一门正在修读的课程，与同学组成学习小组；会推进课程掌握度和合作关系。
- **Collaborate**：投入2 AP推进合作项目；完成后会生成一项 Academic Portfolio 成果。
- 同学会有自己的目标和状态，例如获得 RA、实习或面试机会。每月推进时，校园 Feed 会更新近况。

### 社团 / Clubs
- 每位玩家最多同时加入两个社团。
- 加入社团消耗1 AP；每个社团每月最多参加一次活动。
- 累计参加三次活动后，可以竞选社团干部。
- 不同学校和专业能接触到的社团会有所不同。

### 校园活动 / Events
- 活动由校园环境和月份动态生成，例如 Welcome Mixer、Research Showcase、Alumni Night、Study Jam 和 Career Fair。
- 参加活动消耗1 AP，会影响人脉、研究准备、领导力、压力，并与活动参与者建立联系。

### 校友 / Alumni
- 通过 Coffee Chat 了解行业和研究职业。
- 熟悉度至少18、信任至少8后，可以请求一次职业引荐。
- 引荐会记录在经历证据中，并在匹配的行业申请中提供有限的申请加成；每条引荐只能使用一次。

### 关系与成就
- 关系分为 Familiarity、Trust、Friendship、Collaboration 等维度，不是单一好感度。
- 社交、社团和活动会消耗 AP，因此需要与课程、RA、TA 和求职安排平衡。
- 新增校园类 Quest、Achievement 和 Campus Connector 长期挑战。

## 9. Quest Board



- 每局最多同时进行3个 Quest。
- 可以按类别筛选或随机抽取。
- Quest 通过真实行动和存档证据推进。
- Campaign 是多阶段路线，允许在规则支持时通过不同方式完成。

## 10. Campus Calendar：校园月历与个人待办

左侧导航打开 **Campus Calendar**。月历按游戏学术月显示，M1 默认映射到 2027年8月；每推进一个游戏月，日历默认跟随当前游戏月；如果你手动浏览了其他月份，推进月份后仍会保留浏览位置，点击“回到当前月”即可返回。日期是游戏内的日程位置，不代表真实大学的官方日历。

### 自动生成的日程

- **Academic**：Course Registration、Add/Drop、Midterm、Project Checkpoint、Final、成绩发布。
- **Course**：已注册课程的作业检查、项目里程碑和期末考核提醒。
- **Research / Teaching**：Research Seminar、Research Showcase、RA/TA/Grader 月度进度检查。
- **Career**：Career Fair、Alumni Networking Evening。
- **Campus**：同学活动、社团月度活动。
- **Finance / Personal**：房租和生活费回顾、月度复盘。

自动日程是模拟器的规划提醒，不会自动扣 GPA，也不应当被当作真实学校或雇主的截止日期。

### 添加个人安排

1. 在日历下方的表单填写标题。
2. 选择“待办任务”或“个人活动 / 预约”。
3. 选择月份、日期、类别，并填写备注。
4. 点击 **Add to Calendar**。

个人待办可以提前完成，点击 Complete 会消耗1 AP；到期月结束时仍未完成，会记录为 Missed。添加新日程后，分类筛选会重置为“全部”，确保刚添加的事项立即可见。个人活动可以在安排当月标记参加，也消耗1 AP。日历会记录按时完成、错过和连续规划情况，并解锁对应成就。

### 日历成就

Campus Calendar 会追踪参加活动、研究 Seminar、创建待办、按时完成、错过待办、活跃月份和 Perfect Month。Perfect Month 要求该月至少有一项个人待办，且该月所有待办均已完成。日历数据保存在当前游戏存档中，旧存档首次打开时会自动初始化。

## 11. Achievement Hall：永久收藏与单局记录

Achievement Hall 现在区分两种成就：

- **永久成就（Account）**：整个账户只收藏一次，首次解锁时获得永久 Achievement Points。
- **单局成就（Run）**：每个周目单独记录。新开一局后可以再次完成并留下新记录，但不会重复刷永久点数。

页面支持类别筛选、搜索、按进度 / 点数 / 名称排序、隐藏成就和最近解锁记录。0.5.1 修正了两项生活成就的触发条件：新开局的初始现金和低压力不会立即解锁成就；“A Small Cushion”要求连续3个月维持至少5,000美元现金，“Steady Mind”要求主动进行至少3次休息或运动且压力保持在30或以下。旧版 v1 Achievement Hall JSON 会在导入时迁移到 v2。建议定期使用 Export Hall 备份永久收藏；游戏周目本身仍通过 Export Save 备份。

## 12. 存档与备份

- 游戏会自动保存到当前浏览器的本地存储。
- 点击页面顶部 **Export Save** 下载当前周目的 JSON 存档。
- 点击 **Import Save** 恢复此前导出的存档。
- Achievement Hall 的永久收藏可在 Achievement Hall 页面使用 **Export Hall** 单独导出 JSON；Import Hall 会合并记录并去重。

重要：`file://` 打开的文件与 `http://localhost:4173`、GitHub Pages 是不同的浏览器存储来源。切换运行方式后，如果看不到原来的自动存档，请通过 JSON 导出 / 导入迁移。清理浏览器数据也可能删除本地存档。

## 13. 发布到 GitHub Pages

项目包含 GitHub Actions 工作流。先在 GitHub 创建空仓库，再将完整工程推送到 `main`。在仓库 **Settings → Pages** 中将 Source 设为 **GitHub Actions**。

本地检查和构建：

```bash
npm test
```

`npm test` 会先运行 `npm run build`，生成自包含的根目录 `index.html`，然后执行数据、模拟、功能、集成和独立版检查。

如果只修改 `src/` 中的模块，提交前请运行 `npm run build`，确保根目录独立版同步更新。GitHub Actions 的部署任务也会重新构建后再发布。

## 14. 故障排查：BSIM 校园下拉框为空

### 看到“BSIM 校园目录未加载”

1. 确认页面版本显示 `MSIM 1.1.2`。
2. 下载并重新解压最新完整 ZIP。
3. 直接打开 ZIP 根目录的 `index.html`，不要使用之前单独下载的旧 HTML。
4. 如果仍有问题，使用第1节的本地 HTTP 服务器打开。
5. 页面状态提示应显示“已成功加载 BSIM 的全部16所校园”。

### 只有旧版 index.html，没有 src 文件夹

旧版 HTML 依赖 `src/data-institutions.js`、其他 JavaScript 模块和 `src/ui/theme.css`。只复制 HTML 会造成资源缺失。0.5.1 已将这些依赖内嵌到根目录 `index.html`，请使用新版文件。

### 大学有显示，但项目下拉框为空

- 先切换到 Northbridge Institute of Technology 或 Metropolitan Research University 检查。
- 如果某个校园没有项目，0.5.1 会显示项目配置提示，而不是悄悄展示其他学校的全部项目。
- 若所有校园都没有项目，请记录页面提示，并提供浏览器名称、版本和当前页面版本。

### 更新后仍显示旧版本

- GitHub Pages：执行硬刷新（Windows `Ctrl + F5`；macOS `Cmd + Shift + R`）。
- 本地：确认打开的是新解压目录，而不是旧文件夹。
- 不要删除存档前先清理浏览器数据；先导出 JSON。

### 报告问题时请提供

- 浏览器及版本；
- 页面顶部显示的 MSIM 版本；
- 是直接双击 HTML 还是通过 localhost / GitHub Pages 打开；
- 大学下拉框是否为空；
- 校园状态提示的完整文字；
- 如方便，提供浏览器 Console 中第一条红色错误。


## 1.0：Quest Mode 使用

Quest Board 分为进行中任务、Campaign 长线挑战、任务库和完成记录。每局最多同时进行3个 Quest。接受任务前请查看前置任务、适用专业和建议期限；建议期限到期后仍未完成，任务会归档为 Expired，不会清除其他任务进度。放弃任务会保留 Abandoned 记录。

Campaign 一次只能进行一条。每个阶段会根据真实游戏指标自动推进，部分阶段支持 all / any 条件，即可以通过不同方式完成。完成的 Campaign 会保留在本周目历史中；除非特别标注 oncePerRun，否则可以在同一周目再次挑战。

随机 Quest 只会从当前符合专业、前置条件、开放月份且未完成的任务中抽取。Quest Points 记录在本周目，不会直接提高 GPA、招聘或 PhD 录取概率。

Campus Calendar 仅用于游戏内规划，不提供外部日历文件导出。

Achievement Hall 的收藏卡片上方新增类别进度，方便查看学业、研究、教学、职业和校园等方向的永久成就完成情况。


## 1.1.0 学业记录与退课

- 左侧导航新增独立的 **Academic CV** 和 **Transcript**。CV 汇总教育经历、研究项目、学术岗位、课程和技能；Transcript 单独列出每门已结课课程、成绩、GPA points 和学分。两者均可通过 Print / Save PDF 导出。
- 学期首月仍使用 Add/Drop；进入学期中期后可以 Withdraw。中期退课会在成绩单标记 **W**，不计入 GPA 和已获学分，并根据已过去的学期进度退还部分净学费。
- 头像生成和 Campus Calendar 已从主要用户界面移除。
