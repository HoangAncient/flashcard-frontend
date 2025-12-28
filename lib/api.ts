const API_BASE = "http://localhost:8080/api";

export const api = {
  // Sets
  getSets: () => fetch(`${API_BASE}/sets`).then(r => r.json()),
  
  createSet: (title: string) => fetch(`${API_BASE}/sets`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title })
  }).then(r => r.json()),

  updateSet: (id: number, title: string) => fetch(`${API_BASE}/sets/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title })
  }).then(r => r.json()),

  deleteSet: (id: number) => fetch(`${API_BASE}/sets/${id}`, { method: 'DELETE' }),

  // Cards
  getCards: (setId: number) => fetch(`${API_BASE}/sets/${setId}/cards`).then(r => r.json()),
  
  createCardAI: (setId: number, word: string) => fetch(`${API_BASE}/cards`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ set_id: setId, word })
  }).then(r => r.json()),

  deleteCard: (id: number) => fetch(`${API_BASE}/cards/${id}`, { method: 'DELETE' }),

    /** --- AI QUIZ CHECKER --- **/
  // Kiểm tra đáp án tự luận bằng AI Gemini
  checkAnswerAI: (data: { question: string, user_answer: string, target_answer: string, type: string }) => 
    fetch(`${API_BASE}/ai-check`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(res => res.json()),
};