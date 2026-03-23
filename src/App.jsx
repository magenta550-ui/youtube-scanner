import { useState, useRef, useEffect } from 'react';

const INITIAL_HTML = `<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      margin: 0;
      font-family: 'Inter', sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: #fff;
      text-align: center;
    }
    .welcome { max-width: 400px; padding: 2rem; }
    h1 { font-size: 2rem; margin-bottom: 0.5rem; }
    p { opacity: 0.8; font-size: 1.1rem; }
  </style>
</head>
<body>
  <div class="welcome">
    <h1>👋 안녕하세요!</h1>
    <p>왼쪽 채팅창에서 만들고 싶은 앱을 설명해보세요.</p>
  </div>
</body>
</html>`;

export default function App() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: '안녕하세요! 어떤 앱을 만들어 드릴까요? 원하는 기능을 설명해주세요.' }
  ]);
  const [input, setInput] = useState('');
  const [previewHtml, setPreviewHtml] = useState(INITIAL_HTML);
  const [activeTab, setActiveTab] = useState('preview');
  const [codeContent, setCodeContent] = useState(INITIAL_HTML);
  const messagesEndRef = useRef(null);
  const iframeRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (iframeRef.current) {
      const doc = iframeRef.current.contentDocument;
      doc.open();
      doc.write(previewHtml);
      doc.close();
    }
  }, [previewHtml]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // 데모: 사용자 메시지에 따라 간단한 응답 생성
    setTimeout(() => {
      const reply = generateResponse(input);
      setMessages(prev => [...prev, { role: 'assistant', content: reply.text }]);
      if (reply.html) {
        setPreviewHtml(reply.html);
        setCodeContent(reply.html);
      }
    }, 500);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={styles.container}>
      {/* 왼쪽: 채팅 패널 */}
      <div style={styles.chatPanel}>
        <div style={styles.chatHeader}>
          <div style={styles.logo}>✦ AI App Builder</div>
        </div>

        <div style={styles.messages}>
          {messages.map((msg, i) => (
            <div key={i} style={msg.role === 'user' ? styles.userMsg : styles.assistantMsg}>
              {msg.role === 'assistant' && <div style={styles.avatar}>AI</div>}
              <div style={{
                ...styles.msgBubble,
                ...(msg.role === 'user' ? styles.userBubble : styles.assistantBubble)
              }}>
                {msg.content}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div style={styles.inputArea}>
          <textarea
            style={styles.input}
            placeholder="만들고 싶은 앱을 설명해주세요..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
          />
          <button style={styles.sendBtn} onClick={handleSend} disabled={!input.trim()}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
            </svg>
          </button>
        </div>
      </div>

      {/* 오른쪽: 미리보기 패널 */}
      <div style={styles.previewPanel}>
        <div style={styles.previewHeader}>
          <div style={styles.tabs}>
            <button
              style={activeTab === 'preview' ? styles.tabActive : styles.tab}
              onClick={() => setActiveTab('preview')}
            >
              미리보기
            </button>
            <button
              style={activeTab === 'code' ? styles.tabActive : styles.tab}
              onClick={() => setActiveTab('code')}
            >
              코드
            </button>
          </div>
          <div style={styles.previewActions}>
            <button style={styles.actionBtn} onClick={() => {
              if (iframeRef.current) {
                const doc = iframeRef.current.contentDocument;
                doc.open();
                doc.write(previewHtml);
                doc.close();
              }
            }}>↻ 새로고침</button>
          </div>
        </div>

        <div style={styles.previewContent}>
          {activeTab === 'preview' ? (
            <iframe
              ref={iframeRef}
              style={styles.iframe}
              sandbox="allow-scripts"
              title="preview"
            />
          ) : (
            <pre style={styles.codeBlock}><code>{codeContent}</code></pre>
          )}
        </div>
      </div>
    </div>
  );
}

function generateResponse(input) {
  const lower = input.toLowerCase();

  if (lower.includes('버튼') || lower.includes('button')) {
    const html = `<!DOCTYPE html>
<html>
<head>
  <style>
    body { display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; font-family: 'Inter', sans-serif; background: #f8fafc; }
    .container { text-align: center; }
    h1 { color: #1e293b; margin-bottom: 1.5rem; }
    button { padding: 12px 32px; font-size: 1rem; font-weight: 600; border: none; border-radius: 12px; cursor: pointer; transition: all 0.2s; }
    .primary { background: linear-gradient(135deg, #8b5cf6, #d946ef); color: #fff; margin: 0.5rem; }
    .primary:hover { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(139,92,246,0.4); }
    .secondary { background: #f1f5f9; color: #475569; margin: 0.5rem; }
    .secondary:hover { background: #e2e8f0; }
    .count { font-size: 3rem; font-weight: 700; color: #8b5cf6; margin: 1rem 0; }
  </style>
</head>
<body>
  <div class="container">
    <h1>카운터 앱</h1>
    <div class="count" id="count">0</div>
    <button class="primary" onclick="document.getElementById('count').textContent = +document.getElementById('count').textContent + 1">+ 증가</button>
    <button class="secondary" onclick="document.getElementById('count').textContent = 0">초기화</button>
  </div>
</body>
</html>`;
    return { text: '버튼이 있는 카운터 앱을 만들었습니다! 오른쪽 미리보기에서 확인해보세요.', html };
  }

  if (lower.includes('투두') || lower.includes('todo') || lower.includes('할일')) {
    const html = `<!DOCTYPE html>
<html>
<head>
  <style>
    body { display: flex; justify-content: center; padding: 2rem; margin: 0; font-family: 'Inter', sans-serif; background: #f8fafc; }
    .app { width: 100%; max-width: 480px; }
    h1 { color: #1e293b; margin-bottom: 1.5rem; font-size: 1.5rem; }
    .input-row { display: flex; gap: 0.5rem; margin-bottom: 1.5rem; }
    input { flex: 1; padding: 12px 16px; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 1rem; outline: none; transition: border-color 0.2s; }
    input:focus { border-color: #8b5cf6; }
    button { padding: 12px 20px; background: #8b5cf6; color: #fff; border: none; border-radius: 12px; font-weight: 600; cursor: pointer; }
    button:hover { background: #7c3aed; }
    .list { list-style: none; padding: 0; }
    .item { display: flex; align-items: center; gap: 0.75rem; padding: 12px 16px; background: #fff; border-radius: 12px; margin-bottom: 0.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.06); }
    .check { width: 20px; height: 20px; border-radius: 6px; border: 2px solid #cbd5e1; cursor: pointer; flex-shrink: 0; }
    .check.done { background: #8b5cf6; border-color: #8b5cf6; }
    .del { margin-left: auto; background: none; color: #94a3b8; padding: 4px 8px; font-size: 1.2rem; }
    .del:hover { color: #ef4444; }
  </style>
</head>
<body>
  <div class="app">
    <h1>📝 할 일 목록</h1>
    <div class="input-row">
      <input id="inp" placeholder="할 일을 입력하세요..." onkeydown="if(event.key==='Enter')addTodo()" />
      <button onclick="addTodo()">추가</button>
    </div>
    <ul class="list" id="list"></ul>
  </div>
  <script>
    function addTodo() {
      const inp = document.getElementById('inp');
      if (!inp.value.trim()) return;
      const li = document.createElement('li');
      li.className = 'item';
      li.innerHTML = '<div class="check" onclick="this.classList.toggle(\\'done\\')"></div><span>' + inp.value + '</span><button class="del" onclick="this.parentElement.remove()">×</button>';
      document.getElementById('list').appendChild(li);
      inp.value = '';
    }
  </script>
</body>
</html>`;
    return { text: '할 일 목록 앱을 만들었습니다! 할 일을 추가하고 체크해보세요.', html };
  }

  if (lower.includes('계산기') || lower.includes('calculator')) {
    const html = `<!DOCTYPE html>
<html>
<head>
  <style>
    body { display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; font-family: 'Inter', sans-serif; background: #0f172a; }
    .calc { background: #1e293b; border-radius: 24px; padding: 1.5rem; width: 320px; box-shadow: 0 25px 50px rgba(0,0,0,0.5); }
    .display { background: #0f172a; border-radius: 16px; padding: 1.5rem; text-align: right; margin-bottom: 1rem; }
    .display .prev { color: #64748b; font-size: 0.9rem; min-height: 1.2rem; }
    .display .curr { color: #fff; font-size: 2.5rem; font-weight: 700; }
    .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem; }
    .btn { padding: 18px; border: none; border-radius: 12px; font-size: 1.2rem; font-weight: 600; cursor: pointer; transition: all 0.15s; }
    .num { background: #334155; color: #fff; }
    .num:hover { background: #475569; }
    .op { background: #8b5cf6; color: #fff; }
    .op:hover { background: #7c3aed; }
    .eq { background: linear-gradient(135deg, #8b5cf6, #d946ef); color: #fff; }
    .clear { background: #ef4444; color: #fff; }
    .clear:hover { background: #dc2626; }
  </style>
</head>
<body>
  <div class="calc">
    <div class="display"><div class="prev" id="prev"></div><div class="curr" id="curr">0</div></div>
    <div class="grid">
      <button class="btn clear" onclick="C()">C</button>
      <button class="btn num" onclick="app('(')">(</button>
      <button class="btn num" onclick="app(')')">)</button>
      <button class="btn op" onclick="app('/')">÷</button>
      <button class="btn num" onclick="app('7')">7</button>
      <button class="btn num" onclick="app('8')">8</button>
      <button class="btn num" onclick="app('9')">9</button>
      <button class="btn op" onclick="app('*')">×</button>
      <button class="btn num" onclick="app('4')">4</button>
      <button class="btn num" onclick="app('5')">5</button>
      <button class="btn num" onclick="app('6')">6</button>
      <button class="btn op" onclick="app('-')">−</button>
      <button class="btn num" onclick="app('1')">1</button>
      <button class="btn num" onclick="app('2')">2</button>
      <button class="btn num" onclick="app('3')">3</button>
      <button class="btn op" onclick="app('+')">+</button>
      <button class="btn num" onclick="app('0')" style="grid-column:span 2">0</button>
      <button class="btn num" onclick="app('.')">.</button>
      <button class="btn eq" onclick="eq()">=</button>
    </div>
  </div>
  <script>
    let expr='';
    function app(v){expr+=v;document.getElementById('curr').textContent=expr;}
    function C(){expr='';document.getElementById('curr').textContent='0';document.getElementById('prev').textContent='';}
    function eq(){try{const r=Function('"use strict";return ('+expr+')')();document.getElementById('prev').textContent=expr+'=';document.getElementById('curr').textContent=r;expr=String(r);}catch(e){document.getElementById('curr').textContent='Error';expr='';}}
  </script>
</body>
</html>`;
    return { text: '계산기 앱을 만들었습니다! 바로 사용해보세요.', html };
  }

  return {
    text: `네, "${input}"에 대해 작업해볼게요! 구체적으로 어떤 기능이 필요한지 알려주세요.\n\n예시:\n• "버튼이 있는 카운터 앱 만들어줘"\n• "할일 목록 앱 만들어줘"\n• "계산기 만들어줘"`,
    html: null
  };
}

const styles = {
  container: {
    display: 'flex',
    height: '100vh',
    background: '#0f172a',
  },
  // 왼쪽 채팅 패널
  chatPanel: {
    width: '420px',
    minWidth: '360px',
    display: 'flex',
    flexDirection: 'column',
    background: '#1e293b',
    borderRight: '1px solid #334155',
  },
  chatHeader: {
    padding: '16px 20px',
    borderBottom: '1px solid #334155',
    display: 'flex',
    alignItems: 'center',
  },
  logo: {
    fontSize: '1.1rem',
    fontWeight: 700,
    color: '#fff',
    background: 'linear-gradient(90deg, #a78bfa, #f472b6)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  messages: {
    flex: 1,
    overflowY: 'auto',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  userMsg: {
    display: 'flex',
    justifyContent: 'flex-end',
  },
  assistantMsg: {
    display: 'flex',
    gap: '10px',
    alignItems: 'flex-start',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #8b5cf6, #d946ef)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.7rem',
    fontWeight: 700,
    color: '#fff',
    flexShrink: 0,
  },
  msgBubble: {
    padding: '10px 14px',
    borderRadius: '14px',
    fontSize: '0.9rem',
    lineHeight: 1.5,
    maxWidth: '85%',
    whiteSpace: 'pre-wrap',
  },
  userBubble: {
    background: '#8b5cf6',
    color: '#fff',
    borderBottomRightRadius: '4px',
  },
  assistantBubble: {
    background: '#334155',
    color: '#e2e8f0',
    borderBottomLeftRadius: '4px',
  },
  inputArea: {
    padding: '16px',
    borderTop: '1px solid #334155',
    display: 'flex',
    gap: '8px',
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
    padding: '12px 16px',
    borderRadius: '12px',
    border: '1px solid #475569',
    background: '#0f172a',
    color: '#fff',
    fontSize: '0.9rem',
    outline: 'none',
    resize: 'none',
    fontFamily: 'inherit',
    lineHeight: 1.5,
  },
  sendBtn: {
    width: 42,
    height: 42,
    borderRadius: '12px',
    border: 'none',
    background: 'linear-gradient(135deg, #8b5cf6, #d946ef)',
    color: '#fff',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  // 오른쪽 미리보기 패널
  previewPanel: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    background: '#0f172a',
  },
  previewHeader: {
    padding: '10px 20px',
    borderBottom: '1px solid #334155',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tabs: {
    display: 'flex',
    gap: '4px',
    background: '#1e293b',
    borderRadius: '10px',
    padding: '3px',
  },
  tab: {
    padding: '8px 16px',
    borderRadius: '8px',
    border: 'none',
    background: 'transparent',
    color: '#94a3b8',
    fontSize: '0.85rem',
    fontWeight: 500,
    cursor: 'pointer',
  },
  tabActive: {
    padding: '8px 16px',
    borderRadius: '8px',
    border: 'none',
    background: '#334155',
    color: '#fff',
    fontSize: '0.85rem',
    fontWeight: 600,
    cursor: 'pointer',
  },
  previewActions: {
    display: 'flex',
    gap: '8px',
  },
  actionBtn: {
    padding: '6px 12px',
    borderRadius: '8px',
    border: '1px solid #334155',
    background: 'transparent',
    color: '#94a3b8',
    fontSize: '0.8rem',
    cursor: 'pointer',
  },
  previewContent: {
    flex: 1,
    overflow: 'hidden',
  },
  iframe: {
    width: '100%',
    height: '100%',
    border: 'none',
    background: '#fff',
  },
  codeBlock: {
    margin: 0,
    padding: '20px',
    background: '#0f172a',
    color: '#a5f3fc',
    fontSize: '0.85rem',
    lineHeight: 1.6,
    overflow: 'auto',
    height: '100%',
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-all',
  },
};
