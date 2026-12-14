import { useState, useRef, useEffect } from 'react'
import DashboardLayout from '../components/DashboardLayout'
import PageState from '../components/PageState'
import useAsync from '../hooks/useAsync'
import { useToast } from '../context/ToastContext'
import { getConversations, sendMessage, receiveReply } from '../services/mockApi'

const EMOJIS = ['😀', '👍', '🙏', '🎉', '🔥', '📚']

export default function Chat() {
  const { data: conversations, loading, error, reload, setData } = useAsync(getConversations)
  const { showToast } = useToast()

  const [activeId, setActiveId] = useState(1)
  const [draft, setDraft] = useState('')
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef(null)

  const active = conversations ? conversations.find((c) => c.id === activeId) : null

  // Always scroll to the newest message
  useEffect(() => {
    if (bottomRef.current) bottomRef.current.scrollIntoView({ behavior: 'smooth' })
  }, [active?.messages.length, typing])

  const handleSend = async (e) => {
    e.preventDefault()
    const text = draft.trim()
    if (!text) return

    setDraft('')
    try {
      setData(await sendMessage(activeId, text))
      // the other student "types" and replies after a moment
      setTyping(true)
      setData(await receiveReply(activeId))
    } catch (err) {
      showToast(err.message, 'danger')
    }
    setTyping(false)
  }

  return (
    <DashboardLayout>
      <h4 className="mb-3">Chat</h4>

      <PageState loading={loading} error={error} onRetry={reload}>
        {conversations && (
          <div className="card stat-card" style={{ height: '65vh' }}>
            <div className="d-flex h-100">
              <div className="border-end" style={{ width: '260px', overflowY: 'auto' }}>
                {conversations.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => setActiveId(c.id)}
                    className={`p-3 border-bottom ${c.id === activeId ? 'bg-body-tertiary' : ''}`}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="fw-semibold">{c.name}</div>
                    <div className="text-muted small text-truncate">{c.lastMessage}</div>
                  </div>
                ))}
              </div>

              <div className="flex-grow-1 d-flex flex-column">
                {active ? (
                  <>
                    <div className="p-3 border-bottom fw-semibold">
                      {active.name}
                      {typing && <span className="text-muted small fw-normal ms-2">typing...</span>}
                    </div>

                    <div className="flex-grow-1 p-3" style={{ overflowY: 'auto' }}>
                      {active.messages.map((m) => (
                        <div key={m.id} className={`d-flex mb-2 ${m.from === 'me' ? 'justify-content-end' : ''}`}>
                          <div
                            className={`p-2 rounded ${m.from === 'me' ? 'bg-primary text-white' : 'bg-body-tertiary'}`}
                            style={{ maxWidth: '70%' }}
                          >
                            <div>{m.text}</div>
                            <div className={`small mt-1 ${m.from === 'me' ? 'text-white-50' : 'text-muted'}`}>
                              {m.time}
                              {m.from === 'me' && (m.seen ? ' · Seen' : ' · Sent')}
                            </div>
                          </div>
                        </div>
                      ))}
                      <div ref={bottomRef}></div>
                    </div>

                    <form onSubmit={handleSend} className="p-3 border-top">
                      <div className="mb-2 d-flex gap-1">
                        {EMOJIS.map((emoji) => (
                          <button key={emoji} type="button" className="btn btn-sm btn-light"
                            onClick={() => setDraft(draft + emoji)}>
                            {emoji}
                          </button>
                        ))}
                      </div>
                      <div className="d-flex gap-2">
                        <input className="form-control" placeholder="Type a message..." value={draft}
                          onChange={(e) => setDraft(e.target.value)} />
                        <button type="submit" className="btn btn-primary" disabled={!draft.trim()}>Send</button>
                      </div>
                    </form>
                  </>
                ) : (
                  <div className="p-3 text-muted">Select a conversation</div>
                )}
              </div>
            </div>
          </div>
        )}
      </PageState>
    </DashboardLayout>
  )
}
