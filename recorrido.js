// Recorrido interactivo de la portada (30/11/2026): rubro -> lo que hace ->
// planes. Va aislado en un shadow DOM para no mezclarse con styles.css.
// Reglas: se dice "Comercio"; no prometer nada que el sistema no haga.
(function () {
  var host = document.getElementById("recorrido");
  if (!host || !host.attachShadow) return;
  var R = host.attachShadow({ mode: "open" });
  R.innerHTML = "<style>\n  /* Una columna de celular: rubro, lo que hace (lineas que se abren), planes. Look oscuro de la marca (a proposito, un solo tema). */\n  :host {\n    --bg: #0e0f16; --card: #1c1f2e; --card-2: #252940; --line: #353a55;\n    --text: #f3f2ee; --muted: #b9bac6; --gold: #f1cf84; --gold-text: #1d1503;\n    --wa: #25d366; --wa-text: #06301a; --bad: #ff9aa5; --paper: #fffdf6; --ink: #17130a;\n    color-scheme: dark;\n  }\n  * { box-sizing: border-box; }\n  :host { display: block; background: var(--bg); color: var(--text); font-family: Outfit, system-ui, sans-serif; font-size: 16px; line-height: 1.4; }\n  .wrap { max-width: 440px; margin: 0 auto; padding-block: 12px 40px; padding-left: max(16px, env(safe-area-inset-left, 0px)); padding-right: max(16px, env(safe-area-inset-right, 0px)); display: grid; gap: 16px; }\n  .wrap > *, main > * { min-width: 0; }\n  main { display: grid; gap: 14px; }\n  .note { margin: 0; padding: 8px 12px; border: 1px dashed var(--line); border-radius: 12px; color: var(--muted); font-size: 13px; }\n  header { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 40px; }\n  .brand { font-weight: 900; font-size: 20px; }\n  .brand span { color: var(--gold); }\n  button, a, input { font: inherit; }\n  button, a.btn { color: inherit; cursor: pointer; }\n  button:focus-visible, a:focus-visible, input:focus-visible { outline: 3px solid var(--gold); outline-offset: 2px; }\n  .back { min-height: 40px; padding: 0 14px; border: 1px solid var(--line); border-radius: 999px; background: none; font-weight: 600; }\n  h1 { margin: 6px 0 0; font-size: 32px; font-weight: 900; line-height: 1.08; text-wrap: balance; }\n  .sub { margin: 0; color: var(--muted); }\n  .hint { display: flex; align-items: center; gap: 8px; margin: 0; color: var(--gold); font-weight: 600; font-size: 14px; }\n  .hint span { display: inline-block; animation: nudge 1.1s ease-in-out infinite; }\n  @keyframes nudge { 50% { transform: translateY(5px); } }\n  @keyframes pop { from { opacity: 0; transform: scale(.9); } }\n  @keyframes in { from { opacity: 0; transform: translateY(8px); } }\n\n  .grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }\n  .tile { display: flex; flex-direction: column; align-items: center; gap: 8px; min-height: 132px; padding: 16px 6px 12px; border: 2px solid var(--line); border-radius: 18px; background: var(--card); text-align: center; animation: pop .35s ease backwards; animation-delay: var(--d); }\n  .tile:hover { border-color: var(--gold); }\n  .tile b { font-size: 15px; line-height: 1.15; overflow-wrap: anywhere; }\n  .tile small { color: var(--muted); font-size: 11px; line-height: 1.2; }\n  .ico { width: 52px; height: 52px; border-radius: 16px; background: var(--card-2); display: grid; place-items: center; }\n  .ico svg { width: 30px; height: 30px; fill: none; stroke: var(--gold); stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }\n  .missing { width: 100%; padding: 16px; border: 2px dashed var(--gold); border-radius: 18px; background: none; text-align: center; }\n  .missing b { display: block; font-size: 18px; }\n  .missing span { color: var(--gold); font-weight: 600; }\n\n  .list { display: grid; gap: 8px; }\n  .fn { border: 2px solid var(--line); border-radius: 16px; background: var(--card); overflow: hidden; animation: in .35s ease backwards; animation-delay: var(--d); }\n  .fn.is-open { border-color: var(--gold); }\n  .fn > button { display: flex; align-items: center; justify-content: space-between; gap: 10px; width: 100%; min-height: 58px; padding: 10px 16px; border: none; background: none; text-align: left; font-weight: 700; font-size: 18px; }\n  .fn > button i { font-style: normal; color: var(--gold); font-size: 24px; transition: transform .2s; }\n  .fn.is-open > button i { transform: rotate(45deg); }\n  .fn-body { display: grid; gap: 12px; padding: 0 16px 16px; animation: in .25s ease; }\n  .demo { display: grid; gap: 6px; padding: 12px; border-radius: 14px; background: #12131d; font-variant-numeric: tabular-nums; }\n  .demo div { display: flex; justify-content: space-between; gap: 10px; }\n  .demo .hi { color: var(--gold); font-weight: 900; font-size: 19px; }\n  .ticket { justify-self: center; width: min(250px, 100%); display: grid; gap: 4px; padding: 14px 16px 22px; background: var(--paper); color: var(--ink); font-family: ui-monospace, monospace; font-size: 13px; clip-path: polygon(0 0,100% 0,100% 100%,90% 97%,80% 100%,70% 97%,60% 100%,50% 97%,40% 100%,30% 97%,20% 100%,10% 97%,0 100%); }\n  .ticket svg { justify-self: center; width: 54px; height: 54px; }\n  .ticket b { text-align: center; }\n  .ticket div { display: flex; justify-content: space-between; gap: 8px; }\n  .ticket hr { width: 100%; border: 0; border-top: 1px dashed var(--ink); }\n  .row2 { display: grid; gap: 10px; }\n  .btn { display: grid; place-items: center; width: 100%; min-height: 58px; padding: 12px; border: 2px solid transparent; border-radius: 18px; font-weight: 900; font-size: 20px; text-decoration: none; text-align: center; }\n  .btn.gold { background: var(--gold); color: var(--gold-text); }\n  a.btn.wa, button.btn.wa { background: var(--wa); color: var(--wa-text); }\n  .btn.ghost { background: none; border-color: var(--line); font-size: 18px; font-weight: 700; }\n  .btn.ghost { display: flex; justify-content: center; align-items: center; gap: 8px; }\n  .btn.ghost b { color: #ff4d5e; }\n  .btn[hidden] { display: none; }\n  video { width: 100%; max-height: 70vh; border-radius: 18px; background: #000; }\n\n  .plan { display: grid; gap: 10px; padding: 18px; border: 2px solid var(--line); border-radius: 20px; background: var(--card); animation: in .4s ease backwards; animation-delay: var(--d); }\n  .plan.star { border-color: var(--gold); }\n  .plan h2 { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; margin: 0; font-size: 20px; }\n  .plan h2 span { font-size: 28px; font-weight: 900; color: var(--gold); white-space: nowrap; }\n  .plan h2 span small { font-size: 13px; color: var(--muted); font-weight: 500; }\n  .plan p { margin: 0; color: var(--muted); font-weight: 600; font-size: 14px; }\n  .plan ul { display: grid; gap: 6px; margin: 0; padding: 0; list-style: none; }\n  .plan li::before { content: \"✓ \"; color: #4cc38a; font-weight: 900; }\n  .terms { margin: 0; text-align: center; font-weight: 600; }\n  .small { margin: 0; text-align: center; color: var(--muted); font-size: 12px; }\n\n  form { display: grid; gap: 14px; }\n  label { display: grid; gap: 6px; font-weight: 700; font-size: 18px; }\n  input { width: 100%; min-height: 58px; padding: 0 16px; border: 2px solid var(--line); border-radius: 14px; background: var(--card); color: var(--text); font-size: 18px; }\n  .error { margin: 0; color: var(--bad); font-weight: 600; }\n  .preview { padding: 14px 16px; border: 2px solid #f59e0b; border-radius: 16px; background: #33270d; }\n  .preview small { display: block; color: #fbbf24; font-weight: 700; font-size: 12px; text-transform: uppercase; }\n  .preview b { display: block; font-size: 18px; }\n  .rest { margin-top: 12px; padding: 18px; border-radius: 18px; border: 1px dashed var(--line); text-align: center; color: var(--muted); font-size: 14px; }\n  .rest a { color: var(--muted); }\n  /* Mini videos: animaciones cortas en loop, una por funcion. */\n  .clip-card { border: 2px solid var(--line); border-radius: 20px; background: var(--card); overflow: hidden; animation: in .35s ease backwards; animation-delay: var(--d); }\n  .clip { position: relative; height: 150px; background: #12131d; overflow: hidden; font-variant-numeric: tabular-nums; }\n  .clip-card h2 { margin: 0; padding: 10px 16px 0; font-size: 20px; }\n  .clip-card p { margin: 0; padding: 2px 16px 14px; color: var(--muted); font-size: 15px; }\n  .clip > * { position: absolute; }\n  .chip { padding: 8px 14px; border-radius: 12px; background: var(--card-2); font-weight: 700; white-space: nowrap; }\n  .chip.gold { background: var(--gold); color: var(--gold-text); font-weight: 900; }\n  .chip.green { background: #123d28; color: #b8f5d0; }\n\n  /* escaner: pistola laser, 3 productos, la lista se llena y suma (loop 7,5 s) */\n  .clip.alto { height: 276px; }\n  .clip:not(.alto) { height: auto; aspect-ratio: 12 / 5; }\n  .clip video.mini { position: static; width: 100%; height: 100%; max-height: none; border-radius: 0; object-fit: contain; display: block; }\n  .sc-gun { right: 8px; top: 8px; width: 112px; }\n  .sc-gun svg { width: 100%; height: auto; display: block; }\n  .sc-item { left: 16px; top: 14px; width: 126px; display: grid; gap: 6px; justify-items: center; padding: 8px 8px 10px; border-radius: 14px; background: #fffdf6; color: #17130a; font-weight: 900; font-size: 14px; opacity: 0; }\n  .sc-item i { width: 100%; height: 44px; background: repeating-linear-gradient(90deg, #111 0 3px, transparent 3px 5px, #111 5px 6px, transparent 6px 10px, #111 10px 14px, transparent 14px 16px); }\n  .sc-1 { animation: sc-item1 7.5s linear infinite; }\n  .sc-2 { animation: sc-item2 7.5s linear infinite; }\n  .sc-3 { animation: sc-item3 7.5s linear infinite; }\n  @keyframes sc-item1 { 0% { opacity: 0; transform: translateX(-30px); } 4%, 25% { opacity: 1; transform: none; } 27%, 100% { opacity: 0; } }\n  @keyframes sc-item2 { 0%, 27% { opacity: 0; transform: translateX(-30px); } 31%, 52% { opacity: 1; transform: none; } 54%, 100% { opacity: 0; } }\n  @keyframes sc-item3 { 0%, 54% { opacity: 0; transform: translateX(-30px); } 58%, 95% { opacity: 1; transform: none; } 100% { opacity: 0; } }\n  /* el rayo sale de la boca de la pistola y barre el codigo */\n  .sc-beam { left: 24px; right: 98px; top: 40px; height: 3px; background: linear-gradient(90deg, #ff2d3f, #ff6b77); box-shadow: 0 0 12px 3px rgba(255, 45, 63, .75); opacity: 0; animation: sc-beam 7.5s linear infinite; }\n  @keyframes sc-beam {\n    0%, 7% { opacity: 0; transform: translateY(-14px); } 9% { opacity: 1; transform: translateY(-14px); } 17% { opacity: 1; transform: translateY(18px); } 19%, 34% { opacity: 0; transform: translateY(-14px); }\n    36% { opacity: 1; transform: translateY(-14px); } 44% { opacity: 1; transform: translateY(18px); } 46%, 61% { opacity: 0; transform: translateY(-14px); }\n    63% { opacity: 1; transform: translateY(-14px); } 71% { opacity: 1; transform: translateY(18px); } 73%, 100% { opacity: 0; } }\n  .sc-line { left: 16px; right: 16px; display: flex; justify-content: space-between; padding: 5px 12px; border-radius: 10px; background: var(--card-2); font-weight: 600; opacity: 0; }\n  .sc-l1 { top: 112px; animation: sc-l1 7.5s ease infinite; }\n  .sc-l2 { top: 146px; animation: sc-l2 7.5s ease infinite; }\n  .sc-l3 { top: 180px; animation: sc-l3 7.5s ease infinite; }\n  @keyframes sc-l1 { 0%, 17% { opacity: 0; transform: translateY(8px); } 20%, 95% { opacity: 1; transform: none; } 100% { opacity: 0; } }\n  @keyframes sc-l2 { 0%, 44% { opacity: 0; transform: translateY(8px); } 47%, 95% { opacity: 1; transform: none; } 100% { opacity: 0; } }\n  @keyframes sc-l3 { 0%, 71% { opacity: 0; transform: translateY(8px); } 74%, 95% { opacity: 1; transform: none; } 100% { opacity: 0; } }\n  .sc-total { left: 16px; right: 16px; bottom: 10px; height: 38px; border-radius: 12px; background: var(--gold); color: var(--gold-text); font-weight: 900; font-size: 19px; }\n  .sc-total span { position: absolute; top: 7px; left: 14px; }\n  .sc-total b { position: absolute; top: 7px; right: 14px; opacity: 0; }\n  .sc-t0 { animation: sc-t0 7.5s step-end infinite; }\n  .sc-t1 { animation: sc-t1 7.5s step-end infinite; }\n  .sc-t2 { animation: sc-t2 7.5s step-end infinite; }\n  .sc-t3 { animation: sc-t3 7.5s step-end infinite; }\n  @keyframes sc-t0 { 0% { opacity: 1; } 19% { opacity: 0; } }\n  @keyframes sc-t1 { 0% { opacity: 0; } 19% { opacity: 1; } 46% { opacity: 0; } }\n  @keyframes sc-t2 { 0% { opacity: 0; } 46% { opacity: 1; } 73% { opacity: 0; } }\n  @keyframes sc-t3 { 0% { opacity: 0; } 73% { opacity: 1; } }\n\n  /* pestañas \"Ver ...\" */\n  .tab-ver { border: 2px solid var(--line); border-radius: 18px; background: var(--card); overflow: hidden; animation: in .35s ease backwards; animation-delay: var(--d); }\n  .tab-ver.is-open { border-color: var(--gold); }\n  .tab-ver > button { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 62px; padding: 10px 16px; border: none; background: none; text-align: left; font-weight: 700; font-size: 18px; }\n  .tab-ver > button i { flex: none; width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; background: var(--gold); color: var(--gold-text); font-style: normal; font-size: 13px; }\n  .tab-ver p { margin: 0; padding: 10px 16px 14px; color: var(--muted); font-size: 15px; }\n\n  /* cuenta: saldo, entra el pago, queda el saldo nuevo */\n  .c-name { left: 16px; top: 18px; color: var(--muted); font-weight: 600; }\n  .c-old, .c-new { left: 16px; top: 44px; font-size: 38px; font-weight: 900; }\n  .c-old { animation: c-old 5s ease infinite; }\n  .c-new { color: #4cc38a; animation: c-new 5s ease infinite; }\n  @keyframes c-old { 0%, 52% { opacity: 1; } 58%, 96% { opacity: 0; } 100% { opacity: 1; } }\n  @keyframes c-new { 0%, 52% { opacity: 0; transform: translateY(12px); } 60%, 94% { opacity: 1; transform: none; } 100% { opacity: 0; } }\n  .c-pay { right: 16px; bottom: 20px; animation: c-pay 5s ease infinite; }\n  @keyframes c-pay { 0%, 18% { opacity: 0; transform: translateX(120px); } 30%, 50% { opacity: 1; transform: none; } 60%, 100% { opacity: 0; transform: translate(-90px, -50px) scale(.5); } }\n\n  /* panel: las ventas van sumando */\n  .p-bar { bottom: 14px; width: 26px; border-radius: 6px 6px 0 0; background: var(--gold); transform-origin: bottom; animation: p-bar 4.5s ease infinite; animation-delay: var(--w); transform: scaleY(0); }\n  @keyframes p-bar { 0% { transform: scaleY(0); } 25%, 90% { transform: scaleY(1); } 100% { transform: scaleY(0); } }\n  .p-label { left: 16px; top: 14px; color: var(--muted); font-weight: 600; }\n  .p-num { right: 16px; top: 14px; font-size: 24px; font-weight: 900; animation: show-late 4.5s ease infinite; }\n\n  /* generico: renglones que van apareciendo */\n  .r-row { left: 16px; right: 16px; display: flex; justify-content: space-between; gap: 10px; padding: 9px 12px; border-radius: 12px; background: var(--card-2); font-weight: 600; animation: r-row 5s ease infinite; animation-delay: var(--w); opacity: 0; }\n  @keyframes r-row { 0% { opacity: 0; transform: translateX(-24px); } 10%, 85% { opacity: 1; transform: none; } 95%, 100% { opacity: 0; } }\n\n  .stars, .plans { display: grid; gap: 14px; }\n  .free { padding: 8px 12px; border-radius: 12px; background: #123d28; color: #b8f5d0; font-weight: 700; text-align: center; font-size: 15px; }\n\n  /* PC y tablet apaisada: todo a lo ancho, no una columna de celular. */\n  @media (min-width: 900px) {\n    .wrap { max-width: 1080px; gap: 22px; padding-block: 24px 56px; }\n    main { gap: 20px; justify-items: stretch; }\n    h1 { font-size: 46px; text-align: center; }\n    .hint, main > .sub, main > .small { justify-content: center; text-align: center; }\n    .grid { grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 16px; }\n    .tile { min-height: 190px; justify-content: center; }\n    .tile b { font-size: 18px; }\n    .tile small { font-size: 13px; }\n    .ico { width: 68px; height: 68px; }\n    .ico svg { width: 40px; height: 40px; }\n    .missing, main > .btn, form { justify-self: center; width: 100%; max-width: 440px; }\n    .stars { width: 100%; max-width: 520px; justify-self: center; }\n    .plans { grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); align-items: stretch; }\n    .plan { grid-template-rows: auto auto 1fr auto auto; }\n    .wrap[data-view=\"otro\"], .wrap[data-view=\"listo\"] { max-width: 520px; }\n  }\n\n  .dots { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }\n  .dots i { height: 6px; border-radius: 99px; background: var(--card-2); }\n  .dots i.on { background: var(--gold); }\n  .video-chico { justify-self: center; min-height: 40px; border: none; background: none; color: var(--muted); text-decoration: underline; font-size: 15px; }\n  .video-chico b { color: #ff4d5e; }\n  .fijo { position: sticky; bottom: env(safe-area-inset-bottom, 0px); z-index: 2; padding: 10px 0; background: var(--bg); }\n  .reco { justify-self: start; padding: 3px 12px; border-radius: 999px; background: var(--gold); color: var(--gold-text); font-weight: 900; font-size: 13px; }\n  .plan.star { grid-template-rows: auto; }\n  .prueba { margin: 0; padding: 10px 14px; border-radius: 14px; background: #123d28; color: #b8f5d0; font-weight: 700; text-align: center; }\n\n  @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } .p-bar { transform: none; } .r-row, .sc-line, .sc-3, .sc-t3 { opacity: 1; } .c-new, .c-pay { display: none; } }\n\n  [hidden] { display: none !important; }\n  textarea { width: 100%; min-height: 150px; padding: 14px 16px; border: 2px solid var(--line); border-radius: 14px; background: var(--card); color: var(--text); font: inherit; font-size: 17px; resize: vertical; }\n  textarea:focus-visible { outline: 3px solid var(--gold); outline-offset: 2px; }\n  .msj .cuenta { justify-self: end; font-size: 12px; font-weight: 500; color: var(--muted); }\n  .msj em { font-style: normal; font-weight: 500; font-size: 14px; color: var(--muted); }\n  .msj .trampa { position: absolute; left: -9999px; width: 1px; min-height: 1px; opacity: 0; }\n  .wrap { padding-block: 8px 28px; align-content: start; }\n  .back { justify-self: start; }\n  input { margin: 0; }\n  /* 04/12: portada centrada en el rubro + video del rubro (mudo, parlantito como Instagram). */\n  .lugar { margin: 0; color: var(--muted); font-size: 13px; font-weight: 600; letter-spacing: .02em; }\n  .share { display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 6px 10px; margin: 0; color: var(--muted); font-size: 14px; text-align: center; }\n  .share button { min-height: 40px; padding: 0 16px; border: 1px solid var(--gold); border-radius: 999px; background: none; color: var(--gold); font-weight: 700; }\n  .reel { position: relative; justify-self: center; width: min(100%, 340px); border-radius: 18px; overflow: hidden; background: #000; animation: in .35s ease; }\n  .reel video { display: block; width: 100%; aspect-ratio: 9 / 16; max-height: 72vh; object-fit: contain; border-radius: 0; }\n  .sonido { position: absolute; right: 10px; bottom: 10px; width: 44px; height: 44px; display: grid; place-items: center; border: none; border-radius: 50%; background: rgba(0,0,0,.62); color: #fff; }\n  .sonido svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }\n  .sonido.mudo { animation: latido 1.6s ease-in-out infinite; }\n  @keyframes latido { 50% { transform: scale(1.12); } }\n  .pasos { margin: 0; padding: 12px 14px; border-radius: 14px; background: var(--card); color: var(--muted); font-size: 14px; text-align: center; }\n  .pasos b { color: var(--text); }\n  @media (min-width: 900px) { .lugar, .share { justify-content: center; text-align: center; } .lugar { text-align: center; } }\n</style><div class=\"wrap\"><button type=\"button\" class=\"back\" id=\"back\" hidden>‹ Volver</button><div class=\"dots\" id=\"dots\" aria-hidden=\"true\"><i></i><i></i><i></i></div><main id=\"app\" aria-live=\"polite\"></main></div>";
  var ICONS = {
    comercio: '<path d="M4 9l1-5h14l1 5M4 9v11h16V9M4 9h16M9 20v-6h6v6"/>',
    restaurante: '<path d="M7 3v8M4.5 3v5a2.5 2.5 0 005 0V3M7 11v10M17 3c-2 1.500-3 4-3 7h3v11"/>',
    reservas: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M9 15l2 2 4-4"/>',
    gimnasio: '<path d="M7 7v10M17 7v10M4 9v6M20 9v6M7 12h10"/>',
    distribuidora: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    agro: '<path d="M3 20h18M12 20v-8M12 12c0-4-3-6-7-6 0 4 3 6 7 6zM12 14c0-4 3-6 7-6 0 4-3 6-7 6z"/>'
  };

  // Ejemplos: filas [izquierda, derecha, destacada]
  function demo(filas) { return '<div class="demo">' + filas.map(function (f) { return '<div class="' + (f[2] ? "hi" : "") + '"><span>' + f[0] + "</span><span>" + f[1] + "</span></div>"; }).join("") + "</div>"; }
  // Ticket de un comercio INVENTADO.
  var TICKET = '<div class="ticket"><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27" fill="none" stroke="#17130a" stroke-width="3"/><path d="M17 27h26l-3 18H20zM22 27l5-10M38 27l-5-10" fill="none" stroke="#17130a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><b>COMERCIO LA ESQUINA</b><b>(ejemplo)</b><hr><div><span>Yerba 1 kg</span><span>$210</span></div><div><span>Azúcar 1 kg</span><span>$72</span></div><div><span>Aceite 900</span><span>$140</span></div><hr><div><b>TOTAL</b><b>$422</b></div><b>¡Gracias por tu compra!</b></div>';
  var RECIBO = '<div class="ticket"><b>GIMNASIO EJEMPLO</b><hr><div><span>Alumno</span><span>Carla</span></div><div><span>Cuota</span><span>$1.200</span></div><div><span>Vence</span><span>30/12</span></div><hr><b>¡A entrenar!</b></div>';

  function renglones(filas) {
    return filas.map(function (f, i) { return '<div class="r-row" style="top:' + (14 + i * 44) + "px;--w:" + (i * 0.6) + 's"><span>' + f[0] + "</span><span>" + f[1] + "</span></div>"; }).join("");
  }
  // Mini videos de marketing (MP4 sin audio, 12:5).
  function mini(nombre) { return '<video class="mini" src="media/recorrido/mini-' + nombre + '.mp4" autoplay muted loop playsinline preload="metadata"></video>'; }
  var CLIPS = {
    escaner: (function () {
      var gun = '<div class="sc-gun"><svg viewBox="0 0 200 190"><path d="M28 34 Q34 18 60 16 L150 18 Q186 24 184 56 Q182 78 156 82 L140 84 L166 168 Q168 182 154 184 L124 186 Q112 186 108 174 L86 92 L46 86 Q26 82 28 60 Z" fill="#454f54" stroke="#9fb0b6" stroke-width="4"/><rect x="24" y="38" width="20" height="44" rx="6" fill="#ff2d3f"/><path d="M100 96 Q86 108 100 124" fill="none" stroke="#f2c14e" stroke-width="9" stroke-linecap="round"/><circle cx="150" cy="40" r="7" fill="#4cc38a"/></svg></div>';
      var prods = [["Yerba", "$210"], ["Azúcar", "$72"], ["Aceite", "$140"]];
      return prods.map(function (p, i) { return '<div class="sc-item sc-' + (i + 1) + '">' + p[0] + "<i></i></div>"; }).join("") + gun + '<div class="sc-beam"></div>' +
        prods.map(function (p, i) { return '<div class="sc-line sc-l' + (i + 1) + '"><span>' + p[0] + "</span><span>" + p[1] + "</span></div>"; }).join("") +
        '<div class="sc-total"><span>Total</span><b class="sc-t0">$0</b><b class="sc-t1">$210</b><b class="sc-t2">$282</b><b class="sc-t3">$422</b></div>';
    })(),
    cuenta: mini("cuenta"), panel: mini("panel"), vencimientos: mini("vencimientos"), ingreso: mini("ingreso"), mensaje: mini("mensaje")
  };
  // Las 3 estrellas de cada rubro: [titulo, frase, mini video]
  var ESTRELLAS = {
    comercio: [
      ["Ver escáner láser", "Pasás cada producto, se suma solo y cobrás.", "escaner"],
      ["Ver cuenta corriente", "El saldo se actualiza con cada pago.", "cuenta"],
      ["Ver panel del día", "Mirás cómo vienen las ventas de hoy.", "panel"] ],
    gimnasio: [
      ["Ver vencimientos", "Quién está al día y quién no.", "vencimientos"],
      ["Ver ingreso con el celular", "El alumno marca su número y ve su cuota.", "ingreso"],
      ["Ver WhatsApp ya armado", "El mensaje escrito, vos lo enviás.", "mensaje"] ]
  };

  var RUBROS = {
    comercio: { nombre: "Comercio", titulo: "Esto hace por tu comercio", articulo: "un comercio",
      planes: [
        { n: "Básico", p: 600, f: [
          ["Escanear y cobrar", "Escaneás cada producto, se suma solo y cobrás.", demo([["Yerba", "$210"], ["Leche", "$52"], ["Total", "$262", 1]])],
          ["Carga de productos", "Escaneás un producto nuevo, ponés el precio y queda guardado. Te ayudamos a empezar.", demo([["Código nuevo", "✓"], ["Precio", "$210"], ["Guardado", "✓", 1]])],
          ["Panel del día", "Cuánto se vendió hoy y cada venta, con su detalle.", demo([["Ventas de hoy", "38"], ["Total del día", "$21.450", 1]])] ] },
        { n: "Medio", p: 900, f: [
          ["Cuenta corriente", "Cada cliente con su saldo. Registrás pagos totales o por partes.", demo([["Ana · compras", "$1.240"], ["Pagó", "-$500"], ["Saldo", "$740", 1]])],
          ["Segunda caja", "Dos ventas abiertas a la vez, sin mezclarse.", demo([["Caja 1", "$420"], ["Caja 2", "$185"]])],
          ["Ticket impreso (con impresora)", "El ticket sale con tu impresora.", TICKET] ] },
        { n: "Pro", p: 1200, f: [
          ["Segundo puesto con tablet", "Desde el fondo escanean y el pedido aparece en la caja.", demo([["Tablet: 6 productos", "→"], ["Caja: recibido", "✓", 1]])],
          ["Etiquetas", "Códigos para lo que se vende suelto, listos para imprimir.", demo([["Empanada", "$60"], ["Código 202020", "▮▮▮▮", 1]])],
          ["Lista de precios", "Frutas, congelados y más, a un toque.", demo([["Tomate (kg)", "$90"], ["Empanada", "$60"]])] ] }
      ] },
    gimnasio: { nombre: "Gimnasio", titulo: "Esto hace por tu gimnasio", articulo: "un gimnasio",
      planes: [
        { n: "Básico", p: 350, f: [
          ["Tus alumnos", "Cada alumno con sus datos y su plan.", demo([["Carla", "Libre"], ["Diego", "3 veces"]])],
          ["Vencimientos", "Quién está al día, quién vence pronto y quién ya venció.", demo([["Carla", "🟢 al día"], ["Diego", "🟡 vence pronto"], ["Lucas", "🔴 vencida"]])],
          ["Panel del mes", "El resumen del mes en una pantalla.", demo([["Alumnos activos", "64"], ["Ingresos del mes", "$78.400", 1]])] ] },
        { n: "Medio", p: 600, f: [
          ["Mensaje de WhatsApp armado", "Tocás el botón y el mensaje ya está escrito. Vos lo enviás.", demo([["Hola Lucas, tu cuota venció…", "➤", 1]])],
          ["Ticket en imagen", "Un comprobante con tu logo para mandar por WhatsApp.", RECIBO],
          ["Gráfica mes a mes", "Cómo viene cada mes comparado con los anteriores.", demo([["Octubre", "▮▮▮▮"], ["Noviembre", "▮▮▮▮▮▮", 1]])] ] },
        { n: "Pro", p: 800, f: [
          ["Ingreso con el celular", "El alumno marca su número y ve cómo está su cuota. Queda registrado.", demo([["099 123 456", "✓"], ["¡Todo al día!", "🟢", 1]])],
          ["Progreso de cada alumno", "Las mediciones de cada alumno.", demo([["Marzo", "82 kg"], ["Mayo", "78 kg", 1]])],
          ["Control de gastos", "Lo que sale del gimnasio, ordenado.", demo([["Luz", "$4.200"], ["Alquiler", "$18.000"]])] ] }
      ] },
    restaurante: { nombre: "Restaurante", articulo: "un restaurante" },
    reservas: { nombre: "Turnos", ejemplo: "barbería, manicura, canchas", articulo: "un negocio con turnos" },
    distribuidora: { nombre: "Distribuidora", articulo: "una distribuidora" },
    agro: { nombre: "Campo", articulo: "un campo" }
  };
  // (30/11) Los otros cuatro rubros, completos. Solo nombres de lo que existe.
  function plan(n, p, titulos) { return { n: n, p: p, f: titulos.map(function (t) { return [t]; }) }; }
  function completar(key, titulo, planes, estrellas) {
    RUBROS[key].titulo = titulo;
    RUBROS[key].planes = planes;
    ESTRELLAS[key] = estrellas;
  }
  completar("restaurante", "Esto hace por tu restaurante", [
    plan("Básico", 600, ["Pedidos", "Comanda y ticket", "Caja del día"]),
    plan("Medio", 900, ["Delivery", "Gastos y medios de pago", "Resumen del mes"]),
    plan("Pro", 1200, ["Ganancia por producto", "Cuenta corriente"])
  ], [
    ["Ver pedido y comanda", "Tomás el pedido y sale la comanda.", mini("res-pedido")],
    ["Ver delivery", "Cada envío con su repartidor.", mini("res-delivery")],
    ["Ver caja del día", "Cerrás la caja con cada medio de pago.", mini("res-caja")]
  ]);
  completar("reservas", "Esto hace por tus reservas", [
    plan("Básico", 350, ["Link de reservas", "Agenda", "Un profesional"]),
    plan("Medio", 600, ["Varios profesionales", "Horarios a tu medida", "Mensaje de WhatsApp armado"])
  ], [
    ["Ver tu link de reservas", "Tu cliente reserva solo.", mini("tur-link")],
    ["Ver tu agenda", "Quién viene y a qué hora.", mini("tur-agenda")],
    ["Ver profesionales", "Cada uno con sus horarios.", mini("tur-profesionales")]
  ]);
  completar("distribuidora", "Esto hace por tu distribuidora", [
    plan("Básico", 600, ["Pedidos desde la calle", "Boletas"]),
    plan("Medio", 900, ["Varios vendedores", "Gráfica de ventas", "Comisiones"])
  ], [
    ["Ver pedido desde la calle", "El pedido llega a la oficina.", mini("dis-pedido")],
    ["Ver boletas", "La boleta sale del pedido.", mini("dis-boleta")],
    ["Ver vendedores", "Las ventas de cada uno.", mini("dis-vendedores")]
  ]);
  completar("agro", "Esto hace por tu campo", [
    plan("Básico", 600, ["Potreros", "Traslados", "Panel"]),
    plan("Medio", 900, ["Contabilidad", "Lluvias", "Sanidad"]),
    plan("Pro", 1200, ["Carga por voz", "Excel y PDF", "Cuentas por cobrar"])
  ], [
    ["Ver traslados", "Cada potrero queda actualizado.", mini("agr-potreros")],
    ["Ver contabilidad", "Ingresos, egresos y resultado.", mini("agr-contabilidad")],
    ["Ver lluvias y sanidad", "El historial del campo.", mini("agr-lluvias")]
  ]);

  // 04/12 (marketing): Turnos primero, el video de Reservas trajo los primeros clientes.
  var ORDEN = ["reservas", "comercio", "restaurante", "gimnasio", "distribuidora", "agro"];
  // Video del rubro (vertical, con voz y texto en pantalla). Arranca mudo.
  var VIDEOS = { reservas: "media/reels/reservas.mp4", comercio: "media/recorrido/comercio.mp4", restaurante: "media/reels/restaurante.mp4", gimnasio: "media/reels/gimnasio.mp4", distribuidora: "media/reels/distribuidora.mp4", agro: "media/reels/campo.mp4" };
  var ICON_MUDO = '<svg viewBox="0 0 24 24"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M22 9l-6 6M16 9l6 6"/></svg>';
  var ICON_SONIDO = '<svg viewBox="0 0 24 24"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13"/></svg>';
  function compartir() {
    medir("clic", { section: "compartir" });
    var url = location.origin + location.pathname;
    var texto = "Mirá esto, apps para negocios de Tacuarembó";
    if (navigator.share) { navigator.share({ title: "Logic Lab", text: texto, url: url }).catch(function () {}); return; }
    window.open("https://wa.me/?text=" + encodeURIComponent(texto + ": " + url), "_blank", "noopener");
  }

  var state = { view: "rubros", rubro: null };
  var app = R.getElementById("app");
  var back = R.getElementById("back");

  function el(html) { var t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstChild; }
  function add(html) { return app.appendChild(el(html)); }
  // buildWhatsappUrl (script.js) suma la marca de Black Friday y la referencia.
  function wa(msg) { return buildWhatsappUrl(msg); }
  // Las claves de medicion son las historicas de Movimientos.
  function claveRubro(key) { return { comercio: "almacen", agro: "campo" }[key] || key; }
  function medir(evento, extra) {
    var datos = extra || {};
    if (state.rubro) datos.rubro = claveRubro(state.rubro);
    track(evento, datos);
  }
  function mostrar(view, rubro) { state.view = view; state.rubro = rubro || null; render(); window.scrollTo(0, 0); }
  function go(view, rubro) { history.pushState({ rc: { view: view, rubro: rubro || null } }, ""); mostrar(view, rubro); }
  window.addEventListener("popstate", function (event) {
    var rc = event.state && event.state.rc;
    // Boton Volver o el "atras" del celular.
    if (state.view !== "rubros") medir("clic", { section: "volver" });
    mostrar(rc ? rc.view : "rubros", rc ? rc.rubro : null);
  });
  function boton(texto, clase, alTocar) { var b = add('<button type="button" class="btn ' + clase + '">' + texto + "</button>"); b.addEventListener("click", alTocar); return b; }

  function render() {
    var rubro = state.rubro && RUBROS[state.rubro];
    app.innerHTML = "";
    var paso = { rubros: 0, funciones: 1, planes: 2 }[state.view];
    var dots = R.getElementById("dots");
    dots.hidden = paso === undefined;
    Array.prototype.forEach.call(dots.children, function (d, i) { d.className = i <= paso ? "on" : ""; });
    // El resto de la web solo se ve en la primera pantalla.
    document.body.classList.toggle("rc-dentro", state.view !== "rubros");
    // En el formulario queda el globito de WhatsApp a mano.
    document.body.classList.toggle("rc-otro", state.view === "otro");
    R.querySelector(".wrap").setAttribute("data-view", state.view);
    back.hidden = state.view === "rubros";

    if (state.view === "rubros") {
      add('<p class="lugar">Apps para tu negocio · Tacuarembó</p>');
      add("<h1>¿Qué negocio tenés?</h1>");
      add('<p class="hint"><span>👇</span> Tocá el tuyo y mirá cómo funciona</p>');
      var grid = add('<div class="grid"></div>');
      ORDEN.forEach(function (key, i) {
        var r = RUBROS[key];
        var tile = el('<button type="button" class="tile" style="--d:' + (i * 0.06) + 's"><span class="ico"><svg viewBox="0 0 24 24">' + ICONS[key] + "</svg></span><b>" + r.nombre + "</b>" + (r.ejemplo ? "<small>(" + r.ejemplo + ")</small>" : "") + "</button>");
        tile.addEventListener("click", function () {
          try { sessionStorage.setItem("rc-eligio", "1"); } catch (e) {}
          go("funciones", key);
          medir("clic", { section: "rubro" });
        });
        grid.appendChild(tile);
      });
      var missing = add('<button type="button" class="missing"><b>¿No encontraste tu rubro?</b><span>Escribinos acá ›</span></button>');
      missing.addEventListener("click", function () { go("otro"); medir("clic", { section: "no-encontre" }); });
      var share = add('<p class="share">¿No tenés negocio? Pasale esta página a alguien que tenga <button type="button">Compartir 👉</button></p>');
      share.querySelector("button").addEventListener("click", compartir);
      return;
    }

    if (state.view === "funciones") {
      add("<h1>" + rubro.titulo + "</h1>");
      // Video del rubro arriba de todo: mudo y en loop, con parlantito abajo a
      // la derecha (como Instagram). Al tocarlo se escucha la voz.
      if (VIDEOS[state.rubro]) {
        var reel = add('<div class="reel"><video autoplay muted loop playsinline preload="auto"></video><button type="button" class="sonido mudo" aria-label="Activar sonido"></button></div>');
        var video = reel.querySelector("video");
        var parlante = reel.querySelector(".sonido");
        parlante.innerHTML = ICON_MUDO;
        video.src = VIDEOS[state.rubro];
        var visto = false;
        video.addEventListener("timeupdate", function () {
          if (!visto && video.duration && video.currentTime >= video.duration - 0.6) { visto = true; medir("video_completo"); }
        });
        var alternar = function () {
          video.muted = !video.muted;
          if (!video.muted) { video.currentTime = 0; medir("clic", { section: "sonido" }); }
          video.play().catch(function () {});
          parlante.className = video.muted ? "sonido mudo" : "sonido";
          parlante.innerHTML = video.muted ? ICON_MUDO : ICON_SONIDO;
          parlante.setAttribute("aria-label", video.muted ? "Activar sonido" : "Silenciar");
        };
        parlante.addEventListener("click", function (event) { event.stopPropagation(); alternar(); });
        video.addEventListener("click", alternar);
      }
      var abiertas = [];
      function tarjeta(destino, titulo, frase, clip, i) {
        var item = el('<section class="tab-ver" style="--d:' + (i * 0.1) + 's"><button type="button" aria-expanded="false"><i>▶</i><span>' + titulo + "</span></button></section>");
        var head = item.querySelector("button");
        function cerrar() {
          item.classList.remove("is-open");
          head.setAttribute("aria-expanded", "false");
          head.querySelector("i").textContent = "▶";
          while (item.children.length > 1) item.lastChild.remove();
        }
        item.abrir = function () { head.click(); };
        head.addEventListener("click", function (event) {
          var abrir = !item.classList.contains("is-open");
          abiertas.forEach(function (c) { c(); });
          if (!abrir) return;
          item.classList.add("is-open");
          head.setAttribute("aria-expanded", "true");
          head.querySelector("i").textContent = "✕";
          item.appendChild(el('<div class="clip' + (clip.indexOf("sc-gun") >= 0 ? " alto" : "") + '" aria-hidden="true">' + clip + "</div>"));
          item.appendChild(el("<p>" + frase + "</p>"));
          if (event.isTrusted) medir("clic", { section: ("estrella-" + (/mini-([a-z-]+)/.exec(clip) || [0, "escaner"])[1]) });
          if (event.isTrusted) item.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
        abiertas.push(cerrar);
        destino.appendChild(item);
      }
      // 04/12: solo el video (pedido del usuario: "es mucha cosa"; casi nadie
      // abria las pestañas "Ver ..."). Quedan aca por si se vuelven a poner.
      var CON_PESTANAS = false;
      if (CON_PESTANAS || !VIDEOS[state.rubro]) {
        var estrellas = ESTRELLAS[state.rubro];
        var fila = add('<div class="stars"></div>');
        estrellas.forEach(function (e, i) { tarjeta(fila, e[0], e[1], CLIPS[e[2]] || e[2], i); });
      }
      add('<p class="pasos"><b>Empezar es simple:</b> nos escribís · te la dejamos andando · la usás 1 mes gratis</p>');
      var fijo = add('<div class="fijo"><button type="button" class="btn gold">¿Querés ver los precios?</button></div>');
      fijo.firstChild.addEventListener("click", function () { medir("cotizador_abrir"); go("planes", state.rubro); });
      return;
    }

    if (state.view === "planes") {
      add("<h1>Elegí tu plan</h1>");
      add('<p class="prueba">Probás 1 mes gratis, pagás recién después</p>');
      if (isBlackFriday()) add('<p class="prueba" style="background:var(--gold);color:var(--gold-text)">Black Friday: 30% menos para siempre, solo hasta hoy</p>');
      var planes = add('<div class="plans"></div>');
      rubro.planes.forEach(function (plan, i) {
        var card = add('<section class="plan' + (i === 1 ? " star" : "") + '" style="--d:' + (i * 0.12) + 's">' + (i === 1 ? '<span class="reco">★ Recomendado</span>' : "") + "<h2>" + plan.n + "<span>$" + plan.p.toLocaleString("es-UY") + " <small>/mes</small></span></h2>" +
          (i ? "<p>Todo lo anterior, y:</p>" : "<p>Incluye:</p>") + "<ul>" + plan.f.map(function (f) { return "<li>" + f[0] + "</li>"; }).join("") + '</ul><div class="free">🎁 1 mes gratis de prueba</div><a class="btn wa" target="_blank" rel="noopener">Quiero este plan</a></section>');
        planes.appendChild(card);
        card.querySelector("a").href = wa("Hola, tengo " + rubro.articulo + " y me interesa el plan " + plan.n + " ($" + plan.p + " por mes)");
        card.querySelector("a").addEventListener("click", function () { medir("cotizador_enviar", { plan: plan.n.toLowerCase() }); });
      });
      add('<p class="terms">Cancelás cuando quieras · soporte y capacitación</p>');
      var otra = add('<button type="button" class="missing"><b>¿Precisás otra cosa?</b><span>Contanos ›</span></button>');
      otra.addEventListener("click", function () { medir("clic", { section: "otra-cosa" }); go("otro"); });
      return;
    }

    add("<h1>Escribinos tu mensaje</h1>");
    add('<p class="sub">Lo leemos a la brevedad.</p>');
    var form = add('<form class="msj" novalidate><label>Tu mensaje<textarea id="f-msj" maxlength="1000" rows="6" placeholder="Contanos qué negocio tenés o qué precisás"></textarea><small class="cuenta">0 / 1000</small></label><label>Tu WhatsApp <em>(opcional, para poder responderte)</em><input id="f-tel" type="tel" inputmode="tel" maxlength="20" placeholder="Ej: 099 123 456" autocomplete="tel"></label><input class="trampa" id="f-web" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="error" id="f-error" hidden></p><button type="submit" class="btn gold">Enviar</button></form>');
    var campo = form.querySelector("#f-msj"), tel = form.querySelector("#f-tel"), error = form.querySelector("#f-error"), enviar = form.querySelector("button");
    function fallo(texto) { error.textContent = texto; error.hidden = !texto; }
    campo.addEventListener("input", function () { form.querySelector(".cuenta").textContent = campo.value.length + " / 1000"; fallo(""); });
    tel.addEventListener("input", function () { fallo(""); });
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var texto = campo.value.trim();
      var numero = tel.value.trim();
      if (texto.length < 3) return fallo("Escribí tu mensaje.");
      if (numero && (numero.replace(/\D/g, "").length < 8 || !/^[0-9+() -]{8,20}$/.test(numero))) return fallo("Revisá el número.");
      enviar.disabled = true;
      enviar.textContent = "Enviando...";
      var datos = { visitorId: visitorId, message: texto };
      if (numero) datos.phone = numero;
      if (state.rubro) datos.rubro = claveRubro(state.rubro);
      var trampa = form.querySelector("#f-web").value;
      if (trampa) datos.website = trampa;
      fetch(API_BASE_URL + "/logiclab/messages", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(datos) })
        .then(function (respuesta) {
          if (!respuesta.ok) throw new Error(String(respuesta.status));
          medir("clic", { section: "mensaje-enviado" });
          app.innerHTML = "";
          add("<h1>¡Gracias!</h1>");
          add('<p class="sub">' + (numero ? "Recibimos tu mensaje. Te escribimos pronto." : "Recibimos tu mensaje y lo vamos a leer. Si querés respuesta, escribinos con el botón verde.") + "</p>");
          window.scrollTo(0, 0);
        })
        .catch(function () {
          enviar.disabled = false;
          enviar.textContent = "Enviar";
          fallo("No se pudo enviar. Probá de nuevo o escribinos con el botón verde.");
        });
    });
  }

  back.addEventListener("click", function () { history.back(); });
  // Si recargan estando adentro, se vuelve a esa pantalla (y el atras sigue andando).
  var previo = history.state && history.state.rc;
  if (previo && (!previo.rubro || RUBROS[previo.rubro])) mostrar(previo.view, previo.rubro);
  else render();
})();
