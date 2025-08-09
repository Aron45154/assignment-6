import {jwtDecode as jwt_decode} from 'jwt-decode';
const isBrowser = () => typeof window !== 'undefined';

export function setToken(token){ if(isBrowser()) localStorage.setItem('token', token); }
export function getToken(){ return isBrowser() ? localStorage.getItem('token') : null; }
export function removeToken(){ if(isBrowser()) localStorage.removeItem('token'); }
export function readToken(){ const t=getToken(); if(!t) return null; try{ return jwt_decode(t);}catch{return null;} }
export function isAuthenticated(){ const t=getToken(); if(!t) return false; try{ jwt_decode(t); return true;}catch(err){return false;} }

export async function authenticateUser(user, password){
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/login`, {
    method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({ userName:user, password })
  });
  const data = await res.json().catch(()=>null);
  if(!res.ok) throw new Error(data?.message || 'Login failed');
  const token = data?.token || data?.message?.token;
  if(!token) throw new Error('No token returned from server.');
  setToken(token);
  return true;
}

export async function registerUser(user, password, password2){
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/register`, {
    method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({ userName:user, password, password2 })
  });
  if(res.ok) return true;
  const data = await res.json().catch(()=>null);
  throw new Error(data?.message || 'Registration failed');
}
