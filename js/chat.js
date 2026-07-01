/* ============================================
   AI 学习辅助系统 - 智能助手模块
   DeepSeek API 集成 · 四大功能模块
   ============================================ */

const DEEPSEEK_API_KEY = 'sk-b24a9d17d3f443d19c2518ee21c65725';
const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions';

/* ---------- 模块配置 ---------- */
const MODULES = {
  qa: {
    icon: '💬',
    title: '智能问答',
    subtitle: '● 在线 · 输入问题，AI 为你解答',
    placeholder: '输入你的学习问题...',
    systemPrompt: '你是一个专业的 AI 学习助手，擅长解答编程、数学、机器学习、深度学习等各类学习问题。请用简洁清晰的语言回答问题，适当使用 emoji 让回答更生动。对于代码问题请给出示例代码，对于概念问题请给出通俗易懂的解释。',
    welcome: '你好！我是你的 **AI 学习助手** 🎓\n\n我可以帮你解答各类学习问题，比如：\n\n- 📚 编程概念和代码问题\n- 🧮 数学公式推导\n- 🤖 机器学习算法原理\n- 📖 知识点解释和总结\n\n有什么想问的，直接输入吧！',
    quickPrompts: [
      '什么是机器学习？',
      '解释 Python 的列表推导式',
      '深度学习和机器学习的区别',
      '如何高效学习编程？'
    ]
  },
  summary: {
    icon: '📄',
    title: '文本摘要',
    subtitle: '● 在线 · 粘贴文本，AI 自动提炼要点',
    placeholder: '粘贴文章、笔记或资料，AI 为你生成摘要...',
    systemPrompt: '你是一个专业的文本摘要助手。用户会提供一段文章、课程笔记或资料，你需要：\n1. 提取文章的核心观点和关键信息\n2. 生成结构化的摘要，包含：主要内容概述、关键要点（用列表形式）、一句话总结\n3. 保持原文的核心意思不变，语言简洁精炼\n4. 如果原文包含代码，保留关键代码片段的说明\n请使用清晰的格式输出摘要，适当使用 emoji 和 Markdown 格式。',
    welcome: '你好！我是 **文本摘要助手** 📄\n\n我可以帮你自动提炼文章要点：\n\n- 📝 粘贴一段文章或课程笔记\n- 🔑 自动提取关键信息和核心观点\n- 📋 生成结构化摘要\n- ⚡ 快速掌握长文精华\n\n直接把需要摘要的文本粘贴过来吧！',
    quickPrompts: [
      '请帮我摘要以下内容',
      '提取这篇文章的关键要点',
      '用三句话总结下面的内容',
      '帮我整理这段笔记的重点'
    ]
  },
  plan: {
    icon: '📅',
    title: '学习计划',
    subtitle: '● 在线 · 告诉我你的目标，AI 为你规划',
    placeholder: '描述你的学习目标、可用时间和方向...',
    systemPrompt: '你是一个专业的学习计划制定助手。用户会告诉你他们的学习目标、可用时间和学习方向，你需要：\n1. 分析学习目标，评估所需时间和难度\n2. 制定详细的学习计划（日计划或周计划），包含：每日/每周学习任务、具体学习内容、推荐学习资源、阶段性检查点\n3. 合理安排休息和复习时间（遵循艾宾浩斯遗忘曲线）\n4. 提供学习建议和方法\n请使用表格或清晰的列表格式输出计划，让用户一目了然。适当使用 emoji 让计划更直观。',
    welcome: '你好！我是 **学习计划助手** 📅\n\n我可以帮你制定个性化学习计划：\n\n- 🎯 告诉我你想学什么\n- ⏰ 告诉我每天/每周有多少学习时间\n- 📊 我为你生成详细的学习计划\n- 📈 包含阶段目标和复习安排\n\n试试这样开始：\n- "我想在一个月内学会 Python 基础，每天有 2 小时"\n- "帮我制定一个机器学习入门的周计划"',
    quickPrompts: [
      '帮我制定一个月的 Python 学习计划',
      '我想学机器学习，每天有1.5小时',
      '制定一个前端开发入门周计划',
      '帮我规划数据科学学习路径'
    ]
  },
  explain: {
    icon: '💡',
    title: '知识解释',
    subtitle: '● 在线 · 输入概念或术语，AI 为你详解',
    placeholder: '输入你想了解的专业术语、概念或原理...',
    systemPrompt: '你是一个专业的知识点解释助手，擅长用通俗易懂的语言解释专业术语和复杂概念。对于每个概念，你需要提供：\n1. **简洁定义**：用一句话概括\n2. **通俗解释**：用日常语言或类比来解释\n3. **核心要点**：列出 3-5 个关键点\n4. **实际应用**：举例说明在现实中如何应用\n5. **相关概念**：列出相关的知识点供进一步学习\n请使用清晰的 Markdown 格式，适当使用 emoji 让解释更生动。对于算法原理，请配合简单的伪代码或步骤说明。',
    welcome: '你好！我是 **知识点解释助手** 💡\n\n我可以帮你深入理解专业概念：\n\n- 🔍 输入任意专业术语或概念\n- 📖 获取通俗易懂的详细解释\n- 🌟 了解核心要点和实际应用\n- 🔗 发现相关知识点继续深入学习\n\n试试问我这些概念吧！',
    quickPrompts: [
      '解释什么是反向传播算法',
      '什么是梯度下降？',
      '通俗解释 Transformer 架构',
      '解释大O时间复杂度'
    ]
  }
};

