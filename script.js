const $=id=>document.getElementById(id);
function money(n){return "₹"+Math.round(n).toLocaleString("en-IN")}
$("check").addEventListener("click",()=>{
  const phone=$("phone").value.trim();
  const asking=Number($("price").value);
  const condition=$("condition").value;
  const city=$("city").value.trim()||"your city";
  if(!phone||!asking||asking<1){alert("Please enter the phone model and asking price.");return}

  // Demonstration logic only. Replace with live comparable-price data before launch.
  const conditionFactor={excellent:1.08,good:1,fair:.90}[condition];
  const estimated=Math.round((asking*.92)*conditionFactor);
  const low=Math.round(estimated*.90);
  const high=Math.round(estimated*1.06);
  const offer=Math.round(estimated*.92);
  const max=Math.round(high*.98);
  let rating, color;
  if(asking<=high*.94){rating="🟢 GOOD DEAL";color="good"}
  else if(asking<=high*1.05){rating="🟡 FAIR PRICE";color="fair"}
  else {rating="🔴 TOO EXPENSIVE";color="bad"}

  const msg=`Hi, I'm interested in the ${phone}. Based on the condition and current asking price, I can offer ${money(offer)}. If that works for you, I can proceed.`;
  $("result").classList.remove("hidden");
  $("result").innerHTML=`
    <div class="rating ${color}">${rating}</div>
    <p><b>City:</b> ${escapeHtml(city)}</p>
    <div class="price">Estimated range: ${money(low)} – ${money(high)}</div>
    <p><b>Suggested offer:</b> ${money(offer)}</p>
    <p><b>Maximum I'd consider:</b> ${money(max)}</p>
    <hr>
    <p><b>Negotiation message</b></p>
    <p id="message">${escapeHtml(msg)}</p>
    <button class="copy" id="copy">Copy Message</button>
    <p class="note">Demo estimate only. Actual value depends on model variant, age, warranty, battery health, accessories and local market.</p>`;
  $("copy").onclick=async()=>{await navigator.clipboard.writeText(msg);$("copy").textContent="Copied ✓"};
  $("result").scrollIntoView({behavior:"smooth"});
});
function escapeHtml(s){return s.replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}