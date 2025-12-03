export const styles = `
:root {
    --bg-color: #f7f9fb;
    --text-color: #1f2937;
    --accent-color: #1a73e8;
    --surface: #ffffff;
    --border-color: #d1d5db;
    --shadow: 0 18px 40px rgba(0,0,0,0.08);
    --font-family: 'Inter', system-ui, -apple-system, sans-serif;
}

* { box-sizing: border-box; }

body {
    margin: 0;
    padding: 0;
    font-family: var(--font-family);
    background: radial-gradient(circle at 20% 20%, rgba(219,234,254,0.35), transparent 30%),
                radial-gradient(circle at 80% 10%, rgba(248,231,250,0.35), transparent 28%),
                radial-gradient(circle at 50% 80%, rgba(209,250,229,0.25), transparent 30%),
                var(--bg-color);
    color: var(--text-color);
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}

header {
    background: rgba(255,255,255,0.82);
    backdrop-filter: blur(10px);
    padding: 0.8rem 1.5rem;
    border-bottom: 1px solid rgba(0,0,0,0.05);
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: sticky;
    top: 0;
    z-index: 10;
}

h1 {
    margin: 0;
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--text-color);
}

.menu-bar {
    display: flex;
    gap: 1.5rem;
    padding: 0.5rem 1.5rem;
    background: rgba(255,255,255,0.9);
    border-bottom: 1px solid rgba(0,0,0,0.05);
    position: sticky;
    top: 56px;
    z-index: 9;
}

.menu-item {
    position: relative;
}

.menu-button {
    border: none;
    background: transparent;
    font-size: 1rem;
    font-weight: 600;
    color: #374151;
    cursor: pointer;
    padding: 0.2rem 0.3rem;
}

.menu-button:hover {
    color: var(--accent-color);
}

.dropdown {
    position: absolute;
    top: 28px;
    left: 0;
    min-width: 180px;
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 6px;
    box-shadow: 0 12px 30px rgba(0,0,0,0.12);
    padding: 0.35rem 0;
    display: none;
    z-index: 20;
}

.menu-item:hover .dropdown {
    display: block;
}

.dropdown button {
    width: 100%;
    text-align: left;
    border: none;
    background: transparent;
    padding: 0.55rem 0.9rem;
    font-size: 0.95rem;
    color: #374151;
    cursor: pointer;
}

.dropdown button:hover {
    background: #f3f4f6;
    color: var(--accent-color);
}

.toolbar {
    display: flex;
    gap: 4px;
    padding: 16px 16px 8px 16px;
    background: rgba(255,255,255,0.95);
    border-bottom: 1px solid rgba(0,0,0,0.08);
    position: sticky;
    top: 88px;
    z-index: 8;
    align-items: center;
}

.toolbar button {
    background: transparent;
    border: none;
    padding: 8px 8px;
    border-radius: 4px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #444;
    font-size: 15px;
    min-width: 34px;
    height: 36px;
    transition: background 0.2s ease;
    box-shadow: none;
}

.toolbar button:hover {
    background: rgba(0,0,0,0.06);
    transform: none;
}

.toolbar button:active,
.toolbar button.active {
    background: rgba(26,115,232,0.12);
    color: var(--accent-color);
}

.toolbar-divider {
    width: 1px;
    height: 28px;
    background: rgba(0,0,0,0.1);
    margin: 0 4px;
}

#textColorBtn {
    position: relative;
}

.color-picker-panel {
    position: absolute;
    top: 42px;
    left: 0;
    background: white;
    border: 1px solid rgba(0,0,0,0.1);
    border-radius: 6px;
    padding: 8px;
    box-shadow: 0 4px 16px rgba(0,0,0,0.15);
    display: none;
    z-index: 100;
}

.color-picker-panel.show {
    display: block;
}

.color-grid {
    display: grid;
    grid-template-columns: repeat(10, 1fr);
    gap: 4px;
}

.color-swatch {
    width: 24px;
    height: 24px;
    border: none;
    border-radius: 3px;
    cursor: pointer;
    padding: 0;
    transition: transform 0.1s ease;
}

.color-swatch:hover {
    transform: scale(1.15);
    box-shadow: 0 2px 8px rgba(0,0,0,0.2);
}

.controls {
    display: flex;
    gap: 0.75rem;
    align-items: center;
}

input[type="password"] {
    background: var(--surface);
    border: 1px solid var(--border-color);
    color: var(--text-color);
    padding: 0.4rem 0.6rem;
    border-radius: 0.35rem;
    font-family: monospace;
    width: 200px;
}

button {
    background-color: var(--accent-color);
    color: #fff;
    border: none;
    padding: 0.5rem 0.9rem;
    border-radius: 0.5rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    box-shadow: 0 10px 20px rgba(26,115,232,0.15);
}

button:hover {
    opacity: 0.95;
    transform: translateY(-1px);
}

button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
}

button.recording {
    background-color: #ef4444;
    color: white;
}

main {
    flex: 1;
    display: flex;
    justify-content: center;
    padding: 2rem 1rem 3rem;
}

.workspace {
    width: 100%;
    display: flex;
    justify-content: center;
}

.editor-wrapper {
    width: min(900px, 100%);
    display: flex;
    justify-content: center;
}

.doc-surface {
    width: min(820px, 90vw);
    min-height: 1100px;
    background: #fff;
    color: var(--text-color);
    border: 1px solid #e5e7eb;
    border-radius: 6px;
    box-shadow: var(--shadow);
    padding: 2.5rem 2.8rem;
    line-height: 1.8;
    font-size: 1rem;
    font-family: 'Noto Serif JP', Georgia, serif;
    outline: none;
}

.doc-surface p {
    margin: 0 0 1.2rem;
}

.doc-surface[contenteditable="true"]:empty:before {
    content: attr(data-placeholder);
    color: #9ca3af;
    pointer-events: none;
    display: block;
}

/* Scrollbar styling */
::-webkit-scrollbar {
    width: 8px;
    height: 8px;
}
::-webkit-scrollbar-track {
    background: transparent;
}
::-webkit-scrollbar-thumb {
    background: #cfd4dc;
    border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
    background: #b9bec7;
}

#status {
    font-size: 0.8rem;
    color: #6b7280;
    margin-right: 0.5rem;
}

@media print {
    header, .menu-bar, .toolbar, footer, #debug-log {
        display: none !important;
    }
    
    body {
        background: white;
        display: block;
        height: auto;
        overflow: visible;
    }

    main {
        padding: 0;
        margin: 0;
        display: block;
    }

    .workspace, .editor-wrapper {
        width: 100%;
        margin: 0;
        padding: 0;
        display: block;
    }

    .doc-surface {
        width: 100%;
        min-height: 0;
        border: none;
        box-shadow: none;
        padding: 0;
        margin: 0;
        overflow: visible;
    }
}
`;
