export async function loadPigs(){
  const res = await fetch('/src/data/pigs.json')
  return res.json()
}
export async function loadFarmers(){
  const res = await fetch('/src/data/farmers.json')
  return res.json()
}
export function saveDevisRequest(payload){
  const key = 'aep_devis_requests'
  const list = JSON.parse(localStorage.getItem(key) || '[]')
  list.push({ ...payload, createdAt: new Date().toISOString() })
  localStorage.setItem(key, JSON.stringify(list))
  return true
}
