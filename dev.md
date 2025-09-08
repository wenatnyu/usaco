开发日志
完成以下需求：
1. 把原主页index.html改成bronze syllabus；
2. 新建一个主页index.html
3. 把usaco_mock.html这个文件切成三个html，一个组别一个html（bronze，silve，gold）

关于新主页设计：
1. syllabus，包含四个组别的内容。
2. mock exams页面，分5个子页面：1. bronze；2.silver；3.gold; 4.platinum; 5.随机题目 
3. 知识树（类似科技树）


加入以下修改：

1. 优化一下所有的界面设计，简洁优雅，颜色丰富，有高级感
2. 确保每个链接都可以导航到官网对应的题目

gemini cli 爬取题目做成problem.js
修改：
1. 当点击进入每个mock exam page后，不要显示全部题目，随机抽取3道对应组别的题目，不要“官方链接”这个按钮，直接把题目网址放在题目标题上1.
2. 加一个按钮， “历年真题”，点击后进入页面按照顺序（时间倒序）显示所有该组别的题目。
3. 保持随机组卷的题目也来自于problem.js中的对应组别，随机选取三道题目。

修改：
修改：1. 随机组卷的“Random”也要和其他（类似Bronze、Silver）一样加上对应颜色，保持风格一致。 2. 去掉“进入铜组题单 →”的按钮，改成直接通过点击对应卡片区域进入题单。 3. 每进入一个子页面，都有一个返回上页面的按键，美化图标。 4. 点击“可视化知识图谱”后，进入的页面UI风格保持一致，并且丰富一下卡片内容（多加点比如算法名称进来）

修改：
 把@assets/usaco-CPH.pdf 里面的所有知识点，分类总结一下，放进@knowledge_tree.html 页面里，做成树状。

 修改：
 1. 把“随机组卷“”的“Random”底色改成彩虹色(不要单色)
 2. 继续从https://usaco.org/index.php?page=training 更新problems.js, 加入题目到对应组别。
 
 修改：
 1.  把“随机组卷“”的“Random”底色改成彩虹色
 2. 主页index.html进入之前加一个假的登录功能，只要输入密码“wayne”就可以进入主页页面，输出错误请显示“Please contact yinwenbrk@outlook.com”

 todo:
 1. 在@knowledge_tree.html 页面，先显示“概括性的知识点”，然后下面做个阅读器，把@assets/usaco-CPH.pdf   │
│    书内容放进来，保持pdf中的导航跳转，保持ui高级感，色彩丰富。
  2. 继续从https://usaco.org/index.php?page=training 更新problems.js, 加入题目到对应组别。

  3.  修复各个组别的题目link。
