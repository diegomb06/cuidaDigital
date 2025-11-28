// Funções para obter embeddings via OpenAI (batch) e retornar diretamente as sugestões ordenadas
export async function getSuggestionsByEmbedding(context, candidates, apiKey, topK = 5){
  if(!apiKey) throw new Error('API key faltando')
  const url = 'https://api.openai.com/v1/embeddings'
  // usar modelo de embedding leve
  const model = 'text-embedding-3-small'
  const inputs = [context, ...candidates]
  const body = JSON.stringify({ model, input: inputs })
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body
  })
  if(!res.ok) throw new Error('Erro ao buscar embeddings: ' + res.statusText)
  const data = await res.json()
  if(!data || !data.data || data.data.length < 1) throw new Error('Resposta inválida de embeddings')

  // primeiro embedding é do contexto
  const ctxVec = data.data[0].embedding
  const candVecs = data.data.slice(1).map(d=>d.embedding)

  function dot(a,b){
    let s = 0
    for(let i=0;i<a.length;i++) s += a[i]*b[i]
    return s
  }
  function norm(a){
    let s = 0
    for(let i=0;i<a.length;i++) s += a[i]*a[i]
    return Math.sqrt(s)
  }

  const ctxNorm = norm(ctxVec)
  const scored = candidates.map((q,i)=>{
    const v = candVecs[i]
    const score = (dot(ctxVec, v) / (ctxNorm * norm(v))) || 0
    return { q, score }
  })
  scored.sort((a,b)=>b.score - a.score)
  return scored.slice(0, topK).map(s=>s.q)
}
