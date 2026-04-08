import { useState, useMemo } from 'react'

function App() {
  const [fileManagement] = useState(['file1.js', 'index.html', 'style.css'])
  const [fileIdx, setFileIdx] = useState(0)
  const [isEditing, setIsEditing] = useState(false)
  const [leftPassage, setLeftPassage] = useState('<p>Select a file to preview or edit.</p>')
  const [mode, setMode] = useState('HTML')
  const [editorContent, setEditorContent] = useState('')

  const singleFileTitle = useMemo(() => fileManagement[fileIdx] || 'File Details', [fileManagement, fileIdx])
  const renderedHtml = useMemo(() => editorContent, [editorContent])

  const previewFile = (index) => {
    setFileIdx(index)
    setLeftPassage(`<p>Content of ${fileManagement[index]}</p>`)
    setIsEditing(false)
  }

  const toggleEdit = () => {
    setIsEditing(!isEditing)
  }

  const saveFile = () => {
    setIsEditing(false)
    console.log('Saved!')
  }

  return (
    <div className="outer">
      <div className="layout">
        <header>
          <div className="header-actions">
            <div>
              <span style={{ fontWeight: 'bold', marginRight: '1rem' }}>Yazs Powered</span>
              <button>btn1</button>{' '}
              <button>btn2</button>{' '}
              <button>btn3</button>{' '}
              <button>btn4</button>{' '}
              <span style={{ marginLeft: '1rem' }}>
                Console Input: <input type="text" />
              </span>
            </div>
            <div>
              <button>Login</button>
            </div>
          </div>
        </header>

        <main className="container">
          <aside className="file-manager">
            <h2>File System</h2>
            <ul>
              {fileManagement.map((file, index) => (
                <li
                  key={index}
                  onClick={() => previewFile(index)}
                  className={`file-name-li ${fileIdx === index ? 'selected' : ''}`}
                >
                  &gt; {file}
                </li>
              ))}
            </ul>
          </aside>

          <article className="article">
            <h2>{singleFileTitle}</h2>
            {!isEditing ? (
              <div dangerouslySetInnerHTML={{ __html: leftPassage }} style={{ flex: 1 }}></div>
            ) : (
              <div style={{ flex: 1 }}>
                <textarea
                  value={leftPassage}
                  onChange={(e) => setLeftPassage(e.target.value)}
                  style={{ width: '100%', height: '100%', padding: '8px', border: '1px solid var(--hui)', borderRadius: '4px' }}
                />
              </div>
            )}
            <div className="toolbar">
              <button onClick={toggleEdit}>{isEditing ? 'Cancel' : 'Edit'}</button>{' '}
              <button onClick={saveFile}>Save</button>
            </div>
          </article>

          <section className="workspace">
            <div className="mode-switch">
              <select value={mode} onChange={(e) => setMode(e.target.value)}>
                <option value="JS">JS</option>
                <option value="HTML">HTML</option>
              </select>
            </div>
            <textarea
              className="code-editor"
              value={editorContent}
              onChange={(e) => setEditorContent(e.target.value)}
              placeholder="Type your code..."
            />
            {mode === 'HTML' && (
              <div className="preview">
                {renderedHtml ? (
                  <div dangerouslySetInnerHTML={{ __html: renderedHtml }}></div>
                ) : (
                  <p className="preview-placeholder">Enter HTML content to preview~</p>
                )}
              </div>
            )}
          </section>
        </main>

        <footer>© 2025 Yazs Lab. All Rights Reserved.</footer>
      </div>
    </div>
  )
}

export default App
