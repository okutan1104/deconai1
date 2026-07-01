// app/routes/home.tsx
// フォント追加 → root.tsx の <Links> または index.html <head> に:
//   <link rel="preconnect" href="https://fonts.googleapis.com">
//   <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=Zen+Kaku+Gothic+New:wght@400;500;700;900&display=swap" rel="stylesheet">
//
// Turnstile スクリプト追加 → 同じく <head> に:
//   <script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>

import { useEffect, useRef, useState } from "react";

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

// ── Cloudflare Turnstile の SITE KEY ──────────────────────────────
// Cloudflare Dashboard → Turnstile → サイトを追加 → サイトキー をここに貼る
const TURNSTILE_SITE_KEY = "YOUR_TURNSTILE_SITE_KEY";

const SERVICES = [
  { tag: "EA",  title: "EA開発",               sub: "MQL5 / MetaTrader 5",  body: "エントリー〜資金管理〜リスク制御まで、検証済みロジックを安定稼働するEAに実装。XAUUSDからシンセティック指数まで対応。" },
  { tag: "IND", title: "インジケーター開発",   sub: "シグナル可視化",        body: "ノーリペイントを前提にした根拠が見えるカスタムインジ。トレンド判定からゾーン検知まで設計します。" },
  { tag: "PY",  title: "Pythonバックテスト",   sub: "戦略検証・自動化",      body: "実装前に優位性を数値で確認。パラメータ最適化・ウォークフォワード・レポート自動化まで。" },
  { tag: "DX",  title: "AI/DX業務改善",        sub: "業務自動化支援",        body: "定型業務の自動化・社内データ活用・AIツール導入。「検証→実装」の型で進めます。" },
];

const PROCESS = [
  { n: "01", label: "仮説検証",   body: "Pythonでロジックの優位性を数値確認してから着手します。" },
  { n: "02", label: "実装",       body: "検証済みロジックをMQL5 / Python / Webなど目的に合わせて実装。" },
  { n: "03", label: "テスト",     body: "ストラテジーテスターや単体テストで動作を確認。" },
  { n: "04", label: "実運用検証", body: "デモ・限定運用で実際の挙動を確認し、ズレを洗い出します。" },
  { n: "05", label: "改善",       body: "結果をもとに継続的に磨き込む。納品して終わりにしません。" },
];

// ── エクイティカーブ ─────────────────────────────────────────────
function EquityCurve() {
  const ref = useRef<SVGPathElement>(null);
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const len = el.getTotalLength();
    el.style.strokeDasharray = String(len);
    el.style.strokeDashoffset = String(len);
    requestAnimationFrame(() => {
      el.style.transition = "stroke-dashoffset 2.1s cubic-bezier(.16,.8,.3,1)";
      el.style.strokeDashoffset = "0";
      setTimeout(() => setDrawn(true), 1900);
    });
  }, []);
  return (
    <svg viewBox="0 0 640 220" className="w-full h-auto" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="cFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4FD1B5" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#4FD1B5" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[20,65,110,155,200].map(y => (
        <line key={y} x1="0" x2="640" y1={y} y2={y} stroke="#222838" strokeWidth="1"/>
      ))}
      <path d="M0,170 L0,210 L640,210 L640,40 C600,55 580,30 560,55 C520,100 500,60 470,80 C430,105 410,70 380,90 C340,115 320,85 290,100 C250,120 230,95 200,105 C160,118 140,135 110,150 C80,165 40,175 0,170 Z" fill="url(#cFade)"/>
      <path ref={ref} d="M0,170 C40,175 80,165 110,150 C140,135 160,118 200,105 C230,95 250,120 290,100 C320,85 340,115 380,90 C410,70 430,105 470,80 C500,60 520,100 560,55 C580,30 600,55 640,40" stroke="#4FD1B5" strokeWidth="2.5" strokeLinecap="round"/>
      <circle cx="640" cy="40" r={drawn ? 5 : 0} fill="#4FD1B5" style={{ transition: "r .3s ease" }}/>
    </svg>
  );
}

