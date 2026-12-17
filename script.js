const market = {
  iphone15: {
    128: { ref: 42300, low: 36900, high: 44600 },
    256: { ref: 43900, low: 39500, high: 46220 },
    512: { ref: 45600, low: 42000, high: 48060 }
  }
};

const money = n => "₹" + Math.round(n).toLocaleString("en-IN");

document.getElementById("dealForm").addEventListener("submit", e => {
  e.preventDefault();

  const asking = Number(document.getElementById("asking").value);
  const storage = document.getElementById("storage").value;
  const condition = document.getElementById("condition").value;
  const battery = Number(document.getElementById("battery").value);
  const warranty = document.getElementById("warranty").value;
  const billbox = document.getElementById("billbox").value;
  const city = document.getElementById("city").value.trim();

  const m = market.iphone15[storage];
  let fair = m.ref;

  const conditionAdj = { excellent: 0.04, good: 0, fair: -0.08 }[condition];
  fair *= (1 + conditionAdj);

  if (battery >= 95) fair *= 1.03;
  else if (battery >= 90) fair *= 1.00;
  else if (battery >= 85) fair *= 0.94;
  else fair *= 0.86;

  if (warranty === "yes") fair *= 1.04;
  if (billbox === "one") fair *= 0.99;
  if (billbox === "none") fair *= 0.96;

  const suggested = Math.round(fair * 0.94);
  const max = Math.round(fair * 1.02);

  let rating, cls, reason;
  const ratio = asking / fair;

  if (ratio <= 0.92) {
    rating = "🟢 GOOD DEAL";
    cls = "good";
    reason = "The asking price is comfortably below the estimated fair price.";
  } else if (ratio <= 1.03) {
    rating = "🟡 FAIR PRICE";
    cls = "fair";
    reason = "The asking price is around the estimated market value.";
  } else {
    rating = "🔴 TOO EXPENSIVE";
    cls = "bad";
    reason = "The asking price is above the estimated fair value. Try negotiating.";
  }

  const cityText = city ? ` in ${city}` : "";
  const negotiation = `Hi, I checked the market value${cityText}. Based on the condition and battery, I can offer ${money(suggested)}. If everything checks out, I can close the deal quickly.`;

  const result = document.getElementById("result");
  result.className = "result";
  result.innerHTML = `
    <div class="rating ${cls}">${rating}</div>
    <p>${reason}</p>
    <div class="pricebox">
      <div class="price"><small>Market reference range</small><strong>${money(m.low)} – ${money(m.high)}</strong></div>
      <div class="price"><small>Your estimated fair price</small><strong>${money(fair)}</strong></div>
      <div class="price"><small>Suggested offer</small><strong>${money(suggested)}</strong></div>
      <div class="price"><small>Maximum I'd pay</small><strong>${money(max)}</strong></div>
    </div>
    <div class="message"><strong>Negotiation message</strong><br><br>${negotiation}</div>
    <p class="source">Reference: public Indian market data checked in December 2026. For iPhone 15, published figures include refurbished 128GB offers around ₹36,900–₹39,599 and a flawless-price reference up to ₹44,600 for 128GB. Actual prices vary.</p>
  `;
  result.scrollIntoView({ behavior: "smooth", block: "start" });
});
