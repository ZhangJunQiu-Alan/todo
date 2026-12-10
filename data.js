// 待办网页的全部内容，也是唯一数据源。字段说明和写入规则见同目录 AGENTS.md，改完运行 node check.js。
// 来源：../Todo.md（2026-11-09 全部收进来）；游戏分组来自 无限恐怖/docs/待办.md（2026-12-08 删掉旧割草玩法后同步）。
(function () {
  const DRIVE = '{drive}/Course';  // {drive} 在本机的 local.js 里解析，真实路径不进仓库
  const REPO = '/Users/zhangjunqiu/Desktop/无限恐怖';
  const DESIGN = 'https://claude.ai/artifact/9RVzroeDyBuYErDCYNThLt';

  window.TODO = {
    title: '个人 Todo',
    tzNote: '时间为新加坡时间（UTC+8）。',
    sourceFile: '/Users/zhangjunqiu/Desktop/知行合一/Background/Todo.md',
    repo: 'ZhangJunQiu-Alan/todo',  // 「提交到 GitHub」把决策开成这个仓库的 Issue
    focus: 'p-ielts',  // 仪表盘黑色块显示「离它截止还有几天」的任务 id

    groups: [
      {
        id: 'next', name: '求职与雅思', short: '主线', en: 'Job Hunt & IELTS', color: 'ink',
        note: '接下来我的主要任务是找 internship 或者是工作以及考雅思准备。（2026-12-08）',
        links: [
          { t: '岗位筛选与面试准备', f: '/Users/zhangjunqiu/Desktop/知行合一/求职/岗位筛选' },
          { t: '雅思备考档案', f: '/Users/zhangjunqiu/Desktop/雅思备考/记录/档案.md' },
        ],
        sections: [{ id: 'job', label: '求职' }, { id: 'ielts', label: '雅思' }],
      },
      {
        id: 'life', name: '个人项目与考试', short: '个人', en: 'Projects & Exam', color: 'red',
        sections: [{ id: 'life', label: '' }],
      },
      {
        id: 'game', name: '游戏 V1 · 诸界余烬', short: '游戏', en: 'Game · Embers of the Realms', color: 'yellow',
        dueNote: 'V1 截止 · 2026 年 11 月 16 日前',
        window: { to: '2026-11-16T00:00:00+08:00', label: '游戏待办 → V1（11 月 16 日前导出）' },
        note: '来自 `无限恐怖/docs/待办.md`（2026-12-10 同步）。旧的割草玩法 2026-12-08 已从代码里删掉（旧代码在 tag `legacy-survivors`），现在只剩房间制：斜俯视动作肉鸽，一局连打北欧三关、每关 15 个房间，手动瞄准，实时 3D 角色。能玩的目前只有冻石庭院一间房。**现在**：剑士人物重做，一步一验收；其他工作先停，武器验收搁置。**之后的推荐顺序**：① 验收剑士 10 把武器 → ② 用灰盒把一关 15 间跑通 → ③ 八神改成动作祝福 → ④ 宝箱和经验数值 → ⑤ 精英房和 Boss → ⑥ 再逐间铺手绘美术。做完的直接删掉，证据在 `assets/source/` 和 Git 历史里。',
        links: [
          { t: '武器、套装、词头与词缀设计稿', u: DESIGN },
          { t: '装备系统草案', f: REPO + '/docs/装备系统草案/index.html' },
          { t: '原待办.md', f: REPO + '/docs/待办.md' },
          { t: '游戏设定 · 核心规则', f: REPO + '/docs/游戏设定.md' },
          { t: '剑士 3D 试点', f: REPO + '/docs/Codex_剑士3D试点/README.md' },
        ],
        sections: [
          { id: 'g-s03', label: '03 · 核心战斗' },
          { id: 'g-s04', label: '04 · 房间推进' },
          { id: 'g-s05', label: '05 · 剧情系统' },
          { id: 'g-s06', label: '06 · 扩展北欧三关' },
          { id: 'g-s07', label: '07 · 整体打磨' },
          { id: 'g-artui', label: '美术与界面' },
          { id: 'g-decide', label: '装备系统 · 等你定的' },
          { id: 'g-code', label: '装备系统 · Claude（代码）' },
          { id: 'g-tbd', label: '待定的设计和数值' },
          { id: 'g-later', label: '以后的想法（没排期）' },
        ],
      },
    ],

    tasks: [
      // ── 求职与雅思（2026-12-08 起的主线）
      { id: 'p-job', g: 'next', s: 'job', short: '求职', code: '求职',
        title: '找 internship 或者是工作' },
      { id: 'p-job-boss', g: 'next', s: 'job', short: 'Boss/猎聘',
        title: 'Boss 直聘 / 猎聘投递' },
      { id: 'p-job-xinpoint', g: 'next', s: 'job', short: 'XIN POINT', owner: '你', flag: 'HR 12-10 来信 · 还没回', hot: true,
        title: '回复 XIN POINT 的 8 个面试前问题',
        desc: 'Agent Engineer（模具设计方向的 AI Agent）岗位，HR 说要据此安排面试。问的是：国籍、现在在哪、年龄、中英文水平、是否全日制本科、最早入职时间、模具设计 Agent 的经验、期望薪资、是否愿意长期做制造业、家里是否支持常去中国、马来西亚、墨西哥等地出差。Claude 可以先起草，你确认后再发。' },
      { id: 'p-job-linkedin', g: 'next', s: 'job', short: 'LinkedIn', owner: 'Claude', flag: '12-10 已投 31 个 · 12-11 10:00 自动续投',
        title: 'LinkedIn Easy Apply 投递',
        desc: '个人资料已按简历填好（照片、标题、简介、教育、实习、项目、奖项、技能）。每天最多投 30 个，降低账号被限制的风险。还剩 24 个，加 7 个补投。',
        links: [{ t: '投递记录', f: '/Users/zhangjunqiu/Desktop/知行合一/求职/新加坡全职/linkedin/apply-log.json' }] },
      { id: 'p-job-email', g: 'next', s: 'job', short: 'HR 邮件', owner: 'Claude', flag: '12-10 已发 14 封 · 等回复',
        title: '跟进 HR 邮件投递的回复',
        desc: 'MyCareersFuture 只对公民和 PR 开放，用不了。广告里留了 HR 邮箱的 35 个职位改成直接发邮件投递（14 封，多数是猎头公司）。',
        links: [{ t: '发送记录', f: '/Users/zhangjunqiu/Desktop/知行合一/求职/新加坡全职/邮件投递/sent-log.json' }] },
      { id: 'p-job-offsite', g: 'next', s: 'job', short: '官网投递', owner: 'Claude', flag: '等你说开始',
        title: '去公司官网投递',
        desc: 'LinkedIn 上约 456 个、JobStreet 上 77 个职位要到公司自己的网站申请，可能要在各家网站注册账号。还没筛选。' },
      { id: 'p-job-chronoai', g: 'next', s: 'job', short: 'ChronoAI', owner: '你', flag: '机器人已聊完 · 发准证时间线后等 HR',
        title: '处理ChronoAI的简历投递' },
      { id: 'p-job-stp', g: 'next', s: 'job', short: '准证注销', due: '2027-01-22T23:59:00+08:00', dueText: '最晚 2027 年 1 月 22 日', owner: '你',
        title: '在新加坡境内提交学生准证注销',
        desc: '学业 1 月 22 日完成，准证 1 月 27 日到期，ICA 要求至少提前 3 个工作日提交。人在新加坡境内注销才会拿到短期探访准证。如果此前工作准证已批，发证时处理即可。',
        links: [{ t: 'ICA 学生准证注销', u: 'https://www.ica.gov.sg/information-and-e-services/long-term-visit-and-study/student-s-pass/student\'s-pass-cancellation' }] },
      { id: 'p-ielts', g: 'next', s: 'ielts', short: '雅思', due: '2027-02-09T00:00:00+08:00', dueText: '2027 年 2 月 9 日前',
        title: '参加一次雅思考试', desc: '确定考试类别和场次，完成报名并参加考试。具体考试日期待定。', dec: ['d-ielts'] },
      { id: 'p-ielts-mock', g: 'next', s: 'ielts', short: '雅思模考', due: '2026-11-17T23:59:00+08:00', dueText: '2026 年 11 月 17 日（今天）', owner: '你',
        title: '雅思模考：一套剑桥真题（机考形式）',
        desc: '在电脑上按顺序做：听力 30 分钟 → 阅读 60 分钟 → 写作 60 分钟（Task 1 20 分钟，Task 2 40 分钟）。口语用语音 AI 模拟一轮并录音。做完把答案、标准答案和作文交给 Claude 分析。',
        links: [{ t: '备考档案', f: '/Users/zhangjunqiu/Desktop/雅思备考/记录/档案.md' }] },

      // ── 个人项目与考试
      { id: 'p-game', g: 'life', s: 'life', short: '游戏 V1', due: '2026-11-16T00:00:00+08:00', dueText: '2026 年 11 月 16 日前',
        title: '游戏 V1', desc: '定下 V1 的玩法与开发范围，完成开发、试玩检查，并导出一个可玩的版本。',
        links: [{ t: '游戏待办明细', a: '#group-game' }], dec: ['d-v1', 'd-v1date'] },
      { id: 'p-masters-ps', g: 'life', s: 'life', title: '找一下NUS,NTU,SIT,SUTD相关的硕士项目后完成PS', dueText: '日期待确认' },

      // ── 游戏：03 核心战斗（收尾）
      { id: 'g-swweapons', g: 'game', s: 'g-s03', title: '剑士 11 把武器的 3D 模型（连刀鞘）', owner: '你', flag: '① 验收搁置（2026-12-08）',
        desc: '太刀以外的 10 把已用 Blender 脚本建模，挂在右手、左腰、背后等挂点（2026-12-08 提交）。两个验收网页：每把的侧视图和穿在剑士身上的正背面；设定图和每把在 3D 里的招式方案。',
        links: [{ t: '武器 3D 验收', f: REPO + '/docs/剑士武器3D验收/index.html' }, { t: '设定图和招式方案', f: REPO + '/docs/剑士武器方案/index.html' }] },
      { id: 'g-kit', g: 'game', s: 'g-s03', title: '庭院里拿主神空间选的武器出招', owner: 'Claude',
        desc: '武器验收通过后做：去掉庭院固定太刀的设置，选哪把就拿哪把，各武器的招式按方案在 3D 里调好。' },
      { id: 'g-tripo', g: 'game', s: 'g-s03', title: 'Tripo Pro 自动续费', owner: '你', short: 'Tripo 续费',
        due: '2026-12-18T00:00:00+08:00', dueText: '2026 年 12 月 18 日前（以 Tripo 账单上的续费日为准）',
        desc: '2026-11-19 订了 Pro 3k 按月，首月 $14，之后每月 $20。教育认证批下来、或者模型下完暂时不用时，在扣费前取消续费。' },

      // ── 游戏：04 房间推进（下一步的重点）
      { id: 'g-rooms', g: 'game', s: 'g-s04', title: '房间切换和一关 15 间的编排', owner: 'Claude', flag: '② 下一步',
        desc: '先用灰盒（简单几何体，沿用庭院的镜头、碰撞和战斗）做 3–4 种房间布局，把一关从第 1 间打到第 15 间跑通，再逐间换成手绘。清房开门、进入下一间、回头路关闭；Boss 固定第 15 间，前 14 间按类型数量随机排序。' },
      { id: 'g-boons', g: 'game', s: 'g-s04', title: '八位神改写成动作祝福', owner: 'Claude', flag: '③',
        desc: '房间制手感的核心：现在神术还是旧的自动释放。改成附着在普通攻击、特殊攻击、冲刺、大招上，或不占动作的被动。Claude 出稿，你审。',
        links: [{ t: '局内成长与信仰', f: REPO + '/docs/局内成长与信仰.md' }] },
      { id: 'g-chest', g: 'game', s: 'g-s04', title: '清房宝箱掉装备', owner: '你', flag: '④',
        desc: '冻石庭院清房后已经会出一个宝箱（2026-12-08 删旧玩法时接上，从当前章节的装备池里掉，不重复掉已有的）。各类房间宝箱的品质和数量还要你定。', dec: ['d-chest'] },
      { id: 'g-points', g: 'game', s: 'g-s04', title: '奖励点改成按房间给', owner: 'Claude', flag: '④',
        desc: '旧版按存活分钟给奖励点，已随割草玩法删掉；现在清房只掉装备、不给奖励点，主神空间的永久强化暂时没有新收入。按房间重新定：普通房、精英房、Boss 各给多少，和经验一起调。Claude 出稿，你审。' },
      { id: 'g-xp', g: 'game', s: 'g-s04', title: '经验和等级按 45 个房间重调', owner: 'Claude', flag: '④',
        desc: '经验量、成型和觉醒时间、稀有度随房间数提升的数值。' },
      { id: 'g-miniboss', g: 'game', s: 'g-s04', title: '小 Boss 放进精英挑战房', owner: 'Claude', flag: '⑤',
        desc: '旧的按时间刷 Boss 已随割草玩法删掉（招式在 tag `legacy-survivors` 里可查）。斯库尔、哈提做精英挑战房的守卫，赫列姆做第 15 间的大 Boss，都要 3D 化。' },
      { id: 'g-roomtypes', g: 'game', s: 'g-s04', title: '其余房间类型的玩法', owner: 'Claude',
        desc: '特殊战斗（陷阱、环境机制）、极限生存、契约试炼、商人与休整。灰盒一关跑通后逐类做。',
        links: [{ t: '游戏设定 · 房间类型', f: REPO + '/docs/游戏设定.md' }] },
      { id: 'g-mmap', g: 'game', s: 'g-s04', title: '路线总览地图（按 M）',
        desc: '15 个房间的路径图，房间类型图标、走过/当前/未到三种状态，打开时暂停。图标样式和信息量要设计。',
        links: [{ t: '地图设计', f: REPO + '/docs/地图设计.md' }] },
      { id: 'g-units', g: 'game', s: 'g-s04', title: '距离数值按「身位」换算到新角色尺寸', owner: 'Claude',
        desc: '接入新角色时试玩调整。' },

      // ── 游戏：05 剧情系统
      { id: 'g-story', g: 'game', s: 'g-s05', title: '回忆水晶球、可跳过的主线 CG、永久图鉴',
        desc: '章节 CG 已接进新流程：每个存档第一次出发时自动播放芬布尔之冬（可跳过），主神空间底部「回看剧情」可以重看。还差回忆水晶球，以及图鉴里 Boss 和其他敌人在房间制下的解锁条件。',
        links: [{ t: '游戏设定', f: REPO + '/docs/游戏设定.md' }] },

      // ── 游戏：06 扩展北欧三关
      { id: 'g-levels', g: 'game', s: 'g-s06', title: '三关各 15 个房间的题材和布局',
        links: [{ t: '地图设计', f: REPO + '/docs/地图设计.md' }] },
      { id: 'g-roster', g: 'game', s: 'g-s06', title: '芬布尔之冬的敌人名单和 3D 化', owner: '你',
        desc: '房间里现在只有尸鬼和冰霜精魂两种 3D 敌人，旧玩法的其他敌人已随割草玩法删掉。先定一关要几种敌人、各自的定位，再照尸鬼的流程做 3D。' },
      { id: 'g-atlas', g: 'game', s: 'g-s06', title: '更新房间图鉴', owner: 'Claude',
        desc: '里面还是 7 个房间、分岔选门的旧草案。', links: [{ t: '房间图鉴', f: REPO + '/docs/芬布尔之冬房间图鉴/index.html' }] },

      // ── 游戏：07 整体打磨
      { id: 'g-audio', g: 'game', s: 'g-s07', title: '音频听感', owner: '你',
        desc: '早期 54 个音效和 6 首音乐的听感与循环；神术音效在实际战斗里的触发和密集时的混音。' },
      { id: 'g-i18n', g: 'game', s: 'g-s07', title: '多语言和设备',
        desc: '只验过中英文、三种窗口尺寸。' },
      { id: 'g-win', g: 'game', s: 'g-s07', title: 'Windows',
        desc: '2026-10-22 已导出旧版 Windows 包（`build/windows_2026-10-22/`），但没在 Windows 真机上跑过；输入、手柄、音频、存档兼容都没测。目标是上 Steam（2026-11-10 定）。' },
      { id: 'g-tm', g: 'game', s: 'g-s07', title: '改叫法和商标检索',
        desc: '正式发布前：「主神」「主神空间」「轮回者」换成自己的叫法；游戏名和技能名做商标检索。', dec: ['d-rename'] },

      // ── 游戏：美术与界面
      { id: 'g-swredo', g: 'game', s: 'g-artui', title: '剑士人物重做（Blender，防具穿在身上）', owner: '你', flag: '现在 · 第 0 步等你选画风',
        desc: '7 步，每步你验收后再做下一步。2026-12-09 你看了第 1 步的图，觉得画风太普通，加了第 0 步先选画风，第 1 步暂停。',
        links: [{ t: '重做计划', f: REPO + '/docs/剑士人物重做/README.md' }, { t: '验收网页', f: REPO + '/docs/剑士人物重做/验收/index.html' }] },
      { id: 'g-ui', g: 'game', s: 'g-artui', title: '界面样张', owner: 'Codex',
        desc: '按古典碑刻 + 深蓝星图方向出几版主菜单、战斗 HUD、祝福选择、装备栏样张，你选定后替换现在的像素界面。' },
      { id: 'g-icons', g: 'game', s: 'g-artui', title: '装备、素材、货币图标', owner: 'Codex',
        desc: '手绘，不画稀有度。界面风格定了以后重新出任务书。原来的像素图标任务（套装防具 S-SET、S-ART-04）已作废。' },
      { id: 'g-heroes3d', g: 'game', s: 'g-artui', title: '枪手、刺客、法师的画风和 3D 模型', owner: 'Codex',
        desc: '按出身换笔触，等剑士重做完再定。' },
      { id: 'g-art04', g: 'game', s: 'g-artui', title: '装备音效 S-SFX-01', owner: 'Codex',
        desc: '可以开工。', links: [{ t: '装备音效任务', f: REPO + '/docs/Codex_装备音效任务.md' }] },
      { id: 'g-mindmap', g: 'game', s: 'g-artui', title: '重画一版游戏思维导图',
        desc: '房间制文档都改完以后。' },

      // ── 游戏：等你定的
      { id: 'g-hero', g: 'game', s: 'g-decide', title: '枪手换成狂野比尔·希科克、法师换成浮士德', owner: '你',
        desc: '2026-11-10 定。外观、初始武器、被动、大招和特写台词要重新设计，Claude 出稿后你审。法师被动「先知」一起改。' },
      { id: 'g-30', g: 'game', s: 'g-decide', title: '枪手、刺客、法师的 30 把武器', owner: '你',
        desc: '还没按剑士的标准审过。复查补充：射日弓、电气猎枪是延迟伤害，按剑士规矩本来就要改。武器名带人名（2026-11-10 定）：只改原来描述性的名字（例如苹果弩改成退尔之弩），本身有名的不动，具体哪几把一起审。', links: [{ t: '设计稿', u: DESIGN }], dec: ['d-30'] },
      { id: 'g-9q', g: 'game', s: 'g-decide', title: '设计稿「需要你拍板」一节的 7 个问题', owner: '你',
        desc: '神器要不要重写、词头分类、词缀种类、坏词缀方案等。「30 把要换哪些」和「两组规则接近」并入上一条，「神器要不要重写」并入下一条，剩下 4 个在底部决策区。',
        links: [{ t: '设计稿', u: DESIGN }], dec: ['d-drop', 'd-prefix', 'd-affix', 'd-bad'] },
      { id: 'g-art', g: 'game', s: 'g-decide', title: '神器', owner: '你',
        desc: '屠龙者套的「挡下一次伤害」和霜王盔、守护符文重复，审神器时改掉霜王盔。', dec: ['d-art'] },

      // ── 游戏：Claude 代码
      { id: 'g-six', g: 'game', s: 'g-code', title: '六步接入', owner: 'Claude',
        desc: '按草案「六步接入」做强化、分解、词头词缀、神器。已接入：主神空间「装备」页（五个部位、行囊、详情，剑士的 11 把武器也在这里选）、10 套套装效果、结算和存档。', links: [{ t: '装备系统草案', f: REPO + '/docs/装备系统草案/index.html' }] },
      { id: 'g-data', g: 'game', s: 'g-code', title: '同步草案数据', owner: 'Claude',
        desc: '把 `docs/装备系统草案/data.js` 的套装换成 `docs/装备系统_已确认.md` 里的 10 套，剑士武器换成设计稿里的新版。' },
      { id: 'g-names', g: 'game', s: 'g-code', title: '角色只显示人名', owner: 'Claude',
        desc: '2026-11-10 定：剑士→宫本武藏、刺客→兰陵王、枪手→狂野比尔·希科克、法师→浮士德。枪手、法师等新设计审完一起改。' },
      { id: 'g-card', g: 'game', s: 'g-code', title: '武器强化卡（草案 TODO 1）', owner: 'Claude',
        desc: '新武器的独有规则会和现有武器卡冲突，例如「双刃·三连刺」。' },
      { id: 'g-clone', g: 'game', s: 'g-code', title: '英灵分身挂上玩家的武器', owner: 'Claude',
        desc: '现在是空手挥砍（伤害和出手间隔按玩家的武器算）；猛志「逐层消失」暂定每秒掉一层。' },

      // ── 游戏：待定的设计和数值
      { id: 'g-prophet', g: 'game', s: 'g-tbd', title: '法师被动「先知」',
        desc: '是「升级四选一」，但现在所有角色升级都是四选一，等于没有被动，要重新设计。法师换成浮士德时一起改。', dec: ['d-prophet'] },

      // ── 游戏：以后的想法
      { id: 'g-faith', g: 'game', s: 'g-later', idea: true, title: '信仰：放逐、房间里的神像、三神传说',
        links: [{ t: '局内成长与信仰', f: REPO + '/docs/局内成长与信仰.md' }] },
      { id: 'g-egg', g: 'game', s: 'g-later', idea: true, title: '第 1 关「察觉者」彩蛋',
        desc: '老歌者和刻满计数痕的符文石。', links: [{ t: '世界观', f: REPO + '/docs/世界观设定.md' }] },
      { id: 'g-next', g: 'game', s: 'g-later', idea: true, title: '后续篇章',
        desc: '西行、封神、山海经等（世界观第三节）。' },
      { id: 'g-fate', g: 'game', s: 'g-later', idea: true, title: '改写命运的奖励',
        desc: '旧第三关维格利德战场的「改写命运」已随割草玩法删掉（代码在 tag `legacy-survivors`）。做第三关房间时重新设计，奖励公式一起定。', dec: ['d-fate'] },
      { id: 'g-sidequest', g: 'game', s: 'g-later', idea: true, title: '交互式支线事件',
        desc: '游戏设定「剧情呈现方式」第三层。' },
    ],

    // kind: decide = 要你拍板；confirm = 要你查到后填
    decisions: [
      { id: 'd-v1', g: 'life', title: '游戏 V1 的玩法与开发范围', due: '2026-11-16T00:00:00+08:00',
        q: '11 月 16 日前要导出可玩版本。装备系统还没接进游戏：剑士武器层和六步接入（掉落、背包、强化、分解）都没做；验收里性能和真人通关也还没过。',
        opts: [{ v: 'V1 不含装备系统，先过验收' }, { v: 'V1 只含剑士武器层' }, { v: 'V1 含完整装备系统' }],
        resolved: { choice: 'V1 含完整装备系统', date: '2026-11-09' } },
      { id: 'd-v1date', g: 'life', title: '游戏 V1 的新截止日期',
        q: '原定 11 月 16 日前导出 V1，已经过了。现在主线是求职和雅思，游戏要不要定一个新日期？定的话写在下面。',
        opts: [{ v: '定新日期（写在下面）' }, { v: '先不定，雅思考完再说' }] },
      { id: 'd-ielts', g: 'life', title: '雅思考试类别和场次', due: '2027-02-09T00:00:00+08:00',
        q: '2027 年 2 月 9 日前考一次。选类别，场次写在下面。',
        opts: [{ v: '学术类 Academic' }, { v: '培训类 General Training' }],
        resolved: { choice: '学术类 Academic', note: '场次还没确定,我之前考过 只有5,5,5,5', date: '2026-11-09' } },


      { id: 'd-30', g: 'game', title: '枪手、刺客、法师的 30 把武器',
        q: '按剑士的规矩审：伤害一直正常（不打零、不前期弱、不延迟）；不撞信仰和大招；不猜敌人出手时机；规则读起来像武器自己的招式；常态倍率不超过 ×2.5。射日弓和电气猎枪是延迟伤害，要改。巨石阵之杖和轰天雷都是在地上放东西，要不要换掉一把？',
        opts: [{ v: '巨石阵之杖、轰天雷换掉一把' }, { v: '两把都留' }],
        links: [{ t: '设计稿', u: DESIGN }] },
      { id: 'd-art', g: 'game', title: 'Boss 和命运的 11 件神器防具',
        q: '要不要按同样的标准重写？屠龙者套的「挡下一次伤害」和霜王盔、守护符文重复，至少要改霜王盔。',
        opts: [{ v: '11 件全部重写' }, { v: '只改霜王盔' }] },
      { id: 'd-drop', g: 'game', title: '武器掉落怎么分',
        q: '继续按关卡分（每关 4 / 3 / 3 把），还是以后按篇章分（例如芭蕉扇、紫金红葫芦归「西行」）？',
        opts: [{ v: '按关卡' }, { v: '按篇章' }] },
      { id: 'd-prefix', g: 'game', title: '词头分类',
        q: '词头按「良品 / 双刃 / 瑕品」三类，武器词头按机制标签分池？',
        opts: [{ v: '同意' }, { v: '要改' }] },
      { id: 'd-affix', g: 'game', title: '随机词缀种类和档位',
        q: '随机词缀加入「条件」和「机制」两种，并显示 Ⅰ–Ⅴ 档？',
        opts: [{ v: '同意' }, { v: '要改' }] },
      { id: 'd-bad', g: 'game', title: '坏词缀方案',
        q: '设计稿推荐 A + C：低稀有度的纯坏词缀保持现状，史诗和传说多一种好坏绑定的诅咒。',
        rec: 'A + C',
        opts: [
          { v: 'A 保持现状', d: '纯坏处，红字 ▼。坏词缀几率：普通 35%、稀有 20%、史诗 10%。和团队意见一致，简单；但玩家容易觉得「掉的都是垃圾」。' },
          { v: 'B 瑕疵可以洗', d: '和 A 一样，但强化到 +3 时可以花金币洗掉一条坏词缀。低稀有度也有养成价值；多一个小系统。' },
          { v: 'C 加入「诅咒」', d: 'A 不变，史诗和传说另有 5% 几率出一条诅咒，好坏绑在一起，例如「玻璃心：伤害 +12%，最大生命 -12%」。高稀有度也有取舍和话题；数值要更小心地调。' },
          { v: 'A + C' },
        ] },
      { id: 'd-prophet', g: 'game', title: '法师被动「先知」怎么改',
        q: '现在写的是「每次升级从四个选项中选择一个」，所有角色都这样，等于没有被动。新被动写在下面。' },
      { id: 'd-fate', g: 'game', title: '改写命运的奖励公式',
        q: '旧代码里 `FATE_REWARD = 0`，改写命运不加奖励点。这套机制已随旧第三关删掉，做第三关房间时再定，不急。' },
      { id: 'd-chest', g: 'game', title: '各类房间清房宝箱的品质和数量',
        q: '清完一间战斗房掉宝箱，宝箱里是装备。普通战斗、特殊战斗、精英挑战、极限生存、契约试炼各掉什么品质、几件，写在下面。' },
      { id: 'd-rename', g: 'game', title: '「主神」「主神空间」「轮回者」的新叫法',
        q: '正式发布前要换成自己的叫法。游戏名和技能名也要做商标检索。' },
    ],
  };
})();
