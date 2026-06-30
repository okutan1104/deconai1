import { useEffect, useRef, useState } from "react";



// app/routes/home.tsx

// Decon AI — EA / インジケーター / Python / AI・DX 受託開発 LP

//

// 想定スタック: React Router v7 (framework mode) + Tailwind CSS on Cloudflare Workers

// フォントは下記を index.html の <head> または root.tsx の <Links> に追加してください:

//   <link rel="preconnect" href="https://fonts.googleapis.com">

//   <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=Zen+Kaku+Gothic+New:wght@400;500;700;900&display=swap" rel="stylesheet">



export function meta() {

  return [

    { title: "Decon AI | EA・インジケーター・Python・AI/DX 受託開発" },

    {

      name: "description",

      content:

        "MT5 EA・カスタムインジケーター開発、Pythonバックテスト自動化、AI/DX業務改善まで。検証ドリブンで設計する開発パートナー。まずは無料30分相談から。",

    },

  ];

}



const SERVICES = [

  {

    tag: "EA",

    title: "EA開発",

    sub: "MQL5 / MetaTrader 5",

    body: "エントリー〜資金管理〜リスク制御まで、検証済みロジックを安定稼働するEAに実装します。XAUUSDからシンセティック指数まで対応。",

  },

  {

    tag: "IND",

    title: "インジケーター開発",

    sub: "シグナル可視化",

    body: "ノーリペイントを前提にした、根拠が見えるカスタムインジケーター。トレンド判定からゾーン検知まで設計します。",

  },

  {

    tag: "PY",

    title: "Pythonバックテスト",

    sub: "戦略検証・自動化",

    body: "実装前にPythonで優位性を数値で確認。パラメータ最適化、ウォークフォワード検証、レポート自動化までまとめて。",

  },

  {

    tag: "DX",

    title: "AI/DX業務改善",

    sub: "業務自動化支援",

    body: "定型業務の自動化、社内データ活用、AIツール導入まで。トレーディング開発で培った「検証→実装」の型で進めます。",

  },

];



const PROCESS = [

  { n: "01", label: "仮説検証", body: "Pythonでロジックの優位性を検証し、数値で確認してから着手します。" },

  { n: "02", label: "実装", body: "検証済みのロジックをMQL5 / Python / Webなど目的に合った形に実装。" },

  { n: "03", label: "テスト", body: "ストラテジーテスターや単体テストで、想定どおり動くかを確認。" },

  { n: "04", label: "実運用検証", body: "デモ環境・限定運用で実際の挙動を確認し、ズレを洗い出します。" },

  { n: "05", label: "改善", body: "結果をもとに継続的に磨き込む。納品して終わりにしません。" },

];



function EquityCurve() {

  const ref = useRef<SVGPathElement>(null);

  const [drawn, setDrawn] = useState(false);



  useEffect(() => {

    const el = ref.current;

    if (!el) return;

    const len = el.getTotalLength();

    el.style.strokeDasharray = `${len}`;

    el.style.strokeDashoffset = `${len}`;

    requestAnimationFrame(() => {

      el.style.transition = "stroke-dashoffset 2.1s cubic-bezier(.16,.8,.3,1)";

      el.style.strokeDashoffset = "0";

      setDrawn(true);

    });

  }, []);



  return (

    <svg viewBox="0 0 640 220" className="w-full h-auto" fill="none" aria-hidden="true">

      <defs>

        <linearGradient id="curveFade" x1="0" y1="0" x2="0" y2="1">

          <stop offset="0%" stopColor="#4FD1B5" stopOpacity="0.25" />

          <stop offset="100%" stopColor="#4FD1B5" stopOpacity="0" />

        </linearGradient>

      </defs>

      {[0, 1, 2, 3, 4].map((i) => (

        <line key={i} x1="0" x2="640" y1={20 + i * 45} y2={20 + i * 45} stroke="#222838" strokeWidth="1" />

      ))}

      <path

        d="M0,170 L0,210 L640,210 L640,40 C 600,55 580,30 560,55 C 520,100 500,60 470,80 C 430,105 410,70 380,90 C 340,115 320,85 290,100 C 250,120 230,95 200,105 C 160,118 140,135 110,150 C 80,165 40,175 0,170 Z"

        fill="url(#curveFade)"

      />

      <path

        ref={ref}

        d="M0,170 C 40,175 80,165 110,150 C 140,135 160,118 200,105 C 230,95 250,120 290,100 C 320,85 340,115 380,90 C 410,70 430,105 470,80 C 500,60 520,100 560,55 C 580,30 600,55 640,40"

        stroke="#4FD1B5"

        strokeWidth="2.5"

        strokeLinecap="round"

      />

      <circle cx="640" cy="40" r={drawn ? 4 : 0} fill="#4FD1B5" style={{ transition: "r .4s ease .9s" }} />

    </svg>

  );

}