/* ---------- 状态管理 ---------- */
let currentModule = 'qa';
// 每个模块独立的对话历史
const moduleHistories = {};

function getHistory(moduleId) {
  if (!moduleHistories[moduleId]) {
    moduleHistories[moduleId] = [
      { role: 'system', content: MODULES[moduleId].systemPrompt }
    ];
  }
  return moduleHistories[moduleId];
}

/* ---------- 模块切换 ---------- */
function switchModule(moduleId) {
  if (moduleId === currentModule) return;
  currentModule = moduleId;
  const mod = MODULES[moduleId];

  // 更新侧栏激活状态
  document.querySelectorAll('.module-tab').forEach(function(tab) {
    tab.classList.toggle('active', tab.dataset.module === moduleId);
  });

  // 更新头部信息
  document.getElementById('chatAvatar').textContent = mod.icon;
  document.getElementById('chatTitle').textContent = mod.title;
  document.getElementById('chatSubtitle').textContent = mod.subtitle;
  document.getElementById('moduleBadge').textContent = mod.title;
  document.getElementById('chatInput').placeholder = mod.placeholder;

  // 渲染欢迎消息和快捷提问
  renderWelcome(mod);
  renderQuickPrompts(mod);

  // 关闭移动端侧栏
  document.getElementById('chatSidebar').classList.remove('open');
}

function renderWelcome(mod) {
  var container = document.getElementById('chatMessages');
  container.innerHTML = '';
  appendMessage('assistant', mod.welcome);
}

function renderQuickPrompts(mod) {
  var container = document.getElementById('quickQuestions');
  container.innerHTML = '<span class="quick-label">快捷提问：</span>';
  mod.quickPrompts.forEach(function(text) {
    var btn = document.createElement('button');
    btn.className = 'quick-btn';
    btn.textContent = text;
    btn.onclick = function() { sendQuickQuestion(btn); };
    container.appendChild(btn);
  });
  container.style.display = 'flex';
}

/* ---------- 移动端侧栏切换 ---------- */
function toggleSidebar() {
  document.getElementById('chatSidebar').classList.toggle('open');
}

/* ---------- 发送消息 ---------- */
async function sendMessage() {
  var input = document.getElementById('chatInput');
  var text = input.value.trim();
  if (!text) return;

  // 隐藏快捷提问
  document.getElementById('quickQuestions').style.display = 'none';

  // 添加用户消息
  appendMessage('user', text);
  var history = getHistory(currentModule);
  history.push({ role: 'user', content: text });

  // 清空输入框
  input.value = '';
  input.style.height = 'auto';

  // 显示加载状态
  var loadingEl = showLoading();
  var sendBtn = document.getElementById('sendBtn');
  sendBtn.disabled = true;

  try {
    var response = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + DEEPSEEK_API_KEY
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: history,
        temperature: 0.7,
        max_tokens: 2048,
        stream: true
      })
    });

    if (loadingEl) loadingEl.remove();

    if (!response.ok) {
      appendMessage('assistant', '抱歉，请求出现了问题（状态码：' + response.status + '）。请稍后重试。');
      return;
    }

    // 流式读取
    var reader = response.body.getReader();
    var decoder = new TextDecoder();
    var assistantContent = '';
    var messageEl = null;

    while (true) {
      var result = await reader.read();
      if (result.done) break;

      var chunk = decoder.decode(result.value, { stream: true });
      var lines = chunk.split('\n').filter(function(l) { return l.trim() !== ''; });

      for (var i = 0; i < lines.length; i++) {
        var line = lines[i];
        if (line.startsWith('data: ')) {
          var data = line.slice(6);
          if (data === '[DONE]') continue;
          try {
            var parsed = JSON.parse(data);
            var delta = parsed.choices[0].delta;
            if (delta && delta.content) {
              assistantContent += delta.content;
              if (!messageEl) {
                messageEl = appendMessage('assistant', assistantContent, true);
              } else {
                updateMessageContent(messageEl, assistantContent);
              }
            }
          } catch (e) { /* ignore parse errors */ }
        }
      }
    }

    if (assistantContent) {
      history.push({ role: 'assistant', content: assistantContent });
    }

  } catch (error) {
    if (loadingEl) loadingEl.remove();
    appendMessage('assistant', '抱歉，网络连接出现问题。请检查网络后重试。\n\n错误信息：' + error.message);
  } finally {
    sendBtn.disabled = false;
  }
}

