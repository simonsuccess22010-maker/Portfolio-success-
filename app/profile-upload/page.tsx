'use client';
import { useRef, useState } from 'react';
import { upload } from '@vercel/blob/client';
export default function ProfileUploadPage() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [pin,setPin] = useState(''); const [status,setStatus] = useState(''); const [url,setUrl] = useState(''); const [busy,setBusy] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); const file = fileRef.current?.files?.[0]; if (!file) return;
    if (!['image/jpeg','image/png','image/webp'].includes(file.type)) { setStatus('Choose a JPG, PNG or WebP image.'); return; }
    if (file.size > 5*1024*1024) { setStatus('The image must be 5 MB or smaller.'); return; }
    setBusy(true); setStatus('Uploading your photo securely…'); setUrl('');
    try { const blob = await upload('simon-profile.webp',file,{access:'public',handleUploadUrl:'/api/profile-upload',clientPayload:pin}); setUrl(blob.url); setStatus('Upload complete. Your image is stored. Copy the link below so it can be connected to your portfolio.'); }
    catch(error) { setStatus(error instanceof Error ? error.message : 'Upload failed. Check the access code and try again.'); }
    finally { setBusy(false); }
  }
  return <main style={{minHeight:'100vh',background:'#07111f',color:'#f4f7fb',fontFamily:'Arial,sans-serif',display:'grid',placeItems:'center',padding:24}}>
    <section style={{width:'100%',maxWidth:520,background:'#101d2e',border:'1px solid #263b50',borderRadius:20,padding:28,boxSizing:'border-box'}}>
      <a href="/" style={{color:'#65d6c5',textDecoration:'none',fontSize:13}}>← Back to portfolio</a>
      <p style={{color:'#65d6c5',letterSpacing:2,fontSize:11,marginTop:30}}>SIMON SUCCESS · PROFILE</p><h1 style={{fontSize:32,margin:'8px 0 10px'}}>Upload profile photo</h1>
      <p style={{color:'#aab8c8',lineHeight:1.6}}>Choose your photo to add it to the portfolio. JPG, PNG and WebP are supported (maximum 5 MB).</p>
      <form onSubmit={submit} style={{display:'grid',gap:16,marginTop:24}}>
        <label style={{fontSize:13,color:'#c9d4e0'}}>Temporary access code<input value={pin} onChange={e=>setPin(e.target.value)} type="password" autoComplete="off" required style={{display:'block',width:'100%',boxSizing:'border-box',marginTop:8,padding:13,borderRadius:9,border:'1px solid #38516a',background:'#091522',color:'white'}} /></label>
        <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" required style={{padding:12,border:'1px dashed #45617b',borderRadius:9,color:'#c9d4e0'}} />
        <button disabled={busy} type="submit" style={{padding:14,border:0,borderRadius:9,background:'#65d6c5',color:'#07111f',fontWeight:700,cursor:'pointer',opacity:busy?0.65:1}}>{busy?'Uploading…':'Upload photo'}</button>
      </form>
      {status && <p role="status" style={{color:'#c9d4e0',lineHeight:1.6,overflowWrap:'anywhere'}}>{status}</p>}
      {url && <div style={{marginTop:14,padding:14,background:'#091522',borderRadius:10,overflowWrap:'anywhere'}}><p style={{fontSize:12,color:'#65d6c5'}}>STORED IMAGE URL</p><a href={url} target="_blank" rel="noreferrer" style={{color:'#fff'}}>{url}</a><button type="button" onClick={()=>navigator.clipboard.writeText(url)} style={{display:'block',marginTop:12,padding:'9px 13px',borderRadius:7,border:'1px solid #45617b',background:'transparent',color:'#fff'}}>Copy image link</button></div>}
    </section></main>;
}