export default function Home() {

  const [sent, setSent] = useState(false);



  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {

    e.preventDefault();

    // React Router の action / API route に置き換えてください。

    setSent(true);

  }



  return (

    <div className="dconai-root min-h-screen bg-[#0B0E14] text-[#EDEAE0] selection:bg-[#4FD1B5] selection:text-[#0B0E14]">

      <style>{`

        .dconai-root { font-family: 'Zen Kaku Gothic New', 'Hiragino Sans', sans-serif; }

        .dconai-mono { font-family: 'IBM Plex Mono', ui-monospace, monospace; }

        .dconai-grid-bg {

          background-image:

            linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px),

            linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px);

          background-size: 56px 56px;

        }

        @media (prefers-reduced-motion: reduce) {

          .dconai-root * { animation: none !important; transition: none !important; }

        }

        @keyframes dconai-fade-up {

          from { opacity: 0; transform: translateY(14px); }

          to { opacity: 1; transform: translateY(0); }

        }

        .dconai-fade-up { animation: dconai-fade-up .7s cubic-bezier(.16,.8,.3,1) both; }

      `}</style>



      {/* NAV */}

      <header className="sticky top-0 z-30 border-b border-white/5 bg-[#0B0E14]/85 backdrop-blur">

        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">

          <a href="#top" className="dconai-mono text-sm tracking-[0.2em] text-[#EDEAE0]">

            DECON<span className="text-[#4FD1B5]">_</span>AI

          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm text-[#8B93A4]">

            <a href="#services" className="hover:text-[#EDEAE0] transition-colors">サービス</a>

            <a href="#process" className="hover:text-[#EDEAE0] transition-colors">進め方</a>

            <a href="#about" className="hover:text-[#EDEAE0] transition-colors">開発者について</a>

          </nav>

          <a

            href="#contact"

            className="dconai-mono text-xs tracking-wide rounded-full border border-[#4FD1B5]/40 px-4 py-2 text-[#4FD1B5] hover:bg-[#4FD1B5]/10 transition-colors"

          >

            無料相談 →

          </a>

        </div>

      </header>



      {/* HERO */}

      <section id="top" className="dconai-grid-bg relative overflow-hidden border-b border-white/5">

        <div className="mx-auto max-w-6xl px-6 pt-20 pb-16 md:pt-28 md:pb-24 grid md:grid-cols-[1.1fr_0.9fr] gap-12 items-center">

          <div className="dconai-fade-up">

            <p className="dconai-mono text-xs tracking-[0.25em] text-[#C9A24B] mb-5">

              EA / INDICATOR / PYTHON / AI&nbsp;&amp;&nbsp;DX

            </p>

            <h1 className="text-4xl md:text-5xl font-bold leading-[1.25] tracking-tight">

              検証してから、

              <br />

              つくる。

            </h1>

            <p className="mt-6 text-[#8B93A4] text-base leading-relaxed max-w-md">

              MT5のEA・インジケーター開発から、Pythonによるバックテスト自動化、業務のAI/DX化まで。

              思いつきではなく、数値で確かめたロジックだけを実装する開発パートナーです。

            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">

              <a

                href="#contact"

                className="rounded-md bg-[#4FD1B5] text-[#0B0E14] font-semibold px-6 py-3.5 text-sm hover:bg-[#6EE3CB] transition-colors"

              >

                無料30分相談を予約する

              </a>

              <a

                href="#services"

                className="dconai-mono text-xs tracking-wide text-[#8B93A4] hover:text-[#EDEAE0] transition-colors"

              >

                サービスを見る ↓

              </a>

            </div>

          </div>



          <div className="dconai-fade-up [animation-delay:.15s] rounded-xl border border-white/8 bg-[#10141D] p-5">

            <div className="flex items-center justify-between mb-3 dconai-mono text-[11px] text-[#8B93A4]">

              <span>BACKTEST EQUITY CURVE</span>

              <span className="text-[#4FD1B5]">検証 → 実装 → 実運用</span>

            </div>

            <EquityCurve />

          </div>

        </div>

      </section>



      {/* SERVICES */}

      <section id="services" className="mx-auto max-w-6xl px-6 py-20 md:py-28">

        <div className="mb-12 max-w-xl">

          <p className="dconai-mono text-xs tracking-[0.25em] text-[#4FD1B5] mb-3">SERVICES</p>

          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">できること</h2>

        </div>

        <div className="grid sm:grid-cols-2 gap-px bg-white/8 rounded-xl overflow-hidden border border-white/8">

          {SERVICES.map((s) => (

            <div key={s.tag} className="bg-[#0B0E14] p-7 hover:bg-[#10141D] transition-colors">

              <div className="flex items-baseline gap-3 mb-3">

                <span className="dconai-mono text-[11px] text-[#C9A24B] border border-[#C9A24B]/30 rounded px-1.5 py-0.5">

                  {s.tag}

                </span>

                <h3 className="text-lg font-bold">{s.title}</h3>

              </div>

              <p className="dconai-mono text-[11px] text-[#4FD1B5] mb-3">{s.sub}</p>

              <p className="text-sm text-[#8B93A4] leading-relaxed">{s.body}</p>

            </div>

          ))}

        </div>

      </section>



      {/* PROCESS */}

      <section id="process" className="border-y border-white/5 bg-[#0D1118]">

        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">

          <div className="mb-14 max-w-xl">

            <p className="dconai-mono text-xs tracking-[0.25em] text-[#4FD1B5] mb-3">PROCESS</p>

            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">進め方</h2>

            <p className="mt-4 text-sm text-[#8B93A4] leading-relaxed">

              すべての案件で同じ順番を守ります。実装が先行して「動くけど根拠が分からない」状態を避けるためです。

            </p>

          </div>

          <ol className="grid md:grid-cols-5 gap-px bg-white/8 rounded-xl overflow-hidden border border-white/8">

            {PROCESS.map((p) => (

              <li key={p.n} className="bg-[#0D1118] p-6">

                <span className="dconai-mono text-2xl text-[#4FD1B5]/70">{p.n}</span>

                <h3 className="mt-3 font-bold text-sm">{p.label}</h3>

                <p className="mt-2 text-xs text-[#8B93A4] leading-relaxed">{p.body}</p>

              </li>

            ))}

          </ol>

        </div>

      </section>



      {/* ABOUT */}

      <section id="about" className="mx-auto max-w-6xl px-6 py-20 md:py-28 grid md:grid-cols-2 gap-12">

        <div>

          <p className="dconai-mono text-xs tracking-[0.25em] text-[#4FD1B5] mb-3">ABOUT</p>

          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">開発者について</h2>

          <p className="mt-5 text-sm text-[#8B93A4] leading-relaxed">

            XAUUSDやシンセティック指数を対象に、MQL5 EA・インジケーター開発とPythonバックテストを継続的に運用している開発者が担当します。

            検証 → 実装 → テスト → 実運用 → 改善というサイクルを自社開発で回し続けているからこそ、

            「動くだけ」で終わらない実装ができます。

          </p>

        </div>

        <div className="rounded-xl border border-white/8 bg-[#10141D] p-7 dconai-mono text-xs text-[#8B93A4] leading-loose">

          <p className="text-[#EDEAE0] mb-3">対応範囲</p>

          <p>・MQL5 EA / カスタムインジケーター</p>

          <p>・Pythonバックテスト / 自動化パイプライン</p>

          <p>・業務自動化 / 社内ツールへのAI導入</p>

          <p>・既存EA・インジケーターの不具合調査と改善</p>

        </div>

      </section>



      {/* CONTACT */}

      <section id="contact" className="border-t border-white/5 bg-[#0D1118]">

        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28 grid md:grid-cols-[0.9fr_1.1fr] gap-12">

          <div>

            <p className="dconai-mono text-xs tracking-[0.25em] text-[#4FD1B5] mb-3">CONTACT</p>

            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">

              まずは無料の

              <br />

              30分相談から

            </h2>

            <p className="mt-5 text-sm text-[#8B93A4] leading-relaxed">

              Google MeetまたはZoomで、現状の課題ややりたいことをお伺いします。

              費用感やスケジュールも、この場で大まかにお伝えします。

            </p>

            <div className="mt-8 flex items-center gap-4 text-[#8B93A4] text-xs dconai-mono">

              <span className="rounded-full border border-white/10 px-3 py-1.5">Google Meet</span>

              <span className="rounded-full border border-white/10 px-3 py-1.5">Zoom</span>

            </div>

          </div>



          <div className="rounded-xl border border-white/8 bg-[#10141D] p-7">

            {sent ? (

              <div className="dconai-fade-up py-10 text-center">

                <p className="text-[#4FD1B5] font-semibold">送信しました</p>

                <p className="mt-2 text-sm text-[#8B93A4]">

                  内容を確認のうえ、1〜2営業日以内に日程調整のご連絡をいたします。

                </p>

              </div>

            ) : (

              <form onSubmit={handleSubmit} className="space-y-5">

                <div className="grid sm:grid-cols-2 gap-5">

                  <label className="block">

                    <span className="dconai-mono text-[11px] text-[#8B93A4]">お名前</span>

                    <input

                      required

                      name="name"

                      type="text"

                      className="mt-1.5 w-full rounded-md bg-[#0B0E14] border border-white/10 px-3 py-2.5 text-sm text-[#EDEAE0] outline-none focus:border-[#4FD1B5] transition-colors"

                      placeholder="山田 太郎"

                    />

                  </label>

                  <label className="block">

                    <span className="dconai-mono text-[11px] text-[#8B93A4]">メールアドレス</span>

                    <input

                      required

                      name="email"

                      type="email"

                      className="mt-1.5 w-full rounded-md bg-[#0B0E14] border border-white/10 px-3 py-2.5 text-sm text-[#EDEAE0] outline-none focus:border-[#4FD1B5] transition-colors"

                      placeholder="you@example.com"

                    />

                  </label>

                </div>



                <label className="block">

                  <span className="dconai-mono text-[11px] text-[#8B93A4]">ご相談内容</span>

                  <select

                    name="topic"

                    className="mt-1.5 w-full rounded-md bg-[#0B0E14] border border-white/10 px-3 py-2.5 text-sm text-[#EDEAE0] outline-none focus:border-[#4FD1B5] transition-colors"

                  >

                    <option>EA開発</option>

                    <option>インジケーター開発</option>

                    <option>Pythonバックテスト・自動化</option>

                    <option>AI / DX業務改善</option>

                    <option>その他</option>

                  </select>

                </label>



                <label className="block">

                  <span className="dconai-mono text-[11px] text-[#8B93A4]">ご希望の面談方法</span>

                  <div className="mt-1.5 flex gap-3">

                    <label className="flex items-center gap-2 text-sm text-[#EDEAE0] rounded-md border border-white/10 px-3 py-2 cursor-pointer has-[:checked]:border-[#4FD1B5]">

                      <input type="radio" name="meeting" value="meet" defaultChecked className="accent-[#4FD1B5]" />

                      Google Meet

                    </label>

                    <label className="flex items-center gap-2 text-sm text-[#EDEAE0] rounded-md border border-white/10 px-3 py-2 cursor-pointer has-[:checked]:border-[#4FD1B5]">

                      <input type="radio" name="meeting" value="zoom" className="accent-[#4FD1B5]" />

                      Zoom

                    </label>

                  </div>

                </label>



                <label className="block">

                  <span className="dconai-mono text-[11px] text-[#8B93A4]">メッセージ</span>

                  <textarea

                    name="message"

                    rows={4}

                    className="mt-1.5 w-full rounded-md bg-[#0B0E14] border border-white/10 px-3 py-2.5 text-sm text-[#EDEAE0] outline-none focus:border-[#4FD1B5] transition-colors resize-none"

                    placeholder="現状の課題や、実現したいことをお書きください"

                  />

                </label>



                <button

                  type="submit"

                  className="w-full rounded-md bg-[#4FD1B5] text-[#0B0E14] font-semibold py-3.5 text-sm hover:bg-[#6EE3CB] transition-colors"

                >

                  無料相談を予約する

                </button>

              </form>

            )}

          </div>

        </div>

      </section>



      <footer className="mx-auto max-w-6xl px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] dconai-mono text-[#5C6376]">

        <span>© {new Date().getFullYear()} Decon AI</span>

        <span>EA / Indicator / Python / AI &amp; DX Development</span>

      </footer>

    </div>

  );

}
