(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=document.querySelector(`#app`);e.innerHTML=`
  <div class="page">
    <header class="top">
      <div class="brand">
        <span class="mark">86</span>
        <div>
          <strong>Orders console</strong>
          <span>served by BusyBox httpd inside c2w</span>
        </div>
      </div>
      <div class="chips">
        <span class="chip live"><i></i> :8000</span>
        <span class="chip">static Vite build</span>
      </div>
    </header>

    <main>
      <section class="hero">
        <div>
          <div class="eyebrow">WASI LINUX CONTAINER</div>
          <h1>这个页面来自<br />浏览器里的虚拟机。</h1>
          <p>
            container2wasm 把 Alpine 容器编译成 WASI，BusyBox <code>httpd</code> 在 guest 的
            <code>:8000</code> 上提供这份 Vite 构建产物。c2w-net 通过 WebSocket 把请求送进容器。
            TCP bridge 把请求送进 VM。
          </p>
        </div>
        <div class="latency">
          <span>HTTP ROUND-TRIP</span>
          <strong id="latency">—</strong>
          <small>guest → bridge → iframe</small>
        </div>
      </section>

      <section class="stats">
        <article>
          <span>ROWS</span>
          <strong id="stat-count">—</strong>
          <small>data.json</small>
        </article>
        <article>
          <span>TOTAL</span>
          <strong id="stat-total">—</strong>
          <small>USD</small>
        </article>
        <article>
          <span>AVG</span>
          <strong id="stat-avg">—</strong>
          <small>per order</small>
        </article>
        <article>
          <span>PAID</span>
          <strong id="stat-paid">—</strong>
          <small>share</small>
        </article>
      </section>

      <section class="panel">
        <div class="toolbar">
          <input id="search" type="search" placeholder="Search customer, region, status…" />
          <select id="status" aria-label="Status"></select>
          <select id="page-size" aria-label="Page size">
            <option value="8">8 rows</option>
            <option value="16">16 rows</option>
            <option value="32">32 rows</option>
          </select>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Region</th>
                <th>Status</th>
                <th class="num">Amount</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody id="rows">
              <tr><td colspan="6" class="empty">Loading…</td></tr>
            </tbody>
          </table>
        </div>
        <footer class="pager">
          <span id="range">—</span>
          <div>
            <button id="prev" type="button">Prev</button>
            <span id="page-label">—</span>
            <button id="next" type="button">Next</button>
          </div>
        </footer>
      </section>

      <footer class="foot">
        <span>fetch('./data.json') → BusyBox httpd :8000 → c2w-net WS</span>
        <span>guest :80 mapped from host :8000</span>
      </footer>
    </main>
  </div>
`;var t={paid:`已支付`,pending:`待支付`,processing:`处理中`,refunded:`已退款`,failed:`失败`},n={"us-east":`美东`,"us-west":`美西`,"eu-central":`欧洲中部`,"ap-southeast":`亚太东南`},r=new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`,maximumFractionDigits:2}),i={records:[],q:``,status:``,page:1,pageSize:8},a={latency:document.querySelector(`#latency`),statCount:document.querySelector(`#stat-count`),statTotal:document.querySelector(`#stat-total`),statAvg:document.querySelector(`#stat-avg`),statPaid:document.querySelector(`#stat-paid`),search:document.querySelector(`#search`),status:document.querySelector(`#status`),pageSize:document.querySelector(`#page-size`),rows:document.querySelector(`#rows`),range:document.querySelector(`#range`),pageLabel:document.querySelector(`#page-label`),prev:document.querySelector(`#prev`),next:document.querySelector(`#next`)};function o(e){return String(e).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#039;`)}function s(e){return t[e]??e}function c(e){return n[e]??e}function l(){let e=i.q.toLowerCase().split(/\s+/).filter(Boolean);return i.records.filter(t=>{if(i.status&&t.status!==i.status)return!1;if(e.length===0)return!0;let n=`${t.id} ${t.customer} ${t.region} ${t.status}`.toLowerCase();return e.every(e=>n.includes(e))})}function u(){let e=l(),t=Math.max(1,Math.ceil(e.length/i.pageSize)),n=Math.min(i.page,t);i.page=n;let u=e.length===0?0:(n-1)*i.pageSize+1,d=Math.min(n*i.pageSize,e.length),f=e.slice(u===0?0:u-1,d);f.length===0?a.rows.innerHTML=`<tr><td colspan="6" class="empty">No matching rows.</td></tr>`:a.rows.innerHTML=f.map(e=>`
          <tr>
            <td><span class="id">${o(e.id)}</span></td>
            <td>${o(e.customer)}</td>
            <td>${o(c(e.region))}</td>
            <td><span class="status ${o(e.status)}">${o(s(e.status))}</span></td>
            <td class="num">${r.format(e.amount)}</td>
            <td class="date">${o(e.date)}</td>
          </tr>
        `).join(``),a.range.textContent=`Showing ${u}–${d} / ${e.length} rows`,a.pageLabel.textContent=`${n} / ${t}`,a.prev.disabled=n<=1,a.next.disabled=n>=t;let p=e.reduce((e,t)=>e+t.amount,0),m=e.filter(e=>e.status===`paid`).length;a.statCount.textContent=e.length.toLocaleString(`en-US`),a.statTotal.textContent=r.format(p),a.statAvg.textContent=r.format(e.length?p/e.length:0),a.statPaid.textContent=`${e.length?Math.round(m/e.length*100):0}%`}a.status.innerHTML=[`<option value="">All statuses</option>`,...Object.entries(t).map(([e,t])=>`<option value="${e}">${t}</option>`)].join(``);var d;a.search.addEventListener(`input`,()=>{window.clearTimeout(d),d=window.setTimeout(()=>{i.q=a.search.value.trim(),i.page=1,u()},200)}),a.status.addEventListener(`change`,()=>{i.status=a.status.value,i.page=1,u()}),a.pageSize.addEventListener(`change`,()=>{i.pageSize=Number(a.pageSize.value),i.page=1,u()}),a.prev.addEventListener(`click`,()=>{i.page=Math.max(1,i.page-1),u()}),a.next.addEventListener(`click`,()=>{i.page+=1,u()});async function f(){let e=performance.now(),t=await fetch(`./data.json`,{cache:`no-store`});if(!t.ok)throw Error(`data.json: ${t.status}`);i.records=await t.json(),a.latency.textContent=`${Math.round(performance.now()-e)} ms`,u()}f().catch(e=>{a.rows.innerHTML=`<tr><td colspan="6" class="empty error">${o(e instanceof Error?e.message:String(e))}</td></tr>`});