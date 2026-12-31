import{$t as e,Ji as t,Qi as n,Qt as r,ea as i,oa as a,vo as o,yi as s}from"./index-C3sbTbd4.js";import{n as c}from"./ConquestProgress-B4HICo4r.js";import{i as l,n as u,o as d,r as f,s as p}from"./ConquestProgress-CUvvpGfT.js";import{a as m,r as h}from"./ProfileWallet-vmQrNE2d.js";var g=class extends e{constructor(...e){super(...e),this.summary=f(),this.wallet=null,this.syncState=`loading`,this.routerName=`conquest-profile`}connectedCallback(){super.connectedCallback(),p(),u()}onOpen(){this.refresh()}async refresh(){this.summary=f(),this.syncState=`loading`;let e=await d(),t=f();try{this.wallet=await h()}catch{this.wallet=null}let n=l();this.summary=e?{xp:e.xp+n.xp,nations:e.nations+n.nations,tribes:e.tribes+n.tribes,players:e.players+n.players,solo:e.solo+n.solo,online:e.online+n.online,pending:n.pending,pendingOnline:n.pendingOnline}:t,this.syncState=e&&t.pending===0?`synced`:e&&t.pendingOnline>0?`pending_confirmation`:`offline`}renderHeaderSlot(){return r({title:t(`conquest_profile.title`),onBack:()=>this.close()})}renderBody(){let e=this.summary,n=c(e.xp),r=n.level<5?0:n.level<10?1:n.level<20?2:n.level<40?3:4,i=m(this.wallet?.equipped??``)?.color??`#fbbf24`,s=[`-32px -165px`,`-120px -145px`,`-220px -110px`,`-320px -82px`,`-426px -35px`],l=(e,t)=>a`<div class="rounded-xl bg-white/5 border border-white/10 p-4">
        <div class="text-white/60 text-sm">${e}</div>
        <div class="text-2xl font-bold text-white mt-1">
          ${t.toLocaleString()}
        </div>
      </div>`;return a`<section
      dir="auto"
      class="overflow-auto h-full text-white p-4 sm:p-8"
    >
      <div class="max-w-5xl mx-auto space-y-5">
        <div
          class="rounded-2xl border border-amber-400/20 overflow-hidden bg-zinc-900 relative"
        >
          <div
            class="absolute inset-0 bg-cover bg-center opacity-30"
            style="background-image:url('${o(`images/profile-ranks.png`)}')"
          ></div>
          <div class="relative p-6 sm:p-10 flex items-center gap-6 flex-wrap">
            <div
              role="img"
              aria-label=${t(`conquest_profile.level`,{level:n.level})}
              class="w-24 h-24 rounded-full border border-amber-400/40 bg-zinc-900/80 shrink-0"
              style="background-image:url('${o(`images/profile-ranks.png`)}');background-size:550px auto;background-position:${s[r]};border:3px solid ${i};box-shadow:0 0 16px ${i}66;"
            ></div>
            <div class="flex-1 min-w-48">
              <div class="text-amber-300 uppercase tracking-widest text-xs">
                ${t(`conquest_profile.commander`)}
              </div>
              <div class="text-3xl font-bold mt-2">
                ${t(`conquest_profile.level`,{level:n.level})}
              </div>
              <div class="text-white/75 mt-2">${e.xp.toLocaleString()} XP</div>
              <div class="h-2 bg-black/50 rounded-full mt-3 overflow-hidden">
                <div
                  class="h-full bg-amber-400 rounded-full"
                  style="width:${100*n.current/n.next}%"
                ></div>
              </div>
              <div class="text-xs text-white/60 mt-1">
                ${n.current.toLocaleString()} / ${n.next.toLocaleString()}
                XP
              </div>
            </div>
          </div>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
          ${l(t(`conquest_profile.nations`),e.nations)}
          ${l(t(`conquest_profile.tribes`),e.tribes)}
          ${l(t(`conquest_profile.players`),e.players)}
          ${l(t(`conquest_profile.solo`),e.solo)}
          ${l(t(`conquest_profile.online`),e.online)}
          ${l(t(`profile_shop.balance`),this.wallet?.balance??`—`)}
        </div>
        <p class="text-sm text-white/60">
          ${t(`conquest_profile.${this.syncState}`)}
        </p>
        <p class="text-xs text-white/45">
          ${t(`conquest_profile.rules`)}
        </p>
      </div>
    </section>`}};s([n()],g.prototype,`summary`,void 0),s([n()],g.prototype,`wallet`,void 0),s([n()],g.prototype,`syncState`,void 0),g=s([i(`conquest-profile-modal`)],g);export{g as ConquestProfileModal};