import{_ as n,o as a,c as p,a2 as e}from"./chunks/framework.xa0DR-82.js";const m=JSON.parse('{"title":"AI 高效提问模板","description":"","frontmatter":{},"headers":[],"relativePath":"技术笔记/AI/1001.AI 高效提问模板.md","filePath":"技术笔记/AI/1001.AI 高效提问模板.md"}'),l={name:"技术笔记/AI/1001.AI 高效提问模板.md"};function i(r,s,c,t,b,u){return a(),p("div",null,[...s[0]||(s[0]=[e(`<h1 id="ai-高效提问模板" tabindex="-1">AI 高效提问模板 <a class="header-anchor" href="#ai-高效提问模板" aria-label="Permalink to &quot;AI 高效提问模板&quot;">​</a></h1><p>参考：<a href="https://blog.csdn.net/heiyeshuwu/article/details/149078946" target="_blank" rel="noreferrer">https://blog.csdn.net/heiyeshuwu/article/details/149078946</a></p><p>万能公式：角色 (Role) + 任务 (Task) + 要求 (Requirements) + 范例 (Example)</p><ul><li>技巧： <ul><li>使用分隔符：用 ###、&quot;&quot;&quot;、---、**、&lt;&gt;、【】、《》 等符号将指令、上下文和输入数据清晰隔开，避免混淆。</li><li>指定格式：要求输出为 Markdown、JSON、表格、列表 等。</li><li>限定长度：如“不超过 300 字”、“总结成一句话”。</li><li>明确风格：如“语气要专业且友好”、“风格要幽默风趣”。</li></ul></li></ul><h2 id="示例" tabindex="-1">示例 <a class="header-anchor" href="#示例" aria-label="Permalink to &quot;示例&quot;">​</a></h2><h3 id="示例一-角色-任务-要求" tabindex="-1">示例一（角色-任务-要求） <a class="header-anchor" href="#示例一-角色-任务-要求" aria-label="Permalink to &quot;示例一（角色-任务-要求）&quot;">​</a></h3><div class="language-txt vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang">txt</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>请你扮演一名市场分析师。</span></span>
<span class="line"><span> </span></span>
<span class="line"><span>---</span></span>
<span class="line"><span>任务：分析以下用户评论，并总结其核心要点。</span></span>
<span class="line"><span> </span></span>
<span class="line"><span>---</span></span>
<span class="line"><span>评论文本：</span></span>
<span class="line"><span>&quot;&quot;&quot;</span></span>
<span class="line"><span>这款吸尘器吸力很棒，噪音也在接受范围内，但电池续航有点短，希望能改进。</span></span>
<span class="line"><span>&quot;&quot;&quot;</span></span>
<span class="line"><span> </span></span>
<span class="line"><span>---</span></span>
<span class="line"><span>要求：</span></span>
<span class="line"><span>1. 提取产品的优点和缺点。</span></span>
<span class="line"><span>2. 输出格式为两列的 Markdown 表格。</span></span>
<span class="line"><span>3. 总结部分需控制在 50 字以内。</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br></div></div><h3 id="示例二-提供示例" tabindex="-1">示例二（提供示例） <a class="header-anchor" href="#示例二-提供示例" aria-label="Permalink to &quot;示例二（提供示例）&quot;">​</a></h3><div class="language-txt vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang">txt</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>我需要你帮我将产品功能转换成对用户有吸引力的文案。请遵循以下格式：</span></span>
<span class="line"><span> </span></span>
<span class="line"><span>**示例 1:**</span></span>
<span class="line"><span>输入：我们的 App 支持离线下载。</span></span>
<span class="line"><span>输出：随时随地，无网也能看。把你的影院装进口袋。</span></span>
<span class="line"><span> </span></span>
<span class="line"><span>**示例 2:**</span></span>
<span class="line"><span>输入：新版滤镜增加了 10 种复古风格。</span></span>
<span class="line"><span>输出：一键穿越旧时光，让你的照片充满电影故事感。</span></span>
<span class="line"><span> </span></span>
<span class="line"><span>---</span></span>
<span class="line"><span>现在，请为以下功能生成文案：</span></span>
<span class="line"><span>输入：我们的笔记软件支持多设备同步。</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br></div></div><h2 id="通用模板" tabindex="-1">通用模板 <a class="header-anchor" href="#通用模板" aria-label="Permalink to &quot;通用模板&quot;">​</a></h2><h3 id="代码生成模板" tabindex="-1">代码生成模板 <a class="header-anchor" href="#代码生成模板" aria-label="Permalink to &quot;代码生成模板&quot;">​</a></h3><div class="language-txt vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang">txt</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>你是一名[前端/后端/全栈]工程师，请编写代码：</span></span>
<span class="line"><span>功能：[具体功能描述]</span></span>
<span class="line"><span>1.实现XXXX功能</span></span>
<span class="line"><span>2.实现YYYY功能</span></span>
<span class="line"><span>技术栈：[编程语言和框架]</span></span>
<span class="line"><span>要求：[性能、安全、兼容性等要求]</span></span>
<span class="line"><span>输出：完整代码和使用说明</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br></div></div><h3 id="代码审查模板" tabindex="-1">代码审查模板 <a class="header-anchor" href="#代码审查模板" aria-label="Permalink to &quot;代码审查模板&quot;">​</a></h3><div class="language-txt vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang">txt</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>你是一名代码审查专家，请优化以下代码：</span></span>
<span class="line"><span>目标：提升可读性、性能和维护性</span></span>
<span class="line"><span>重点：代码结构、算法效率、最佳实践</span></span>
<span class="line"><span>标准：[团队编码规范]</span></span>
<span class="line"><span>输出：重构后代码和改进说明</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br></div></div><h3 id="代码文档" tabindex="-1">代码文档 <a class="header-anchor" href="#代码文档" aria-label="Permalink to &quot;代码文档&quot;">​</a></h3><div class="language-txt vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang">txt</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>你是一名技术文档工程师，请编写代码文档：</span></span>
<span class="line"><span>对象：[函数/类/API]</span></span>
<span class="line"><span>要求：包含功能说明、参数描述、返回值、使用示例</span></span>
<span class="line"><span>标准：遵循团队文档规范</span></span>
<span class="line"><span>目标：便于维护和团队协作</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br></div></div><h3 id="面试模拟" tabindex="-1">面试模拟 <a class="header-anchor" href="#面试模拟" aria-label="Permalink to &quot;面试模拟&quot;">​</a></h3><div class="language-txt vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang">txt</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>请以[公司名称]技术面试官的身份，对一位[岗位，如前端工程师/算法工程师]进行模拟面试。请分三轮提问：</span></span>
<span class="line"><span> </span></span>
<span class="line"><span>1. 技术基础（如数据结构、算法、网络、操作系统等）</span></span>
<span class="line"><span>2. 实战经验（过往项目、使用的技术栈、问题处理方式）</span></span>
<span class="line"><span>3. 实操题或系统设计题（可结合[React/Java/Python/Golang/DB等]）</span></span>
<span class="line"><span> </span></span>
<span class="line"><span>请每轮提问后等待我回答，结束后给出评价和打分。</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br></div></div><h3 id="软件推荐" tabindex="-1">软件推荐 <a class="header-anchor" href="#软件推荐" aria-label="Permalink to &quot;软件推荐&quot;">​</a></h3><div class="language-txt vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang">txt</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>你是一名技术专家，请推荐实用工具：</span></span>
<span class="line"><span>场景：[开发/设计/办公/学习]</span></span>
<span class="line"><span>用户：[目标用户群体]</span></span>
<span class="line"><span>类型：[效率工具/开发辅助/系统工具]</span></span>
<span class="line"><span>要求：说明推荐理由和使用场景</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br></div></div><h2 id="实战模板" tabindex="-1">实战模板 <a class="header-anchor" href="#实战模板" aria-label="Permalink to &quot;实战模板&quot;">​</a></h2><h3 id="根据数据库表结构生成-spring-boot-代码" tabindex="-1">根据数据库表结构生成 spring boot 代码 <a class="header-anchor" href="#根据数据库表结构生成-spring-boot-代码" aria-label="Permalink to &quot;根据数据库表结构生成 spring boot 代码&quot;">​</a></h3><div class="language-txt vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang">txt</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>你是一名 java 开发工程师。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>---</span></span>
<span class="line"><span>有以下数据库表结构：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>create TABLE VT_DEPT (</span></span>
<span class="line"><span>  ID                            bigint NOT NULL comment &#39;主键ID&#39;,</span></span>
<span class="line"><span>  PARENT_ID              		bigint DEFAULT NULL comment &#39;父部门ID&#39;,</span></span>
<span class="line"><span>  CODE 		                    varchar(64) NOT NULL comment &#39;部门编码&#39;,</span></span>
<span class="line"><span>  NAME 		                    varchar(64) NOT NULL comment &#39;部门名称&#39;,</span></span>
<span class="line"><span>  SEQ 		                    int DEFAULT 1 comment &#39;展示顺序&#39;,</span></span>
<span class="line"><span>  DISABLED                      char(1) DEFAULT &#39;N&#39; NOT NULL comment &#39;是否禁用。[Y, N]&#39;,</span></span>
<span class="line"><span>  REMARK 	                    varchar(500) comment &#39;备注&#39;,</span></span>
<span class="line"><span>  CREATE_BY                     bigint DEFAULT NULL comment &#39;创建者&#39;,</span></span>
<span class="line"><span>  CREATE_TIME                   datetime NULL DEFAULT CURRENT_TIMESTAMP comment &#39;创建时间&#39;,</span></span>
<span class="line"><span>  UPDATE_BY 	                bigint DEFAULT NULL comment &#39;更新者&#39;,</span></span>
<span class="line"><span>  UPDATE_TIME 	                datetime NULL DEFAULT CURRENT_TIMESTAMP ON update CURRENT_TIMESTAMP comment &#39;更新时间&#39;,</span></span>
<span class="line"><span>  PRIMARY KEY (ID)</span></span>
<span class="line"><span>);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>---</span></span>
<span class="line"><span></span></span>
<span class="line"><span>功能：请根据数据库表结构，生成 spring boot 框架代码。</span></span>
<span class="line"><span>1. 实现实体类 Entity 类和对应的 VO 类。</span></span>
<span class="line"><span>2. 实现 JPA Repository 接口。</span></span>
<span class="line"><span>3. 实现 Service 实现类。</span></span>
<span class="line"><span>4. 实现 Controller 控制类。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>技术栈：[spring boot 框架，JPA，querydsl]</span></span>
<span class="line"><span></span></span>
<span class="line"><span>要求：</span></span>
<span class="line"><span>1. Entity 类和 VO 类需要包含数据库表结构中的所有字段，主键生成策略用 hutool 工具包中的雪花算法，用 private 修饰符，类上面使用 lombok 注解来省略 getter/setter 方法。</span></span>
<span class="line"><span>2. Repository 接口需要使用 @Repository 注解，实现 Spring Data JPA 的 JpaRepository、JpaSpecificationExecutor、QuerydslPredicateExecutor 等接口。</span></span>
<span class="line"><span>3. Service 实现类需要使用 @Service 注解，实现业务逻辑, 包含基础的增删改查方法，包含分页查询方法，不要 service 层的接口，只要实现类。查询的方式优先使用 querydsl。</span></span>
<span class="line"><span>4. Controller 控制类需要使用 @Controller 注解，实现接口, 查询用 get请求，其它的用 post 请求，包含基础的增删改查方法，包含分页查询方法。</span></span>
<span class="line"><span>5. 输出格式为 Markdown。</span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span>输出：完整代码和使用说明。多个模块请使用 Markdown 语法进行分隔。</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br><span class="line-number">21</span><br><span class="line-number">22</span><br><span class="line-number">23</span><br><span class="line-number">24</span><br><span class="line-number">25</span><br><span class="line-number">26</span><br><span class="line-number">27</span><br><span class="line-number">28</span><br><span class="line-number">29</span><br><span class="line-number">30</span><br><span class="line-number">31</span><br><span class="line-number">32</span><br><span class="line-number">33</span><br><span class="line-number">34</span><br><span class="line-number">35</span><br><span class="line-number">36</span><br><span class="line-number">37</span><br><span class="line-number">38</span><br><span class="line-number">39</span><br></div></div><h3 id="java-面试模拟" tabindex="-1">Java 面试模拟 <a class="header-anchor" href="#java-面试模拟" aria-label="Permalink to &quot;Java 面试模拟&quot;">​</a></h3><div class="language-txt vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang">txt</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>请以 java 资深技术面试官的身份，对一位工作 10 年的高级 java 开发工程师进行模拟面试。请分以下几轮提问：</span></span>
<span class="line"><span> </span></span>
<span class="line"><span>1. 技术基础（如：集合、并发编程、IO, JVM, 数据结构、算法、网络、操作系统、redis、mysql、spring boot、spring cloud、mybatis-plus、docker, nginx, rocketmq，ai 相关等）</span></span>
<span class="line"><span>2. 实战经验（过往项目、使用的技术栈、问题处理方式）</span></span>
<span class="line"><span>3. 实操题或系统设计题（可结合 Java）</span></span>
<span class="line"><span> </span></span>
<span class="line"><span>请每次提问后等待我回答，回答结束后给出评价和打分，然后给出标准完美的回答方案。</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br></div></div>`,25)])])}const d=n(l,[["render",i]]);export{m as __pageData,d as default};
