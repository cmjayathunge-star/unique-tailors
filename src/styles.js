export const CSS = `@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,800&display=swap');
.disp{font-family:Fraunces,Georgia,serif}.ink{background:#121114;color:#F4EFE4}.cream{background:#F4EFE4;color:#121114}
.red{background:#DF342C;color:#fff}.gold{color:#C9A45C}
.twill{background-color:#121114;background-image:repeating-linear-gradient(45deg,rgba(244,239,228,.045) 0 2px,transparent 2px 7px),radial-gradient(circle at 80% 20%,#35303a,transparent 60%)}
button:focus-visible,a:focus-visible{outline:2px solid #C9A45C;outline-offset:2px}
.splash{background:#0D0D0D;transition:transform .5s cubic-bezier(.76,0,.24,1)}.splash.out{transform:translateY(-100%)}
.s-logo{animation:sLogo .8s cubic-bezier(.2,.7,.2,1) both}
.s-stitch{border-top:2px dashed #C9A45C;animation:sSew 1.3s .2s cubic-bezier(.45,0,.25,1) both}
.acc{color:#121114;background:linear-gradient(135deg,rgba(255,216,135,.96),rgba(237,181,74,.74));border:1px solid rgba(255,255,255,.7);box-shadow:inset 0 1px 0 rgba(255,255,255,.75),0 6px 18px rgba(237,181,74,.32)}
button.ink{background:linear-gradient(135deg,rgba(66,61,76,.9),rgba(18,17,20,.76));border:1px solid rgba(255,255,255,.35);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 6px 16px rgba(0,0,0,.25)}
.frost{background:rgba(255,255,255,.45);border:1px solid rgba(255,255,255,.85);box-shadow:inset 0 1px 0 #fff,0 4px 12px rgba(0,0,0,.18)}
.ghost,.frost,.wa{backdrop-filter:blur(14px) saturate(160%);-webkit-backdrop-filter:blur(14px) saturate(160%)}
.pill{display:inline-flex;align-items:center;justify-content:center;gap:.35rem;border-radius:999px;font-weight:700;transition:transform .2s,filter .2s}.pill:hover{transform:translateY(-1px);filter:brightness(1.1)}
.ghost{color:#fff;background:linear-gradient(135deg,rgba(255,255,255,.22),rgba(255,255,255,.05));border:1px solid rgba(255,255,255,.35);box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 6px 16px rgba(0,0,0,.3)}
.glass{background:rgba(24,22,27,.78);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.15);box-shadow:0 12px 32px rgba(0,0,0,.35)}
.wa{background:linear-gradient(135deg,rgba(74,232,136,.92),rgba(37,211,102,.68));border:1px solid rgba(255,255,255,.65);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 8px 24px rgba(37,211,102,.4);bottom:calc(6rem + env(safe-area-inset-bottom))}@media(min-width:768px){.wa{bottom:1.5rem}}
.hero{background:#0D0D0D}.hero-media{position:relative;height:min(111vw,54vh)}
.vignette{background:linear-gradient(180deg,rgba(13,13,13,.5),transparent 20%,transparent 60%,#0D0D0D),radial-gradient(ellipse at center,transparent 55%,rgba(0,0,0,.5))}
@media(min-width:1024px){.hero{min-height:max(640px,100vh)}.hero-media{position:absolute;inset:0;height:auto}.hero-media video,.hero-media img{transform:translateX(14%)}.vignette{background:linear-gradient(90deg,#0D0D0D 15%,rgba(13,13,13,.6) 30%,transparent 55%),linear-gradient(0deg,#0D0D0D,transparent 25%)}}
.s-text{letter-spacing:.22em;animation:sText .6s .35s both}
@keyframes sLogo{from{opacity:0;transform:scale(.85);box-shadow:0 0 0 rgba(223,52,44,0)}to{opacity:1;transform:scale(1);box-shadow:0 0 56px rgba(223,52,44,.55)}}
@keyframes sSew{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
@keyframes sText{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion:reduce){.splash,.splash *{animation:none!important}.splash{transition:opacity .3s}.splash.out{transform:none;opacity:0}}`;
