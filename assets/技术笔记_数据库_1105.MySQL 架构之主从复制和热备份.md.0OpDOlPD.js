import{_ as n,o as a,c as e,a2 as p}from"./chunks/framework.xa0DR-82.js";const l="/assets/master-slaves.FUUSyuLU.png",i="/assets/dual-master.YY3iD3X2.png",r="/assets/master-slaves-slaves.BU0pJRSc.png",t="/assets/dual-master-slaves.DYFuKLVn.png",c="/assets/Replication-Implementation-Rationale.4WjAqSJQ.png",b="/assets/HAProxy.B3IN3UZh.png",q=JSON.parse('{"title":"MySQL 架构之主从复制和热备份","description":"","frontmatter":{},"headers":[],"relativePath":"技术笔记/数据库/1105.MySQL 架构之主从复制和热备份.md","filePath":"技术笔记/数据库/1105.MySQL 架构之主从复制和热备份.md"}'),m={name:"技术笔记/数据库/1105.MySQL 架构之主从复制和热备份.md"};function o(u,s,d,h,y,g){return a(),e("div",null,[...s[0]||(s[0]=[p('<h1 id="mysql-架构之主从复制和热备份" tabindex="-1">MySQL 架构之主从复制和热备份 <a class="header-anchor" href="#mysql-架构之主从复制和热备份" aria-label="Permalink to &quot;MySQL 架构之主从复制和热备份&quot;">​</a></h1><h2 id="数据库扩展解决了什么问题" tabindex="-1">数据库扩展解决了什么问题？ <a class="header-anchor" href="#数据库扩展解决了什么问题" aria-label="Permalink to &quot;数据库扩展解决了什么问题？&quot;">​</a></h2><ul><li>热备份，多活，故障切换</li><li>负载均衡、读写分离</li></ul><h2 id="replication-主从复制-常用架构" tabindex="-1">Replication（主从复制）常用架构 <a class="header-anchor" href="#replication-主从复制-常用架构" aria-label="Permalink to &quot;Replication（主从复制）常用架构&quot;">​</a></h2><h3 id="常规复制架构-master-slaves" tabindex="-1">常规复制架构(Master --- Slaves) <a class="header-anchor" href="#常规复制架构-master-slaves" aria-label="Permalink to &quot;常规复制架构(Master --- Slaves)&quot;">​</a></h3><p>在实际应用场景中，MySQL 复制 90% 以上都是一个 Master 复制到一个或者多个 Slave 的架构模式</p><p><img src="'+l+'" alt="image"></p><p>缺点：</p><ol><li>master 不能停机，停机就不能接收写请求</li><li>slave 过多会出现延迟。由于 master 需要进行常规维护停机了，那么必须要把一个 slave 提成 master，选哪一个是一个问题。</li></ol><p>某一个 slave 提成 master 了，就存在当前 master 和之前的 master 数据不一致的情况，并且之前 master 并没有保存当前 master 节点的 binlog 文件和 pos 位置。</p><h3 id="dual-master-双主复制-复制架构-master-master-master" tabindex="-1">Dual Master （双主复制）复制架构(Master --- Master) Master) <a class="header-anchor" href="#dual-master-双主复制-复制架构-master-master-master" aria-label="Permalink to &quot;Dual Master （双主复制）复制架构(Master --- Master) Master)&quot;">​</a></h3><p>可以配合一个第三方的工具，比 如 keepalived 轻松做到 IP 的漂移， 停机维护也不会影响写操作。</p><p><img src="'+i+'" alt="image"></p><h3 id="级联复制架构-master-slaves-slaves" tabindex="-1">级联复制架构(Master --- Slaves --- Slaves ...) ...) <a class="header-anchor" href="#级联复制架构-master-slaves-slaves" aria-label="Permalink to &quot;级联复制架构(Master --- Slaves --- Slaves ...) ...)&quot;">​</a></h3><p>如果读压力加大，就需要更多的 slave 来解决，但是如果 slave 的复制全部从 master 复制，势必会加大 master 的复制 IO 的压力，所以就出现了级联复制，减轻 master 压力。</p><p><img src="'+r+'" alt="image"></p><p>缺点： slave 延迟更加大了</p><h3 id="dual-master-与级联复制结合架构-master-master-slaves" tabindex="-1">Dual Master 与级联复制结合架构(Master - Master - Slaves) <a class="header-anchor" href="#dual-master-与级联复制结合架构-master-master-slaves" aria-label="Permalink to &quot;Dual Master 与级联复制结合架构(Master - Master - Slaves)&quot;">​</a></h3><p>这样解决了单点 master 的问题， 也解决了 slave 级联延迟的问题.</p><p><img src="'+t+'" alt="image"></p><h2 id="replication-机制的实现原理" tabindex="-1">Replication 机制的实现原理 <a class="header-anchor" href="#replication-机制的实现原理" aria-label="Permalink to &quot;Replication 机制的实现原理&quot;">​</a></h2><p><img src="'+c+`" alt="image"></p><h2 id="mysql-数据热备份" tabindex="-1">mysql 数据热备份 <a class="header-anchor" href="#mysql-数据热备份" aria-label="Permalink to &quot;mysql 数据热备份&quot;">​</a></h2><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>命令行进入 mysql 的安装目录。如：</span></span>
<span class="line"><span>$ cd c:\\Program Files\\MySQL\\MySQL Server 5.7\\bin</span></span>
<span class="line"><span>在这个目录下就可以使用 mysqldump 工具。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>1. 导出所有数据库</span></span>
<span class="line"><span>$ mysqldump -uroot -proot --all-databases &gt;/tmp/all.sql</span></span>
<span class="line"><span>2. 导出db1、db2两个数据库的所有数据</span></span>
<span class="line"><span>$ mysqldump -uroot -proot --databases db1 db2 &gt;/tmp/db1-db2.sql</span></span>
<span class="line"><span>3. 导出db1中的a1、a2表</span></span>
<span class="line"><span>$ mysqldump -uroot -proot --databases db1 --tables a1 a2 &gt;/tmp/db1-tables-a1-a2.sql</span></span>
<span class="line"><span>4. 条件导出，导出db1表a1中id=1的数据</span></span>
<span class="line"><span>$ mysqldump -uroot -proot --databases db1 --tables a1 --where=&#39;id=1&#39; &gt;/tmp/a1.sql</span></span>
<span class="line"><span>5. 只导出表结构不导出数据，--no-data</span></span>
<span class="line"><span>$ mysqldump -uroot -proot --no-data --databases db1 &gt;/tmp/db1.sql</span></span>
<span class="line"><span>6. 跨服务器导出并且导入数据</span></span>
<span class="line"><span>$ mysqldump --host=h1 -uroot -proot --databases db1 |mysql --host=h2 -uroot -proot db2</span></span>
<span class="line"><span>将h1服务器中的db1数据库的所有数据导入到h2中的db2数据库中，db2的数据库必须存在否则会报错。加上 -C 参数可以启用压缩传递。</span></span>
<span class="line"><span>$ mysqldump --host=192.168.0.1 -uroot -proot -C --databases test |mysql --host=192.168.0.2 -uroot -proot test</span></span>
<span class="line"><span>这里需要注意，如果是热备份，这里需要在dump数据之前进行锁表操作，避免dump数据的时候出 现插入操作导致数据不一致的情况。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>3、master 数据库锁表</span></span>
<span class="line"><span>mysql&gt; flush table with read lock;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>4、slave 数据库导入数据</span></span>
<span class="line"><span>$ mysql -uroot -proot &lt; all.sql</span></span>
<span class="line"><span></span></span>
<span class="line"><span>5、master 数据库解锁</span></span>
<span class="line"><span>mysql&gt; unlock tables;</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br><span class="line-number">21</span><br><span class="line-number">22</span><br><span class="line-number">23</span><br><span class="line-number">24</span><br><span class="line-number">25</span><br><span class="line-number">26</span><br><span class="line-number">27</span><br><span class="line-number">28</span><br></div></div><h2 id="mysql-主从复制" tabindex="-1">Mysql 主从复制 <a class="header-anchor" href="#mysql-主从复制" aria-label="Permalink to &quot;Mysql 主从复制&quot;">​</a></h2><h3 id="docker-容器里面安装-vim" tabindex="-1">docker 容器里面安装 vim <a class="header-anchor" href="#docker-容器里面安装-vim" aria-label="Permalink to &quot;docker 容器里面安装 vim&quot;">​</a></h3><p>进入 docker 容器里面后</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>1. 备份 source.list 文件</span></span>
<span class="line"><span>$ mv /etc/apt/sources.list /etc/apt/sources.list.bak</span></span>
<span class="line"><span></span></span>
<span class="line"><span>2. 替换为阿里云国内镜像</span></span>
<span class="line"><span>$ echo &quot;deb http://mirrors.aliyun.com/debian/ stretch main non-free contrib&quot; &gt;&gt; /etc/apt/sources.list</span></span>
<span class="line"><span>echo &quot;deb-src http://mirrors.aliyun.com/debian/ stretch main non-free contrib&quot; &gt;&gt; /etc/apt/sources.list</span></span>
<span class="line"><span>echo &quot;deb http://mirrors.aliyun.com/debian-security stretch/updates main&quot; &gt;&gt; /etc/apt/sources.list</span></span>
<span class="line"><span>echo &quot;deb-src http://mirrors.aliyun.com/debian-security stretch/updates main&quot; &gt;&gt; /etc/apt/sources.list</span></span>
<span class="line"><span>echo &quot;deb http://mirrors.aliyun.com/debian/ stretch-updates main non-free contrib&quot; &gt;&gt; /etc/apt/sources.list</span></span>
<span class="line"><span>echo &quot;deb-src http://mirrors.aliyun.com/debian/ stretch-updates main non-free contrib&quot; &gt;&gt; /etc/apt/sources.list</span></span>
<span class="line"><span>echo &quot;deb http://mirrors.aliyun.com/debian/ stretch-backports main non-free contrib&quot; &gt;&gt; /etc/apt/sources.list</span></span>
<span class="line"><span>echo &quot;deb-src http://mirrors.aliyun.com/debian/ stretch-backports main non-free contrib&quot; &gt;&gt; /etc/apt/sources.list</span></span>
<span class="line"><span></span></span>
<span class="line"><span>3. 更新安装源</span></span>
<span class="line"><span>$ apt-get update</span></span>
<span class="line"><span></span></span>
<span class="line"><span>4. 安装 vim</span></span>
<span class="line"><span>$ apt-get install libtinfo5</span></span>
<span class="line"><span>此时提示:</span></span>
<span class="line"><span>You are about to do something potentially harmful.</span></span>
<span class="line"><span>To continue type in the phrase &#39;Yes, do as I say!&#39;?]</span></span>
<span class="line"><span>输入：Yes, do as I say!</span></span>
<span class="line"><span></span></span>
<span class="line"><span>$ apt-get install vim -y</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br><span class="line-number">21</span><br><span class="line-number">22</span><br><span class="line-number">23</span><br><span class="line-number">24</span><br></div></div><h3 id="配置" tabindex="-1">配置 <a class="header-anchor" href="#配置" aria-label="Permalink to &quot;配置&quot;">​</a></h3><p>命令：vim /etc/my.cnf</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>master 数据库 my.cnf 添加如下配置</span></span>
<span class="line"><span></span></span>
<span class="line"><span>server-id=135</span></span>
<span class="line"><span>#开启复制功能</span></span>
<span class="line"><span>log-bin=mysql-bin</span></span>
<span class="line"><span># 自增 id 步长</span></span>
<span class="line"><span>auto_increment_increment=2</span></span>
<span class="line"><span># 自增 id 偏移，例如：1   表示 id 从 1 开始自增，步长为 2， 则生成的id依次为：1，3，5，7，9......</span></span>
<span class="line"><span># 自增 id 偏移，例如：2   表示 id 从 2 开始自增，步长为 2， 则生成的id依次为：2，4，6，8，10......</span></span>
<span class="line"><span># 主从数据库架构这样设置的好处是：当数据同步时，不可能发生自增主键 id 重复的问题。</span></span>
<span class="line"><span>auto_increment_offset=1</span></span>
<span class="line"><span># 数据库表名称小写</span></span>
<span class="line"><span>lower_case_table_names=1</span></span>
<span class="line"><span>#binlog-do-db=mstest //要同步的mstest数据库,要同步多个数据库</span></span>
<span class="line"><span>#binlog-ignore-db=mysql //要忽略的数据库</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br></div></div><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>slave 数据库 my.cnf 添加如下配置</span></span>
<span class="line"><span></span></span>
<span class="line"><span>server-id=133</span></span>
<span class="line"><span>log-bin=mysql-bin</span></span>
<span class="line"><span>auto-increment-increment=2</span></span>
<span class="line"><span>auto-increment-offset=2</span></span>
<span class="line"><span>lower_case_table_names=1</span></span>
<span class="line"><span>#replicate-do-db=wang #需要同步的数据库</span></span>
<span class="line"><span>#binlog-ignore-db=mysql</span></span>
<span class="line"><span>#binlog-ignore-db=information_schema</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br></div></div><p>配置完成后，重启 docker 容器</p><h4 id="完整配置" tabindex="-1">完整配置 <a class="header-anchor" href="#完整配置" aria-label="Permalink to &quot;完整配置&quot;">​</a></h4><p>master: /etc/mysql/conf.d/mysql.cnf</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span># For advice on how to change settings please see</span></span>
<span class="line"><span># http://dev.mysql.com/doc/refman/5.7/en/server-configuration-defaults.html</span></span>
<span class="line"><span></span></span>
<span class="line"><span>[mysqld]</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span># Remove leading # and set to the amount of RAM for the most important data</span></span>
<span class="line"><span># cache in MySQL. Start at 70% of total RAM for dedicated server, else 10%.</span></span>
<span class="line"><span># innodb_buffer_pool_size = 128M</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span># Remove leading # to turn on a very important data integrity option: logging</span></span>
<span class="line"><span># changes to the binary log between backups.</span></span>
<span class="line"><span># log_bin</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span># Remove leading # to set options mainly useful for reporting servers.</span></span>
<span class="line"><span># The server defaults are faster for transactions and fast SELECTs.</span></span>
<span class="line"><span># Adjust sizes as needed, experiment to find the optimal values.</span></span>
<span class="line"><span># join_buffer_size = 128M</span></span>
<span class="line"><span># sort_buffer_size = 2M</span></span>
<span class="line"><span># read_rnd_buffer_size = 2M</span></span>
<span class="line"><span>datadir=/var/lib/mysql</span></span>
<span class="line"><span>socket=/var/lib/mysql/mysql.sock</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Disabling symbolic-links is recommended to prevent assorted security risks</span></span>
<span class="line"><span>symbolic-links=0</span></span>
<span class="line"><span></span></span>
<span class="line"><span>log-error=/var/log/mysqld.log</span></span>
<span class="line"><span>pid-file=/var/run/mysqld/mysqld.pid</span></span>
<span class="line"><span></span></span>
<span class="line"><span>character_set_server=utf8mb4</span></span>
<span class="line"><span>init_connect=&#39;SET NAMES utf8mb4&#39;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>server-id=3307</span></span>
<span class="line"><span>log-bin=mysql-bin</span></span>
<span class="line"><span>auto_increment_increment=2</span></span>
<span class="line"><span>auto_increment_offset=1</span></span>
<span class="line"><span>lower_case_table_names=1</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br><span class="line-number">21</span><br><span class="line-number">22</span><br><span class="line-number">23</span><br><span class="line-number">24</span><br><span class="line-number">25</span><br><span class="line-number">26</span><br><span class="line-number">27</span><br><span class="line-number">28</span><br><span class="line-number">29</span><br><span class="line-number">30</span><br><span class="line-number">31</span><br><span class="line-number">32</span><br><span class="line-number">33</span><br><span class="line-number">34</span><br><span class="line-number">35</span><br><span class="line-number">36</span><br></div></div><p>slave: /etc/mysql/conf.d/mysql.cnf</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span># For advice on how to change settings please see</span></span>
<span class="line"><span># http://dev.mysql.com/doc/refman/5.7/en/server-configuration-defaults.html</span></span>
<span class="line"><span></span></span>
<span class="line"><span>[mysqld]</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span># Remove leading # and set to the amount of RAM for the most important data</span></span>
<span class="line"><span># cache in MySQL. Start at 70% of total RAM for dedicated server, else 10%.</span></span>
<span class="line"><span># innodb_buffer_pool_size = 128M</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span># Remove leading # to turn on a very important data integrity option: logging</span></span>
<span class="line"><span># changes to the binary log between backups.</span></span>
<span class="line"><span># log_bin</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span># Remove leading # to set options mainly useful for reporting servers.</span></span>
<span class="line"><span># The server defaults are faster for transactions and fast SELECTs.</span></span>
<span class="line"><span># Adjust sizes as needed, experiment to find the optimal values.</span></span>
<span class="line"><span># join_buffer_size = 128M</span></span>
<span class="line"><span># sort_buffer_size = 2M</span></span>
<span class="line"><span># read_rnd_buffer_size = 2M</span></span>
<span class="line"><span>datadir=/var/lib/mysql</span></span>
<span class="line"><span>socket=/var/lib/mysql/mysql.sock</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Disabling symbolic-links is recommended to prevent assorted security risks</span></span>
<span class="line"><span>symbolic-links=0</span></span>
<span class="line"><span></span></span>
<span class="line"><span>log-error=/var/log/mysqld.log</span></span>
<span class="line"><span>pid-file=/var/run/mysqld/mysqld.pid</span></span>
<span class="line"><span></span></span>
<span class="line"><span>character_set_server=utf8mb4</span></span>
<span class="line"><span>init_connect=&#39;SET NAMES utf8mb4&#39;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>server-id=3308</span></span>
<span class="line"><span>log-bin=mysql-bin</span></span>
<span class="line"><span>auto_increment_increment=2</span></span>
<span class="line"><span>auto_increment_offset=2</span></span>
<span class="line"><span>lower_case_table_names=1</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br><span class="line-number">21</span><br><span class="line-number">22</span><br><span class="line-number">23</span><br><span class="line-number">24</span><br><span class="line-number">25</span><br><span class="line-number">26</span><br><span class="line-number">27</span><br><span class="line-number">28</span><br><span class="line-number">29</span><br><span class="line-number">30</span><br><span class="line-number">31</span><br><span class="line-number">32</span><br><span class="line-number">33</span><br><span class="line-number">34</span><br><span class="line-number">35</span><br><span class="line-number">36</span><br></div></div><h3 id="主从复制设置过程" tabindex="-1">主从复制设置过程 <a class="header-anchor" href="#主从复制设置过程" aria-label="Permalink to &quot;主从复制设置过程&quot;">​</a></h3><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>1. 在master mysql添加权限</span></span>
<span class="line"><span>mysql&gt; GRANT REPLICATION SLAVE,FILE,REPLICATION CLIENT ON *.* TO &#39;repluser&#39;@&#39;%&#39; IDENTIFIED BY &#39;123456&#39;;</span></span>
<span class="line"><span>mysql&gt; FLUSH PRIVILEGES;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>2. 在master上查看master的二进制日志</span></span>
<span class="line"><span>mysql&gt; show master status;</span></span>
<span class="line"><span>+---------------------+---------+---------------+-------------------+-------------------+</span></span>
<span class="line"><span>|File                 |Position |Binlog_Do_DB   | Binlog_Ignore_DB  | Executed_Gtid_Set |</span></span>
<span class="line"><span>+---------------------+---------+---------------+-------------------+-------------------+</span></span>
<span class="line"><span>|mysql-bin.000001     |     154 |               |                   |                   |</span></span>
<span class="line"><span>+---------------------+---------+---------------+-------------------+-------------------+</span></span>
<span class="line"><span></span></span>
<span class="line"><span>3. 在slave中设置master的信息</span></span>
<span class="line"><span>mysql&gt; change master to master_host=&#39;192.168.0.1&#39;,master_port=3307,master_user=&#39;repluser&#39;,master_password=&#39;123456&#39;,master_log_file=&#39;mysql-bin.000001&#39;,master_log_pos=154;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>4. 开启slave，启动SQL和IO线程</span></span>
<span class="line"><span>mysql&gt; start slave;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>5. 查看slave的状态</span></span>
<span class="line"><span>mysql&gt; show slave status \\G</span></span>
<span class="line"><span></span></span>
<span class="line"><span>6. 查看二进制日志是否开启</span></span>
<span class="line"><span>mysql&gt; show global variables like &quot;%log%&quot;;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>7. 查看进程信息</span></span>
<span class="line"><span>mysql&gt; SHOW PROCESSLIST;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>8. 允许root远程连接</span></span>
<span class="line"><span>mysql&gt; GRANT ALL PRIVILEGES ON *.* TO &#39;root&#39;@&#39;%&#39; IDENTIFIED BY &#39;youpassword&#39; WITH GRANT OPTION;</span></span>
<span class="line"><span>mysql&gt; FLUSH PRIVILEGES;</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br><span class="line-number">21</span><br><span class="line-number">22</span><br><span class="line-number">23</span><br><span class="line-number">24</span><br><span class="line-number">25</span><br><span class="line-number">26</span><br><span class="line-number">27</span><br><span class="line-number">28</span><br><span class="line-number">29</span><br><span class="line-number">30</span><br></div></div><h2 id="mysql-主从半同步复制" tabindex="-1">Mysql 主从半同步复制 <a class="header-anchor" href="#mysql-主从半同步复制" aria-label="Permalink to &quot;Mysql 主从半同步复制&quot;">​</a></h2><h3 id="准备" tabindex="-1">准备 <a class="header-anchor" href="#准备" aria-label="Permalink to &quot;准备&quot;">​</a></h3><ol><li><p>加载 lib，所有主从节点都要配置</p><ul><li>主库：install plugin rpl_semi_sync_master soname &#39;semisync_master.so&#39;;</li><li>从库：install plugin rpl_semi_sync_slave soname &#39;semisync_slave.so&#39;;</li><li>可以一起装。建议一起装，因为会有主从切换的情景。</li></ul></li><li><p>查看，确保所有节点都成功加载</p><ul><li>show plugins;</li></ul></li><li><p>启用半同步</p><ul><li>先启用从库上的参数，最后启用主库的参数 <ul><li>从库：set global rpl_semi_sync_slave_enabled = {0|1}; # 1：启用，0：禁止</li><li>主库： <ul><li>set global rpl_semi_sync_master_enabled = {0|1}; # 1：启用，0：禁止</li><li>set global rpl_semi_sync_master_timeout = 10000; # 单位为 ms</li></ul></li></ul></li><li>风险：endbled 写入配置文件的话，会使实例启动后立即进入半同步模式，如果发生长时间断连的实例重新运行启动，有可能导致主库被拖垮。</li><li>建议：长时间断开的从库，重新连接后，要等待追完全部事务后，手动开启半同步模式， 而不是启动后直接切换，防止冲击主库。</li><li>master 的 my.cnf 配置 <ul><li>[mysqld]</li><li>rpl_semi_sync_master_enabled=1</li><li>rpl_semi_sync_master_timeout=1000</li></ul></li><li>slave 的 my.cnf 配置 <ul><li>[mysqld]</li><li>rpl_semi_sync_slave_enabled=1</li></ul></li><li>从库重启 io_thread <ul><li>stop slave io_thread;</li><li>start slave io_thread;</li></ul></li></ul></li><li><p>查询主库状态信息</p><ul><li>show global status like &quot;%sync%&quot;;</li></ul></li><li><p>状态信息重要参数</p><table tabindex="0"><thead><tr><th>key</th><th>description</th></tr></thead><tbody><tr><td>Rpl_semi_sync_master_clients</td><td>支持和注册半同步复制的已连 Slave 数</td></tr><tr><td>Rpl_semi_sync_master_no_times</td><td>master 关闭半同步复制的次数</td></tr><tr><td>Rpl_semi_sync_master_no_tx</td><td>master 没有收到 slave 的回复而提交的次数，可以理解为 master 等待 超时的次数，即半同步模式不成功提交数量</td></tr><tr><td>Rpl_semi_sync_master_status</td><td>ON 是活动状态（半同步），OFF 是非活动状态（异步），用于表示 主服务器使用的是异步复制模式，还是半同步复制模式</td></tr><tr><td>Rpl_semi_sync_master_tx_avg_wait_time</td><td>master 花在每个事务上的平均等待时间</td></tr><tr><td>Rpl_semi_sync_master_tx_waits</td><td>master 等待成功的次数，即 master 没有等待超时的次数，也就是 成功提交的次数</td></tr><tr><td>Rpl_semi_sync_master_yes_tx</td><td>master 成功接收到 slave 的回复的次数，即半同步模式成功提交数量。</td></tr></tbody></table></li><li><p>查询主库参数信息</p><ul><li>show global variables like &#39;%sync%&#39;;</li></ul></li><li><p>参数信息重要参数</p><table tabindex="0"><thead><tr><th>key</th><th>description</th></tr></thead><tbody><tr><td>rpl_semi_sync_master_enabled</td><td>（主库）是否启动半同步</td></tr><tr><td>rpl_semi_sync_master_timeout</td><td>等待多时毫秒后变成异步复制，默认是 10000ms</td></tr><tr><td>rpl_semi_sync_master_wait_point</td><td>5.7 默认 AFTER_SYNC（增强版半同步复制，无损复制模式），在得 到 slave 的应答后再 commit，可选值 AFTER_COMMIT，在 master 提交后同步数据给 slave，然后 master 等待 slave 应答，应答成功返回客户端</td></tr></tbody></table></li><li><p>after_commit 缺点</p><ul><li><strong>缺点 1：幻读。</strong> 当用户发起一个事务，该事务已经写入 redo 日志和 binlog 日志，但该事务还没写入从库，此时处在 waiting slave dump 处，此时另一个用户可以读取到这条数据，而他自己却不能；</li><li><strong>缺点 2：数据丢失。</strong> 一个事务在 waiting slave dump 处 crash 后，主库将比从库多一条数据</li></ul></li></ol><h3 id="mysql-官网配置信息详解" tabindex="-1">mysql 官网配置信息详解 <a class="header-anchor" href="#mysql-官网配置信息详解" aria-label="Permalink to &quot;mysql 官网配置信息详解&quot;">​</a></h3><p><a href="https://dev.mysql.com/doc/refman/5.6/en/replication-options-reference.html" target="_blank" rel="noreferrer">https://dev.mysql.com/doc/refman/5.6/en/replication-options-reference.html</a></p><h3 id="mysql-主从半同步复制的两种模式" tabindex="-1">Mysql 主从半同步复制的两种模式 <a class="header-anchor" href="#mysql-主从半同步复制的两种模式" aria-label="Permalink to &quot;Mysql 主从半同步复制的两种模式&quot;">​</a></h3><h4 id="after-sync" tabindex="-1">AFTER SYNC <a class="header-anchor" href="#after-sync" aria-label="Permalink to &quot;AFTER SYNC&quot;">​</a></h4><p>After Sync 是 MySQL5.7 官方新加的用以解决 MySQL5.6 半同步缺陷的选项，也是官方推荐的方式． 实际上，客户端发出 commit 请求后，在主库上写入 binlog 并推送给 slave，slave 接收到 binlog 并写入 relaylog，发送 ACK 确认已经接收 binlog 后，master 在引擎层 commit，客户端接收 commit 完成，此时其他会话才可以看见已提交的数据．</p><p>故障分析：假设 master 在接收 ACK 确认时宕机，因为在引擎层并没有提交，HA 切换到从库，因为 binlog 已经写入从库的 relaylog，因此不会造成数据丢失，个人认为是目前比较完美的解决方式．</p><h4 id="after-commit" tabindex="-1">AFTER COMMIT <a class="header-anchor" href="#after-commit" aria-label="Permalink to &quot;AFTER COMMIT&quot;">​</a></h4><p>After commit 是 MySQL5.6 半同步参数，区别于 after sync , after sync 是在接收 ack 确认以后主库在引攀层做提交，而 after commit 是先在引擎层做提交后等待 ACK 确认。因此，在写入数据后并且在从库确认之前，其他的客户端可以看到在这一事务． 故障分析：</p><ol><li>binlog 未发送到从库： 事务 B 获取到事务 A 提交的内容．此时宕机故障切换到 slave．事务 B 获取到的内容却丢失了。事务 A commit 没有收到反馈信息（则需要业务判断了）。</li><li>binlog 已经发送给从库： 事务 B 获取到事务 A 提交的内容，故障切换到 slave, B 仍然获取到 A 提交的内容，没毛病。事务 A commit 没有收到反馈信息，若重新执行该事务，则相当于执行两次 A 事务（则需要业务判断了）。</li></ol><h3 id="mysql-cluster" tabindex="-1">Mysql Cluster <a class="header-anchor" href="#mysql-cluster" aria-label="Permalink to &quot;Mysql Cluster&quot;">​</a></h3><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>1. 创建docker network</span></span>
<span class="line"><span>$ docker network create cluster — subnet=192.168.0.0/16</span></span>
<span class="line"><span></span></span>
<span class="line"><span>2. 运行管理节点容器</span></span>
<span class="line"><span>$ docker run -d --net=cluster --name=management1 --ip=192.168.0.2 -v /home/mysql-cluster/conf/mysql-cluster.cnf:/etc/mysql-cluster.cnf mysql/mysql-cluster ndb_mgmd</span></span>
<span class="line"><span></span></span>
<span class="line"><span>3. 运行数据节点容器</span></span>
<span class="line"><span>$ docker run -d --net=cluster --name=ndb1 --ip=192.168.0.3 mysql/mysql-cluster ndbd</span></span>
<span class="line"><span>$ docker run -d --net=cluster --name=ndb2 --ip=192.168.0.4 mysql/mysql-cluster ndbd</span></span>
<span class="line"><span></span></span>
<span class="line"><span>4. 运行SQL节点容器</span></span>
<span class="line"><span>$ docker run -d --net=cluster --name=mysql1 --ip=192.168.0.10 -e MYSQL_ROOT_PASSWORD=123 mysql/mysql-cluster mysqld</span></span>
<span class="line"><span>$ docker run -d --net=cluster --name=mysql2 --ip=192.168.0.11 -e MYSQL_ROOT_PASSWORD=123 mysql/mysql-cluster mysqld</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br></div></div><h4 id="mysql-cluster-cnf-配置文件" tabindex="-1">mysql-cluster.cnf 配置文件 <a class="header-anchor" href="#mysql-cluster-cnf-配置文件" aria-label="Permalink to &quot;mysql-cluster.cnf 配置文件&quot;">​</a></h4><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span></span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br></div></div><h3 id="mysql-高可用" tabindex="-1">Mysql 高可用 <a class="header-anchor" href="#mysql-高可用" aria-label="Permalink to &quot;Mysql 高可用&quot;">​</a></h3><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>SYSLOGD_OPTIONS=&quot;&quot; 改为 SYSLOGD_OPTIONS=&quot;-r -m 2 -c 2&quot;</span></span>
<span class="line"><span>$ vi /etc/sysconfig/rsyslog</span></span>
<span class="line"><span></span></span>
<span class="line"><span>创建日志文件</span></span>
<span class="line"><span>$ touch /var/log/haproxy.log</span></span>
<span class="line"><span></span></span>
<span class="line"><span>启动日志</span></span>
<span class="line"><span>$ systemctl restart rsyslog.service</span></span>
<span class="line"><span></span></span>
<span class="line"><span>启动haproxy cd /usr/sbin/haproxy</span></span>
<span class="line"><span>$ ./haproxy -f /etc/haproxy/haproxy.cfg</span></span>
<span class="line"><span></span></span>
<span class="line"><span>在两台数据库添加远程访问权限</span></span>
<span class="line"><span>$ GRANT ALL ON *.* TO &#39;root&#39;@&#39;%&#39; IDENTIFIED BY &#39;root&#39;;</span></span>
<span class="line"><span>$ FLUSH PRIVILEGES;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>测试haproxy服务器能否连接到数据库服务器</span></span>
<span class="line"><span>安装mysql客户端</span></span>
<span class="line"><span>$ yum install -y mysql</span></span>
<span class="line"><span>$ mysql -uroot -proot -h 192.168.88.135</span></span>
<span class="line"><span>$ mysql -uroot -proot -h 192.168.88.133</span></span>
<span class="line"><span></span></span>
<span class="line"><span>在非haproxy服务器测试通过访问haproxy访问到mysql服务</span></span>
<span class="line"><span>$ mysql -uroot -proot -h 192.168.88.132 -P 3300</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br><span class="line-number">21</span><br><span class="line-number">22</span><br><span class="line-number">23</span><br><span class="line-number">24</span><br></div></div><h4 id="haproxy-docker-安装" tabindex="-1">haproxy docker 安装 <a class="header-anchor" href="#haproxy-docker-安装" aria-label="Permalink to &quot;haproxy docker 安装&quot;">​</a></h4><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>docker run -ti -d -p 3300:3300 -p 1080:1080 --name haproxy -v /home/haproxy/conf/haproxy.cfg:/usr/local/etc/haproxy/haproxy.cfg haproxy:1.6.15</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br></div></div><h4 id="访问页面-http-192-168-88-132-1080-stats" tabindex="-1">访问页面 <a href="http://192.168.88.132:1080/stats" target="_blank" rel="noreferrer">http://192.168.88.132:1080/stats</a> <a class="header-anchor" href="#访问页面-http-192-168-88-132-1080-stats" aria-label="Permalink to &quot;访问页面 http://192.168.88.132:1080/stats&quot;">​</a></h4><p><img src="`+b+`" alt="image"></p><h4 id="keepalived-源码安装" tabindex="-1">keepalived 源码安装 <a class="header-anchor" href="#keepalived-源码安装" aria-label="Permalink to &quot;keepalived 源码安装&quot;">​</a></h4><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>$ wget http://www.keepalived.org/software/keepalived-1.3.5.tar.gz</span></span>
<span class="line"><span>$ tar -zxvf keepalived-1.3.5.tar.gz</span></span>
<span class="line"><span>安装openssl openssl-devel</span></span>
<span class="line"><span>$ yum -y install openssl openssl-devel</span></span>
<span class="line"><span>$ ./configure --prefix=/usr/local/keepalived --sbindir=/usr/sbin/ --sysconfdir=/etc/ -- mandir=/usr/local/share/man/</span></span>
<span class="line"><span>$ make &amp;&amp; make install</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br></div></div><p>修改配置 $ vi /etc/keepalived/keepalived.conf $ chmod +x /etc/keepalived/chk.sh</p><h4 id="keepalived-yum-安装" tabindex="-1">keepalived yum 安装 <a class="header-anchor" href="#keepalived-yum-安装" aria-label="Permalink to &quot;keepalived yum 安装&quot;">​</a></h4><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>预先安装好epel-release源</span></span>
<span class="line"><span>$ yum list installed|grep epel-release</span></span>
<span class="line"><span></span></span>
<span class="line"><span>查找可用安装的keepalived源</span></span>
<span class="line"><span>$ yum search keepalived</span></span>
<span class="line"><span></span></span>
<span class="line"><span>命令进行安装</span></span>
<span class="line"><span>$ yum install keepalived -y</span></span>
<span class="line"><span></span></span>
<span class="line"><span>启动keepalived服务</span></span>
<span class="line"><span>$ systemctl start keepalived</span></span>
<span class="line"><span></span></span>
<span class="line"><span>使用yum安装的会有一个默认配置文件模板 路径为/etc/keepalived/keepalived.conf</span></span>
<span class="line"><span></span></span>
<span class="line"><span>yum install ipvsadm -y</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br></div></div><p>检测 mysql 的 docker 容器是否存活脚本</p><div class="language- vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>mysql -h 192.168.67.140 -u root -p123456 -P 3307 -e &quot;show status;&quot; &gt;/dev/null 2&gt;&amp;1</span></span>
<span class="line"><span>if [ $? == 0 ]</span></span>
<span class="line"><span>then</span></span>
<span class="line"><span>    echo &quot; $host mysql login successfully &quot;</span></span>
<span class="line"><span>    exit 0</span></span>
<span class="line"><span>else</span></span>
<span class="line"><span>    echo &quot; mysql login faild&quot;</span></span>
<span class="line"><span>    killall keepalived</span></span>
<span class="line"><span>    exit 2</span></span>
<span class="line"><span>fi</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br></div></div><div class="tip custom-block"><p class="custom-block-title">脚本语法说明</p><p>mysql -h 192.168.67.140 -u root -p123456 -P 3307 -e &quot;show status;&quot; &gt;/dev/null 2&gt;&amp;1 &gt;/dev/null 2&gt;&amp;1 输出”黑洞” $? 上一个指令是否执行成功 0 成功 1 失败</p></div>`,70)])])}const _=n(m,[["render",o]]);export{q as __pageData,_ as default};
