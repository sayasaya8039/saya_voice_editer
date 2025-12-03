import { styles } from './ui/styles'
import { script } from './ui/client'
import { faviconBase64 } from './assets/favicon'

export const html = `
<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Saya Voice Word Editor</title>
    <link rel="icon" href="data:image/png;base64,${faviconBase64}" type="image/png">
    <style>
        ${styles}
    </style>
</head>
<body>
    <header>
        <h1>Saya Voice Word Editor</h1>
        <div class="controls">
            <span id="status"></span>
            <select id="micSelect" aria-label="micSelect"></select>
            <canvas id="visualizer" width="100" height="30" style="border: 1px solid #333; background: #000; margin-right: 10px;"></canvas>
            <div style="display: flex; align-items: center; gap: 5px;">
                <input type="password" id="apiKey" placeholder="Groq API Key" />
                <button type="button" onclick="window.open('https://console.groq.com/keys', '_blank')" title="Groqキー発行ページへ">
                    Groqキー取得
                </button>
            </div>

            <button id="voiceBtn">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>
                音声入力開始
            </button>
        </div>
    </header>
    <nav class="menu-bar">
        <div class="menu-item file-menu">
            <button aria-haspopup="true" aria-expanded="false" class="menu-button">ファイル ▾</button>
            <div class="dropdown">
                <button data-action="new">新規作成</button>
                <button data-action="open">開く</button>
                <button data-action="save">保存</button>
                <button data-action="saveas">名前を付けて保存</button>
            </div>
        </div>
        <div class="menu-item edit-menu">
            <button aria-haspopup="true" aria-expanded="false" class="menu-button">編集 ▾</button>
            <div class="dropdown">
                <button data-action="undo">元に戻す (Ctrl+Z)</button>
                <button data-action="redo">やり直す (Ctrl+Y)</button>
                <hr style="margin: 5px 0; border: none; border-top: 1px solid #e2e8f0;">
                <button data-action="cut">切り取り (Ctrl+X)</button>
                <button data-action="copy">コピー (Ctrl+C)</button>
                <button data-action="paste">貼り付け (Ctrl+V)</button>
                <button data-action="paste-plain">書式なしで貼り付け (Ctrl+Shift+V)</button>
            </div>
        </div>
        <div class="menu-item">
            <button class="menu-button">表示 ▾</button>
        </div>
        <div class="menu-item">
            <button class="menu-button">挿入 ▾</button>
        </div>
        <div class="menu-item">
            <button class="menu-button">表示形式 ▾</button>
        </div>
        <div class="menu-item">
            <button class="menu-button">ツール ▾</button>
        </div>
    </nav>
    <div class="toolbar">
        <button data-format="undo" title="元に戻す">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 00-9-9 9 9 0 00-6 2.3L3 13"/></svg>
        </button>
        <button data-format="redo" title="やり直す">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 7v6h-6"/><path d="M3 17a9 9 0 019-9 9 9 0 016 2.3L21 13"/></svg>
        </button>
        <button id="printBtn" title="印刷">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
        </button>
        <div class="toolbar-divider"></div>
        <button data-format="bold" title="太字 (Ctrl+B)">
            <strong>B</strong>
        </button>
        <button data-format="italic" title="斜体 (Ctrl+I)">
            <em>I</em>
        </button>
        <button data-format="underline" title="下線 (Ctrl+U)">
            <u>U</u>
        </button>
        <button id="textColorBtn" title="文字色">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 20h16M6 4l6 16l6-16"/>
                <rect id="textColorIndicator" x="4" y="20" width="16" height="2" fill="currentColor"/>
            </svg>
        </button>
        <div class="color-picker-panel" id="colorPickerPanel">
            <div class="color-grid">
                <button class="color-swatch" data-color="#000000" style="background: #000000;" title="黒"></button>
                <button class="color-swatch" data-color="#434343" style="background: #434343;" title="濃いグレー"></button>
                <button class="color-swatch" data-color="#666666" style="background: #666666;" title="グレー"></button>
                <button class="color-swatch" data-color="#999999" style="background: #999999;" title="明るいグレー"></button>
                <button class="color-swatch" data-color="#b7b7b7" style="background: #b7b7b7;" title="明るいグレー2"></button>
                <button class="color-swatch" data-color="#cccccc" style="background: #cccccc;" title="明るいグレー3"></button>
                <button class="color-swatch" data-color="#d9d9d9" style="background: #d9d9d9;" title="明るいグレー4"></button>
                <button class="color-swatch" data-color="#efefef" style="background: #efefef;" title="明るいグレー5"></button>
                <button class="color-swatch" data-color="#f3f3f3" style="background: #f3f3f3;" title="明るいグレー6"></button>
                <button class="color-swatch" data-color="#ffffff" style="background: #ffffff; border: 1px solid #ccc;" title="白"></button>

                <button class="color-swatch" data-color="#980000" style="background: #980000;" title="濃い赤"></button>
                <button class="color-swatch" data-color="#ff0000" style="background: #ff0000;" title="赤"></button>
                <button class="color-swatch" data-color="#ff9900" style="background: #ff9900;" title="オレンジ"></button>
                <button class="color-swatch" data-color="#ffff00" style="background: #ffff00;" title="黄色"></button>
                <button class="color-swatch" data-color="#00ff00" style="background: #00ff00;" title="緑"></button>
                <button class="color-swatch" data-color="#00ffff" style="background: #00ffff;" title="シアン"></button>
                <button class="color-swatch" data-color="#4a86e8" style="background: #4a86e8;" title="青"></button>
                <button class="color-swatch" data-color="#0000ff" style="background: #0000ff;" title="濃い青"></button>
                <button class="color-swatch" data-color="#9900ff" style="background: #9900ff;" title="紫"></button>
                <button class="color-swatch" data-color="#ff00ff" style="background: #ff00ff;" title="マゼンタ"></button>
            </div>
        </div>
        <div class="toolbar-divider"></div>
        <button data-format="justifyLeft" title="左揃え">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="15" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
        <button data-format="justifyCenter" title="中央揃え">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="6" y1="12" x2="18" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
        <button data-format="justifyRight" title="右揃え">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="9" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
        <div class="toolbar-divider"></div>
        <button data-format="insertUnorderedList" title="箇条書き">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="9" y1="6" x2="21" y2="6"/><line x1="9" y1="12" x2="21" y2="12"/><line x1="9" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1" fill="currentColor"/><circle cx="4" cy="12" r="1" fill="currentColor"/><circle cx="4" cy="18" r="1" fill="currentColor"/></svg>
        </button>
        <button data-format="insertOrderedList" title="番号付きリスト">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="9" y1="6" x2="21" y2="6"/><line x1="9" y1="12" x2="21" y2="12"/><line x1="9" y1="18" x2="21" y2="18"/><text x="3" y="8" font-size="8" fill="currentColor">1</text><text x="3" y="14" font-size="8" fill="currentColor">2</text><text x="3" y="20" font-size="8" fill="currentColor">3</text></svg>
        </button>
        <div class="toolbar-divider"></div>
        <button data-format="removeFormat" title="書式をクリア">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7V4h16v3M9 20h6M12 4v16"/></svg>
        </button>
    </div>
    <main>
        <div class="workspace">
            <div class="editor-wrapper">
                <div id="docArea" class="doc-surface" contenteditable="true" spellcheck="true" data-placeholder="ここに文字を入力するか、音声入力で挿入します。"></div>
            </div>
        </div>
    </main>
    <footer style="text-align: center; padding: 10px; font-size: 0.8rem; color: #64748b;">
        v2.0.0 - Saya Voice Word Editor
    </footer>

    <script>
        ${script}
    </script>
</body>
</html>
`;
