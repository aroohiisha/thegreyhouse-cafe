/* EDIT MENU HERE: "Item|price" or "Item|half/full". Prices are from the café's printed menu. */
const CATS=[["Non-Veg Mains","chicken",["Half","Full"],["Egg Curry Masala|119/199","Chicken Tari Wala|239/399","Tawa Changezi Chicken|239/399","Chicken Makhan Wala|239/399","Murg Tikka Masala|239/399","Takatak Tikka Chicken|239/399","Handi Koyla Chicken|239/399","Bhunna Rara Chicken|259/429","Champaran Handi Mutton|249/419","Rajasthani Laal Maas|249/419","Tawa Masala Mutton Seekh Kebab|249/419","Mutton Rogan Josh|249/419","Punjabi Fish Curry|249/419"]],
["Veg Mains","dal",["Half","Full"],["Dal Makhan Wali|139/229","Arhar Dal Fry|139/229","Dhaba Panchratna Dal|139/229","Dal Bukhara|139/229","Punjabi Rajma Masala|139/229","Amritsari Pindi Channa|139/229","Lal Pari Paneer|169/279","Achaari Paneer|169/279","Tawa Changezi Paneer|169/279","Kali Mirch Paneer|169/279","Paneer Lababdar|169/279","Paneer Makhni Masala|169/279","Handi Paneer|159/269","Takatak Paneer|159/269","Paneer Angara|159/269","Palak Paneer|159/269","Masala Khurchan Chaap|159/269","Soya Chaap Tikka Masala|159/269","Chaap Do Pyaaza|159/269","Handi Makhmali Chaap|159/269","Chaap Rogan Josh|159/269","Rara Chaap|169/279","Tawa Masala Khumb|159/269","Matar Mushroom|159/269","Mix Veg|149/259","Veg Makhanwala|149/259","Malai Kofta|169/279","Nargisi Kofta|159/269"]],
["Rice & Biryani","biryani",["Half","Full"],["Steamed Rice|99/159","Jeera Rice|99/159","Pea's Pulao|99/159","Veg Masala Dum Biryani|129/179","Soya Chaap Tikka Biryani|139/189","Masala Tawa Paneer Biryani|149/199","Bhunna Chicken Tikka Biryani|159/209","Murg Dum Biryani|159/209","Mutton Pardha Biryani|159/249","Veg Salan Gravy|30","Nonveg Salan Gravy|40","Mint Raita|30"]],
["Soup","soup",["Veg","Non-Veg"],["Lemon Coriander Soup|89/109","Sweet Corn Soup|89/109","Manchow Soup|89/109","Hot and Sour Soup|89/109","Tomato Soup|99"]],
["Burgers","burger",[],["Schezwan Aloo Patata|59","Veg Makhni Burst|89","Chipotle Chicken Crunch|99","Add-on: Cheese Slice|25","Meal: 1 Cold Drink + Fries|99"]],
["Sandwiches","sandwich",["Reg","Large"],["Cheese Veggie Loaded Sandwich|129","Cheese Paneer Tikka Sandwich|149","Cheese Chicken Tikka Sandwich|169","Cheese Pizza Sandwich (V/NV)|209/239","Add-on: 1 Cold Drink + Fries|99"]],
["Fries","fries",[],["Salted Fries|129","Newyork Fries|139","Peri Peri Cheese Fries|159","Paneer Makhni Fries|189","Bhunna Chicken Keema Fries|199","Butter Chicken Fries|199"]],
["Pizza Mania","pizza1",[],["Onion and Tomato Pizza|89","Onion and Capsicum Pizza|89","Onion and Mushroom Pizza|99","Onion and Corn Pizza|99","Onion and Masala Paneer Pizza|129"]],
["Loaded Pizzas","loaded",["Regular","Large"],["Double Margherita|129/229","Veggie Loaded Pizza|149/249","All E Verdure|149/249","Arrabiata Pasta Pizza|159/259","Paneer Makhni Nanza|259","Bhunna Chicken Pizza|169/269","Butter Chicken Nanza|269"]]];
const $=s=>document.querySelector(s),img=n=>`background-image:url(assets/images/${n}.jpg)`,esc=s=>s.replace(/'/g,"&#39;");
const ALL=[];CATS.forEach(([c,im,lab,it])=>it.forEach(s=>{const[n,p]=s.split("|"),ps=p.split("/");ALL.push({c,im,n,ps,lab:ps.length>1?lab:[""]})}));
const cart={};let cur="All";
const add=(i,k)=>{const it=ALL[i],key=it.n+(it.lab[k]?` (${it.lab[k]})`:"");cart[key]=cart[key]||{p:+it.ps[k],q:0};cart[key].q++;upd()};
const upd=()=>$("#cc").textContent=Object.values(cart).reduce((a,b)=>a+b.q,0);
const btns=i=>ALL[i].ps.map((p,k)=>`<button data-a="${i}:${k}">+ ${ALL[i].lab[k]?ALL[i].lab[k]+" ":""}₹${p}</button>`).join(" ");
// intro
const lines=["Want a flashback?","We've got it right here.","FLASHBACK · Bareilly"];let li=0;const il=$("#il");
(function s(){il.textContent=lines[li];il.style.opacity=1;setTimeout(()=>{il.style.opacity=0;if(++li<lines.length)setTimeout(s,800);else $("#enter").style.opacity=1},1500)})();
$("#enter").onclick=()=>$("#intro").classList.add("off");
// slides
const secs=[...document.querySelectorAll("section")],nav=$("#nav"),dots=$("#dots");let at=0;
secs.forEach((s,i)=>{const b=document.createElement("button");b.textContent=s.dataset.n;b.onclick=()=>go(i);nav.append(b);const d=document.createElement("i");d.onclick=()=>go(i);dots.append(d)});
function go(i){at=i;secs.forEach((s,k)=>{s.classList.toggle("on",k===i);s.classList.toggle("past",k<i)});[...nav.children].forEach((b,k)=>b.classList.toggle("on",k===i));[...dots.children].forEach((d,k)=>d.classList.toggle("on",k===i))}go(0);
document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(secs.findIndex(s=>s.dataset.n===b.dataset.go)));
// ring
$("#ring").innerHTML=["p1","p2","p3","p4","pizza1","loaded","fries","biryani"].map((n,k)=>`<i style="${img(n)};transform:rotateY(${k*45}deg) translateZ(300px)"></i>`).join("");
// book
const book=$("#book");let pg=0;const lv=[];
const leaf=(f,b)=>{const l=document.createElement("div");l.className="leaf";l.innerHTML=`<div class="face">${f}</div><div class="face b">${b}</div>`;book.append(l);lv.push(l)};
leaf(`<div class="cover"><p class="eb">The Menu</p><h3>FLASHBACK</h3><p class="mu">Click to open</p></div>`,`<div class="pic" style="${img("p3")}"></div><h3>Welcome</h3><p class="mu">Fresh from the oven. Flip on.</p>`);
CATS.forEach(([c,im])=>leaf(`<div class="pic" style="${img(im)}"></div><h3>${c}</h3>`,`<h3>${c}</h3>`+ALL.map((it,i)=>it.c===c?`<div class="row"><span>${it.n}</span>${btns(i)}</div>`:"").join("")));
const setPg=n=>{pg=Math.max(0,Math.min(lv.length,n));lv.forEach((l,i)=>{l.classList.toggle("f",i<pg);l.style.zIndex=i<pg?i:lv.length-i});book.classList.toggle("open",pg>0&&pg<lv.length)};
$("#nx").onclick=()=>setPg(pg+1);$("#pv").onclick=()=>setPg(pg-1);setPg(0);
book.onclick=e=>{const a=e.target.closest("[data-a]");if(a){const[i,k]=a.dataset.a.split(":");add(+i,+k);a.textContent="✓ added";return}if(pg===0)setPg(1)};
// explore
const chips=$("#chips");["All",...CATS.map(c=>c[0])].forEach(c=>{const b=document.createElement("button");b.textContent=c;b.onclick=()=>{cur=c;draw()};chips.append(b)});
function draw(){[...chips.children].forEach(b=>b.classList.toggle("on",b.textContent===cur));const q=$("#q").value.toLowerCase();
const r=ALL.map((x,i)=>[x,i]).filter(([x])=>(cur==="All"||x.c===cur)&&x.n.toLowerCase().includes(q));
$("#grid").innerHTML=r.map(([x,i])=>`<div class="card" data-i="${i}"><i style="${img(x.im)}"></i><div><h3>${x.n}</h3><p>${x.c} · from ₹${x.ps[0]}</p></div></div>`).join("")||"<p class='mu'>No dishes found.</p>"}
$("#q").oninput=draw;draw();
const modal=$("#modal"),mc=$("#mc"),close=()=>modal.classList.remove("on");$("#mx").onclick=close;modal.onclick=e=>{if(e.target===modal)close();const a=e.target.closest("[data-a]");if(a){const[i,k]=a.dataset.a.split(":");add(+i,+k);a.textContent="✓ added"}};document.addEventListener("keydown",e=>e.key==="Escape"&&close());
$("#grid").onclick=e=>{const c=e.target.closest(".card");if(!c)return;const x=ALL[c.dataset.i];mc.innerHTML=`<div class="mi" style="${img(x.im)}"></div><p class="eb">${x.c}</p><h3>${x.n}</h3><p class="mu">Photo shows the category's dishes.</p><p>${btns(+c.dataset.i)}</p>`;modal.classList.add("on")};
// gallery
["p1","p2","p3","p4","chicken","biryani","dal","paneer","burger","sandwich","fries","loaded"].forEach(n=>{const d=document.createElement("div");d.style=img(n);d.onclick=()=>{mc.innerHTML=`<div class="mi" style="${img(n)};height:60vh"></div>`;modal.classList.add("on")};$("#gal").append(d)});
// cart + invoice
$("#cartb").onclick=()=>{const e=Object.entries(cart).filter(([,v])=>v.q);let t=0;
mc.innerHTML=`<h3>Your Order</h3>`+(e.length?e.map(([k,v])=>{t+=v.p*v.q;return`<div class="row"><span>${k}</span><span>${v.q} × ₹${v.p} = ₹${v.p*v.q}</span><button data-m="${esc(k)}">−</button></div>`}).join("")+`<div class="tot"><span>Total</span><span>₹${t}</span></div><input id="tb" placeholder="Table number (QR on table)"><button class="btn gold" id="po">Place order on WhatsApp</button><small id="oe"></small>`:`<p class="mu">Your cart is empty. Add dishes from the Menu.</p>`);modal.classList.add("on");
mc.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{const k=b.dataset.m;if(--cart[k].q<=0)delete cart[k];upd();$("#cartb").onclick()});
const po=$("#po");if(po)po.onclick=()=>{const tb=$("#tb").value.trim();if(!tb){$("#oe").textContent="Please enter your table number.";return}
open("https://wa.me/917017445421?text="+encodeURIComponent("FLASHBACK order, Table "+tb+"\n"+e.map(([k,v])=>`${v.q} x ${k} = ₹${v.p*v.q}`).join("\n")+"\nTotal: ₹"+t),"_blank")}};
// reserve
$("#rf").onsubmit=e=>{e.preventDefault();const n=$("#rn").value.trim(),p=$("#rp").value.trim();if(!n||!/^[+\d\s-]{8,}$/.test(p)){$("#re").textContent="Enter your name and a valid phone.";return}
$("#re").textContent="Opening WhatsApp. Press send there to confirm.";open("https://wa.me/917017445421?text="+encodeURIComponent(`Reservation: ${n} (${p}), ${$("#rd").value}, ${$("#rg").value}. ${$("#rm").value}`),"_blank")};
