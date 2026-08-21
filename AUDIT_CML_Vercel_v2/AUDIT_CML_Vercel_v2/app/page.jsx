'use client';

import {useState} from 'react';

export default function Home(){
 const [rows,setRows]=useState([]);

 function demo(){
  setRows([
   {tanggal:'20-08-2026',tele:'MARSHA',member:'yayakid1',nominal:50},
   {tanggal:'20-08-2026',tele:'BAGAS',member:'member01',nominal:100}
  ]);
 }

 return (
  <main className="page">
   <h1>AUDIT CML</h1>
   <p>Control Monitoring Ledger System</p>

   <section className="panel">
    <label>Link Spreadsheet CML</label>
    <input placeholder="Masukkan URL Google Spreadsheet"/>

    <label>Pilih Tanggal Audit</label>
    <input type="date"/>

    <button onClick={demo}>TARIK DATA</button>
   </section>

   <section className="stats">
    <div>Total Tele<br/><b>{new Set(rows.map(x=>x.tele)).size}</b></div>
    <div>Total Member<br/><b>{rows.length}</b></div>
    <div>Total Nominal<br/><b>{rows.reduce((a,b)=>a+Number(b.nominal||0),0)}</b></div>
    <div>Status<br/><b>DRAFT</b></div>
   </section>

   <section className="panel">
    <h2>Laporan Harian</h2>
    <table>
     <thead>
      <tr><th>No</th><th>Tanggal</th><th>Tele</th><th>ID Member</th><th>Nominal</th></tr>
     </thead>
     <tbody>
      {rows.map((r,i)=>
       <tr key={i}>
        <td>{i+1}</td>
        <td>{r.tanggal}</td>
        <td>{r.tele}</td>
        <td>{r.member}</td>
        <td>{r.nominal}</td>
       </tr>
      )}
     </tbody>
    </table>
   </section>

   <div>
    <button>EXPORT PDF</button>
    <button>DOWNLOAD EXCEL</button>
    <button>LOCK ARSIP</button>
   </div>
  </main>
 );
}