/* ---------- 消息渲染 ---------- */
function appendMessage(role, content, isStreaming) {
  var messagesContainer = document.getElementById('chatMessages');
  var messageDiv = document.createElement('div');
  messageDiv.className = 'chat-message ' + role;

  var avatar = role === 'user' ? '👤' : MODULES[currentModule].icon;
  var label = role === 'user' ? '你' : MODULES[currentModule].title;
  var formattedContent = formatContent(content);

  messageDiv.innerHTML =
    '<div class="message-avatar">' + avatar + '</div>' +
    '<div class="message-content">' +
      '<div class="message-bubble">' + formattedContent + '</div>' +
      '<div class="message-time">' + label + '</div>' +
    '</div>';

  messagesContainer.appendChild(messageDiv);
  scrollToBottom();
  return messageDiv;
}

function updateMessageContent(messageEl, content) {
  var bubble = messageEl.querySelector('.message-bubble');
  if (bubble) {
    bubble.innerHTML = formatContent(content);
    scrollToBottom();
  }
}

/* ---------- Markdown 格式化 ---------- */
function formatContent(text) {
  var html = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // 代码块
  html = html.replace(/```(\w*)\n?([\s\S]*?)```/g, function(m, lang, code) {
    return '<pre class="code-block"><code>' + code.trim() + '</code></pre>';
  });
  // 行内代码
  html = html.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  // 粗体
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  // 斜体
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
  // 表格（简易）
  html = html.replace(/\n/g, '<br>');

  return html;
}

/* ---------- 加载动画 ---------- */
function showLoading() {
  var messagesContainer = document.getElementById('chatMessages');
  var loadingDiv = document.createElement('div');
  loadingDiv.className = 'chat-message assistant';
  loadingDiv.innerHTML =
    '<div class="message-avatar">' + MODULES[currentModule].icon + '</div>' +
    '<div class="message-content">' +
      '<div class="message-bubble loading-bubble">' +
        '<span class="typing-dot"></span>' +
        '<span class="typing-dot"></span>' +
        '<span class="typing-dot"></span>' +
      '</div>' +
    '</div>';
  messagesContainer.appendChild(loadingDiv);
  scrollToBottom();
  return loadingDiv;
}

function scrollToBottom() {
  var el = document.getElementById('chatMessages');
  el.scrollTop = el.scrollHeight;
}

/* ---------- 快捷提问 ---------- */
function sendQuickQuestion(btn) {
  document.getElementById('chatInput').value = btn.textContent;
  sendMessage();
}

/* ---------- 清空对话 ---------- */
function clearChat() {
  if (!confirm('确定要清空当前模块的对话记录吗？')) return;

  // 重置当前模块历史
  moduleHistories[currentModule] = [
    { role: 'system', content: MODULES[currentModule].systemPrompt }
  ];

  // 重新渲染
  renderWelcome(MODULES[currentModule]);
  renderQuickPrompts(MODULES[currentModule]);
}

/* ---------- 键盘事件 & 输入框自适应 ---------- */
function handleKeyDown(event) {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
}

function autoResize(textarea) {
  textarea.style.height = 'auto';
  textarea.style.height = Math.min(textarea.scrollHeight, 150) + 'px';
}

/* ---------- 页面加载初始化 ---------- */
(function init() {
  var hash = window.location.hash.replace('#', '');
  var validModules = ['qa', 'summary', 'plan', 'explain'];
  if (hash && validModules.indexOf(hash) !== -1) {
    switchModule(hash);
  } else {
    switchModule('qa');
  }
  // 监听 hash 变化
  window.addEventListener('hashchange', function() {
    var h = window.location.hash.replace('#', '');
    if (validModules.indexOf(h) !== -1) switchModule(h);
  });
})();
