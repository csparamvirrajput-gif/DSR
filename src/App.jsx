
import React from 'react'
import Calculators from './components/Calculators.jsx'
import logo from './assets/logo.png'
import promoterPic from './assets/promoter.jpg'

/** NOTE: Replace FORMSPREE_ID with your real Formspree form id
 *  After creating a Formspree form for csparamvirrajput@gmail.com,
 *  set const FORMSPREE = 'https://formspree.io/f/xxxxxxxx';
 */
const FORMSPREE = 'https://formspree.io/f/xxxxxxxx';

function inr(n){ return '₹'+Math.round(n).toLocaleString('en-IN') }

function RightFundChart(){
  // Illustrative: 10L invested; plot year 0..5 for two CAGRs
  const P = 1000000
  const years = 5
  const series = (cagr)=> Array.from({length:years+1},(_,y)=> P*Math.pow(1+cagr,y))
  const a = series(0.2742)
  const b = series(0.1599)
  const max = Math.max(a[years], b[years]) * 1.1

  const w=920, h=300, pad=46
  const xs = (i)=> pad + (i*(w-2*pad))/years
  const ys = (v)=> h - pad - (v*(h-2*pad))/max

  const path = arr => arr.map((v,i)=>`${i?'L':'M'} ${xs(i)} ${ys(v)}`).join(' ')
  const grid = [0,0.25,0.5,0.75,1]

  return (
    <div className="card">
      <h3 style={{marginBottom:8}}>Why the right fund matters</h3>
      <p className="lead" style={{marginTop:0}}>Same category, very different outcomes. Rules and watch‑lists instead of past‑return chasing.</p>
      <svg className="figure" viewBox={`0 0 ${w} ${h}`}>
        {grid.map((t,i)=>(
          <line key={i} x1={pad} x2={w-pad} y1={pad+t*(h-2*pad)} y2={pad+t*(h-2*pad)} stroke="#e9eff5"/>
        ))}
        <path d={path(b)} stroke="#8fb2c9" strokeWidth="3" fill="none" strokeDasharray="6,6"/>
        <path d={path(a)} stroke="#2d8ab0" strokeWidth="3" fill="none"/>
        {/* end labels */}
        <text x={xs(years)} y={ys(a[years])-8} fontSize="12" fill="#2d8ab0" textAnchor="end">{inr(a[years])}</text>
        <text x={xs(years)} y={ys(b[years])+16} fontSize="12" fill="#5e7a95" textAnchor="end">{inr(b[years])}</text>
        {/* x labels */}
        {Array.from({length:years+1},(_,i)=>(
          <text key={i} x={xs(i)} y={h-10} fontSize="12" fill="#5e7a95" textAnchor="middle">{i}Y</text>
        ))}
      </svg>
      <div className="badges" style={{marginTop:12}}>
        <span className="badge">HDFC Flexi Cap (Reg)</span>
        <span className="badge">UTI Flexi Cap (Reg)</span>
      </div>
      <p className="calc-note">Illustration only. Past performance is not indicative of future results.</p>
    </div>
  )
}

