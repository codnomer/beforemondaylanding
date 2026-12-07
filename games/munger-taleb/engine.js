/* Kaan'ın İki Yılı — ortak hesap motoru (oyun ve anlatım simülasyonu kullanır).
   Rakamlar senaryodaki varsayımlardır: net maaş yıl ortalaması 69.500 TL,
   kart borcu 140.000 TL ve aylık %3,58 akdi faiz, 8 taksiti kalan 9.500 TL'lik
   ihtiyaç kredisi. Maaş, kira ve fiyatlar iki yıl sabit; zam ve enflasyon yok.
   Kontrol: Munger yılı (her boş lira karta) 12. ayda borcu kapatır, toplam
   faiz 39.404 TL, 12. ayda kenara ~2.596 TL kalır. */
(function (root) {
  var BASE = {
    net: 69500, rent: 32000, bills: 6500, market: 9000, transport: 3500,
    loanPay: 9500, loanLeft: 8, card: 140000, rate: 0.0358, minPay: 9000,
    hidden: 4000, fund: 120000
  };

  function newState() {
    return {
      m: 0, card: BASE.card, cash: 0, reserve: 0, loanLeft: BASE.loanLeft,
      rent: BASE.rent, bills: BASE.bills, market: BASE.market, transport: BASE.transport,
      hidden: BASE.hidden,          // karta yazılan görünmeyen harcama (yemek, hediye, indirim)
      route: 'harca',               // ay sonu artanın gideceği yer: 'harca' (sızar) | 'kart' (önce borç, sonra kenara)
      save: 0,                      // her ay önce kenara konan tutar (Taleb'in yedeği)
      side: { on: false, hit: false, cost: 1500, income: 7500 },
      skill: false, inst: [], trapLost: 0, fund: BASE.fund,
      interest: 0, leaked: 0, borrowed: 0,
      hist: [{ m: 0, card: BASE.card, cash: 0, reserve: 0, interest: 0 }]
    };
  }

  function essentials(s) { return s.rent + s.bills + s.market + s.transport; }
  function savings(s) { return s.cash + s.reserve; }
  function safetyDays(s) { return Math.floor(savings(s) / (essentials(s) / 30)); }
  function zone(days) {
    if (days < 30) return { key: 'critical', label: 'Kritik' };
    if (days < 90) return { key: 'vulnerable', label: 'Kırılgan' };
    if (days < 180) return { key: 'stable', label: 'Sağlam' };
    if (days < 365) return { key: 'resilient', label: 'Güçlü' };
    return { key: 'antifragile', label: 'Antikırılgan' };
  }

  // Bir ay ilerlet. Dönen kayıt, çeyrek özetleri ve animasyonlar için kullanılır.
  function step(s) {
    var r = { m: s.m + 1 };
    r.income = BASE.net + (s.side.on && s.side.hit ? s.side.income : 0);
    r.rent = s.rent;
    r.living = s.bills + s.market + s.transport;
    r.side = s.side.on ? s.side.cost : 0;
    r.loan = s.loanLeft > 0 ? BASE.loanPay : 0;
    if (s.loanLeft > 0) s.loanLeft--;
    r.inst = 0;
    s.inst.forEach(function (x) { if (x.left > 0) { r.inst += x.amt; x.left--; } });
    s.inst = s.inst.filter(function (x) { return x.left > 0; });

    r.interest = s.card * BASE.rate;
    s.card += r.interest;
    s.interest += r.interest;
    r.hidden = s.card > 0 || s.hidden ? s.hidden : 0;
    s.card += s.hidden;
    r.cardPay = Math.min(s.card, BASE.minPay);
    s.card -= r.cardPay;

    var avail = r.income - r.rent - r.living - r.side - r.loan - r.inst - r.cardPay;
    r.saved = 0; r.extra = 0; r.leak = 0; r.borrow = 0; r.toCash = 0;
    if (avail < 0) {
      var need = -avail, fromCash = Math.min(s.cash, need);
      s.cash -= fromCash; need -= fromCash;
      var fromRes = Math.min(s.reserve, need); s.reserve -= fromRes; need -= fromRes;
      r.toCash = -(fromCash + fromRes);
      r.borrow = need; s.card += r.borrow; s.borrowed += r.borrow;
    } else {
      r.saved = Math.min(avail, s.save); s.reserve += r.saved; avail -= r.saved;
      if (s.route === 'kart' && s.card > 0) {
        r.extra = Math.min(avail, s.card); s.card -= r.extra; avail -= r.extra;
      }
      if (s.route === 'kart') { s.cash += avail; r.toCash = r.saved + avail; }
      else { r.leak = avail; s.leaked += avail; r.toCash = r.saved; }
    }
    if (s.card < 0.5) s.card = 0;
    s.m++;
    s.hist.push({ m: s.m, card: s.card, cash: s.cash, reserve: s.reserve, interest: s.interest });
    return r;
  }

  // Anlatım için hazır yollar. Munger ve Taleb yollarında aynı kesintiler yapılır;
  // tek fark, ay sonu artanın önce nereye gittiği (sıra). 'reserve' Taleb'in
  // acil durum fonu (videodaki 216 bin), 'cash' ay sonu kalan serbest nakit.
  var PLANS = {
    none: { name: 'Hiçbir şey değişmese', apply: function () {} },
    mt: {
      name: 'Önce Munger, sonra Taleb',
      apply: function (s, m) {
        if (m === 0) { s.hidden = 0; s.market -= 2000; s.bills -= 1000; s.route = 'kart'; }
        if (m === 12) { s.save = 18000; }
      }
    },
    tm: {
      name: 'Önce Taleb, sonra Munger',
      apply: function (s, m) {
        if (m === 0) { s.hidden = 0; s.market -= 2000; s.bills -= 1000; s.save = 18000; s.route = 'harca'; }
        if (m === 12) { s.save = 0; s.route = 'kart'; }
      }
    }
  };

  function run(planKey, months) {
    var s = newState(), recs = [], p = PLANS[planKey];
    for (var m = 0; m < (months || 24); m++) { p.apply(s, m); recs.push(step(s)); }
    return { s: s, recs: recs };
  }

  function tl(n) { return Math.round(n).toLocaleString('tr-TR') + ' TL'; }
  function num(n) { return Math.round(n).toLocaleString('tr-TR'); }

  root.Kaan = { BASE: BASE, newState: newState, step: step, essentials: essentials, savings: savings,
    safetyDays: safetyDays, zone: zone, PLANS: PLANS, run: run, tl: tl, num: num };
})(window);
