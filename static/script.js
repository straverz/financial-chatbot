const fileInput = document.getElementById('file-input')
const uploadBox = document.getElementById('upload-box')
const uploadStatus = document.getElementById('upload-status')
const chatWindow = document.getElementById('chat-window')
const userInput = document.getElementById('user-input')
const sendBtn = document.getElementById('send-btn')
const quickActions = document.getElementById('quick-actions')

// clicking the upload box triggers the hidden file input
uploadBox.addEventListener('click', () => fileInput.click())

// when a file is chosen, upload it to the backend
fileInput.addEventListener('change', async () => {
  const file = fileInput.files[0]
  if (!file) return

  uploadStatus.textContent = '⏳ Uploading and processing...'

  const formData = new FormData()
  formData.append('file', file)

  try {
    const res = await fetch('/upload', {
      method: 'POST',
      body: formData
    })
    const data = await res.json()

    if (res.ok) {
      uploadStatus.textContent = '✅ ' + data.message
      uploadBox.classList.add('success')
      userInput.disabled = false
      sendBtn.disabled = false
      quickActions.style.display = 'flex'
      addMessage('bot', 'Document loaded! Ask me anything about it.')
    } else {
      uploadStatus.textContent = '❌ ' + data.error
    }
  } catch (err) {
    uploadStatus.textContent = '❌ Upload failed. Is the server running?'
  }
})

// send message when Enter is pressed (Shift+Enter for new line)
userInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    sendMessage()
  }
})

function addMessage(role, text) {
  const div = document.createElement('div')
  div.classList.add('message', role)
  div.textContent = text
  chatWindow.appendChild(div)
  chatWindow.scrollTop = chatWindow.scrollHeight
  return div
}

function askQuick(question) {
  userInput.value = question
  sendMessage()
}

async function sendMessage() {
  const text = userInput.value.trim()
  if (!text) return

  userInput.value = ''
  addMessage('user', text)

  const thinkingDiv = addMessage('bot', 'Thinking...')
  thinkingDiv.classList.add('thinking')

  sendBtn.disabled = true
  userInput.disabled = true

  try {
    const res = await fetch('/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text })
    })
    const data = await res.json()

    thinkingDiv.remove()

    if (res.ok) {
      addMessage('bot', data.reply)
    } else {
      addMessage('bot', '❌ Error: ' + data.error)
    }
  } catch (err) {
    thinkingDiv.remove()
    addMessage('bot', '❌ Could not reach the server.')
  }

  sendBtn.disabled = false
  userInput.disabled = false
  userInput.focus()
}