export default function App(){
  return (
    <>
      <header className="header">
        <div className="container nav">
          <a href="#home" className="brand">
            <img src={logo} alt="DSR Wealth" />
            <div>
              <div style={{fontWeight:900}}>DSR Wealth Advisory</div>
              <div className="sub">Boardroom‑grade discipline for family wealth</div>
            </div>
          </a>
          <nav className="stack">
            <a href="#home">Home</a>
            <a href="#rightfund">Right Fund</a>
            <a href="#offerings">Offerings</a>
            <a href="#calculators">Calculators</a>
            <a href="#faqs">FAQs</a>
            <a href="#promoter">Promoter</a>
            <a href="#contact">Contact</a>
            <a href="#contact"><button className="cta">Book 15‑min</button></a>
          </nav>
        </div>
      </header>

      <main id="home" className="container">
        <section>
          <h1>About Us — DSR Wealth Advisory</h1>
          <p className="lead">
            We help entrepreneurs and affluent families build disciplined portfolios through a written policy (IPS),
            asset‑allocation, and structured reviews — with custody clarity and documentation similar to corporate governance standards.
          </p>
          <p className="lead">
            DSR Wealth Advisory is a process‑driven wealth partner for entrepreneurs, affluent families, senior corporate
            executives, and other high‑achieving professionals. We help clients build and manage diversified portfolios through
            clear goal‑mapping, strategic asset allocation, and disciplined review processes. Every plan is executed with
            governance‑led precision, transparent reporting, and structured follow‑ups — so your wealth is managed with the same
            rigour as a high‑performing enterprise.
          </p>
        </section>

        <section id="offerings">
          <h2>Offerings</h2>
          <div className="grid cols-4">
            <div className="card"><h3>Mutual Fund Portfolios (Core)</h3><p>Research‑led MF portfolios aligned to IPS bands with rebalancing rules, consolidated reporting, and watch‑list triggers.</p></div>
            <div className="card"><h3>PMS / AIF (Curated)</h3><p>Access when suitable to objectives and risk profile, each with a one‑page suitability note & ongoing oversight.</p></div>
            <div className="card"><h3>Bonds & Regulated Products</h3><p>Government and high‑quality corporate debt, deposits and other fixed‑income exposures to complete the allocation map.</p></div>
            <div className="card"><h3>Global Exposure</h3><p>Measured international diversification consistent with IPS constraints and tax considerations.</p></div>
          </div>
        </section>

        <Calculators />

        <section>
          <h2>Why DSR Wealth Advisory</h2>
          <div className="grid cols-2">
            <div>
              <ul>
                <li><strong>Policy first:</strong> IPS with goals, risk bands & rebalancing rules.</li>
                <li><strong>Custody clarity:</strong> executed with SEBI‑regulated intermediaries; CAS/RTA access; ARN/EUIN on orders; simple commission disclosure.</li>
                <li><strong>Tax‑aware implementation:</strong> exit‑load maps, capital‑gains awareness, coordinated with your CA.</li>
                <li><strong>Privacy by design:</strong> private, by‑appointment reviews; encrypted devices; no paper left behind; written data‑privacy SOP.</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2>What makes DSR different</h2>
          <div className="grid cols-3">
            <div className="card"><h3>Policy before product</h3><p>We write a Family IPS: goals, liquidity, risk bands, rebalancing. Product choices follow policy — not the other way around.</p></div>
            <div className="card"><h3>Quarterly board‑style reviews</h3><p>Structured review pack: holdings, XIRR, asset‑mix drift, overlap, risk flags, and a written action list every meeting.</p></div>
            <div className="card"><h3>Custody clarity & transparency</h3><p>Your money never enters our account. Orders via SEBI‑regulated intermediaries with CAS/RTA access and commission disclosure.</p></div>
            <div className="card"><h3>Multi‑asset with suitability</h3><p>MF core, curated PMS/AIF, bonds and global — only when suitable; each with a one‑page suitability note.</p></div>
            <div className="card"><h3>Tax‑aware</h3><p>Exit loads, capital‑gains awareness, and rebalancing windows — planned with your CA.</p></div>
            <div className="card"><h3>Privacy by design</h3><p>Private reviews (your office / club / home). Encrypted devices, no paper left behind, written privacy SOP.</p></div>
          </div>
        </section>

        <section>
          <details className="fold" open>
            <summary>Professional practice vs. product distribution (our operating standard)</summary>
            <ul>
              <li>Written IPS → documented allocation & rebalancing bands</li>
              <li>Watchlist rules → rotate underperformers by triggers (rolling returns, style drift, manager change, AUM bloat, overlap)</li>
              <li>Whole portfolio view → avoid hidden overlaps; stay inside risk bands</li>
              <li>Actioned reviews → every quarter ends with a signed action list</li>
              <li>Evidence & access → CAS + RTA logins + order trails for you</li>
            </ul>
            <p>We operate to professional standards. Others may emphasize distribution; we emphasize process, documentation, and accountability.</p>
          </details>
        </section>

        <section>
          <h2>What you receive in the first 30 days</h2>
          <ol>
            <li>Discovery & IPS (goals, cash flows, risk, constraints)</li>
            <li>Portfolio architecture (asset mix, fund/manager map, rebalancing bands)</li>
            <li>Onboarding & custody (RTA/CAS access, mandates, nominations audit)</li>
            <li>The first review pack (baseline XIRR, overlap, tax notes, near‑term actions)</li>
          </ol>
        </section>

        <section id="rightfund">
          <RightFundChart/>
        </section>

        <section>
          <h2>Why a balanced portfolio wins long‑term</h2>
          <p className="lead">A portfolio works because its parts don’t move together. The mix across equity/debt/alternatives — and sticking to rebalancing bands — reduces drawdowns, controls risk‑creep, and improves the odds of compounding.</p>
          <div className="card">
            <table className="table">
              <thead><tr><th>Scenario</th><th>Equity</th><th>Debt</th><th>Alternatives</th></tr></thead>
              <tbody>
                <tr><td>Target mix</td><td>60%</td><td>30%</td><td>10%</td></tr>
                <tr><td>Before rebalance</td><td>72%</td><td>21%</td><td>7%</td></tr>
                <tr><td>After rebalance</td><td>60%</td><td>30%</td><td>10%</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="faqs" className="faq">
          <h2>Plain‑English answers you’ll hear from us</h2>
          <details open><summary>How do you pick funds/managers?</summary><div>With rules — rolling returns, downside capture, consistency, portfolio overlap, valuation discipline — and we replace when triggers hit.</div></details>
          <details><summary>What if the market falls?</summary><div>We check liquidity, rebalance to bands, and document the plan; we don’t react to headlines.</div></details>
          <details><summary>Where is my money held?</summary><div>In your folios/demat with regulated custodians; we provide CAS/RTA access and order trails.</div></details>
          <details><summary>Why you, not a generic distributor?</summary><div>Because we run a professional process — policy, controls, documentation, and reviews — so decisions aren’t about mood or marketing.</div></details>
        </section>

        <section id="promoter">
          <h2>Promoter</h2>
          <div className="promoter card">
            <img src={promoterPic} alt="Paramvir Rajput"/>
            <div>
              <h3>Paramvir Rajput — CWM® (Chartered Wealth Manager®), Company Secretary (CS)</h3>
              <p>10+ years across investment, wealth management, corporate governance, investor relations and compliance, including senior roles with Trident Limited and the Vardhman Group. This background brings boardroom‑grade discipline and strategic insight to personal wealth management. We combine modern portfolio practice (risk profiling, IPS, asset‑mix, rebalancing) with corporate‑style controls (documentation, disclosure, custodial clarity, and review cadence).</p>
            </div>
          </div>
        </section>

        <section id="contact">
          <h2>Book a 15‑minute consult</h2>
          <p className="lead">Prefer WhatsApp or phone? Use the quick form below. Leads are delivered to <strong>csparamvirrajput@gmail.com</strong> via Formspree (replace form id in code).</p>
          <form className="card form" method="POST" action={FORMSPREE}>
            <div className="row">
              <input name="name" placeholder="Your Full Name" required/>
              <input name="age" placeholder="Age" type="number" min="18" max="90"/>
            </div>
            <div className="row">
              <input name="city" placeholder="City"/>
              <input name="phone" placeholder="Phone Number" type="tel"/>
            </div>
            <input name="email" placeholder="E‑mail Address" type="email" required/>
            <textarea name="notes" rows="5" placeholder="Mention your requirement in detail"></textarea>
            <button className="primary" type="submit">Send</button>
            <input type="hidden" name="_subject" value="New lead — DSR Wealth Advisory"/>
          </form>
          <p className="calc-note">Mutual Fund investments are subject to market risks; read all scheme related documents carefully.</p>
        </section>
      </main>
    </>
  )
}