// ── コンタクトフォーム ───────────────────────────────────────────
function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errMsg, setErrMsg] = useState("");
  const turnstileRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const tokenRef = useRef<string>("");

  // Turnstile ウィジェット初期化
  useEffect(() => {
    const init = () => {
      const w = window as any;
      if (!w.turnstile || !turnstileRef.current) return;
      if (widgetIdRef.current) return; // 二重初期化防止
      widgetIdRef.current = w.turnstile.render(turnstileRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        callback: (token: string) => { tokenRef.current = token; },
        "expired-callback": () => { tokenRef.current = ""; },
        theme: "dark",
      });
    };
    // スクリプトがすでに読み込まれていれば即実行、なければ待機
    if ((window as any).turnstile) {
      init();
    } else {
      const interval = setInterval(() => {
        if ((window as any).turnstile) { clearInterval(interval); init(); }
      }, 300);
      return () => clearInterval(interval);
    }
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (!tokenRef.current) {
      setErrMsg("ボット確認が完了していません。チェックボックスを操作してください。");
      return;
    }

    setStatus("sending");
    setErrMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name:           data.get("name"),
          email:          data.get("email"),
          topic:          data.get("topic"),
          meeting:        data.get("meeting"),
          message:        data.get("message"),
          honeypot:       data.get("_hp"),        // ハニーポット
          turnstileToken: tokenRef.current,
        }),
      });
      const json = await res.json<{ ok: boolean; error?: string }>();
      if (json.ok) {
        setStatus("done");
      } else {
        setStatus("error");
        setErrMsg(
          json.error === "turnstile_failed" ? "ボット確認に失敗しました。ページを再読み込みして再度お試しください。"
          : json.error === "invalid_email"  ? "メールアドレスの形式が正しくありません。"
          : "送信に失敗しました。しばらくしてから再度お試しください。"
        );
        // Turnstile リセット
        (window as any).turnstile?.reset(widgetIdRef.current);
        tokenRef.current = "";
      }
    } catch {
      setStatus("error");
      setErrMsg("ネットワークエラーが発生しました。接続を確認してから再度お試しください。");
    }
  }

  if (status === "done") {
    return (
      <div className="py-16 text-center">
        <p className="text-[#4FD1B5] font-semibold text-lg">送信しました</p>
        <p className="mt-2 text-sm text-[#8B93A4]">内容を確認のうえ、1〜2営業日以内に日程調整のご連絡をいたします。</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* ── ハニーポット（CSSで非表示、人間には見えない、BOTが埋める） ── */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", opacity: 0, pointerEvents: "none" }}>
        <label htmlFor="_hp">ここは入力しないでください</label>
        <input id="_hp" name="_hp" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-[11px] font-mono text-[#8B93A4]">お名前 *</span>
          <input required name="name" type="text" placeholder="山田 太郎"
            className="mt-1.5 w-full rounded-md bg-[#0B0E14] border border-white/10 px-3 py-2.5 text-sm text-[#EDEAE0] outline-none focus:border-[#4FD1B5] transition-colors"/>
        </label>
        <label className="block">
          <span className="text-[11px] font-mono text-[#8B93A4]">メールアドレス *</span>
          <input required name="email" type="email" placeholder="you@example.com"
            className="mt-1.5 w-full rounded-md bg-[#0B0E14] border border-white/10 px-3 py-2.5 text-sm text-[#EDEAE0] outline-none focus:border-[#4FD1B5] transition-colors"/>
        </label>
      </div>

      <label className="block">
        <span className="text-[11px] font-mono text-[#8B93A4]">ご相談内容</span>
        <select name="topic"
          className="mt-1.5 w-full rounded-md bg-[#0B0E14] border border-white/10 px-3 py-2.5 text-sm text-[#EDEAE0] outline-none focus:border-[#4FD1B5] transition-colors">
          <option>EA開発</option>
          <option>インジケーター開発</option>
          <option>Pythonバックテスト・自動化</option>
          <option>AI / DX業務改善</option>
          <option>その他</option>
        </select>
      </label>

      <div>
        <span className="text-[11px] font-mono text-[#8B93A4]">ご希望の面談方法</span>
        <div className="mt-1.5 flex gap-3 flex-wrap">
          {["Google Meet", "Zoom"].map((m) => (
            <label key={m} className="flex items-center gap-2 text-sm text-[#EDEAE0] rounded-md border border-white/10 px-3 py-2 cursor-pointer has-[:checked]:border-[#4FD1B5]">
              <input type="radio" name="meeting" value={m} defaultChecked={m === "Google Meet"} className="accent-[#4FD1B5]"/>
              {m}
            </label>
          ))}
        </div>
      </div>

      <label className="block">
        <span className="text-[11px] font-mono text-[#8B93A4]">メッセージ</span>
        <textarea name="message" rows={4} placeholder="現状の課題や、実現したいことをお書きください"
          className="mt-1.5 w-full rounded-md bg-[#0B0E14] border border-white/10 px-3 py-2.5 text-sm text-[#EDEAE0] outline-none focus:border-[#4FD1B5] transition-colors resize-none"/>
      </label>

      {/* ── Cloudflare Turnstile ウィジェット ── */}
      <div ref={turnstileRef} />

      {errMsg && (
        <p className="text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-md px-3 py-2">{errMsg}</p>
      )}

      <button type="submit" disabled={status === "sending"}
        className="w-full rounded-md bg-[#4FD1B5] text-[#0B0E14] font-semibold py-3.5 text-sm hover:bg-[#6EE3CB] transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
        {status === "sending" ? "送信中…" : "無料相談を予約する"}
      </button>
    </form>
  );
}

// ── メインページ ─────────────────────────────────────────────────
export default function Home() {
  return (
    <div style={{ fontFamily: "'Zen Kaku Gothic New','Hiragino Sans',sans-serif" }}
      className="min-h-screen bg-[#0B0E14] text-[#EDEAE0]">
      <style>{`
        .mono { font-family: 'IBM Plex Mono', ui-monospace, monospace; }
        .grid-bg {
          background-image: linear-gradient(to right,rgba(255,255,255,.035) 1px,transparent 1px),
                            linear-gradient(to bottom,rgba(255,255,255,.035) 1px,transparent 1px);
          background-size: 56px 56px;
        }
        @keyframes fadeUp { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
        .fade-up { animation: fadeUp .7s cubic-bezier(.16,.8,.3,1) both; }
        @media(prefers-reduced-motion:reduce){ * { animation:none!important; transition:none!important; } }
      `}</style>

      {/* NAV */}
      <header className="sticky top-0 z-30 border-b border-white/5 bg-[#0B0E14]/88 backdrop-blur">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <a href="#top" className="mono text-sm tracking-[.2em]">DECON<span className="text-[#4FD1B5]">_</span>AI</a>
          <nav className="hidden md:flex items-center gap-8 text-sm text-[#8B93A4]">
            <a href="#services" className="hover:text-white transition-colors">サービス</a>
            <a href="#process"  className="hover:text-white transition-colors">進め方</a>
            <a href="#about"    className="hover:text-white transition-colors">開発者について</a>
          </nav>
          <a href="#contact" className="mono text-xs tracking-wide rounded-full border border-[#4FD1B5]/40 px-4 py-2 text-[#4FD1B5] hover:bg-[#4FD1B5]/10 transition-colors">無料相談 →</a>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="grid-bg border-b border-white/5 overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 pt-20 pb-16 md:pt-28 md:pb-24 grid md:grid-cols-[1.1fr_.9fr] gap-12 items-center">
          <div className="fade-up">
            <p className="mono text-xs tracking-[.26em] text-[#C9A24B] mb-5">EA / INDICATOR / PYTHON / AI &amp; DX</p>
            <h1 className="text-4xl md:text-5xl font-black leading-[1.22] tracking-tight">検証してから、<br/>つくる。</h1>
            <p className="mt-6 text-[#8B93A4] text-sm leading-[1.9] max-w-md">
              MT5のEA・インジケーター開発から、Pythonバックテスト自動化、業務のAI/DX化まで。
              思いつきではなく、数値で確かめたロジックだけを実装する開発パートナーです。
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href="#contact" className="rounded-md bg-[#4FD1B5] text-[#0B0E14] font-bold px-6 py-3.5 text-sm hover:bg-[#6EE3CB] transition-colors">無料30分相談を予約する</a>
              <a href="#services" className="mono text-xs text-[#8B93A4] hover:text-white transition-colors">サービスを見る ↓</a>
            </div>
          </div>
          <div className="fade-up [animation-delay:.15s] rounded-xl border border-white/8 bg-[#10141D] p-5">
            <div className="flex justify-between items-center mb-3">
              <span className="mono text-[11px] text-[#8B93A4]">BACKTEST EQUITY CURVE</span>
              <span className="mono text-[11px] text-[#4FD1B5]">検証 → 実装 → 実運用</span>
            </div>
            <EquityCurve/>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <p className="mono text-xs tracking-[.26em] text-[#4FD1B5] mb-3">SERVICES</p>
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight">できること</h2>
        <div className="mt-10 grid sm:grid-cols-2 gap-px bg-white/8 rounded-xl overflow-hidden border border-white/8">
          {SERVICES.map(s => (
            <div key={s.tag} className="bg-[#0B0E14] p-7 hover:bg-[#10141D] transition-colors">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="mono text-[11px] text-[#C9A24B] border border-[#C9A24B]/30 rounded px-1.5 py-0.5">{s.tag}</span>
                <h3 className="text-lg font-bold">{s.title}</h3>
              </div>
              <p className="mono text-[11px] text-[#4FD1B5] mb-3">{s.sub}</p>
              <p className="text-sm text-[#8B93A4] leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="border-y border-white/5 bg-[#0D1118]">
        <div id="process" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <p className="mono text-xs tracking-[.26em] text-[#4FD1B5] mb-3">PROCESS</p>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">進め方</h2>
          <p className="mt-4 text-sm text-[#8B93A4] leading-relaxed max-w-lg">
            すべての案件で同じ順番を守ります。実装が先行して「動くけど根拠が分からない」状態を避けるためです。
          </p>
          <ol className="mt-10 grid md:grid-cols-5 gap-px bg-white/8 rounded-xl overflow-hidden border border-white/8">
            {PROCESS.map(p => (
              <li key={p.n} className="bg-[#0D1118] p-6">
                <span className="mono text-2xl text-[#4FD1B5]/60">{p.n}</span>
                <p className="mt-3 font-bold text-sm">{p.label}</p>
                <p className="mt-2 text-xs text-[#8B93A4] leading-relaxed">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-6xl px-6 py-20 md:py-28 grid md:grid-cols-2 gap-12">
        <div>
          <p className="mono text-xs tracking-[.26em] text-[#4FD1B5] mb-3">ABOUT</p>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">開発者について</h2>
          <p className="mt-5 text-sm text-[#8B93A4] leading-[1.9]">
            XAUUSDやシンセティック指数を対象に、MQL5 EA・インジケーター開発とPythonバックテストを継続的に運用している開発者が担当します。
            検証 → 実装 → テスト → 実運用 → 改善というサイクルを自社開発で回し続けているからこそ、「動くだけ」で終わらない実装ができます。
          </p>
        </div>
        <div className="rounded-xl border border-white/8 bg-[#10141D] p-7 mono text-xs text-[#8B93A4] leading-loose">
          <p className="text-[#EDEAE0] mb-3">対応範囲</p>
          <p>・MQL5 EA / カスタムインジケーター</p>
          <p>・Pythonバックテスト / 自動化パイプライン</p>
          <p>・業務自動化 / 社内ツールへのAI導入</p>
          <p>・既存EA・インジのバグ調査と改善</p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="border-t border-white/5 bg-[#0D1118]">
        <div id="contact" className="mx-auto max-w-6xl px-6 py-20 md:py-28 grid md:grid-cols-[.9fr_1.1fr] gap-12">
          <div>
            <p className="mono text-xs tracking-[.26em] text-[#4FD1B5] mb-3">CONTACT</p>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">まずは無料の<br/>30分相談から</h2>
            <p className="mt-5 text-sm text-[#8B93A4] leading-[1.9]">
              Google MeetまたはZoomで、現状の課題ややりたいことをお伺いします。
              費用感やスケジュールも、この場で大まかにお伝えします。
            </p>
            <div className="mt-8 flex gap-3 flex-wrap">
              <span className="mono text-xs text-[#8B93A4] border border-white/10 rounded-full px-3 py-1.5">Google Meet</span>
              <span className="mono text-xs text-[#8B93A4] border border-white/10 rounded-full px-3 py-1.5">Zoom</span>
            </div>
          </div>
          <div className="rounded-xl border border-white/8 bg-[#10141D] p-7">
            <ContactForm/>
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-6xl px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-3 mono text-[11px] text-[#5C6376]">
        <span>© {new Date().getFullYear()} Decon AI</span>
        <span>EA / Indicator / Python / AI &amp; DX Development</span>
      </footer>
    </div>
  );
}
