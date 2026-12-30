(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))i(l);new MutationObserver(l=>{for(const r of l)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function n(l){const r={};return l.integrity&&(r.integrity=l.integrity),l.referrerPolicy&&(r.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?r.credentials="include":l.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(l){if(l.ep)return;l.ep=!0;const r=n(l);fetch(l.href,r)}})();const S="modulepreload",A=function(e,a){return new URL(e,a).href},$={},M=function(a,n,i){let l=Promise.resolve();if(n&&n.length>0){let d=function(c){return Promise.all(c.map(p=>Promise.resolve(p).then(g=>({status:"fulfilled",value:g}),g=>({status:"rejected",reason:g}))))};const s=document.getElementsByTagName("link"),t=document.querySelector("meta[property=csp-nonce]"),o=t?.nonce||t?.getAttribute("nonce");l=d(n.map(c=>{if(c=A(c,i),c in $)return;$[c]=!0;const p=c.endsWith(".css"),g=p?'[rel="stylesheet"]':"";if(i)for(let f=s.length-1;f>=0;f--){const m=s[f];if(m.href===c&&(!p||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${g}`))return;const h=document.createElement("link");if(h.rel=p?"stylesheet":S,p||(h.as="script"),h.crossOrigin="",h.href=c,o&&h.setAttribute("nonce",o),document.head.appendChild(h),p)return new Promise((f,m)=>{h.addEventListener("load",f),h.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(s){const t=new Event("vite:preloadError",{cancelable:!0});if(t.payload=s,window.dispatchEvent(t),!t.defaultPrevented)throw s}return l.then(s=>{for(const t of s||[])t.status==="rejected"&&r(t.reason);return a().catch(r)})},E=[{slug:"work",name:"工作经历",date:"2023.06 — 至今",employer:"广州雇者品牌咨询有限公司",employerEn:"Gobrand",employerNote:"深圳 · 策略顾问",description:"在 Gobrand 担任策略顾问，主导雇主品牌方案策划与活动落地，同时运营招聘新媒体账号、统筹视频内容制作。",previews:["雇主品牌策略","账号运营与舆情","视频内容策划"],previewCaptions:["21 家企业全案","中正率 95%+","千万级观看"],photo:"./works/about-work.jpg",detail:`
      <p class="detail-lead">2023 年 6 月起在广州雇者品牌咨询（Gobrand）任职，负责雇主品牌方案、账号运营与视频内容。</p>
      <section><span class="detail-date">2023.06 — 至今 · 深圳</span><h3>策略顾问</h3><ul><li>调研 150+ 家企业案例，为 21 家企业定制雇主品牌内容与传播全案，覆盖互联网、能源、医药、电商、具身智能等行业。</li><li>策划并落地企业开放日、行业峰会、校园招聘等活动，方案落地率 40%，高于部门平均 15%。</li><li>运营企业招聘公众号及小红书账号，产出 80+ 篇推文 / 笔记；为三星招聘、汤臣倍健招聘从 0 到 1 搭建小红书账号。</li><li>多平台舆情监控，维护中正面评论，中正率保持在 95% 以上。</li><li>负责企业视频内容制作，从脚本创意、跟拍到后期全流程把控，产出企业 TVC、周年访谈片及校招宣传短片，累计观看量千万级。</li></ul></section>
      `},{slug:"education",name:"教育经历",date:"2019.09 — 2023.06",description:"吉林大学珠海学院市场营销专业本科，商学院全日制，在校获 2021 年学校奖学金与校市场调研与分析比赛三等奖。",previews:["市场营销 · 本科"],previewCaptions:["吉林大学珠海学院"],photo:"./works/about-edu.jpg",detail:`
      <p class="detail-lead">市场营销本科，2019 年至 2023 年在珠海就读。</p>
      <section><span class="detail-date">2019.09 — 2023.06 · 珠海</span><h3>吉林大学珠海学院 · 商学院</h3><ul><li>市场营销专业，全日制本科。</li><li>2021 年获学校奖学金。</li><li>校市场调研与分析比赛三等奖。</li></ul></section>
      `}],q=[{slug:"cgn-campus",name:"中广核校园招聘年度运营",date:"2023.07 — 至今",role:"项目经理",description:"中国最大、全球领先的清洁能源集团的校园招聘年度运营：年度方案、公众号焕新、产学研年会与空中宣讲会。",detail:`
      <p class="detail-lead">央企校招的四条线并行：年度方案、账号内容、线下活动、视频素材。</p>
        <section><ul><li>客户为中国最大、全球领先的以核能为特色的清洁能源集团。</li><li>规划 2024—2027 届校园招聘运营方案，产出校园招聘 TVC、招聘二十周年纪录片等重要成果。</li><li>焕新公众号视觉风格，共产出 52 篇推文，运营期间最高单篇阅读量 10w+。</li><li>一个月内统筹完成产学研年会（2025 校企协同育人暨产学研融合研讨会，苏州）从创意策划、场地堪景到落地执行的全流程，服务规模 200 人。</li><li>该活动由我对接中广核客户与内部供应商（校方由客户侧协调），并负责流程确认、现场执行与统筹安排；同期拍摄 50 位采访对象，产出暖场采访片。</li><li>两个月内完成空中宣讲会创意脚本、物料准备、场地选择与后期管控，累计观看 2583 万人次。</li></ul>
        <figure class="detail-figure"><img src="./works/gzh-profile.jpg" width="1400" height="299" alt="中广核校园招聘公众号后台数据：总用户数 594,364，昨日阅读 2,205 人"><figcaption>中广核校园招聘公众号后台：总用户数 59.4 万</figcaption></figure>
        <div class="detail-gallery">
          <figure class="wide"><img src="./works/event-group.jpg" width="1800" height="1184" alt="2025 年度校企协同育人暨产学研融合研讨会全体合影，苏州热工研究院"></figure>
          <figure><img src="./works/event-team.jpg" width="1400" height="933" alt="研讨会现场工作团队佩戴工作证合影，背景为活动主视觉"></figure>
          <figure><img src="./works/event-stage.jpg" width="1400" height="1050" alt="研讨会会场主视觉与签到区现场布置"></figure>
        </div>
        <p class="detail-figcaption">2025 年度校企协同育人暨产学研融合研讨会（苏州）· 我负责对接中广核客户与内部供应商，同时负责流程确认、现场执行与统筹安排；校方由客户侧协调</p>
        <p class="detail-link"><a href="https://weixin.qq.com/sph/AqN3Ef9sMk" target="_blank" rel="noopener noreferrer">活动回顾视频 ↗</a></p></section>
      `},{slug:"kinetix",name:"超维动力网站搭建",date:"2025.12 — 2026.01",role:"项目经理",description:"具身智能与人形机器人公司的校招官网，从竞品调研、视觉方向到预览与交付把控。",detail:`
      <p class="detail-lead">具身智能公司的校招官网，从方向判断到上线交付。</p>
        <section><ul><li>客户为专注具身智能与人形机器人研发的科技公司。</li><li>调研具身智能行业竞品，确定官网视觉风格方向，为主视觉设计提供依据。</li><li>先出官网视觉预览图，提前对齐客户预期，减少返工。</li><li>统筹需求沟通与进度，协同设计团队完成主 KV、Banner 及官网视觉产出，把控修改方向与质量。</li></ul>
        <figure class="detail-figure"><img src="./assets/kinetixai-campus.jpg" width="1200" height="683" alt="超维动力校招官网首页：深蓝星空主视觉与 Kinetix AI 标识"></figure>
        <p class="detail-link"><a href="https://careers.kinetixai.cn/campus/m/" target="_blank" rel="noopener noreferrer">查看官网 careers.kinetixai.cn ↗</a></p></section>
      `},{slug:"gifts",name:"校园招聘礼品制作",date:"2024 — 2025",role:"项目经理",description:"康哲 1 套、中广核 3 套校招礼品：选品提案、供应商比价、设计对接、打样成品与宣传图拍摄。",detail:`
      <p class="detail-lead">四套礼品从选品到成品图，全流程独立负责，看的是预算、材质与交期的掌控。</p>
        <section><ul><li>独立负责康哲 1 套、中广核 3 套校招礼品的全流程：选品提案、供应商比价与对接、设计沟通与打样确认、成品验收、宣传图拍摄。</li><li>康哲：按「伴手礼—互动礼—签约礼」三级场景搭矩阵，以校招主视觉为规范统一包装，让不同场景的礼品风格连贯、可成套使用。</li><li>中广核：「核光同行」木雕灯礼盒以灯光对应清洁能源「点亮万家灯火」的寓意；「志同核道」环保材料本笔 U 盘套装与新国潮茶具礼盒取基地特色与可持续理念；准员工「华龙腾飞」新春福袋以龙年节点承载技术品牌。</li><li>按送礼对象调整选品：面向学生侧重可留存、可分享，面向校方与老师侧重企业气质与纪念性。</li><li>控预算、材质与交期，完成打样与成品确认；宣传图自行拍摄，直接用于推文与社群发布。</li></ul>
        <div class="detail-gallery">
          <figure class="wide"><img src="./works/gift-kz.jpg" width="1392" height="536" alt="康哲校招礼品矩阵：宣讲会互动礼品、宣讲会伴手礼、校招签约礼盒三档"></figure>
          <figure class="wide"><img src="./works/gift-cgn-lamp.jpg" width="1646" height="824" alt="中广核「核光同行」定制木雕灯礼盒实拍与设计效果图"></figure>
          <figure class="wide"><img src="./works/gift-cgn-set.jpg" width="1526" height="916" alt="中广核「志同核道」环保材料本笔 U 盘套装与新国潮茶具礼盒"></figure>
          <figure class="wide"><img src="./works/gift-cgn-newyear.jpg" width="1713" height="748" alt="中广核准员工「华龙腾飞」新春福袋：好运包、笔记本、饮新杯、工牌套与新员工祝福卡"></figure>
        </div>
        <p class="detail-figcaption">康哲：宣讲互动礼—伴手礼—签约礼盒三级矩阵，成套配色与主视觉一致。中广核：「核光同行」木雕灯礼盒、「志同核道」本笔 U 盘与茶具礼盒、准员工「华龙腾飞」新春福袋，从单件到包装统一在一套视觉里。</p>
        <p class="detail-link"><a href="https://mp.weixin.qq.com/s/0m3UKk9UymM_6SNWPMrzKg" target="_blank" rel="noopener noreferrer">配套推文《Hi！24 届中广核准员工，你的新年福袋「龙」重登场》· 文案由我撰写 ↗</a></p></section>
      `},{slug:"shiqi",name:"时趣互动 · 客户执行（实习）",date:"2022.06 — 2022.09",role:"客户执行（实习）",description:"4A 广告公司实习：OLAY 微博热搜内容填充、400+ 条 KOL 文案审核，独立编写《拍摄须知》。",detail:`
      <p class="detail-lead">4A 广告公司的客户执行起点：内容生产、审核流转与流程优化。</p>
        <section><ul><li>4A 广告公司，提供品牌全内容营销服务。</li><li>负责 OLAY 微博热搜内容填充与广场维护，对接 PR 部审核 KOL / KOC 文案 400+ 条。</li><li>分析 30+ 个竞对品牌文案，输出 8 条符合品牌调性与节庆热点的微博文案。</li><li>独立编写《拍摄须知》，优化对接流程，稿件通过率提升 40%。</li></ul>
        <p class="case-intro">下面 5 篇是我当时写的 OLAY 微博发布文案，均经 PG Owner 确认后上线。左边是我的文案，右边是配的发布素材——左右滑动翻页，点图可放大看原文。</p>
        <div class="case-deck" data-deck>
          <div class="case-deck-bar"><b>OLAY 官方微博 · 发布文案</b><span>5 篇 / 共 8 篇 · 2022</span></div>
          <div class="case-track" data-track>
        <figure class="case-slide"><div class="case-shot"><img src="./works/olay-01.jpg" width="1400" height="650" alt="OLAY 微博发布文案示意：大红瓶水乳，左侧为发布文案，右侧为配套发布素材"></div><figcaption><b>01 · 大红瓶水乳</b><span>用「抗老成分这么多，谁才是实力派」的提问开场，先立成分信任，再落规格与功效</span></figcaption></figure>
        <figure class="case-slide"><div class="case-shot"><img src="./works/olay-02.jpg" width="1400" height="650" alt="OLAY 微博发布文案示意：国庆小长假 · 美白家族，左侧为发布文案，右侧为配套发布素材"></div><figcaption><b>02 · 国庆小长假 · 美白家族</b><span>一个出游场景串起四件套，逐条列卖点，最后导航天猫</span></figcaption></figure>
        <figure class="case-slide"><div class="case-shot"><img src="./works/olay-03.jpg" width="1400" height="650" alt="OLAY 微博发布文案示意：抗糖小白瓶 × 美力新折学，左侧为发布文案，右侧为配套发布素材"></div><figcaption><b>03 · 抗糖小白瓶 × 美力新折学</b><span>从「左手奶茶右手糖炒栗子」的食欲切口进，落到直播间福利</span></figcaption></figure>
        <figure class="case-slide"><div class="case-shot"><img src="./works/olay-04.jpg" width="1400" height="650" alt="OLAY 微博发布文案示意：大红瓶 20 周年会员日，左侧为发布文案，右侧为配套发布素材"></div><figcaption><b>04 · 大红瓶 20 周年会员日</b><span>以「这一瓶珍藏着什么故事」做 UGC 钩子，征集空瓶故事</span></figcaption></figure>
        <figure class="case-slide"><div class="case-shot"><img src="./works/olay-05.jpg" width="1400" height="650" alt="OLAY 微博发布文案示意：第 2 代淡斑小白瓶，左侧为发布文案，右侧为配套发布素材"></div><figcaption><b>05 · 第 2 代淡斑小白瓶</b><span>把「晒后返黑」的焦虑转成「秋季淡斑黄金期」</span></figcaption></figure>
          </div>
          <div class="case-deck-foot">
            <button type="button" class="case-arrow" data-prev aria-label="上一篇">←</button>
            <div class="case-count"><b data-cur>01</b><i>/ 05</i></div>
            <div class="case-dots" data-dots aria-hidden="true"></div>
            <button type="button" class="case-arrow" data-next aria-label="下一篇">→</button>
          </div>
        </div>
        <p class="case-intro">文案之前还有一步：每天把美妆行业的商业热搜记下来，看品牌在拿什么话题做钩子、哪个明星带得动、哪类玩法能复用——这份表是我当时判断「什么话题值得跟」的依据。</p>
        <div class="hot-table">
          <div class="hot-head"><b>美妆类热搜每日学习</b><span>实习期间每日更新 · 150+ 条</span><a href="https://docs.qq.com/sheet/DYkJwVGxWQ29xZFpG" target="_blank" rel="noopener noreferrer">打开原表 ↗</a></div>
          <div class="hot-rows">
            <div class="hot-row"><span class="hot-topic">#夏天不闷脸的底妆#</span><span class="hot-brand">兰蔻</span></div>
            <div class="hot-row"><span class="hot-topic">#胶原蛋白真的越多越好吗#</span><span class="hot-brand">娇韵诗</span></div>
            <div class="hot-row"><span class="hot-topic">#夏天嗑这对CP#</span><span class="hot-brand">祖·玛珑</span></div>
            <div class="hot-row"><span class="hot-topic">#美爆了的七夕礼物#</span><span class="hot-brand">倩碧</span></div>
            <div class="hot-row"><span class="hot-topic">#刘恋说自己好像心动了#</span><span class="hot-brand">Bobbi Brown</span></div>
            <div class="hot-row"><span class="hot-topic">#今夏释放肌肤愈望#</span><span class="hot-brand">ELEMIS</span></div>
          </div>
        </div>
        <a class="doc-chip" href="https://docs.qq.com/doc/p/fce4b8dcfcf392ed8062db9dfc2d126978900b95" target="_blank" rel="noopener noreferrer"><span class="doc-chip-tag">DOC</span><span class="doc-chip-body"><b>《拍摄须知》· 腾讯文档</b><em>我独立编写的拍摄对接规范，沿用后稿件通过率提升 40%</em></span><span class="doc-chip-arrow">↗</span></a></section>
      `},{slug:"showcase",name:"其他能力展示",date:"2023 — 2025",role:"文案与设计",description:"三篇公众号推文、两组小红书笔记、一篇招聘推文长图——主项目之外的独立产出。",detail:`
      <p class="detail-lead">主项目之外，独立承接的文本与视觉设计产出。</p>
        <section><h3>文案能力</h3><p class="case-intro">同一个客户的三种文本，分别在传播语境、信息结构、语体上做转化。</p>
        <ul class="link-list">
          <li><b>中广核暑期体验营启动推文</b><span class="link-desc">把正统的宣传推文做年轻化改写，融入学生群体熟悉的游戏语言，报名率较上一年提升 60%。</span><a class="link-go" href="https://mp.weixin.qq.com/s/XL0gT5DQM0DefaTOb2LVMg" target="_blank" rel="noopener noreferrer">阅读推文 ↗</a></li>
          <li><b>中广核简历投递指南</b><span class="link-desc">把投递者反馈冗杂的说明重写为一问一答，按实际疑问逐条拆解投递流程与材料要求，降低理解成本。</span><a class="link-go" href="https://mp.weixin.qq.com/s/zdNTegJyyvMSiBG96mD_gw" target="_blank" rel="noopener noreferrer">阅读推文 ↗</a></li>
          <li><b>国企风活动回顾推文</b><span class="link-desc">把集团新闻稿的内容重构为年轻语体的活动回顾，保留事实与口径，换掉通稿式的叙述顺序。</span><a class="link-go" href="https://mp.weixin.qq.com/s/N1NpWaUZNTshvYqiz5EkYQ" target="_blank" rel="noopener noreferrer">阅读推文 ↗</a></li>
        </ul></section>
        <section><h3>设计能力</h3><p class="case-intro">面向个体工商户的税务科普内容，选题、文案与图文排版都由我自己做。</p>
        <p class="case-intro">小红书笔记：一个主题拆成「封面钩子 + 分步骤内页」的套图，先解决「要不要在意」，再讲「怎么操作」。左右滑动翻页，点图可放大看原图。</p>
        <div class="case-deck case-deck--note" data-deck>
          <div class="case-deck-bar"><b>小红书笔记 · 个体工商户税务科普</b><span>2 组 / 共 7 张 · 2023—2025</span></div>
          <div class="case-track" data-track>
        <figure class="case-slide"><div class="case-shot"><img src="./works/note-01.jpg" width="957" height="1280" alt="小红书笔记封面：新公司注册后，即使 0 收入也要做的一件事"></div><figcaption><b>01 · 封面</b><span>以「0 收入也要做的一件事」反常识开场，粉色笔记纸质感冲淡税务内容的严肃感</span></figcaption></figure>
        <figure class="case-slide"><div class="case-shot"><img src="./works/note-02.jpg" width="957" height="1280" alt="小红书笔记内页：需要申报的税种及周期"></div><figcaption><b>02 · 税种与周期</b><span>四类申报按每月、每季、每年分档，每类给到操作路径和一句注意事项</span></figcaption></figure>
        <figure class="case-slide"><div class="case-shot"><img src="./works/note-03.jpg" width="957" height="1280" alt="小红书笔记内页：长期零申报的危害与合规建议"></div><figcaption><b>03 · 零申报的危害</b><span>罚款、纳税信用降级、发票减量三档后果排开，收尾给合规建议</span></figcaption></figure>
        <figure class="case-slide"><div class="case-shot"><img src="./works/note-04.jpg" width="957" height="1280" alt="小红书笔记封面：深圳地区个体户 2025 年能享受的税收优惠政策"></div><figcaption><b>04 · 封面（深圳）</b><span>换成对话框版式，用「注意」和眼睛符号把提示感做足</span></figcaption></figure>
        <figure class="case-slide"><div class="case-shot"><img src="./works/note-05.jpg" width="957" height="1280" alt="小红书笔记内页：增值税优惠的免税额度与征收率"></div><figcaption><b>05 · 增值税优惠</b><span>免税额度与征收率两栏对照，把销售额、季度额度等硬数字做加粗</span></figcaption></figure>
        <figure class="case-slide"><div class="case-shot"><img src="./works/note-06.jpg" width="957" height="1280" alt="小红书笔记内页：个人所得税优惠与重点群体创业"></div><figcaption><b>06 · 个人所得税</b><span>减半征收与重点群体创业并列，附减免税额的计算方式</span></figcaption></figure>
        <figure class="case-slide"><div class="case-shot"><img src="./works/note-07.jpg" width="957" height="1280" alt="小红书笔记内页：地方性附加税费优惠与深圳特色服务"></div><figcaption><b>07 · 附加税费与本地服务</b><span>六税两费清单压成短条目，落到深圳本地的申报与咨询渠道</span></figcaption></figure>
          </div>
          <div class="case-deck-foot">
            <button type="button" class="case-arrow" data-prev aria-label="上一张">←</button>
            <div class="case-count"><b data-cur>01</b><i>/ 07</i></div>
            <div class="case-dots" data-dots aria-hidden="true"></div>
            <button type="button" class="case-arrow" data-next aria-label="下一张">→</button>
          </div>
        </div>
        <p class="case-intro">公众号推文：为 AI 公司「袋子智能」做的招聘向长图，标题《我不懂 AI，然后呢？》直接接住投递者的顾虑，正文用三位同学的入职故事分三段推进，从「以为不行」讲到「原来可以」。框内上下滑动查看完整长图。</p>
        <div class="article-scroll">
          <div class="article-scroll-bar"><b>公众号推文 ·《我不懂 AI，然后呢？》</b><span>880×5470 · 上下滑动 ↗</span></div>
          <div class="article-scroll-body"><img src="./works/article-bagai.jpg" width="880" height="5470" alt="公众号推文长图《我不懂 AI，然后呢？》：袋子智能三位员工的入职故事，按「以为要懂 AI—进来才发现—后来改变」三段排版"></div>
        </div></section>
      `}],x=[{id:"employer",label:"雇主品牌",color:"blue"},{id:"culture",label:"企业文化",color:"orange"},{id:"media",label:"新媒体运营",color:"pink"}],y=[{title:"2026 届春季校园招聘 · 全案推文",url:"https://mp.weixin.qq.com/s/uNHFcv1zhkRk-JN4HhMrog",category:"media",kind:"",left:8,top:366,rotate:-4,cover:"./works/cover-spring.jpg",pin:"./explorations/pins/pink.webp"},{title:"2027 届秋招 · 宣讲会与投递指南",url:"https://mp.weixin.qq.com/s/ajiOOLgkjzRS3xV1xeUKOQ",category:"media",kind:"",left:37,top:404,rotate:3,cover:"./works/cover-autumn.jpg",pin:"./explorations/pins/pink.webp"},{title:"岗位科普 · 设计研发 / 工程 / 设备岗",url:"https://mp.weixin.qq.com/s/9dpMck4ilQNwELW9yjzffw",category:"employer",kind:"",left:66,top:18,rotate:-2.5,cover:"./works/cover-roles.jpg",pin:"./explorations/pins/blue.webp"},{title:"新能安 AGT 全球顶尖人才招募",url:"https://mp.weixin.qq.com/s/WHQi_ql5V2wRPHU4_-_w_A",category:"employer",kind:"",left:37,top:52,rotate:3,cover:"./works/post-xna.jpg",pin:"./explorations/pins/blue.webp"},{title:"三星招聘 · 小红书入驻笔记",url:"https://www.xiaohongshu.com/explore/669f6fed0000000027012e76?xsec_token=AB6VHlXsYp5pjseGIT_DYKl9zKyrIQUT7oTiiSWbC2_uE=&xsec_source=pc_search",category:"media",kind:"",left:8,top:14,rotate:-3.5,cover:"./works/post-samsung.jpg",pin:"./explorations/pins/pink.webp"},{title:"康哲社招 · 开运 BUFF 笔记",url:"https://www.xiaohongshu.com/explore/69a00c1f000000002603da79?xsec_token=ABcKiECX1rKp7I2kGMOQFk8v20l3CQCNzUwts3RQ0VsmE=&xsec_source=pc_search",category:"culture",kind:"",left:66,top:370,rotate:3.5,cover:"./works/post-kz.jpg",pin:"./explorations/pins/orange.webp"}],C=[{title:"中广核校园招聘 TVC",meta:"2026 届校招 · 品牌形象片《追逐一缕光》",url:"https://my.feishu.cn/file/PEb5bywq6o4U2lxdJ4hcfxCineb?from=from_copylink",cover:"./works/video-tvc.jpg",badge:"飞书文件 ↗"},{title:"在广核，遇见更好的自己",meta:"温度访谈片 · 2026 校企协同育人暨产学研融合研讨会特别献礼",url:"https://my.feishu.cn/file/EKmDbnOiNo3vlOxT43ecIVGenkv?from=from_copylink",cover:"./works/video-interview.jpg",badge:"飞书文件 ↗"},{title:"《运行人的一天》有多硬核",meta:"岗位介绍片 · 中广核校园招聘",url:"https://weixin.qq.com/sph/A2WgIyFvAN",cover:"./works/video-runner.jpg"},{title:"聚核体验营里的 TA",meta:"2024 中广核聚核体验营 · 暑期体验营回顾",url:"https://weixin.qq.com/sph/ArbC4guow5",cover:"./works/video-camp.jpg"},{title:"走进中广核 · 辅导员场",meta:"高校辅导员走进中广核专场回顾",url:"https://weixin.qq.com/sph/AP6ztWzilu",cover:"./works/video-counselor.jpg"},{title:"带教师傅的关照，藏在这些细节里",meta:"康哲招聘热梗短片 ·《XX公司上班 VS 康哲药业上班》",url:"https://weixin.qq.com/sph/Au64xfyLOF",cover:"./works/video-kz-mentor.jpg"},{title:"i 人 e 人都待得住的工作氛围",meta:"康哲招聘热梗短片 ·《i 人和 e 人上班的区别》",url:"https://weixin.qq.com/sph/A2mORYLK8A",cover:"./works/video-kz-vibe.jpg"},{title:"健身房、员工宿舍，福利都拍进片子里",meta:"康哲招聘热梗短片 ·《新的一天泰裤辣》",url:"https://weixin.qq.com/sph/AYAtlUnMCD",cover:"./works/video-kz-env.jpg"}],j=C.map(e=>{const n=`${e.cover?`<span class="video-frame"><img src="${e.cover}" width="1200" height="675" alt="${e.title} 视频封面" loading="lazy"><span class="video-play" aria-hidden="true"></span></span>`:`<span class="video-frame is-title"><span class="vt-inner"><i>${e.tag||""}</i><b>${e.title}</b></span><span class="video-play" aria-hidden="true"></span></span>`}<span class="video-caption"><b>${e.title}</b><em>${e.meta}</em></span>`,i=e.badge||"视频号 ↗";return e.url?`<li><a class="video-card" href="${e.url}" target="_blank" rel="noopener noreferrer" aria-label="观看：${e.title}">${n}<span class="video-badge">${i}</span></a></li>`:`<li><div class="video-card is-pending" role="group" aria-label="${e.title}（视频链接待补）">${n}<span class="video-badge pending">链接待补</span></div></li>`}).join(""),P=[["2023.06 – 至今","广州雇者品牌咨询·深圳","策略顾问"],["2022.06 – 2022.09","时趣互动·广州","客户执行（实习）"]],I=E.map((e,a)=>{const n=e.employer?`<span class="employer-label"><strong>${e.employer}</strong><span>${e.employerEn||""}${e.employerNote?` · ${e.employerNote}`:""}</span></span>`:"",i=e.employer?`${e.employerEn||e.employer} / PROFILE`:`0${a+1}`,l=e.photo?`<div class="project-preview is-photo"><img src="${e.photo}" alt="" width="1467" height="1100" loading="lazy"></div>`:e.previews.map((t,o)=>`<div class="project-preview preview-${o} experience-poster theme-${a}"><span>${i}</span><strong>${t}</strong><small>${e.previewCaptions?.[o]||"DAI NAN / PROFILE"}</small></div>`).join(""),r=e.photo?`<div class="mobile-slide is-photo"><img class="mobile-photo" src="${e.photo}" alt="" width="1467" height="1100" loading="lazy"></div>`:e.previews.map((t,o)=>`<button class="mobile-slide" type="button" data-detail="${a}" aria-label="查看${e.employer?`${e.employer}·${t}`:e.name}详情"><span class="mobile-poster theme-${a}"><i>${i}</i><strong>${t}</strong><small>${e.previewCaptions?.[o]||"DAI NAN / PROFILE"}</small></span></button>`).join(""),s=e.photo?"":e.previews.map((t,o)=>`<span class="${o===0?"on":""}"></span>`).join("");return`
    <button type="button" class="project-row" data-project="${a}" data-detail="${a}">
      <div class="project-label">
        <h2>${e.name}</h2>
        ${n}
        <p>${e.description}</p>
        <p class="date">${e.date}</p>
      </div>
      <div class="project-previews ${e.photo?"is-photo-deck":e.employer&&e.previews.length===2?"department-previews":""}" aria-hidden="true">${l}</div>
    </button>
    <article class="mobile-project" aria-labelledby="${e.slug}-title">
      <header><h2 id="${e.slug}-title"><button class="mobile-title" type="button" data-detail="${a}">${e.name}</button></h2><p class="date">${e.date}</p></header>
      ${n}
      <div class="mobile-strip">${r}</div>
      <div class="mobile-dots" aria-hidden="true">${s}</div>
      <p class="mobile-description">${e.description}</p>
      <button type="button" class="read-case" data-detail="${a}">查看经历详情 <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
    </article>`}).join(""),O=q.map((e,a)=>`
  <li><button type="button" class="project-index-row" data-case="${a}">
    <span class="pi-main"><b>${e.name}</b><em>${e.description}</em></span>
    <span class="pi-meta"><span class="pi-date">${e.date}</span><i class="pi-arrow" aria-hidden="true">→</i></span>
  </button></li>`).join(""),Y=x.map((e,a)=>{const n=a===x.length-1?"。":"、";return`<span class="category-pill ${e.color}">${e.label}</span>${n}`}).join(""),_=y.map((e,a)=>`
  <li class="exploration-card ${e.kind}" data-index="${a}" data-category="${e.category}" style="--left:${e.left}%;--top:${e.top}px;--rotate:${e.rotate}deg;--z:${a+1}">
    <a class="exploration-media" href="${e.url}" target="_blank" rel="noopener noreferrer" draggable="false" aria-label="查看原帖：${e.title}" style="aspect-ratio:3/4">
      <img class="post-cover" src="${e.cover}" alt="${e.title}封面" loading="lazy" draggable="false">
      <span class="post-link-badge">查看原帖 ↗</span>
    </a>
    <span class="pin" aria-hidden="true" style="background-image:url('${e.pin}')"></span>
  </li>`).join(""),T=y.length?"":'<li class="works-missing"><b>#此部分缺失内容：内容作品</b><br>可公开的小红书 / 公众号帖子链接与封面。把原帖链接发我，我按现有的钉版式排上去。</li>',N=[["21","家","企业雇主品牌全案"],["80","+ 篇","公众号 / 小红书推文"],["10","w+","单篇最高阅读量"],["2583","万人次","空中宣讲会观看"],["1000","万+","招聘视频累计播放"]],z=["宝洁","逸仙电商","欧莱雅百库","三星","汤臣倍健","迈瑞","康哲","三七互娱","新能安","超维动力","中广核","中广核新能源"],D=N.map(([e,a,n])=>`<li><b>${e}<em>${a}</em></b><span>${n}</span></li>`).join(""),F=z.map(e=>`<span>${e}</span>`).join(""),R=P.map(([e,a,n])=>`<li><span class="years">${e}</span><span class="company">${a}</span><span class="role">${n}</span></li>`).join("");document.querySelector("#app").innerHTML=`
  <a class="skip-link" href="#work">Skip to work</a>
  <main>
    <section class="hero" aria-label="Introduction">
      <p class="hero-intro">做雇主品牌，<br>也做雇主与员工之间的故事。 <button type="button" class="more" data-open-about aria-haspopup="dialog">[more]</button></p>
      <p class="hero-education">策略顾问 · 深圳<br>雇主品牌 · 企业文化 · 新媒体运营</p>
      <h1 aria-label="戴楠"><span>戴</span><span>楠</span></h1>
      <div class="badge-stage">
        <div class="badge-rig" role="img" tabindex="0" aria-label="戴楠的互动胸卡，可拖动卡片并松手回摆。">
          <span class="badge-shadow" aria-hidden="true"></span>
          <img src="./assets/badge-still.webp" alt="" width="704" height="1768" fetchpriority="high" draggable="false">
          <span class="custom-badge-card"><img class="badge-photo" src="./assets/profile-dai-nan.jpg" alt=""><span class="badge-person"><b>戴</b><b>楠</b></span><span class="badge-role"><i>戴楠</i><strong>雇主品牌 · 企业文化</strong><small>深圳 · 策略顾问</small></span></span>
        </div>
      </div>
      <div class="mobile-lanyard">
        <div class="mobile-lanyard-visual"><img src="./assets/badge-lanyard.webp" alt="戴楠的胸卡" width="900" height="1997" fetchpriority="high" draggable="false"><span class="custom-badge-card"><img class="badge-photo" src="./assets/profile-dai-nan.jpg" alt=""><span class="badge-person"><b>戴</b><b>楠</b></span><span class="badge-role"><i>戴楠</i><strong>雇主品牌 · 企业文化</strong><small>深圳 · 策略顾问</small></span></span></div>
      </div>
      <div class="mobile-hero-copy">
        <p class="lead">做雇主品牌，也做雇主与员工之间的故事。</p>
        <p class="meta">策略顾问 · 雇主品牌 / 企业文化 / 新媒体运营。 <button type="button" class="more" data-open-about aria-haspopup="dialog">[more]</button></p>
      </div>
    </section>

    <section class="facts" aria-labelledby="facts-title">
      <h2 id="facts-title" class="facts-eyebrow">三年一线实战 · 2023 — 2026</h2>
      <ul class="facts-metrics">${D}</ul>
      <div class="facts-clients">
        <h3>服务过的客户</h3>
        <p>${F}</p>
      </div>
    </section>

    <section id="work" class="work" aria-label="Selected work">${I}
      <div class="project-index">
        <div class="project-index-head"><h2>项目经历</h2><span>5 个项目 · 2023 — 2026 · 点开看细节</span></div>
        <ul class="project-index-list">${O}</ul>
      </div>
    </section>

    <section class="videos" aria-labelledby="videos-title">
      <div class="videos-head">
        <h2 id="videos-title">视频作品</h2>
        <p>以下为本人创作的视频作品，涵盖脚本创意、现场跟拍与后期跟进，主要职责范围是创意与分镜脚本。用年轻人更容易接受的方式，把公司实力、团队氛围、办公环境这些软性福利讲清楚。</p>
      </div>
      <ul class="video-grid">${j}</ul>
    </section>
    <section class="explorations" aria-labelledby="explorations-title">
      <div class="explorations-head">
        <h2 id="explorations-title">内容作品</h2>
        <p class="works-eyebrow"><span class="works-tags"><span>这里会展示我的</span>${Y}</span><span class="works-hint">点封面可看原帖 ↗</span></p>
        <p class="works-role"><b>我的职责</b>：与设计师对接视觉方向，按项目整体调性把握推文风格；<br>用秀米、黑科技 E2 等工具制作推文动效，点击展开、左右滑动、动态图块都在这些条目里。</p>
      </div>
      <ul class="explorations-board">${_}${T}</ul>
    </section>

  </main>

  <footer class="footer">
    <h2>Find me online,<br> let’s connect</h2>
    <p>
      <span class="contact-line">欢迎通过微信 / 电话 <a class="social" href="tel:18927134692"><span class="social-pill instagram">18927134692</span></a> 找到我，</span>
      <span class="contact-line">也可以发邮件至 <a class="social" href="mailto:19866612078@163.com"><span class="social-pill email">19866612078@163.com</span></a>。</span>
    </p>
  </footer>

  <dialog id="about-dialog" class="about-dialog" aria-labelledby="about-title">
    <div class="about-panel">
      <div class="about-drag">
        <div class="about-grab" aria-hidden="true"><span></span></div>
        <header><h2 id="about-title">About</h2><button type="button" class="about-close" aria-label="Close"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button></header>
      </div>
      <div class="about-body">
        <div class="bio"><p>我是戴楠，一名在深圳的雇主品牌策略顾问，专注雇主品牌、企业文化与新媒体运营方向。</p><p>三年一线实战：为 21 家企业定制雇主品牌内容与传播全案，主导大型能源央企的校招宣传，也用 AI 把方案构思与内容生成提效约 40%。目前在职，考虑合适的机会。</p></div>
        <div class="headshot"><img class="profile-photo" src="./assets/profile-dai-nan.jpg" alt="戴楠的竖版头像"></div>
        <section aria-labelledby="experience-title"><h3 id="experience-title">职业经历</h3><ol class="experience">${R}</ol></section>
      </div>
    </div>
  </dialog>

  <dialog id="detail-dialog" class="detail-dialog" aria-labelledby="detail-title">
    <div class="detail-panel">
      <header><div><span id="detail-meta"></span><h2 id="detail-title"></h2></div><button type="button" class="detail-close" aria-label="Close"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button></header>
      <div id="detail-content" class="detail-content"></div>
      <dialog id="case-viewer" class="case-viewer" aria-label="放大查看文案">
        <div class="case-viewer-inner">
          <button type="button" class="case-viewer-close" aria-label="关闭">×</button>
          <button type="button" class="case-viewer-nav prev" aria-label="上一篇">←</button>
          <img alt="">
          <button type="button" class="case-viewer-nav next" aria-label="下一篇">→</button>
          <p class="case-viewer-cap"><b></b><span></span></p>
        </div>
      </dialog>
    </div>
  </dialog>
`;const v=window.matchMedia("(prefers-reduced-motion: reduce)"),b=window.matchMedia("(max-width: 700px)");function U(){const e=document.querySelector(".badge-stage");let a,n=!1,i=!1;async function l(){if(!(b.matches||a||n||i)){n=!0;try{const{createBadgeScene:t}=await M(async()=>{const{createBadgeScene:o}=await import("./badge-scene-DEjmUzl0.js");return{createBadgeScene:o}},[],import.meta.url);a=await t(e,{reducedMotion:v,mobileQuery:b})}catch(t){console.error("Could not initialize the interactive badge:",t),e.dataset.renderer="fallback"}finally{n=!1}}}b.addEventListener("change",l);const r=window.requestIdleCallback||(t=>setTimeout(t,900)),s=()=>r(()=>l(),{timeout:2500});b.addEventListener("change",s),document.readyState!=="loading"?s():document.addEventListener("DOMContentLoaded",s,{once:!0})}function W(){const e=document.querySelector(".mobile-lanyard-visual");let a=0,n=v.matches?0:-.35,i=window.scrollY,l=performance.now();function r(s){const t=Math.min(2,(s-l)/16.67);l=s,v.matches||(n+=-a*.028*t,n*=Math.pow(.9,t),a+=n*t,a=Math.max(-6,Math.min(6,a)),e.style.transform=`rotate(${a.toFixed(3)}deg)`),requestAnimationFrame(r)}e.addEventListener("pointerdown",()=>{b.matches&&!v.matches&&(n+=7.5)}),window.addEventListener("scroll",()=>{const s=window.scrollY-i;i=window.scrollY,b.matches&&window.scrollY<window.innerHeight&&!v.matches&&(n-=Math.max(-3,Math.min(3,s*.045)))},{passive:!0}),requestAnimationFrame(r)}function B(){const e=document.querySelector(".work"),a=[...document.querySelectorAll(".project-row")],n=l=>{a.forEach(r=>{r.classList.toggle("active",r===l),r.classList.toggle("muted",r!==l)})},i=()=>a.forEach(l=>l.classList.remove("active","muted"));a.forEach(l=>{l.addEventListener("pointerenter",()=>n(l)),l.addEventListener("focus",()=>n(l)),l.addEventListener("blur",i)}),e.addEventListener("pointerleave",i),document.querySelectorAll(".mobile-strip").forEach(l=>{const r=[...l.nextElementSibling.children];l.addEventListener("scroll",()=>{const s=l.firstElementChild,t=Math.round(l.scrollLeft/(s.offsetWidth+8));r.forEach((o,d)=>o.classList.toggle("on",d===t))},{passive:!0})})}function K(){const e=document.querySelector(".explorations-board"),a=[...document.querySelectorAll(".exploration-card")],n=[...document.querySelectorAll(".category")];let i=null,l=a.length+1;function r(s){e.dataset.filter=s||"",a.forEach((t,o)=>{const d=!s||t.dataset.category===s;if(t.classList.toggle("aside",!d),t.style.setProperty("--filter-x","0px"),t.style.setProperty("--filter-y","0px"),t.style.setProperty("--filter-scale","1"),s&&d&&!b.matches){const c=a.filter(m=>m.dataset.category===s),p=c.indexOf(t),g=Math.min(e.clientWidth*.7,c.length*300),h=e.clientWidth/2-g/2+p*(g/Math.max(1,c.length-1))-(parseFloat(getComputedStyle(t).left)||0)-t.offsetWidth/2,f=e.clientHeight*.48-(parseFloat(getComputedStyle(t).top)||0)-t.offsetHeight/2;t.style.setProperty("--filter-x",`${h}px`),t.style.setProperty("--filter-y",`${f}px`),t.style.setProperty("--filter-scale","1"),t.style.zIndex=`${l+o}`}else if(s&&!d&&!b.matches){const c=o%2?1:-1;t.style.setProperty("--filter-x",`${c*(180+o*12)}px`),t.style.setProperty("--filter-y",`${(o%3-1)*60}px`),t.style.setProperty("--filter-scale",".7")}else t.style.zIndex=`${o+1}`}),n.forEach(t=>{t.classList.toggle("off",!!s&&t.dataset.category!==s),t.setAttribute("aria-pressed",String(i===t.dataset.category))})}n.forEach(s=>{s.addEventListener("click",()=>{i=i===s.dataset.category?null:s.dataset.category,r(i)}),s.addEventListener("pointerenter",t=>{!i&&t.pointerType==="mouse"&&r(s.dataset.category)}),s.addEventListener("pointerleave",t=>{!i&&t.pointerType==="mouse"&&r(null)})}),a.forEach((s,t)=>{const o=s.querySelector(".exploration-media");let d=null,c=!1,p=0,g=0,h=y[t].rotate;function f(){s.style.setProperty("--drag-x",`${p}px`),s.style.setProperty("--drag-y",`${g}px`),s.style.setProperty("--drag-rotate",`${h}deg`)}s.addEventListener("pointerdown",u=>{c=!1,!(b.matches||u.button!==0||i)&&(d={id:u.pointerId,x:u.clientX,y:u.clientY,startX:p,startY:g},s.style.zIndex=`${++l}`)}),window.addEventListener("pointermove",u=>{if(!d||d.id!==u.pointerId)return;const w=u.clientX-d.x,k=u.clientY-d.y;if(!c){if(Math.hypot(w,k)<6)return;c=!0,s.setPointerCapture(u.pointerId),s.classList.add("held")}p=d.startX+w,g=d.startY+k,h=Math.max(-10,Math.min(10,y[t].rotate+w*.025)),f()});const m=u=>{!d||d.id!==u.pointerId||(d=null,s.classList.remove("held"),s.hasPointerCapture(u.pointerId)&&s.releasePointerCapture(u.pointerId),u.type==="pointercancel"&&(c=!1))};window.addEventListener("pointerup",m),window.addEventListener("pointercancel",m),s.addEventListener("lostpointercapture",m),s.addEventListener("keydown",u=>{const w={ArrowLeft:[-16,0],ArrowRight:[16,0],ArrowUp:[0,-16],ArrowDown:[0,16]}[u.key];w&&(u.preventDefault(),p+=w[0],g+=w[1],f())}),o.addEventListener("dragstart",u=>u.preventDefault()),s.addEventListener("click",u=>{c&&u.detail!==0&&(u.preventDefault(),u.stopPropagation()),c=!1},!0)}),window.addEventListener("resize",()=>r(i))}function V(e){e.querySelectorAll("[data-deck]").forEach(a=>{const n=a.querySelector("[data-track]"),i=[...n.querySelectorAll(".case-slide")];if(!i.length)return;const l=a.querySelector("[data-cur]"),r=a.querySelector("[data-dots]");r.innerHTML=i.map((p,g)=>`<button type="button" aria-label="第 ${g+1} 篇"></button>`).join("");const s=[...r.children],t=()=>i[0]?i[0].getBoundingClientRect().width+10:n.clientWidth;function o(){const p=Math.max(0,Math.min(i.length-1,Math.round(n.scrollLeft/t())));l.textContent=String(p+1).padStart(2,"0"),s.forEach((g,h)=>g.classList.toggle("on",h===p))}function d(p){n.scrollTo({left:Math.max(0,Math.min(i.length-1,p))*t(),behavior:v.matches?"auto":"smooth"})}n.addEventListener("scroll",()=>requestAnimationFrame(o),{passive:!0}),a.querySelector("[data-prev]").addEventListener("click",()=>d(Math.round(n.scrollLeft/t())-1)),a.querySelector("[data-next]").addEventListener("click",()=>d(Math.round(n.scrollLeft/t())+1)),s.forEach((p,g)=>p.addEventListener("click",()=>d(g)));const c=i.map(p=>({src:p.querySelector("img").getAttribute("src"),title:p.querySelector("figcaption b").textContent,desc:p.querySelector("figcaption span").textContent}));i.forEach((p,g)=>p.querySelector("img").addEventListener("click",()=>G(c,g))),o()})}const L=new WeakMap;function H(e){if(!e)return null;const a=L.get(e);if(a)return a;const n=e.querySelector("img"),i=e.querySelector(".case-viewer-cap b"),l=e.querySelector(".case-viewer-cap span");let r=[],s=0;function t(){const c=r[s];c&&(n.src=c.src,n.alt=c.title||"",i.textContent=r.length>1?`${c.title}　${s+1} / ${r.length}`:c.title||"",l.textContent=c.desc||"",e.classList.toggle("is-single",r.length<2))}function o(c){r.length<2||(s=(s+c+r.length)%r.length,t())}e.querySelector(".case-viewer-close").addEventListener("click",()=>e.close()),e.querySelector(".case-viewer-nav.prev").addEventListener("click",()=>o(-1)),e.querySelector(".case-viewer-nav.next").addEventListener("click",()=>o(1)),e.addEventListener("keydown",c=>{c.key!=="ArrowLeft"&&c.key!=="ArrowRight"||(c.preventDefault(),o(c.key==="ArrowRight"?1:-1))}),e.addEventListener("click",c=>{c.target===e&&e.close()});const d={open(c,p){r=c,s=p||0,t(),e.open||e.showModal()}};return L.set(e,d),d}function G(e,a){H(document.querySelector("#case-viewer")).open(e,a)}function Q(){const e=document.querySelector("#detail-dialog"),a=e.querySelector("#detail-title"),n=e.querySelector("#detail-meta"),i=e.querySelector("#detail-content");function l(o,d,c){!o||e.open||(a.textContent=d,n.textContent=c,i.innerHTML=o.detail,V(i),e.showModal(),document.documentElement.classList.add("modal-open"),requestAnimationFrame(()=>e.classList.add("shown")))}function r(o){const d=E[o];d&&l(d,d.employer||d.name,d.employer?`${d.name} · ${d.date}`:d.date)}function s(o){const d=q[o];d&&l(d,d.name,`${d.role} · ${d.date}`)}function t(){if(!e.open)return;const o=e.querySelector("#case-viewer");o&&o.open&&o.close(),e.classList.remove("shown");const d=()=>{e.close(),document.documentElement.classList.remove("modal-open")};v.matches?d():window.setTimeout(d,420)}document.querySelectorAll("[data-detail]").forEach(o=>o.addEventListener("click",()=>r(Number(o.dataset.detail)))),document.querySelectorAll("[data-case]").forEach(o=>o.addEventListener("click",()=>s(Number(o.dataset.case)))),e.querySelector(".detail-close").addEventListener("click",t),e.addEventListener("click",o=>{o.target===e&&t()}),e.addEventListener("cancel",o=>{o.preventDefault(),t()})}function X(){const e=document.querySelector("#about-dialog"),a=e.querySelector(".about-panel"),n=e.querySelector(".about-drag");let i=null;function l(){e.open||(e.showModal(),document.documentElement.classList.add("modal-open"),requestAnimationFrame(()=>e.classList.add("shown")))}function r(){if(!e.open)return;e.classList.remove("shown"),a.style.transform="",e.style.backgroundColor="";const t=()=>{e.close(),document.documentElement.classList.remove("modal-open")};v.matches?t():window.setTimeout(t,500)}document.querySelectorAll("[data-open-about]").forEach(t=>t.addEventListener("click",l)),e.querySelector(".about-close").addEventListener("click",r),e.addEventListener("click",t=>{t.target===e&&r()}),e.addEventListener("cancel",t=>{t.preventDefault(),r()}),n.addEventListener("pointerdown",t=>{!b.matches||t.button!==0||t.target.closest("button")||(i={id:t.pointerId,y:t.clientY,offset:0,lastY:t.clientY,lastT:t.timeStamp,velocity:0},n.setPointerCapture(t.pointerId),a.classList.add("dragging"))}),n.addEventListener("pointermove",t=>{if(!i||i.id!==t.pointerId)return;const o=t.clientY-i.y;i.offset=o>=0?o:-6*Math.sqrt(-o),i.velocity=(t.clientY-i.lastY)/Math.max(1,t.timeStamp-i.lastT),i.lastY=t.clientY,i.lastT=t.timeStamp,a.style.transform=`translateY(${i.offset}px)`,e.style.backgroundColor=`rgb(0 0 0 / ${Math.max(0,.18*(1-Math.max(0,i.offset)/a.offsetHeight))})`});const s=t=>{if(!i||i.id!==t.pointerId)return;const o=i.offset>a.offsetHeight/4||i.offset>0&&i.velocity>.4;i=null,a.classList.remove("dragging"),a.style.transform="",e.style.backgroundColor="",o&&r()};n.addEventListener("pointerup",s),n.addEventListener("pointercancel",s),e.querySelector(".about-close").addEventListener("pointerdown",t=>t.stopPropagation())}U();W();B();K();X();Q();
