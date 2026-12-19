const API_BASE=import.meta.env.VITE_API_URL||'/api';
export function getToken(){return localStorage.getItem('medimate_token')}
export function setToken(token){localStorage.setItem('medimate_token',token)}
export function clearToken(){localStorage.removeItem('medimate_token')}
export async function api(path,options={}){const headers={'Content-Type':'application/json',...(options.headers||{})};const token=getToken();if(token)headers.Authorization='Bearer '+token;const response=await fetch(API_BASE+path,{...options,headers});if(response.status===204)return null;const data=await response.json().catch(()=>({}));if(!response.ok){if(response.status===401&&token&&!path.startsWith('/auth/'))clearToken();throw new Error(data.error||'Request failed ('+response.status+')')}return data}
export function todayLocal(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
export function formatDate(date,options={weekday:'short',month:'short',day:'numeric'}){return new Intl.DateTimeFormat(undefined,options).format(new Date(date+'T12:00:00'))}
