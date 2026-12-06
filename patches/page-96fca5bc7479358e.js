(function(){
  if(typeof window!=="undefined"&&!("caches" in window)){
    var _m=new Map();
    class _MC{
      constructor(){this._s=new Map()}
      async match(r){
        var u=typeof r==="string"?r:r.url;
        var b=this._s.get(u);
        return b?new Response(b.slice(0),{headers:{"Content-Type":"video/mp2t"}}):undefined;
      }
      async put(r,resp){
        var u=typeof r==="string"?r:r.url;
        var ab=await resp.arrayBuffer();
        this._s.set(u,ab);
      }
      async delete(r){
        var u=typeof r==="string"?r:r.url;
        return this._s.delete(u);
      }
      async keys(){
        return Array.from(this._s.keys()).map(function(u){return new Request(u)});
      }
    }
    window.caches={
      open:async function(n){
        if(!_m.has(n))_m.set(n,new _MC());
        return _m.get(n);
      },
      has:async function(n){return _m.has(n)},
      delete:async function(n){return _m.delete(n)},
      keys:async function(){return Array.from(_m.keys())}
    };
  }
})();
(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[974],{1152:(e,t,s)=>{"use strict";s.r(t),s.d(t,{default:()=>$});var n=s(5155),r=s(2115),a=s(63),l=s(3455),i=s(312),c=s(4774),o=s(6902),d=s(2954),u=class extends d.${constructor(e,t){super(e,t)}bindMethods(){super.bindMethods(),this.fetchNextPage=this.fetchNextPage.bind(this),this.fetchPreviousPage=this.fetchPreviousPage.bind(this)}setOptions(e){e._type="infinite",super.setOptions(e)}getOptimisticResult(e){return e._type="infinite",super.getOptimisticResult(e)}fetchNextPage(e){return this.fetch({...e,meta:{fetchMore:{direction:"forward"}}})}fetchPreviousPage(e){return this.fetch({...e,meta:{fetchMore:{direction:"backward"}}})}createResult(e,t){let{state:s}=e,n=super.createResult(e,t),{isFetching:r,isRefetching:a,isError:l,isRefetchError:i}=n,c=s.fetchMeta?.fetchMore?.direction,d=l&&"forward"===c,u=r&&"forward"===c,m=l&&"backward"===c,x=r&&"backward"===c;return{...n,fetchNextPage:this.fetchNextPage,fetchPreviousPage:this.fetchPreviousPage,hasNextPage:(0,o.rB)(t,s.data),hasPreviousPage:(0,o.RQ)(t,s.data),isFetchNextPageError:d,isFetchingNextPage:u,isFetchPreviousPageError:m,isFetchingPreviousPage:x,isRefetchError:i&&!d&&!m,isRefetching:a&&!u&&!x}}},m=s(6794),x=s(8497),h=s(4269),f=s(4593);let p=/(\d+)\s*集/,v=/完结|大结局|全集|剧终/,g=/(?:全|共)\s*\d+\s*集/,b=/\d+\s*集\s*全/;function j(e){var t,s;let n=null==e?void 0:e.trim();if(!n)return;let r=v.test(n)||g.test(n)||b.test(n),a=Number(null!=(s=null==(t=p.exec(n))?void 0:t[1])?s:0);return a>0?r?"全".concat(a,"集"):"更新至".concat(a,"集"):r?"已完结":n}function N(e){let t=j(e);if(!t)return;let s=/^(?:全|更新至)(\d+)集$/.exec(t);if(s){let e=parseInt(s[1],10);return e>1?"".concat(e," 集"):void 0}let n=/^(?:全|更(?:新至|新|至))\s*(.+)$/.exec(t);return n?n[1].trim()||void 0:t}var y=s(2068),w=s(754),k=s(4820);function C(e,t,s){var n,r;return{key:"".concat(e,"|").concat(null!=t?t:"","|").concat(s.map(e=>"".concat(e.sourceKey,"_").concat(e.vodId)).join(",")),name:e,year:t,typeName:null==(n=s.find(e=>e.typeName))?void 0:n.typeName,pic:null==(r=s.find(e=>e.pic))?void 0:r.pic,remarks:function(e){let t,s=0,n=0,r=!1;for(let a of e){let e=j(a);if(!e)continue;null!=t||(t=e);let l=/^全(\d+)集$/.exec(e);if(l){s=Math.max(s,Number(l[1]));continue}let i=/^更新至(\d+)集$/.exec(e);if(i){n=Math.max(n,Number(i[1]));continue}"已完结"===e&&(r=!0)}return s>0?"全".concat(s,"集"):r?"已完结":n>0?"更新至".concat(n,"集"):t}(s.map(e=>e.remarks)),items:s}}function P(e){let{group:t,onOpen:s,sources:a}=e,l=(0,x.CU)(e=>e.imageProxyMode),i=(0,x.CU)(e=>e.customImageProxy),[c,o]=(0,r.useState)(!1),[d,u]=(0,r.useState)(!1),m=!!t.pic&&!c,p=t.items.length>1,v=(0,r.useMemo)(()=>t.items.some(e=>e.isAdult),[t.items]),{qualities:g,probing:b,progress:j,prime:C,probe:P,probeQueued:I,retry:M}=(0,k.X)(a);(0,r.useEffect)(()=>{C(t.items)},[t.key]);let{ref:E,inView:S}=function(){let e=!(arguments.length>0)||void 0===arguments[0]||arguments[0],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:500,s=(0,r.useRef)(null),[n,a]=(0,r.useState)(!1);return(0,r.useEffect)(()=>{if(!e||n)return;let r=s.current;if(!r)return;if("undefined"==typeof IntersectionObserver)return void a(!0);let l=null,i=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(i.disconnect(),l=setTimeout(()=>a(!0),t))},{rootMargin:"120px"});return i.observe(r),()=>{null!==l&&clearTimeout(l),i.disconnect()}},[e,n,t]),{ref:s,inView:n}}(!p);(0,r.useEffect)(()=>{!p&&S&&I(t.items)},[p,S,t.key]);let R=()=>{if(p){let e=!d;u(e),e&&P(t.items)}else s(t.items[0])},L=p?void 0:t.items[0],_=L?(0,f.h4)(L.sourceKey,L.vodId):void 0,K=e=>{var t,s;return null!=(s=null==(t=g[(0,f.h4)(e.sourceKey,e.vodId)])?void 0:t.height)?s:0},F=(0,r.useMemo)(()=>{let e=e=>{var t,s;return null!=(s=null==(t=g[(0,f.h4)(e.sourceKey,e.vodId)])?void 0:t.height)?s:0};return t.items.map((e,t)=>({item:e,index:t})).sort((t,s)=>e(s.item)-e(t.item)||t.index-s.index).map(e=>e.item)},[t.items,g]),O=F.reduce((e,t)=>Math.max(e,K(t)),0),V=F.find(e=>O>0&&K(e)===O),U=V?(0,f.h4)(V.sourceKey,V.vodId):void 0,D=F.map(e=>N(e.remarks)),A=D.length>0&&D.every(e=>e&&e===D[0])?D[0]:void 0;return(0,n.jsxs)("div",{ref:E,className:(0,h.cn)("card",!p&&"hover:scale-[1.02] hover:shadow-md",p&&d&&"ring-1 ring-accent/40"),children:[(0,n.jsxs)("div",{className:"flex h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent/60",role:"button",tabIndex:0,"aria-expanded":p?d:void 0,onClick:R,onKeyDown:e=>{("Enter"===e.key||" "===e.key)&&(e.preventDefault(),R())},children:[m?(0,n.jsxs)("div",{className:"relative flex-shrink-0 w-[105px] sm:w-[120px] aspect-[2/3] bg-chip",children:[(0,n.jsx)(y.p,{url:t.pic,mode:l,customProxy:i,alt:t.name,className:"absolute inset-0 h-full w-full object-cover",onExhausted:()=>o(!0)}),(0,n.jsx)("div",{className:"absolute inset-0 bg-gradient-to-r from-black/30 to-transparent"}),p&&(0,n.jsxs)("span",{className:"absolute top-1.5 left-1.5 tag bg-black/70 text-accent font-medium",children:[t.items.length," 源"]})]}):(0,n.jsxs)("div",{className:"relative flex-shrink-0 w-[105px] sm:w-[120px] aspect-[2/3] bg-chip flex items-center justify-center",children:[(0,n.jsx)("svg",{className:"w-8 h-8 text-faint",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:(0,n.jsx)("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:1.5,d:"M7 4v16m10-16v16M3 6a1 1 0 011-1h1a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6zm4 0a1 1 0 011-1h1a1 1 0 011 1v12a1 1 0 01-1 1h-1a1 1 0 01-1-1V6zm8 0a1 1 0 011-1h1a1 1 0 011 1v12a1 1 0 01-1 1h-1a1 1 0 01-1-1V6zm4 0a1 1 0 011-1h1a1 1 0 011 1v12a1 1 0 01-1 1h-1a1 1 0 01-1-1V6z"})}),p&&(0,n.jsxs)("span",{className:"absolute top-1.5 left-1.5 tag bg-black/70 text-accent font-medium",children:[t.items.length," 源"]})]}),(0,n.jsxs)("div",{className:"p-2.5 flex flex-col flex-grow min-w-0",children:[(0,n.jsxs)("div",{className:"flex-grow",children:[(0,n.jsx)("h3",{className:"font-semibold text-sm text-content mb-1.5 line-clamp-2",title:t.name,children:t.name}),(0,n.jsxs)("div",{className:"flex flex-wrap gap-1 mb-1.5",children:[t.typeName&&(0,n.jsx)("span",{className:"tag bg-accent/15 text-accent",children:t.typeName}),t.year&&(0,n.jsx)("span",{className:"tag bg-purple-500/15 text-purple-600 dark:text-purple-300",children:t.year}),v&&(0,n.jsx)("span",{className:"tag bg-pink-500/15 text-pink-600 dark:text-pink-400",children:"(18+)"}),_&&(0,n.jsx)(w.N,{entry:g[_],loading:b[_],onRetry:L?()=>M([L]):void 0})]}),(0,n.jsx)("p",{className:"text-xs text-muted line-clamp-2 mb-2",children:t.remarks||"暂无介绍"})]}),(0,n.jsxs)("div",{className:"flex items-center justify-between gap-1.5 mt-auto pt-1.5 border-t border-line",children:[(0,n.jsx)("span",{className:"tag bg-chip text-muted truncate max-w-[80%]",children:p?"".concat(t.items.length," 个来源"):t.items[0].sourceName}),p&&(0,n.jsxs)("span",{className:"flex items-center gap-1 shrink-0",children:[j.best&&(0,n.jsx)("span",{className:"tag bg-accent/15 text-accent font-medium",title:j.known<j.total?"已探到 / 实测的最高画质（".concat(j.known,"/").concat(j.total," 个来源已有结论）"):"已探到 / 实测的最高画质",children:j.best}),(0,n.jsx)("svg",{className:(0,h.cn)("w-4 h-4 text-faint transition-transform",d&&"rotate-180"),fill:"none",stroke:"currentColor",viewBox:"0 0 24 24","aria-hidden":!0,children:(0,n.jsx)("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M19 9l-7 7-7-7"})})]})]})]})]}),p&&d&&(0,n.jsxs)("div",{className:"border-t border-line p-2.5 animate-fade-in",children:[(0,n.jsxs)("div",{className:"flex items-baseline justify-between gap-2 mb-1.5",children:[(0,n.jsxs)("p",{className:"text-[10px] text-faint",children:["选择来源",A?" \xb7 均 ".concat(A):""]}),j.total>0&&(j.done<j.total?(0,n.jsxs)("p",{className:"text-[10px] text-faint tabular-nums",children:["探测中 ",j.done,"/",j.total]}):(0,n.jsxs)("p",{className:"text-[10px] text-accent tabular-nums",children:[j.best?"最高 ".concat(j.best):"未能探到画质",j.failed>0?" \xb7 ".concat(j.failed," 源未探到"):""]}))]}),(0,n.jsx)("div",{className:"flex flex-col gap-1.5",children:F.map(e=>{let t=(0,f.h4)(e.sourceKey,e.vodId),r=N(e.remarks);return(0,n.jsxs)("div",{role:"button",tabIndex:0,className:(0,h.cn)("group flex w-full min-w-0 items-center gap-2 rounded-lg border px-2.5 py-2","text-xs transition-all cursor-pointer","bg-chip hover:border-accent hover:bg-accent/10","focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50",t===U?"border-accent/50":"border-line",e.isAdult&&"border-pink-500/30"),onClick:t=>{t.stopPropagation(),s(e)},onKeyDown:t=>{("Enter"===t.key||" "===t.key)&&(t.preventDefault(),t.stopPropagation(),s(e))},"aria-label":"使用 ".concat(e.sourceName," 播放").concat(r&&!A?"，".concat(r):""),children:[(0,n.jsx)("span",{className:"font-medium text-content truncate flex-1 min-w-0",children:e.sourceName}),(0,n.jsx)(w.N,{entry:g[t],loading:b[t],onRetry:()=>M([e]),className:"min-w-[3.25rem] justify-center tabular-nums"}),!A&&r&&(0,n.jsx)("span",{className:"text-faint shrink-0 tabular-nums",children:r}),(0,n.jsx)("svg",{className:"w-3.5 h-3.5 text-accent shrink-0 transition-transform group-hover:translate-x-0.5",fill:"currentColor",viewBox:"0 0 24 24","aria-hidden":!0,children:(0,n.jsx)("path",{d:"M8 5v14l11-7z"})})]},"".concat(e.sourceKey,"_").concat(e.vodId))})})]})]})}function I(e){let{item:t,onClick:s}=e,a=(0,x.CU)(e=>e.imageProxyMode),l=(0,x.CU)(e=>e.customImageProxy),[i,c]=(0,r.useState)(!1);return(0,r.useEffect)(()=>c(!1),[t.cover]),(0,n.jsxs)("div",{className:"card cursor-pointer hover:scale-[1.03] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",role:"button",tabIndex:0,onClick:s,onKeyDown:e=>{("Enter"===e.key||" "===e.key)&&(e.preventDefault(),s())},children:[(0,n.jsxs)("div",{className:"relative aspect-[2/3] bg-chip",children:[t.cover&&!i?(0,n.jsx)(y.p,{url:t.cover,mode:a,customProxy:l,alt:t.title,className:"w-full h-full object-cover",onExhausted:()=>c(!0)}):(0,n.jsx)("div",{className:"w-full h-full flex items-center justify-center bg-chip",children:(0,n.jsx)("svg",{className:"w-8 h-8 text-faint",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:(0,n.jsx)("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:1.5,d:"M7 4v16m10-16v16M3 6a1 1 0 011-1h1a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6zm4 0a1 1 0 011-1h1a1 1 0 011 1v12a1 1 0 01-1 1h-1a1 1 0 01-1-1V6zm8 0a1 1 0 011-1h1a1 1 0 011 1v12a1 1 0 01-1 1h-1a1 1 0 01-1-1V6zm4 0a1 1 0 011-1h1a1 1 0 011 1v12a1 1 0 01-1 1h-1a1 1 0 01-1-1V6z"})})}),t.rating&&(0,n.jsxs)("span",{className:(0,h.cn)("absolute top-1.5 right-1.5 tag bg-black/70 text-rating font-medium"),children:["★ ",t.rating]})]}),(0,n.jsx)("div",{className:"p-2",children:(0,n.jsx)("div",{className:"text-xs font-medium text-content truncate",title:t.title,children:t.title})})]})}let MOVIE_TAGS=["热门","最新","经典","豆瓣高分","冷门佳片","动作","喜剧","科幻","悬疑","恐怖","犯罪","战争","奇幻","动画","华语","欧美","韩国","日本"];
let TV_TAGS=["热门","国产剧","美剧","韩剧","日剧","港剧","台剧","泰剧","英剧","日本动画","国产动画","综艺","纪录片"];
let WEEK_DAYS=["周一","周二","周三","周四","周五","周六","周日"];
let DUANJU_TAGS=[
  {id:"hongguo",label:"🍎 红果热播",url:"https://jyzyapi.com/api.php/provide/vod?ac=videolist&t=47",srcKey:"jydj",srcName:"金鹰短剧"},
  {id:"ai",label:"🤖 AI短剧",url:"https://jyzyapi.com/api.php/provide/vod?ac=videolist&t=48",srcKey:"jydj",srcName:"金鹰短剧"},
  {id:"hot",label:"🔥 热门短剧",url:"https://cj.lziapi.com/api.php/provide/vod?ac=videolist&t=46",srcKey:"lzzy",srcName:"量子资源"},
  {id:"fanzhuan",label:"⚡ 反转爽剧",url:"https://jyzyapi.com/api.php/provide/vod?ac=videolist&t=45",srcKey:"jydj",srcName:"金鹰短剧"},
  {id:"dushi",label:"🏙️ 现代都市",url:"https://jyzyapi.com/api.php/provide/vod?ac=videolist&t=41",srcKey:"jydj",srcName:"金鹰短剧"},
  {id:"zongcai",label:"👑 言情总裁",url:"https://jyzyapi.com/api.php/provide/vod?ac=videolist&t=43",srcKey:"jydj",srcName:"金鹰短剧"},
  {id:"xianxia",label:"🗡️ 古装仙侠",url:"https://jyzyapi.com/api.php/provide/vod?ac=videolist&t=40",srcKey:"jydj",srcName:"金鹰短剧"},
  {id:"chuanyue",label:"⏳ 穿越年代",url:"https://jyzyapi.com/api.php/provide/vod?ac=videolist&t=42",srcKey:"jydj",srcName:"金鹰短剧"},
  {id:"chongsheng",label:"📜 重生民国",url:"https://jyzyapi.com/api.php/provide/vod?ac=videolist&t=44",srcKey:"jydj",srcName:"金鹰短剧"},
  {id:"xuanyi",label:"🔍 脑洞悬疑",url:"https://jyzyapi.com/api.php/provide/vod?ac=videolist&t=46",srcKey:"jydj",srcName:"金鹰短剧"},
  {id:"baofeng",label:"🌪️ 暴风精选",url:"https://bfzyapi.com/api.php/provide/vod?ac=videolist&t=58",srcKey:"bfzy",srcName:"暴风资源"}
];
let PLATFORM_TAGS=[
  {id:"Netflix",label:"Netflix",type:"douban",query:"Netflix"},
  {id:"Apple",label:"Apple TV+",type:"douban",query:"Apple"},
  {id:"Disney",label:"Disney+",type:"douban",query:"Disney"},
  {id:"HBO",label:"HBO Max",type:"douban",query:"HBO"},
  {id:"Tencent",label:"腾讯视频",type:"douban",query:"腾讯"},
  {id:"iQIYI",label:"爱奇艺",type:"douban",query:"爱奇艺"},
  {id:"Youku",label:"优酷视频",type:"douban",query:"优酷"},
  {id:"Mango",label:"芒果TV",type:"douban",query:"芒果"},
  {id:"Bilibili",label:"哔哩哔哩",type:"douban",query:"B站"},
  {id:"douban_movie_weekly",label:"电影周榜",type:"hot"},
  {id:"douban_tv_chinese",label:"国产剧周榜",type:"hot"},
  {id:"douban_tv_global",label:"海外剧周榜",type:"hot"},
  {id:"douban_show_chinese",label:"国内综艺",type:"hot"},
  {id:"douban_show_global",label:"海外综艺",type:"hot"},
  {id:"baidu_teleplay",label:"百度热播剧",type:"hot"}
];
let ADULT_TAGS=[
  {label:"🍈 黄果短剧",url:"https://jyzyapi.com/api.php/provide/vod?ac=videolist&t=47",srcKey:"hgdj",srcName:"黄果短剧(18+)"},
  {label:"🤖 黄果AI剧",url:"https://jyzyapi.com/api.php/provide/vod?ac=videolist&t=48",srcKey:"hgdj",srcName:"黄果短剧(18+)"},
  {label:"港台三级",url:"https://suoniapi.com/api.php/provide/vod?ac=videolist&t=56",srcKey:"snzy",srcName:"索尼资源"},
  {label:"韩国伦理",url:"https://suoniapi.com/api.php/provide/vod?ac=videolist&t=57",srcKey:"snzy",srcName:"索尼资源"},
  {label:"西方伦理",url:"https://suoniapi.com/api.php/provide/vod?ac=videolist&t=58",srcKey:"snzy",srcName:"索尼资源"},
  {label:"日本伦理",url:"https://suoniapi.com/api.php/provide/vod?ac=videolist&t=59",srcKey:"snzy",srcName:"索尼资源"},
  {label:"伦理片库",url:"https://cj.lziapi.com/api.php/provide/vod?ac=videolist&t=34",srcKey:"lzzy",srcName:"量子资源"},
  {label:"三级专区",url:"https://slapibf.com/api.php/provide/vod?ac=videolist&t=32",srcKey:"slzy",srcName:"森林资源(18+)"},
  {label:"国产传媒",url:"https://slapibf.com/api.php/provide/vod?ac=videolist&t=59",srcKey:"slzy",srcName:"森林资源(18+)"},
  {label:"国产探花",url:"https://slapibf.com/api.php/provide/vod?ac=videolist&t=47",srcKey:"slzy",srcName:"森林资源(18+)"},
  {label:"自拍偷拍",url:"https://slapibf.com/api.php/provide/vod?ac=videolist&t=34",srcKey:"slzy",srcName:"森林资源(18+)"},
  {label:"中文字幕",url:"https://slapibf.com/api.php/provide/vod?ac=videolist&t=26",srcKey:"slzy",srcName:"森林资源(18+)"},
  {label:"亚洲无码",url:"https://slapibf.com/api.php/provide/vod?ac=videolist&t=24",srcKey:"slzy",srcName:"森林资源(18+)"},
  {label:"亚洲有码",url:"https://slapibf.com/api.php/provide/vod?ac=videolist&t=25",srcKey:"slzy",srcName:"森林资源(18+)"},
  {label:"主播直播",url:"https://slapibf.com/api.php/provide/vod?ac=videolist&t=23",srcKey:"slzy",srcName:"森林资源(18+)"},
  {label:"制服丝袜",url:"https://slapibf.com/api.php/provide/vod?ac=videolist&t=35",srcKey:"slzy",srcName:"森林资源(18+)"},
  {label:"成人动漫",url:"https://slapibf.com/api.php/provide/vod?ac=videolist&t=33",srcKey:"slzy",srcName:"森林资源(18+)"},
  {label:"欧美精品",url:"https://slapibf.com/api.php/provide/vod?ac=videolist&t=30",srcKey:"slzy",srcName:"森林资源(18+)"},
  {label:"🌐 黄果AI官网",type:"huangguo",url:"https://huangguoai.com/api/videos/category/ai-duanju?size=24&sort=hot"}
];
class TabErrorBoundary extends r.Component{
  constructor(e){super(e);this.state={hasError:!1,errMsg:""};}
  static getDerivedStateFromError(e){return{hasError:!0,errMsg:e&&e.message?e.message:"渲染异常"};}
  componentDidCatch(e){console.error("[LibreTV Tab Error]",e);}
  render(){
    if(this.state.hasError){
      return(0,n.jsxs)("div",{className:"text-center py-8 border border-dashed border-line rounded-xl",children:[
        (0,n.jsx)("p",{className:"text-sm text-faint mb-2",children:"该板块加载异常："+this.state.errMsg}),
        (0,n.jsx)("button",{type:"button",className:"btn-ghost btn-sm",onClick:()=>this.setState({hasError:!1,errMsg:""}),children:"点击重试"})
      ]});
    }
    return this.props.children;
  }
}
function R(e){
  let{onPick:t}=e,
  doubanEnabled=(0,x.CU)(e=>e.doubanEnabled),
  yellowFilter=(0,x.CU)(e=>e.yellowFilter),
  showAdult=!yellowFilter,
  [m,setM]=(0,r.useState)("movie");

  (0,r.useEffect)(()=>{
    let st=(0,x.CU).getState();
    let adultKeys=st.envSources.filter(x=>x.isAdult||(x.name&&x.name.includes("18+"))).map(x=>x.key);
    if(showAdult){
      let missing=adultKeys.filter(k=>!st.selectedKeys.includes(k));
      if(missing.length>0)st.setSelectedKeys([...new Set([...st.selectedKeys,...missing])]);
    }else{
      let remaining=st.selectedKeys.filter(k=>!adultKeys.includes(k));
      if(remaining.length!==st.selectedKeys.length)st.setSelectedKeys(remaining);
    }
  },[showAdult]);

  (0,r.useEffect)(()=>{
    if(!showAdult&&"adult"===m)setM("movie");
  },[showAdult,m]);

  if(!doubanEnabled)return null;

  return(0,n.jsxs)("section",{"aria-label":"影视分类与榜单推荐",children:[
    (0,n.jsx)("div",{className:"flex items-center justify-between mb-3 overflow-x-auto pb-1",children:
      (0,n.jsxs)("div",{className:"flex bg-chip rounded-lg p-0.5 gap-0.5 shrink-0",children:[
        (0,n.jsx)(U,{active:"movie"===m,onClick:()=>setM("movie"),children:"🎬 电影分类"}),
        (0,n.jsx)(U,{active:"tv"===m,onClick:()=>setM("tv"),children:"📺 剧集分类"}),
        (0,n.jsx)(U,{active:"duanju"===m,onClick:()=>setM("duanju"),children:"📱 短剧分类"}),
        (0,n.jsx)(U,{active:"trends"===m,onClick:()=>setM("trends"),children:"🔥 爆款热榜"}),
        (0,n.jsx)(U,{active:"platform"===m,onClick:()=>setM("platform"),children:"🏆 平台热播"}),
        (0,n.jsx)(U,{active:"bangumi"===m,onClick:()=>setM("bangumi"),children:"📅 新番日历"}),
        showAdult&&(0,n.jsx)(U,{active:"adult"===m,onClick:()=>setM("adult"),children:"🔞 成人专区"})
      ]})
    }),
    (0,n.jsx)(TabErrorBoundary,{children:
      "movie"===m?(0,n.jsx)(VodCategory,{key:"movie",onPick:t,type:"movie"}):
      "tv"===m?(0,n.jsx)(VodCategory,{key:"tv",onPick:t,type:"tv"}):
      "duanju"===m?(0,n.jsx)(VodDuanju,{key:"duanju",onPick:t}):
      "trends"===m?(0,n.jsx)(VodViralTrends,{key:"trends",onPick:t}):
      "platform"===m?(0,n.jsx)(VodPlatform,{key:"platform",onPick:t}):
      "adult"===m&&showAdult?(0,n.jsx)(VodAdult,{key:"adult",onPick:t}):
      (0,n.jsx)(_,{key:"bangumi",onPick:t})
    },m)
  ]});
}
function useInfiniteSentinel(ref,query,deps){
  let{hasNextPage:v,isFetching:g,isFetchNextPageError:b,fetchNextPage:j}=query;
  (0,r.useEffect)(()=>{
    let el=ref.current;
    if(!el||!v||g||b||"undefined"==typeof IntersectionObserver)return;
    let obs=new IntersectionObserver(entries=>{
      entries.some(e=>e.isIntersecting)&&j({cancelRefetch:!1});
    },{rootMargin:"600px 0px"});
    obs.observe(el);
    return()=>obs.disconnect();
  },[v,g,b,j,...deps]);
}
function InfiniteFooter(e){
  let{sentinelRef:d,query:x,count:len}=e;
  if(len<=0)return null;
  return(0,n.jsx)("div",{
    ref:d,
    className:"text-center text-sm text-muted py-6",
    children:x.isFetchingNextPage?(0,n.jsx)("p",{role:"status",children:"正在加载更多..."}):
      x.isFetchNextPageError?(0,n.jsxs)("div",{className:"flex flex-col items-center gap-2",children:[
        (0,n.jsx)("p",{className:"text-xs text-faint",children:"加载更多失败"}),
        (0,n.jsx)("button",{type:"button",className:"btn-ghost btn-sm",onClick:()=>void x.fetchNextPage(),children:"点击重试"})
      ]}):
      x.hasNextPage?(0,n.jsx)("p",{className:"text-xs text-faint",children:"向下滚动加载更多..."}):
      (0,n.jsx)("p",{className:"text-xs text-faint",children:"已加载全部内容"})
  });
}
function VodCategory(e){
  let{onPick:a,type:i="movie"}=e,
  [uTag,setTag]=(0,r.useState)("热门"),
  sentinelRef=(0,r.useRef)(null),
  tagList="movie"===i?MOVIE_TAGS:TV_TAGS,
  queryResult=(0,c.t)({
    queryKey:["douban-inf",i,uTag],
    initialPageParam:0,
    queryFn:({pageParam,signal})=>m.FH.douban(i,uTag,pageParam,24,signal),
    getNextPageParam:(lastPage,allPages,lastParam)=>{
      let seen=new Set(allPages.slice(0,-1).flatMap(p=>(p.items||[]).map(x=>x.id)));
      return(lastPage.items||[]).some(x=>!seen.has(x.id))?lastParam+24:void 0;
    },
    retry:1
  },u,void 0),
  items=(0,r.useMemo)(()=>{
    let pages=(queryResult.data&&queryResult.data.pages)||[];
    let seen=new Set();
    return pages.flatMap(p=>p.items||[]).filter(x=>!seen.has(x.id)&&(seen.add(x.id),!0));
  },[queryResult.data]);

  useInfiniteSentinel(sentinelRef,queryResult,[i,uTag]);

  return(0,n.jsxs)("div",{children:[
    (0,n.jsx)("div",{className:"flex flex-wrap gap-1.5 mb-4",children:tagList.map(tag=>(0,n.jsx)("button",{className:(0,h.cn)("px-2.5 py-1 rounded-full text-xs transition-colors",tag===uTag?"bg-accent text-on-accent font-medium":"bg-chip text-muted hover:text-content hover:bg-hover"),onClick:()=>setTag(tag),children:tag},tag))}),
    queryResult.isError&&0===items.length?(0,n.jsxs)("div",{className:"text-center py-8",children:[
      (0,n.jsx)("p",{className:"text-sm text-faint mb-2",children:"推荐内容加载失败，可稍后重试或在设置中关闭"}),
      (0,n.jsx)("button",{className:"btn-ghost btn-sm",onClick:()=>void queryResult.refetch(),children:"点击重试"})
    ]}):
    queryResult.isLoading?(0,n.jsx)(O,{}):
    0===items.length?(0,n.jsx)("p",{className:"text-center text-sm text-faint py-8",children:"该分类暂无推荐内容"}):
    (0,n.jsxs)(n.Fragment,{children:[
      (0,n.jsx)("div",{className:"grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2.5",children:items.map(item=>(0,n.jsx)(I,{item:item,onClick:()=>a(item.title,"non_adult")},item.id))}),
      (0,n.jsx)(InfiniteFooter,{sentinelRef:sentinelRef,query:queryResult,count:items.length})
    ]})
  ]});
}
function VodDuanju(e){
  let{onPick:a}=e,
  [tagId,setTagId]=(0,r.useState)("hongguo"),
  sentinelRef=(0,r.useRef)(null),
  curTag=DUANJU_TAGS.find(x=>x.id===tagId)||DUANJU_TAGS[0],
  queryResult=(0,c.t)({
    queryKey:["duanju-vod-inf",tagId],
    initialPageParam:1,
    queryFn:async({pageParam,signal})=>{
      let ctrl=new AbortController();
      let tid=setTimeout(()=>ctrl.abort(),6000);
      if(signal)signal.addEventListener("abort",()=>ctrl.abort());
      try{
        let fetchUrl=curTag.url+"&pg="+pageParam;
        let res=await fetch("/api/proxy?url="+encodeURIComponent(fetchUrl),{signal:ctrl.signal});
        clearTimeout(tid);
        if(!res.ok)throw new Error("获取失败 ("+res.status+")");
        let json=await res.json();
        let list=json.list||[];
        return{
          pagecount:Number(json.pagecount)||0,
          items:list.map(item=>({
            id:String(item.vod_id),
            title:item.vod_name,
            cover:item.vod_pic,
            rating:item.vod_remarks||""
          }))
        };
      }catch(err){
        clearTimeout(tid);
        throw err;
      }
    },
    getNextPageParam:(lastPage,allPages,lastParam)=>{
      let items=lastPage.items||[];
      if(0===items.length)return void 0;
      if(lastPage.pagecount>0&&lastParam>=lastPage.pagecount)return void 0;
      let seen=new Set(allPages.slice(0,-1).flatMap(p=>(p.items||[]).map(x=>x.id)));
      return items.some(x=>!seen.has(x.id))?lastParam+1:void 0;
    },
    retry:1
  },u,void 0),
  items=(0,r.useMemo)(()=>{
    let pages=(queryResult.data&&queryResult.data.pages)||[];
    let seen=new Set();
    return pages.flatMap(p=>p.items||[]).filter(x=>!seen.has(x.id)&&(seen.add(x.id),!0));
  },[queryResult.data]);

  useInfiniteSentinel(sentinelRef,queryResult,[tagId]);

  let pickTitle=title=>{
    let clean=title.replace(/^【[^】]+】|^\[[^\]]+\]/g,"").trim();
    if(clean.length>22)clean=clean.slice(0,22).trim();
    a(clean||title,"duanju");
  };

  return(0,n.jsxs)("div",{children:[
    (0,n.jsx)("div",{className:"flex flex-wrap gap-1.5 mb-4",children:DUANJU_TAGS.map(tag=>(0,n.jsx)(V,{active:tagId===tag.id,onClick:()=>setTagId(tag.id),children:tag.label},tag.id))}),
    queryResult.isError&&0===items.length?(0,n.jsxs)("div",{className:"text-center py-8",children:[
      (0,n.jsx)("p",{className:"text-sm text-faint mb-2",children:"该短剧分类暂时无响应，请重试或更换分类"}),
      (0,n.jsx)("button",{className:"px-3 py-1 rounded bg-chip text-xs hover:bg-hover text-content transition-colors",onClick:()=>queryResult.refetch(),children:"点击重试"})
    ]}):
    queryResult.isLoading?(0,n.jsx)(O,{}):
    0===items.length?(0,n.jsx)("p",{className:"text-center text-sm text-faint py-8",children:"该分类暂无短剧内容"}):
    (0,n.jsxs)(n.Fragment,{children:[
      (0,n.jsx)("div",{className:"grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2.5",children:items.map(item=>(0,n.jsx)(I,{item:item,onClick:()=>pickTitle(item.title)},item.id))}),
      (0,n.jsx)(InfiniteFooter,{sentinelRef:sentinelRef,query:queryResult,count:items.length})
    ]})
  ]});
}
let VIRAL_PLATFORMS=[
  {id:"bilibili",label:"📺 B站爆款"},
  {id:"douyin",label:"🎵 抖音爆款"},
  {id:"xiaohongshu",label:"📕 小红书爆款"}
];
let VIRAL_DIMS={
  bilibili:[
    {id:"hot",label:"🔥 实时热门"},
    {id:"rising",label:"🚀 全站飙升"},
    {id:"movie",label:"🎬 影视解说"},
    {id:"game",label:"🎮 游戏高能"},
    {id:"food",label:"🍜 美食搞笑"},
    {id:"commercial",label:"💰 高商单报价"},
    {id:"precious",label:"👑 入站必刷"},
    {id:"event",label:"⚡ 热搜事件"}
  ],
  douyin:[
    {id:"works",label:"🎬 爆款单品视频 (4列瀑布流)"},
    {id:"hot",label:"🔥 综合热搜词 (列表)"},
    {id:"rising",label:"🚀 实时飙升词 (列表)"},
    {id:"movie",label:"🎬 影视剪辑词 (列表)"},
    {id:"life",label:"✨ 潮流生活词 (列表)"},
    {id:"commercial",label:"💰 星图高报价 (列表)"},
    {id:"event",label:"⚡ 热点大事件 (列表)"}
  ],
  xiaohongshu:[
    {id:"works",label:"📕 精选单篇笔记 (5列瀑布流)"},
    {id:"hot",label:"🔥 综合热搜词 (列表)"},
    {id:"rising",label:"🚀 飙升新热词 (列表)"},
    {id:"movie",label:"🎬 影评剧单词 (列表)"},
    {id:"fashion",label:"👗 时尚生活词 (列表)"},
    {id:"commercial",label:"💰 蒲公英商单 (列表)"},
    {id:"event",label:"⚡ 焦点热议 (列表)"}
  ]
};
let DOUYIN_VIRAL_WORKS=[
  {id:"dy_w_1",awemeId:"7342614838612053282",title:"反转爽剧《逆袭千金》高光名场面：真千金手撕恶毒养母全场掌声！",cover:"https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=600&auto=format&fit=crop&q=80",author:"@反转短剧大放送",likes:"289.4万",comments:"15.6万",collects:"38.2万",duration:"02:18",tag:"#反转短剧"},
  {id:"dy_w_2",awemeId:"7325695847321685283",title:"《周处除三害》陈桂林礼堂名场面全解析：封神演技细节全拉满",cover:"https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&auto=format&fit=crop&q=80",author:"@影评人老九",likes:"194.2万",comments:"10.3万",collects:"25.7万",duration:"03:45",tag:"#高分电影"},
  {id:"dy_w_3",awemeId:"7382741951980389666",title:"千万别让东北大爷当运动会裁判，自带相声buff笑翻全场！",cover:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80",author:"@爆笑名场面bot",likes:"338.5万",comments:"24.6万",collects:"41.9万",duration:"01:05",tag:"#爆笑日常"},
  {id:"dy_w_4",awemeId:"7311192934817295627",title:"全球首款三折叠屏真机硬核暴力测试：铰链与折痕真实表现大揭秘",cover:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80",author:"@科技极客说",likes:"167.3万",comments:"12.8万",collects:"21.4万",duration:"02:50",tag:"#黑科技开箱"},
  {id:"dy_w_5",awemeId:"7350482916428844322",title:"去阿勒泰看旷野的风：如果生活太累，就来看看这篇治愈绿洲",cover:"https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop&q=80",author:"@背包客阿杰",likes:"256.1万",comments:"14.7万",collects:"36.8万",duration:"01:42",tag:"#治愈风景"},
  {id:"dy_w_6",awemeId:"7376483920194827555",title:"秋冬美拉德高级感穿搭模板：告别臃肿，普通女孩也能秒变超模比例",cover:"https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&auto=format&fit=crop&q=80",author:"@日常穿搭指南",likes:"142.8万",comments:"8.9万",collects:"29.3万",duration:"01:18",tag:"#潮流美学"},
  {id:"dy_w_7",awemeId:"7392817263548192035",title:"深夜一人食食堂：慢炖5小时的浓郁豚骨拉面，暖胃又治愈",cover:"https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&auto=format&fit=crop&q=80",author:"@深夜暖胃厨房",likes:"185.0万",comments:"9.2万",collects:"31.5万",duration:"02:12",tag:"#治愈美食"},
  {id:"dy_w_8",awemeId:"7361928475819203841",title:"《星际穿越》管风琴响起的瞬间浑身起鸡皮疙瘩！诺兰封神宇宙神作",cover:"https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=600&auto=format&fit=crop&q=80",author:"@大银幕放映室",likes:"276.4万",comments:"18.3万",collects:"44.0万",duration:"04:15",tag:"#硬核科幻"},
  {id:"dy_w_9",awemeId:"7391942691888499995",title:"退役搜救犬和训导员重逢瞬间：飞奔扑进怀里那一刻真的绷不住了",cover:"https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&auto=format&fit=crop&q=80",author:"@暖心动物日记",likes:"368.9万",comments:"29.4万",collects:"52.1万",duration:"01:36",tag:"#暖心萌宠"},
  {id:"dy_w_10",awemeId:"7342614838612053282",title:"重生归来之我在豪门当主母：反派当场下跪道歉爽剧高能切片",cover:"https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80",author:"@爽剧解说君",likes:"215.3万",comments:"11.7万",collects:"27.6万",duration:"02:04",tag:"#反转短剧"},
  {id:"dy_w_11",awemeId:"7325695847321685283",title:"《沙丘2》皇帝亲卫军决战：配乐与视效天花板级视听盛宴",cover:"https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80",author:"@电影鉴赏社",likes:"178.6万",comments:"9.5万",collects:"26.3万",duration:"03:22",tag:"#院线巨制"},
  {id:"dy_w_12",awemeId:"7382741951980389666",title:"当代年轻人的精神状态：周一早八被窝封印术现场实录",cover:"https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&auto=format&fit=crop&q=80",author:"@打工人摸鱼日常",likes:"294.0万",comments:"22.1万",collects:"35.8万",duration:"00:49",tag:"#爆笑日常"},
  {id:"dy_w_13",awemeId:"7311192934817295627",title:"国产航母电磁弹射超高清视听现场：大国重器太震撼了！",cover:"https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=600&auto=format&fit=crop&q=80",author:"@军武速递",likes:"420.5万",comments:"35.2万",collects:"68.4万",duration:"02:30",tag:"#大国重器"},
  {id:"dy_w_14",awemeId:"7350482916428844322",title:"自驾川西318国道全纪实：在雪山脚下露营看银河划过天际",cover:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&auto=format&fit=crop&q=80",author:"@风光摄影师老张",likes:"189.7万",comments:"10.4万",collects:"28.9万",duration:"02:45",tag:"#川西自驾"},
  {id:"dy_w_15",awemeId:"7376483920194827555",title:"新中式老钱风马面裙穿搭：传统东方美学惊艳巴黎街头！",cover:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80",author:"@东方美学馆",likes:"310.2万",comments:"21.6万",collects:"47.3万",duration:"01:28",tag:"#新中式穿搭"},
  {id:"dy_w_16",awemeId:"7392817263548192035",title:"治愈系自制烘焙：外焦里嫩流心巴斯克蛋糕，新手一次成功秘籍",cover:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&auto=format&fit=crop&q=80",author:"@烘焙小能手",likes:"162.4万",comments:"8.1万",collects:"33.7万",duration:"01:55",tag:"#美味甜品"}
];
let XHS_VIRAL_WORKS=[
  {id:"xhs_w_1",noteId:"65e9b8b30000000001026046",title:"阿勒泰7天6晚保姆级自驾攻略：逃离城市，把心留在风里",cover:"https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop&q=80",author:"@原来是西门大嫂",likes:"18.6万",collects:"9.2万",comments:"4,520",typeBadge:"📸 精选图文",tag:"#我的旅行日记"},
  {id:"xhs_w_2",noteId:"6618d7aa000000001a030999",title:"秋冬松弛感美拉德配色公式：不用买新衣服也能穿出高级质感",cover:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80",author:"@大表姐的衣橱",likes:"14.2万",collects:"7.8万",comments:"3,110",typeBadge:"📸 精选图文",tag:"#今日穿搭打卡"},
  {id:"xhs_w_3",noteId:"65cc988b0000000007034db1",title:"普通人手机拍照秒变大片的5个构图秘密：新手也能拍出胶片电影感",cover:"https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&auto=format&fit=crop&q=80",author:"@拍照的阿伦",likes:"25.8万",collects:"15.4万",comments:"6,890",typeBadge:"🎬 视频笔记",tag:"#出片秘籍"},
  {id:"xhs_w_4",noteId:"654876b2000000002b03657b",title:"私藏10部后劲极大的治愈系冷门佳片：周末一人在家静静看完",cover:"https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&auto=format&fit=crop&q=80",author:"@影迷小聚馆",likes:"21.5万",collects:"12.6万",comments:"5,340",typeBadge:"📸 精选图文",tag:"#影评推荐"},
  {id:"xhs_w_5",noteId:"65f42278000000000b032d84",title:"独居女孩的60㎡奶油风复古小窝：下班回家推开门的瞬间被彻底治愈",cover:"https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&auto=format&fit=crop&q=80",author:"@治愈生活馆",likes:"16.9万",collects:"8.9万",comments:"3,870",typeBadge:"📸 精选图文",tag:"#氛围感家居"},
  {id:"xhs_w_6",noteId:"65dae06c000000000b031b9e",title:"打工人的20分钟极速元气便当：少油低卡好吃不胖，一周5天不重样",cover:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&auto=format&fit=crop&q=80",author:"@日食记生活馆",likes:"19.3万",collects:"11.1万",comments:"4,120",typeBadge:"🎬 视频笔记",tag:"#减脂期吃什么"},
  {id:"xhs_w_7",noteId:"65e9b8b30000000001026046",title:"江浙沪小众秘境自驾游：竹海深处的古村落，人少景美适合放空",cover:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop&q=80",author:"@周末去哪儿玩",likes:"13.7万",collects:"6.5万",comments:"2,760",typeBadge:"📸 精选图文",tag:"#周末治愈指南"},
  {id:"xhs_w_8",noteId:"6618d7aa000000001a030999",title:"极简生活第3年：狠心扔掉这30件无用杂物后，生活变清爽了十倍",cover:"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&auto=format&fit=crop&q=80",author:"@极简生活笔记",likes:"28.4万",collects:"17.2万",comments:"7,450",typeBadge:"📸 精选图文",tag:"#断舍离日常"},
  {id:"xhs_w_9",noteId:"65cc988b0000000007034db1",title:"用胶片定格秋日第一场梧桐落叶：上海巨鹿路宝藏机位全盘点",cover:"https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&auto=format&fit=crop&q=80",author:"@城市漫步指南",likes:"15.1万",collects:"7.9万",comments:"3,340",typeBadge:"📸 精选图文",tag:"#上海拍照打卡"},
  {id:"xhs_w_10",noteId:"654876b2000000002b03657b",title:"年度最爱香氛红榜清单：木质调天花板，出门被追问八百遍的香气",cover:"https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&auto=format&fit=crop&q=80",author:"@香氛小分子",likes:"11.8万",collects:"6.2万",comments:"2,490",typeBadge:"📸 精选图文",tag:"#宝藏香水推荐"},
  {id:"xhs_w_11",noteId:"65f42278000000000b032d84",title:"零失败芋泥巴斯克蛋糕：免烤箱微波炉快手版，浓郁芝士爆浆口感",cover:"https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&auto=format&fit=crop&q=80",author:"@甜品研究所",likes:"22.3万",collects:"13.8万",comments:"5,820",typeBadge:"🎬 视频笔记",tag:"#烘焙教程"},
  {id:"xhs_w_12",noteId:"65dae06c000000000b031b9e",title:"一个人去景德镇陶艺游学记：在泥土与窑火中找回内心的平静",cover:"https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&auto=format&fit=crop&q=80",author:"@手作艺术家阿木",likes:"17.4万",collects:"8.3万",comments:"3,650",typeBadge:"📸 精选图文",tag:"#艺术疗愈"},
  {id:"xhs_w_13",noteId:"65e9b8b30000000001026046",title:"打工人的晨间15分钟轻体拉伸：赶走肩颈僵硬，整个人轻松体态挺拔",cover:"https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&auto=format&fit=crop&q=80",author:"@瑜伽体态馆",likes:"24.1万",collects:"14.9万",comments:"6,100",typeBadge:"🎬 视频笔记",tag:"#体态改善"},
  {id:"xhs_w_14",noteId:"6618d7aa000000001a030999",title:"低成本打造法式复古书房角：淘来的旧木桌与暖黄台灯，我的精神充电所",cover:"https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&auto=format&fit=crop&q=80",author:"@书房美学灵感",likes:"15.7万",collects:"7.6万",comments:"3,280",typeBadge:"📸 精选图文",tag:"#理想书房"},
  {id:"xhs_w_15",noteId:"65cc988b0000000007034db1",title:"给租房党的5个平价软装提气大法：不用大动干戈，百元打造质感居家",cover:"https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&auto=format&fit=crop&q=80",author:"@软装设计师老K",likes:"20.8万",collects:"12.1万",comments:"4,950",typeBadge:"📸 精选图文",tag:"#租房改造记"}
];
function formatViralStat(val){
  if(val===undefined||val===null)return"";
  if(typeof val==="string")return val;
  if(val>=100000000)return(val/100000000).toFixed(1)+"亿";
  if(val>=10000)return(val/10000).toFixed(1)+"万";
  return String(val);
}
function cleanTrendTitle(title){
  if(!title)return"";
  let s=title.trim();
  s=s.replace(/^#+|#+$/g,"").replace(/#([^#]+)#/g,"$1").replace(/[“”"']/g,"");
  let m=s.match(/^[【《\[]([^】》\]]+)[】》\]]\s*(.*)/);
  if(m){
    s=m[1].trim()||m[2].trim();
  }
  let sub=s.split(/[|｜—_]/)[0].trim();
  if(sub.length>=2&&sub.length<s.length){
    s=sub;
  }
  return s.trim()||title;
}
function VodViralCard(props){
  let{item,onPick}=props,
  imageProxyMode=(0,x.CU)(e=>e.imageProxyMode),
  customImageProxy=(0,x.CU)(e=>e.customImageProxy),
  [imgErr,setImgErr]=(0,r.useState)(!1);

  (0,r.useEffect)(()=>setImgErr(!1),[item.cover]);

  let clean=cleanTrendTitle(item.title);
  let isBili=item.platform==="bilibili";
  let aspectCls=isBili?"aspect-[16/10]":"aspect-[3/4]";
  let platBadgeCls=isBili?"bg-pink-500/85 text-white":item.platform==="douyin"?"bg-black/90 text-cyan-300 ring-1 ring-cyan-400/40":"bg-rose-600/85 text-white";
  let platText=isBili?"B站":item.platform==="douyin"?"抖音":"小红书";

  let handleClick=()=>{
    if(item.url){
      window.open(item.url,"_blank");
    }else{
      onPick(clean||item.title);
    }
  };

  return(0,n.jsxs)("div",{
    className:"card group cursor-pointer hover:scale-[1.02] hover:shadow-lg transition-all duration-200 overflow-hidden flex flex-col bg-chip/40 border border-line/60 hover:border-accent/40 select-none",
    onClick:handleClick,
    title:"点击直接跳转网页播放页: "+item.title,
    children:[
      (0,n.jsxs)("div",{className:(0,h.cn)("relative w-full overflow-hidden bg-chip",aspectCls),children:[
        item.cover&&!imgErr?(0,n.jsx)(u.p,{
          url:item.cover,
          mode:imageProxyMode,
          customProxy:customImageProxy,
          alt:item.title,
          className:"w-full h-full object-cover group-hover:scale-105 transition-transform duration-300",
          onExhausted:()=>setImgErr(!0)
        }):(0,n.jsxs)("div",{
          className:(0,h.cn)("w-full h-full flex flex-col items-center justify-center p-3 text-center transition-colors",
            isBili&&"bg-gradient-to-br from-pink-500/20 via-sky-500/20 to-purple-500/20",
            item.platform==="douyin"&&"bg-gradient-to-br from-slate-900 via-zinc-900 to-cyan-950",
            item.platform==="xiaohongshu"&&"bg-gradient-to-br from-red-600/20 via-rose-600/20 to-amber-500/10"
          ),
          children:[
            (0,n.jsx)("span",{className:"text-2xl mb-1",children:isBili?"📺":item.platform==="douyin"?"🎵":"📕"}),
            (0,n.jsx)("span",{className:"text-xs font-medium text-muted line-clamp-2 px-1",children:item.title})
          ]
        }),
        (0,n.jsx)("span",{className:(0,h.cn)("absolute top-1.5 left-1.5 tag text-[10px] font-semibold backdrop-blur-md shadow-sm",platBadgeCls),children:platText}),
        item.metric&&(0,n.jsx)("span",{className:"absolute top-1.5 right-1.5 tag text-[10px] font-medium backdrop-blur-md bg-black/75 text-amber-300 shadow-sm",children:item.metric}),
        item.tag&&(0,n.jsx)("span",{className:"absolute bottom-1.5 left-1.5 tag text-[10px] backdrop-blur-md bg-black/60 text-white/90 line-clamp-1 max-w-[80%]",children:item.tag})
      ]}),
      (0,n.jsxs)("div",{className:"p-2.5 flex flex-col flex-1 justify-between min-w-0",children:[
        (0,n.jsx)("h3",{className:(0,h.cn)("font-semibold text-content line-clamp-2 group-hover:text-accent transition-colors leading-snug mb-2",isBili?"text-sm":"text-xs"),title:item.title,children:item.title}),
        (0,n.jsxs)("div",{className:"flex items-center justify-between text-[11px] pt-1.5 border-t border-line/40 text-faint",children:[
          (0,n.jsx)("span",{className:"truncate max-w-[65%]",children:item.author||(isBili?"B站视频":item.platform==="douyin"?"抖音视频":"小红书笔记")}),
          (0,n.jsxs)("div",{className:"flex items-center gap-1 shrink-0",children:[
            (0,n.jsxs)("span",{className:"text-[10px] px-2 py-0.5 rounded-full bg-accent/15 text-accent font-medium group-hover:bg-accent group-hover:text-on-accent transition-colors flex items-center gap-1",children:[
              (0,n.jsx)("span",{children:"▶"}),
              isBili?"播放视频":item.platform==="douyin"?"热门视频":"热门笔记"
            ]}),
            (0,n.jsx)("span",{className:"text-xs text-faint group-hover:text-accent transition-colors",children:"↗"})
          ]})
        ]})
      ]})
    ]
  });
}
function VodViralWaterfallCard(props){
  let{item,onPick}=props,
  imageProxyMode=(0,x.CU)(e=>e.imageProxyMode),
  customImageProxy=(0,x.CU)(e=>e.customImageProxy),
  [imgErr,setImgErr]=(0,r.useState)(!1);

  let isDouyin=item.platform==="douyin";
  let aspectCls=isDouyin?"aspect-[9/14]":"aspect-[3/4]";

  return(0,n.jsxs)("div",{
    className:"wf-card card group cursor-pointer hover:scale-[1.02] hover:shadow-xl transition-all duration-200 overflow-hidden flex flex-col bg-chip/40 border border-line/70 hover:border-accent/50 select-none mb-3.5",
    children:[
      (0,n.jsxs)("div",{
        className:(0,h.cn)("relative w-full overflow-hidden bg-chip",aspectCls),
        onClick:()=>window.open(item.url,"_blank"),
        children:[
          item.cover&&!imgErr?(0,n.jsx)(u.p,{
            url:item.cover,
            mode:imageProxyMode,
            customProxy:customImageProxy,
            alt:item.title,
            className:"w-full h-full object-cover group-hover:scale-105 transition-transform duration-300",
            onExhausted:()=>setImgErr(!0)
          }):(0,n.jsxs)("div",{
            className:"w-full h-full flex flex-col items-center justify-center p-3 bg-gradient-to-br from-rose-500/20 via-pink-500/10 to-amber-500/10",
            children:[
              (0,n.jsx)("span",{className:"text-3xl mb-1",children:isDouyin?"🎵":"📕"}),
              (0,n.jsx)("span",{className:"text-xs text-muted text-center line-clamp-2 px-2",children:item.title})
            ]
          }),
          (0,n.jsx)("span",{
            className:(0,h.cn)("absolute top-2 left-2 tag text-[10px] font-semibold backdrop-blur-md shadow-sm",
              isDouyin?"bg-black/90 text-cyan-300 ring-1 ring-cyan-400/40":"bg-rose-600/90 text-white"
            ),
            children:isDouyin?"🎵 抖音视频":"📕 小红书笔记"
          }),
          item.duration&&(0,n.jsxs)("span",{
            className:"absolute top-2 right-2 tag text-[10px] backdrop-blur-md bg-black/80 text-white/90 font-mono shadow-sm",
            children:["⏱ ",item.duration]
          }),
          item.typeBadge&&(0,n.jsx)("span",{
            className:"absolute top-2 right-2 tag text-[10px] backdrop-blur-md bg-black/80 text-white/90 shadow-sm",
            children:item.typeBadge
          }),
          (0,n.jsxs)("div",{
            className:"absolute bottom-2 left-2 right-2 flex items-center justify-between text-[11px] text-white/95 backdrop-blur-md bg-black/65 px-2.5 py-1 rounded-md shadow-sm font-semibold",
            children:[
              (0,n.jsxs)("span",{className:"flex items-center gap-1 text-rose-300",children:[(0,n.jsx)("span",{children:"❤️"})," ",item.likes||item.metric]}),
              item.comments&&(0,n.jsxs)("span",{className:"flex items-center gap-1 text-sky-200",children:[(0,n.jsx)("span",{children:"💬"})," ",item.comments]}),
              item.collects&&(0,n.jsxs)("span",{className:"flex items-center gap-1 text-amber-200",children:[(0,n.jsx)("span",{children:"⭐"})," ",item.collects]})
            ]
          })
        ]
      }),
      (0,n.jsxs)("div",{
        className:"p-3 flex flex-col flex-1 justify-between gap-2.5",
        children:[
          (0,n.jsx)("h3",{
            className:"font-semibold text-xs sm:text-sm text-content line-clamp-2 group-hover:text-accent transition-colors leading-snug cursor-pointer",
            onClick:()=>window.open(item.url,"_blank"),
            title:item.title,
            children:item.title
          }),
          (0,n.jsxs)("div",{
            className:"flex items-center justify-between text-xs pt-2 border-t border-line/40 text-faint",
            children:[
              (0,n.jsxs)("span",{
                className:"truncate max-w-[55%] flex items-center gap-0.5 font-medium text-muted",
                children:[
                  (0,n.jsx)("span",{className:"text-accent text-[11px]",children:"@"}),
                  item.author||(isDouyin?"抖音创作者":"小红书博主")
                ]
              }),
              (0,n.jsxs)("div",{
                className:"flex items-center gap-1 shrink-0",
                children:[
                  (0,n.jsxs)("button",{
                    type:"button",
                    className:"text-[10px] px-2 py-0.5 rounded-full bg-accent text-on-accent font-medium hover:opacity-90 transition-opacity flex items-center gap-1",
                    onClick:()=>window.open(item.url,"_blank"),
                    children:[
                      (0,n.jsx)("span",{children:"▶"}),
                      isDouyin?"看单品":"读单篇"
                    ]
                  }),
                  (0,n.jsx)("button",{
                    type:"button",
                    className:"text-[10px] px-1.5 py-0.5 rounded-full bg-chip hover:bg-hover text-muted hover:text-content border border-line transition-colors",
                    onClick:()=>onPick(cleanTrendTitle(item.title),"non_adult"),
                    title:"在常规影视源中嗅探",
                    children:"🔍"
                  })
                ]
              })
            ]
          })
        ]
      })
    ]
  });
}
function VodViralRowItem(props){
  let{item,idx,onPick,platform}=props;
  let isDouyin=platform==="douyin";
  let rank=idx+1;
  let isTop3=rank<=3;
  let rankBadgeCls=rank===1?"bg-amber-500/20 text-amber-500 border-amber-500/40 font-bold":
                   rank===2?"bg-slate-300/20 text-slate-300 border-slate-300/40 font-bold":
                   rank===3?"bg-amber-700/20 text-amber-600 border-amber-700/40 font-bold":
                   "bg-chip text-muted border-line/60 font-medium";
  let rankText=rank===1?"🥇 01":rank===2?"🥈 02":rank===3?"🥉 03":("No."+(rank<10?"0"+rank:rank));

  return(0,n.jsxs)("div",{
    className:"card p-2.5 sm:p-3 flex items-center justify-between gap-2.5 bg-chip/40 hover:bg-chip hover:border-accent/50 border border-line/60 rounded-xl transition-all select-none group",
    children:[
      (0,n.jsxs)("div",{
        className:"flex items-center gap-2.5 min-w-0 flex-1",
        children:[
          (0,n.jsx)("span",{
            className:(0,h.cn)("px-2 py-1 rounded-md text-xs border shrink-0 font-mono tracking-tight",rankBadgeCls),
            children:rankText
          }),
          (0,n.jsxs)("div",{
            className:"min-w-0 flex-1",
            children:[
              (0,n.jsx)("p",{
                className:"text-sm font-semibold text-content truncate group-hover:text-accent transition-colors cursor-pointer",
                onClick:()=>window.open(item.url,"_blank"),
                title:"点击打开网页："+item.title,
                children:item.title
              }),
              (0,n.jsxs)("div",{
                className:"flex items-center gap-2 mt-0.5",
                children:[
                  item.tag&&(0,n.jsx)("span",{className:"tag text-[10px] bg-chip border border-line/40 text-muted",children:item.tag}),
                  item.author&&(0,n.jsx)("span",{className:"text-[11px] text-faint truncate max-w-[120px]",children:item.author})
                ]
              })
            ]
          })
        ]
      }),
      (0,n.jsxs)("div",{
        className:"flex items-center gap-2 shrink-0",
        children:[
          item.metric&&(0,n.jsx)("span",{
            className:(0,h.cn)("px-2 py-1 rounded-lg text-xs font-semibold backdrop-blur-sm",
              isTop3?"bg-amber-500/15 text-amber-500 dark:text-amber-400":"bg-chip text-muted"
            ),
            children:item.metric
          }),
          (0,n.jsxs)("button",{
            type:"button",
            className:"px-2.5 py-1 rounded-lg bg-accent text-on-accent text-xs font-medium hover:opacity-90 transition-opacity flex items-center gap-1",
            onClick:()=>window.open(item.url,"_blank"),
            title:isDouyin?"打开抖音播放视频":"打开小红书浏览笔记",
            children:[
              (0,n.jsx)("span",{children:"▶"}),
              isDouyin?"直达视频":"查看笔记"
            ]
          }),
          (0,n.jsx)("button",{
            type:"button",
            className:"px-2 py-1 rounded-lg bg-chip hover:bg-hover text-muted hover:text-content text-xs border border-line transition-colors",
            onClick:()=>onPick(item.title,"non_adult"),
            title:"在常规影视源中嗅探搜索",
            children:"🔍 嗅探"
          })
        ]
      })
    ]
  });
}
function getXhsTopicCover(title,dim,idx){
  let t=(title||"").toLowerCase();
  let TRAVEL_COVERS=[
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=600&auto=format&fit=crop&q=80"
  ];
  let FOOD_COVERS=[
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&auto=format&fit=crop&q=80"
  ];
  let FASHION_COVERS=[
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&auto=format&fit=crop&q=80"
  ];
  let MOVIE_COVERS=[
    "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=600&auto=format&fit=crop&q=80"
  ];
  let LIFE_COVERS=[
    "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&auto=format&fit=crop&q=80"
  ];
  let pool=LIFE_COVERS;
  if(/旅|游|山|海|景|飞|拍|出片|自然|步|露营/.test(t)||dim==="rising"){
    pool=TRAVEL_COVERS;
  }else if(/食|饭|味|厨|吃|茶|咖|甜|肉|烘|点心/.test(t)){
    pool=FOOD_COVERS;
  }else if(/穿|美|妆|搭|裙|鞋|包|肤|发|饰|ootd/.test(t)||dim==="fashion"){
    pool=FASHION_COVERS;
  }else if(/影|剧|片|演|动|画|综|歌|乐/.test(t)||dim==="movie"){
    pool=MOVIE_COVERS;
  }
  let hash=0;
  for(let i=0;i<t.length;i++)hash=((hash<<5)-hash+t.charCodeAt(i))|0;
  return pool[Math.abs(hash+idx)%pool.length];
}
function VodViralTrends(props){
  let{onPick}=props,
  [plat,setPlat]=(0,r.useState)("bilibili"),
  [dim,setDim]=(0,r.useState)("hot"),
  [page,setPage]=(0,r.useState)(0),
  [shuffleSeed,setShuffleSeed]=(0,r.useState)(0);

  let curDims=VIRAL_DIMS[plat]||VIRAL_DIMS.bilibili;

  let onPlatChange=newPlat=>{
    setPlat(newPlat);
    setDim(newPlat==="bilibili"?"hot":"works");
    setPage(0);
    setShuffleSeed(0);
  };

  let onDimChange=newDim=>{
    setDim(newDim);
    setPage(0);
    setShuffleSeed(0);
  };

  let onRefresh=()=>{
    setPage(p=>p+1);
    setShuffleSeed(s=>s+1);
  };

  let queryResult=(0,l.I)({
    queryKey:["viral-trends",plat,dim,page],
    queryFn:async({signal:sig})=>{
      let ctrl=new AbortController();
      let tid=setTimeout(()=>ctrl.abort(),8000);
      if(sig)sig.addEventListener("abort",()=>ctrl.abort());
      try{
        if(plat==="bilibili"){
          if(dim==="hot"){
            let pn=(page%10)+1;
            let res=await fetch("/api/proxy?url="+encodeURIComponent("https://api.bilibili.com/x/web-interface/popular?ps=24&pn="+pn),{signal:ctrl.signal});
            clearTimeout(tid);
            let j=await res.json();
            let list=j.data?.list||[];
            return list.map(item=>({
              id:"bili_"+item.aid,
              title:item.title,
              cover:(item.pic||"").replace(/^http:/,"https:"),
              metric:"🔥 "+formatViralStat(item.stat?.view),
              tag:item.tname||"热门视频",
              author:item.owner?.name||"B站UP主",
              url:"https://www.bilibili.com/video/"+(item.bvid||""),
              platform:"bilibili"
            }));
          }
          if(dim==="rising"){
            let res=await fetch("/api/proxy?url="+encodeURIComponent("https://api.bilibili.com/x/web-interface/ranking/v2?rid=0&type=all"),{signal:ctrl.signal});
            clearTimeout(tid);
            let j=await res.json();
            let list=j.data?.list||[];
            let start=(page*24)%Math.max(1,list.length);
            return list.slice(start,start+24).map((item,idx)=>({
              id:"bili_rank_"+item.aid,
              title:item.title,
              cover:(item.pic||"").replace(/^http:/,"https:"),
              metric:"🚀 Top "+(start+idx+1),
              tag:item.tname||"全站飙升",
              author:item.owner?.name||"B站UP主",
              url:"https://www.bilibili.com/video/"+(item.bvid||""),
              platform:"bilibili"
            }));
          }
          if(dim==="movie"||dim==="game"||dim==="food"||dim==="commercial"){
            let rid=dim==="movie"?181:dim==="game"?4:dim==="food"?211:36;
            let res=await fetch("/api/proxy?url="+encodeURIComponent("https://api.bilibili.com/x/web-interface/ranking/v2?rid="+rid+"&type=all"),{signal:ctrl.signal});
            clearTimeout(tid);
            let j=await res.json();
            let list=j.data?.list||[];
            let start=(page*24)%Math.max(1,list.length);
            return list.slice(start,start+24).map((item,idx)=>({
              id:"bili_"+rid+"_"+item.aid,
              title:item.title,
              cover:(item.pic||"").replace(/^http:/,"https:"),
              metric:dim==="commercial"?"💰 高报价商单":("★ "+formatViralStat(item.stat?.view)),
              tag:item.tname||(dim==="movie"?"影视解说":dim==="game"?"游戏高能":dim==="food"?"美食搞笑":"科技数码"),
              author:item.owner?.name||"B站UP主",
              url:"https://www.bilibili.com/video/"+(item.bvid||""),
              platform:"bilibili"
            }));
          }
          if(dim==="precious"){
            let res=await fetch("/api/proxy?url="+encodeURIComponent("https://api.bilibili.com/x/web-interface/popular/precious"),{signal:ctrl.signal});
            clearTimeout(tid);
            let j=await res.json();
            let list=j.data?.list||[];
            let start=(page*24)%Math.max(1,list.length);
            return list.slice(start,start+24).map(item=>({
              id:"bili_prec_"+item.aid,
              title:item.title,
              cover:(item.pic||"").replace(/^http:/,"https:"),
              metric:"👑 入站必刷",
              tag:item.tname||"口碑神作",
              author:item.owner?.name||"B站UP主",
              url:"https://www.bilibili.com/video/"+(item.bvid||""),
              platform:"bilibili"
            }));
          }
          if(dim==="event"){
            let res=await fetch("/api/proxy?url="+encodeURIComponent("https://api.bilibili.com/x/web-interface/search/square?limit=30"),{signal:ctrl.signal});
            clearTimeout(tid);
            let j=await res.json();
            let list=j.data?.trending?.list||[];
            return list.map((item,idx)=>({
              id:"bili_hot_"+idx,
              title:item.show_name||item.keyword,
              cover:item.icon||"",
              metric:"⚡ 热搜 No."+(idx+1),
              tag:"B站热点事件",
              author:"实时爆点",
              url:"https://search.bilibili.com/all?keyword="+encodeURIComponent(item.keyword||item.show_name),
              platform:"bilibili"
            }));
          }
        }

        if(plat==="douyin"){
          let res=await fetch("/api/proxy?url="+encodeURIComponent("https://aweme.snssdk.com/aweme/v1/hot/search/list/"),{signal:ctrl.signal});
          clearTimeout(tid);
          let j=await res.json();
          let d=j.data||j;
          let rawList=d.word_list||[];

          if(dim==="works"){
            let start=(page*8)%DOUYIN_VIRAL_WORKS.length;
            let paged=DOUYIN_VIRAL_WORKS.slice(start,start+8);
            if(paged.length<8){
              paged=paged.concat(DOUYIN_VIRAL_WORKS.slice(0,8-paged.length));
            }
            return paged.map((item,idx)=>({
              ...item,
              id:"douyin_work_"+page+"_"+idx+"_"+item.awemeId,
              metric:"🔥 "+item.likes,
              url:"https://www.douyin.com/video/"+item.awemeId,
              platform:"douyin",
              isWork:true
            }));
          }

          let filtered=rawList;
          if(dim==="movie"){
            filtered=rawList.filter(x=>[2002,2006,2012].includes(x.sentence_tag)||/影|剧|电影|短剧|演员|修罗场|杀青|大片|追剧/.test(x.word));
          }else if(dim==="life"){
            filtered=rawList.filter(x=>[16000,1001,1002,9000].includes(x.sentence_tag)||/穿搭|美妆|生活|美食|回忆|挑战|萌宠|拍照/.test(x.word));
          }else if(dim==="commercial"){
            filtered=rawList.filter(x=>[11000,6000,7000,20002].includes(x.sentence_tag)||/技术|汽车|数码|好物|高性价比|逆回购|外卖|iPhone/.test(x.word));
          }else if(dim==="event"){
            filtered=rawList.filter(x=>[3001,3002,4003].includes(x.sentence_tag)||x.label===3||x.label===16);
          }else if(dim==="rising"){
            filtered=[...rawList].reverse();
          }

          if(filtered.length<8){
            let existing=new Set(filtered.map(x=>x.word));
            for(let item of rawList){
              if(!existing.has(item.word)){
                filtered.push(item);
                if(filtered.length>=24)break;
              }
            }
          }

          let start=(page*24)%Math.max(1,filtered.length);
          let paged=filtered.slice(start,start+24);
          if(paged.length===0)paged=filtered.slice(0,24);

          return paged.map((item,idx)=>({
            id:"douyin_"+(item.group_id||item.sentence_id||idx),
            title:item.word,
            metric:item.label===16?"💥 全网爆款":dim==="rising"?"🚀 飙升 No."+(start+idx+1):dim==="commercial"?"💰 星图高报价":"🔥 "+formatViralStat(item.hot_value),
            tag:dim==="movie"?"影视解说":dim==="life"?"潮流生活":dim==="commercial"?"星图商单":dim==="event"?"全网大事件":"综合热搜",
            author:"抖音热点话题",
            url:"https://www.douyin.com/search/"+encodeURIComponent(item.word)+"?type=video",
            platform:"douyin",
            isWork:false
          }));
        }

        if(plat==="xiaohongshu"){
          let res=await fetch("/api/proxy?url="+encodeURIComponent("https://uapis.cn/api/v1/misc/hotboard?type=xiaohongshu"),{signal:ctrl.signal});
          clearTimeout(tid);
          let j=await res.json();
          let rawList=j.list||[];

          if(dim==="works"){
            let start=(page*10)%XHS_VIRAL_WORKS.length;
            let paged=XHS_VIRAL_WORKS.slice(start,start+10);
            if(paged.length<10){
              paged=paged.concat(XHS_VIRAL_WORKS.slice(0,10-paged.length));
            }
            return paged.map((item,idx)=>({
              ...item,
              id:"xhs_work_"+page+"_"+idx+"_"+item.noteId,
              metric:"🔥 "+item.likes,
              url:"https://www.xiaohongshu.com/explore/"+item.noteId,
              platform:"xiaohongshu",
              isWork:true
            }));
          }

          let filtered=rawList;
          if(dim==="movie"){
            filtered=rawList.filter(x=>/影|剧|片|动漫|古诗|追剧|解说|电影|名场面/.test(x.title));
          }else if(dim==="fashion"){
            filtered=rawList.filter(x=>/妆|美|搭|拍|食|宠|旅|景|穿|打卡|出片/.test(x.title));
          }else if(dim==="commercial"){
            filtered=rawList.filter(x=>/好物|推荐|测评|教程|神仙|出片|天菜|清单|买|姿势|速来/.test(x.title));
          }else if(dim==="rising"){
            filtered=rawList.filter(x=>x.extra?.type==="热"||x.extra?.type==="新");
          }

          if(filtered.length<8){
            let existing=new Set(filtered.map(x=>x.title));
            for(let item of rawList){
              if(!existing.has(item.title)){
                filtered.push(item);
                if(filtered.length>=24)break;
              }
            }
          }

          let start=(page*24)%Math.max(1,filtered.length);
          let paged=filtered.slice(start,start+24);
          if(paged.length===0)paged=filtered.slice(0,24);

          return paged.map((item,idx)=>({
            id:"xhs_"+idx+"_"+(item.index||idx),
            title:item.title,
            metric:dim==="commercial"?"💰 蒲公英商单":dim==="rising"?"🚀 飙升新热":"🔥 "+(item.hot_value||"热搜"),
            tag:dim==="movie"?"影评剧单":dim==="fashion"?"时尚生活":dim==="commercial"?"商业好物":dim==="event"?"焦点热议":"小红书热搜",
            author:"小红书热搜",
            url:item.url||("https://www.xiaohongshu.com/search_result?keyword="+encodeURIComponent(item.title)),
            platform:"xiaohongshu",
            isWork:false
          }));
        }

        return[];
      }catch(err){
        clearTimeout(tid);
        throw err;
      }
    },
    retry:1,
    staleTime:6e4
  });

  let rawItems=queryResult.data||[];
  let items=(0,r.useMemo)(()=>{
    if(shuffleSeed>0&&rawItems.length>0){
      return[...rawItems].sort(()=>Math.sin(shuffleSeed+rawItems.length)-0.5);
    }
    return rawItems;
  },[rawItems,shuffleSeed]);

  return(0,n.jsxs)("div",{children:[
    (0,n.jsxs)("div",{className:"flex flex-col gap-2.5 mb-4",children:[
      (0,n.jsxs)("div",{className:"flex items-center justify-between gap-2 flex-wrap pb-1 border-b border-line/60",children:[
        (0,n.jsx)("div",{className:"flex items-center gap-1.5 shrink-0",children:VIRAL_PLATFORMS.map(p=>(0,n.jsx)("button",{
          key:p.id,
          onClick:()=>onPlatChange(p.id),
          className:(0,h.cn)("px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer",
            plat===p.id?"bg-accent text-on-accent shadow-sm":"bg-chip text-muted hover:text-content hover:bg-hover"
          ),
          children:p.label
        }))}),
        (0,n.jsxs)("div",{className:"flex items-center gap-2 shrink-0 ml-auto",children:[
          (0,n.jsxs)("span",{className:"text-xs text-faint hidden sm:inline",children:[
            "实时订阅 · 共 ",
            items.length,
            " 条爆款"
          ]}),
          (0,n.jsxs)("button",{
            className:(0,h.cn)("px-3 py-1 rounded-full text-xs font-medium transition-colors shrink-0 flex items-center gap-1 border border-line",
              queryResult.isFetching?"bg-chip text-faint cursor-not-allowed":"bg-chip text-accent hover:bg-hover hover:border-accent/40"
            ),
            onClick:onRefresh,
            disabled:queryResult.isFetching,
            title:"换一批爆款内容",
            children:[
              (0,n.jsx)("span",{className:(0,h.cn)("text-xs inline-block",queryResult.isFetching&&"animate-spin"),children:"🔄"}),
              "换一批"
            ]
          })
        ]})
      ]}),
      (0,n.jsx)("div",{className:"flex flex-wrap gap-1.5",children:curDims.map(dItem=>(0,n.jsx)(V,{
        key:dItem.id,
        active:dim===dItem.id,
        onClick:()=>onDimChange(dItem.id),
        children:dItem.label
      }))})
    ]}),
    (0,n.jsx)("style",{children:"\n.wf-douyin{column-count:2;column-gap:14px}\n@media(min-width:640px){.wf-douyin{column-count:3}}\n@media(min-width:1024px){.wf-douyin{column-count:4}}\n\n.wf-xhs{column-count:2;column-gap:12px}\n@media(min-width:640px){.wf-xhs{column-count:3}}\n@media(min-width:768px){.wf-xhs{column-count:4}}\n@media(min-width:1024px){.wf-xhs{column-count:5}}\n\n.wf-card{break-inside:avoid;display:inline-block;width:100%;margin-bottom:14px}\n"}),
    queryResult.isError?(0,n.jsxs)("div",{className:"text-center py-10",children:[
      (0,n.jsx)("p",{className:"text-sm text-faint mb-2",children:"爆款订阅数据加载异常，请检查网络或稍后重试"}),
      (0,n.jsx)("button",{className:"px-3 py-1 rounded bg-chip text-xs hover:bg-hover text-content transition-colors",onClick:()=>queryResult.refetch(),children:"点击重试"})
    ]}):
    queryResult.isLoading?(
      plat==="bilibili"?(0,n.jsx)("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",children:Array.from({length:9}).map((_,t)=>(0,n.jsxs)("div",{className:"card bg-chip/30 border border-line/40 overflow-hidden flex flex-col p-2 space-y-2",children:[(0,n.jsx)("div",{className:"w-full aspect-[16/10] rounded-md bg-chip animate-pulse"}),(0,n.jsx)("div",{className:"h-3.5 w-4/5 rounded bg-chip animate-pulse mt-1"}),(0,n.jsx)("div",{className:"h-2.5 w-1/2 rounded bg-chip animate-pulse"})]},t))}):
      dim==="works"?(0,n.jsx)("div",{className:plat==="xiaohongshu"?"wf-xhs":"wf-douyin",children:Array.from({length:plat==="xiaohongshu"?10:8}).map((_,t)=>(0,n.jsxs)("div",{className:"wf-card card bg-chip/30 border border-line/40 p-2 space-y-2 mb-3.5",children:[(0,n.jsx)("div",{className:(0,h.cn)("w-full rounded-md bg-chip animate-pulse",t%2===0?"aspect-[9/14]":"aspect-[3/4]")}),(0,n.jsx)("div",{className:"h-3.5 w-3/4 rounded bg-chip animate-pulse"}),(0,n.jsx)("div",{className:"h-2.5 w-1/2 rounded bg-chip animate-pulse"})]},t))}):
      (0,n.jsx)("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-2.5",children:Array.from({length:12}).map((_,t)=>(0,n.jsxs)("div",{className:"card p-3 h-14 flex items-center justify-between gap-3 bg-chip/30 border border-line/40 animate-pulse",children:[(0,n.jsx)("div",{className:"h-4 w-3/5 rounded bg-chip"}),(0,n.jsx)("div",{className:"h-4 w-1/4 rounded bg-chip"})]},t))})
    ):
    0===items.length?(0,n.jsx)("p",{className:"text-center text-sm text-faint py-10",children:"暂无爆款数据，请尝试换一批或切换维度"}):
    plat==="bilibili"?(0,n.jsx)("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",children:items.map(item=>(0,n.jsx)(VodViralCard,{key:item.id,item:item,onPick:onPick}))}):
    dim==="works"?(0,n.jsx)("div",{className:plat==="xiaohongshu"?"wf-xhs":"wf-douyin",children:items.map(item=>(0,n.jsx)(VodViralWaterfallCard,{key:item.id,item:item,onPick:onPick}))}):
    (0,n.jsx)("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-2.5",children:items.map((item,idx)=>(0,n.jsx)(VodViralRowItem,{key:item.id,item:item,idx:idx,onPick:onPick,platform:plat}))})
  ]});
}
function VodPlatform(e){
  let{onPick:a}=e,
  [id,setId]=(0,r.useState)("Netflix"),
  sentinelRef=(0,r.useRef)(null),
  curTag=PLATFORM_TAGS.find(x=>x.id===id)||PLATFORM_TAGS[0],
  queryResult=(0,c.t)({
    queryKey:["platform-hot-inf",id],
    initialPageParam:0,
    queryFn:async({pageParam,signal})=>{
      let tag=PLATFORM_TAGS.find(x=>x.id===id)||PLATFORM_TAGS[0];
      try{
        let res="hot"===tag.type
          ?await m.FH.hotList(tag.id,signal)
          :await m.FH.douban("movie",tag.query,pageParam,24,signal);
        return res&&Array.isArray(res.items)?res:{items:[]};
      }catch(err){
        console.warn("VodPlatform fetch error:",err);
        if(0===pageParam){
          try{
            let fb=await m.FH.douban("movie","热门",0,24,signal);
            return fb&&Array.isArray(fb.items)?fb:{items:[]};
          }catch(e){}
        }
        return{items:[]};
      }
    },
    getNextPageParam:(lastPage,allPages,lastParam)=>{
      let tag=PLATFORM_TAGS.find(x=>x.id===id)||PLATFORM_TAGS[0];
      if("hot"===tag.type)return void 0;
      let items=(lastPage&&lastPage.items)||[];
      if(0===items.length)return void 0;
      let seen=new Set(allPages.slice(0,-1).flatMap(p=>((p&&p.items)||[]).map(x=>x&&x.id).filter(Boolean)));
      return items.some(x=>x&&x.id&&!seen.has(x.id))?lastParam+24:void 0;
    },
    retry:1
  },u,void 0),
  items=(0,r.useMemo)(()=>{
    let pages=(queryResult.data&&queryResult.data.pages)||[];
    let seen=new Set();
    return pages.flatMap(p=>(p&&p.items)||[]).filter(x=>x&&x.id&&!seen.has(x.id)&&(seen.add(x.id),!0));
  },[queryResult.data]);

  useInfiniteSentinel(sentinelRef,queryResult,[id]);

  return(0,n.jsxs)("div",{children:[
    (0,n.jsx)("div",{className:"flex flex-wrap gap-1.5 mb-4",children:PLATFORM_TAGS.map(tag=>(0,n.jsx)(V,{active:id===tag.id,onClick:()=>setId(tag.id),children:tag.label},tag.id))}),
    queryResult.isError&&0===items.length?(0,n.jsx)("p",{className:"text-center text-sm text-faint py-8",children:"该平台推荐内容暂时无响应，请稍后刷新重试"}):
    queryResult.isLoading?(0,n.jsx)(O,{}):
    0===items.length?(0,n.jsx)("p",{className:"text-center text-sm text-faint py-8",children:"该平台暂无推荐内容"}):
    (0,n.jsxs)(n.Fragment,{children:[
      (0,n.jsx)("div",{className:"grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2.5",children:items.map(item=>(0,n.jsx)(I,{item:item,onClick:()=>a(item.title,"non_adult")},item.id))}),
      (0,n.jsx)(InfiniteFooter,{sentinelRef:sentinelRef,query:queryResult,count:items.length})
    ]})
  ]});
}
function VodAdult(e){
  let{onPick:a}=e,
  [label,setLabel]=(0,r.useState)(ADULT_TAGS[0].label),
  sentinelRef=(0,r.useRef)(null),
  curTag=ADULT_TAGS.find(x=>x.label===label)||ADULT_TAGS[0],
  queryResult=(0,c.t)({
    queryKey:["adult-vod-inf",label],
    initialPageParam:1,
    queryFn:async({pageParam,signal})=>{
      let ctrl=new AbortController();
      let tid=setTimeout(()=>ctrl.abort(),6000);
      if(signal)signal.addEventListener("abort",()=>ctrl.abort());
      try{
        if(curTag.type==="huangguo"){
          let fetchUrl=curTag.url+(curTag.url.includes("?")?"&page=":"?page=")+pageParam;
          let res=await fetch("/api/proxy?url="+encodeURIComponent(fetchUrl),{signal:ctrl.signal});
          clearTimeout(tid);
          if(!res.ok)throw new Error("获取失败 ("+res.status+")");
          let json=await res.json();
          let list=(json.data&&json.data.items)||[];
          return{
            pagecount:0,
            items:list.map(item=>({
              id:String(item.id||item.video_id),
              title:item.title,
              cover:item.cover,
              rating:item.score?String(item.score):(item.episode_count?"共"+item.episode_count+"集":""),
              isHuangguo:true
            }))
          };
        }
        let fetchUrl=curTag.url+(curTag.url.includes("?")?"&pg=":"?pg=")+pageParam;
        let res=await fetch("/api/proxy?url="+encodeURIComponent(fetchUrl),{signal:ctrl.signal});
        clearTimeout(tid);
        if(!res.ok)throw new Error("获取失败 ("+res.status+")");
        let json=await res.json();
        let list=json.list||[];
        return{
          pagecount:Number(json.pagecount)||0,
          items:list.map(item=>({
            id:String(item.vod_id),
            title:item.vod_name,
            cover:item.vod_pic,
            rating:item.vod_remarks||"",
            isHuangguo:false
          }))
        };
      }catch(err){
        clearTimeout(tid);
        throw err;
      }
    },
    getNextPageParam:(lastPage,allPages,lastParam)=>{
      let items=lastPage.items||[];
      if(0===items.length)return void 0;
      if(lastPage.pagecount>0&&lastParam>=lastPage.pagecount)return void 0;
      let seen=new Set(allPages.slice(0,-1).flatMap(p=>(p.items||[]).map(x=>x.id)));
      return items.some(x=>!seen.has(x.id))?lastParam+1:void 0;
    },
    retry:1
  },u,void 0),
  items=(0,r.useMemo)(()=>{
    let pages=(queryResult.data&&queryResult.data.pages)||[];
    let seen=new Set();
    return pages.flatMap(p=>p.items||[]).filter(x=>!seen.has(x.id)&&(seen.add(x.id),!0));
  },[queryResult.data]);

  useInfiniteSentinel(sentinelRef,queryResult,[label]);

  let onItemClick=item=>{
    if(curTag.type==="huangguo"||item.isHuangguo){
      window.open("https://huangguoai.com/video/"+item.id+"/","_blank");
      return;
    }
    let clean=item.title.replace(/^【[^】]+】|^\[[^\]]+\]/g,"").trim();
    if(clean.length>20)clean=clean.slice(0,20).trim();
    a(clean||item.title,curTag.srcKey||"adult");
  };

  return(0,n.jsxs)("div",{children:[
    (0,n.jsx)("div",{className:"flex flex-wrap gap-1.5 mb-4",children:ADULT_TAGS.map(tag=>(0,n.jsx)(V,{active:label===tag.label,onClick:()=>setLabel(tag.label),children:tag.label},tag.label))}),
    queryResult.isError&&0===items.length?(0,n.jsxs)("div",{className:"text-center py-8",children:[
      (0,n.jsx)("p",{className:"text-sm text-faint mb-2",children:"该分类内容加载失败，请检查网络或稍后重试"}),
      (0,n.jsx)("button",{className:"px-3 py-1 rounded bg-chip text-xs hover:bg-hover text-content transition-colors",onClick:()=>queryResult.refetch(),children:"点击重试"})
    ]}):
    queryResult.isLoading?(0,n.jsx)(O,{}):
    0===items.length?(0,n.jsx)("p",{className:"text-center text-sm text-faint py-8",children:"该分类暂无内容"}):
    (0,n.jsxs)(n.Fragment,{children:[
      (0,n.jsx)("div",{className:"grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2.5",children:items.map(item=>(0,n.jsx)(I,{item:item,onClick:()=>onItemClick(item)},item.id))}),
      (0,n.jsx)(InfiniteFooter,{sentinelRef:sentinelRef,query:queryResult,count:items.length})
    ]})
  ]});
}
function _(e){let{onPick:t}=e,[s,a]=(0,r.useState)("all"),i=(0,l.I)({queryKey:["bangumi-calendar"],queryFn:e=>{let{signal:t}=e;return m.FH.bangumiCalendar(t)}}),c=[];if(i.data){var o,d;c="all"===s?i.data.days.flatMap(e=>e.items):null!=(d=null==(o=i.data.days.find(e=>e.weekday===s))?void 0:o.items)?d:[]}return(0,n.jsxs)("section",{"aria-label":"新番放送推荐",children:[(0,n.jsxs)("div",{className:"flex flex-wrap gap-1.5 mb-4",children:[(0,n.jsx)(V,{active:"all"===s,onClick:()=>a("all"),children:"全部"}),S.map((e,t)=>(0,n.jsx)(V,{active:s===t+1,onClick:()=>a(t+1),children:e},e))]}),i.isError?(0,n.jsx)("p",{className:"text-center text-sm text-faint py-8",children:"推荐内容加载失败，可稍后重试或在设置中关闭"}):i.isLoading?(0,n.jsx)(O,{}):(0,n.jsx)("div",{className:"grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2.5",children:c.map(e=>(0,n.jsx)(I,{item:e,onClick:()=>t(e.title)},e.id))})]})}let K=[{id:"douban_movie_weekly",label:"电影周榜"},{id:"douban_tv_chinese",label:"国产剧周榜"},{id:"douban_tv_global",label:"海外剧周榜"},{id:"douban_show_chinese",label:"国内综艺"},{id:"douban_show_global",label:"海外综艺"},{id:"baidu_teleplay",label:"百度热播剧"}];function F(e){var t,s;let{onPick:a}=e,[i,c]=(0,r.useState)(K[0].id),o=(0,l.I)({queryKey:["hot-list",i],queryFn:e=>{let{signal:t}=e;return m.FH.hotList(i,t)}}),d=null!=(s=null==(t=o.data)?void 0:t.items)?s:[];return(0,n.jsxs)("section",{"aria-label":"影视榜单推荐",children:[(0,n.jsx)("div",{className:"flex flex-wrap gap-1.5 mb-4",children:K.map(e=>(0,n.jsx)(V,{active:i===e.id,onClick:()=>c(e.id),children:e.label},e.id))}),o.isError?(0,n.jsx)("p",{className:"text-center text-sm text-faint py-8",children:"推荐内容加载失败，可稍后重试或在设置中关闭"}):o.isLoading?(0,n.jsx)(O,{}):(0,n.jsx)("div",{className:"grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2.5",children:d.map(e=>(0,n.jsx)(I,{item:e,onClick:()=>a(e.title)},e.id))})]})}function O(){return(0,n.jsx)("div",{className:"grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2.5",children:Array.from({length:16}).map((e,t)=>(0,n.jsxs)("div",{children:[(0,n.jsx)("div",{className:"aspect-[2/3] rounded-lg bg-chip animate-pulse"}),(0,n.jsx)("div",{className:"h-3 mt-2 rounded bg-chip animate-pulse"})]},t))})}function V(e){let{active:t,onClick:s,children:r}=e;return(0,n.jsx)("button",{className:(0,h.cn)("px-2.5 py-1 rounded-full text-xs transition-colors",t?"bg-accent text-on-accent":"bg-chip text-muted hover:text-content hover:bg-hover"),onClick:s,children:r})}function U(e){let{active:t,onClick:s,children:r}=e;return(0,n.jsx)("button",{className:(0,h.cn)("px-3.5 py-1.5 rounded-md text-sm transition-colors",t?"bg-accent text-on-accent":"text-muted hover:text-content"),onClick:s,"aria-pressed":t,children:r})}var D=s(1494),A=s(7138),z=s(8558),T=s(6487),H=s(711),q=s(2246);function NasDlModal(e){
  let{open:t,onClose:s}=e,
  [tasks,setTasks]=(0,r.useState)([]),
  [loading,setLoading]=(0,r.useState)(!1),
  {toast:c}=(0,D.d)(),
  loadTasks=(0,r.useCallback)(async()=>{
    try{
      let res=await fetch("/api/nas-dl/tasks");
      if(!res.ok)return;
      let d=await res.json();
      setTasks(d.tasks||[]);
    }catch(err){}
  },[]);

  (0,r.useEffect)(()=>{
    if(!t)return;
    setLoading(!0);
    loadTasks().finally(()=>setLoading(!1));
    let id=setInterval(loadTasks,3000);
    return()=>clearInterval(id);
  },[t,loadTasks]);

  let delTask=async(id)=>{
    try{
      let res=await fetch("/api/nas-dl/tasks/"+id,{method:"DELETE"});
      if(res.ok){
        c("已移除任务","info");
        loadTasks();
      }
    }catch(err){}
  };

  let fmtSize=b=>{
    if(!b||b<=0)return"";
    if(b>1073741824)return(b/1073741824).toFixed(2)+" GB";
    return(b/1048576).toFixed(1)+" MB";
  };

  let statusMap={
    queued:{label:"排队中",cls:"bg-chip text-muted"},
    downloading:{label:"后台下载中",cls:"bg-accent/20 text-accent animate-pulse"},
    completed:{label:"已离线保存",cls:"bg-emerald-500/20 text-emerald-500"},
    error:{label:"下载失败",cls:"bg-red-500/20 text-red-500"}
  };

  if(!t)return null;
  return(0,n.jsx)("div",{
    className:"fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 animate-fade-in",
    onClick:e=>{e.target===e.currentTarget&&s()},
    children:(0,n.jsxs)("div",{
      className:"bg-surface-raised rounded-xl w-full max-w-xl max-h-[82vh] flex flex-col shadow-2xl border border-line",
      role:"dialog",
      "aria-modal":"true",
      children:[
        (0,n.jsxs)("div",{className:"flex items-center justify-between px-5 py-3.5 border-b border-line",children:[
          (0,n.jsxs)("div",{children:[
            (0,n.jsx)("h3",{className:"text-base font-semibold text-content",children:"📥 NAS 后台离线下载队列"}),
            (0,n.jsx)("p",{className:"text-xs text-faint mt-0.5",children:"下载完成后自动保存至 Jellyfin 媒体库 (/volume2/SSD/Videos/LibreTV)"})
          ]}),
          (0,n.jsx)("button",{className:"p-1.5 rounded-md text-muted hover:text-content hover:bg-hover",onClick:s,children:"✕"})
        ]}),
        (0,n.jsx)("div",{className:"flex-1 overflow-y-auto p-4 space-y-2.5 scrollbar-thin",children:
          loading&&tasks.length===0?(0,n.jsx)("p",{className:"text-center text-sm text-faint py-8",children:"加载队列中..."}):
          tasks.length===0?(0,n.jsx)("p",{className:"text-center text-sm text-faint py-10",children:"暂无离线下载任务。在影片详情弹窗点击「📥 整部下载到 NAS」即可后台静默下载。"}):
          tasks.map(tk=>{
            let st=statusMap[tk.status]||statusMap.queued;
            return(0,n.jsxs)("div",{className:"card p-3 flex items-center justify-between gap-3",children:[
              (0,n.jsxs)("div",{className:"min-w-0 flex-1",children:[
                (0,n.jsxs)("div",{className:"flex items-center gap-2",children:[
                  (0,n.jsx)("span",{className:"text-sm font-medium text-content truncate",children:tk.vodName}),
                  (0,n.jsx)("span",{className:"tag bg-chip text-muted shrink-0",children:tk.episodeName})
                ]}),
                (0,n.jsxs)("div",{className:"flex items-center gap-2 mt-1 text-xs",children:[
                  (0,n.jsx)("span",{className:"tag "+st.cls,children:st.label}),
                  tk.fileSize>0&&(0,n.jsx)("span",{className:"text-faint",children:fmtSize(tk.fileSize)}),
                  tk.error&&(0,n.jsx)("span",{className:"text-red-400 truncate",title:tk.error,children:tk.error})
                ]})
              ]}),
              (0,n.jsx)("button",{type:"button",className:"px-2 py-1 rounded bg-chip hover:bg-hover text-xs text-muted hover:text-content shrink-0",onClick:()=>delTask(tk.id),children:"删除"})
            ]},tk.id);
          })
        })
      ]
    })
  });
}
function B(e){let{item:t,onClose:s}=e,l=(0,x.CU)(),i=(0,a.useRouter)(),{toast:c}=(0,D.d)(),[o,d]=(0,r.useState)(null),[u,f]=(0,r.useState)(!1),[p,v]=(0,r.useState)(""),[g,b]=(0,r.useState)(!1),[N,w]=(0,r.useState)(!1),[nasBusy,setNasBusy]=(0,r.useState)(!1),[nasOpen,setNasOpen]=(0,r.useState)(!1),k=(0,r.useRef)(null),C=(0,r.useRef)(null);if((0,H.r)(!!t,C),(0,r.useEffect)(()=>w(!1),[null==t?void 0:t.pic,l.imageProxyMode,l.customImageProxy]),(0,r.useEffect)(()=>{if(!t)return;let e=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=e}},[t]),(0,r.useEffect)(()=>{var e;if(!t){d(null),v("");return}let s=(0,x.ev)(l,t.sourceKey,{url:t.sourceUrl,name:t.sourceName});if(!s)return void v("点播源配置不存在（可能已被删除），请在设置中重新添加");f(!0),v(""),null==(e=k.current)||e.abort();let n=new AbortController;return k.current=n,m.FH.detail(t.vodId,s,n.signal).then(e=>d(e)).catch(e=>{e instanceof DOMException&&"AbortError"===e.name||v(e instanceof Error?e.message:"获取详情失败")}).finally(()=>f(!1)),()=>n.abort()},[t]),(0,r.useEffect)(()=>{if(!t)return;let e=e=>{"Escape"===e.key&&s()};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[t,s]),!t)return null;let P=o?g?[...o.episodes].reverse():o.episodes:[],I=null==o?void 0:o.videoInfo,M=async()=>{o&&(await (0,z.l)(o.episodes.join("\n"))?c("播放链接已复制","success"):c("复制失败，请检查浏览器权限","error"))},E=j(null==I?void 0:I.remarks),S=[(null==I?void 0:I.typeName)&&["类型",I.typeName],(null==I?void 0:I.year)&&["年份",I.year],(null==I?void 0:I.area)&&["地区",I.area],(null==I?void 0:I.director)&&["导演",I.director],(null==I?void 0:I.actor)&&["主演",I.actor],E&&["备注",E]].filter(Boolean);return(0,n.jsx)("div",{className:"fixed inset-0 z-[60] flex items-end sm:items-start justify-center sm:overflow-y-auto bg-black/80 sm:py-10 px-0 sm:px-4 animate-fade-in",onClick:e=>{e.target===e.currentTarget&&s()},children:(0,n.jsxs)("div",{ref:C,tabIndex:-1,className:"bg-surface-raised rounded-t-2xl sm:rounded-xl w-full max-w-3xl shadow-2xl animate-slide-up outline-none max-h-[92dvh] sm:max-h-none flex flex-col",role:"dialog","aria-modal":"true","aria-label":"".concat(t.name," 详情"),children:[(0,n.jsxs)("div",{className:"flex items-start justify-between gap-4 p-5 pb-3 border-b border-line shrink-0",children:[(0,n.jsxs)("div",{className:"min-w-0",children:[(0,n.jsx)("h2",{className:"text-lg font-semibold text-content break-words",children:t.name}),(0,n.jsx)("span",{className:"text-sm text-faint",children:t.sourceName})]}),(0,n.jsx)("button",{className:"p-1.5 rounded-md text-muted hover:text-content hover:bg-hover shrink-0",onClick:s,"aria-label":"关闭",children:(0,n.jsx)("svg",{className:"w-5 h-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:(0,n.jsx)("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]}),(0,n.jsxs)("div",{className:"p-5 pt-4 pb-[calc(1.25rem_+_env(safe-area-inset-bottom))] sm:pb-5 flex-1 min-h-0 overflow-y-auto overscroll-contain scrollbar-thin",children:[u&&(0,n.jsx)(T.Gu,{label:"正在获取剧集信息..."}),!u&&p&&(0,n.jsx)(T.W5,{message:p||"获取失败"}),!u&&!p&&o&&(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)("div",{className:"flex gap-4 mb-4",children:[(null==t?void 0:t.pic)&&!N&&(0,n.jsx)(y.p,{url:t.pic,mode:l.imageProxyMode,customProxy:l.customImageProxy,alt:t.name,className:"w-20 sm:w-32 aspect-[2/3] object-cover rounded-lg bg-chip shrink-0 self-start",loading:"eager",onExhausted:()=>w(!0)}),(0,n.jsxs)("div",{className:"min-w-0 space-y-3",children:[S.length>0&&(0,n.jsx)("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm",children:S.map(e=>{let[t,s]=e;return(0,n.jsxs)("div",{className:"truncate",title:"".concat(t,": ").concat(s),children:[(0,n.jsxs)("span",{className:"text-faint",children:[t,":"]})," ",(0,n.jsx)("span",{className:"text-content",children:s})]},t)})}),(null==I?void 0:I.desc)&&(0,n.jsx)("p",{className:"text-sm text-muted leading-relaxed line-clamp-3",children:I.desc})]})]}),P.length>0?(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)("div",{className:"flex flex-wrap items-center justify-between gap-2 mb-3",children:[(0,n.jsxs)("div",{className:"flex items-center gap-2",children:[(0,n.jsxs)("button",{className:"btn-ghost btn-sm",onClick:()=>b(e=>!e),"aria-label":g?"切换为正序排列":"切换为倒序排列",title:"调整剧集列表的排列顺序",children:[(0,n.jsx)(q.I,{name:"arrowDown",className:(0,h.cn)("w-3.5 h-3.5 transition-transform",g&&"rotate-180")}),g?"正序排列":"倒序排列"]}),(0,n.jsxs)("span",{className:"text-sm text-faint",children:["共 ",P.length," 集"]})]}),(0,n.jsxs)("div",{className:"flex flex-wrap items-center gap-2",children:[
  (0,n.jsx)("button",{
    className:"btn-primary btn-sm",
    disabled:nasBusy,
    onClick:async()=>{
      if(!o||!o.episodes||!o.episodes.length)return;
      setNasBusy(!0);
      try{
        let eps=o.episodes.map((u,idx)=>({name:"第"+(idx+1)+"集",url:u}));
        let res=await fetch("/api/nas-dl/download",{
          method:"POST",
          headers:{"Content-Type":"application/json"},
          body:JSON.stringify({vodName:t.name,pic:t.pic||"",episodes:eps})
        });
        let d=await res.json();
        if(!res.ok)throw new Error(d.error||"请求失败");
        c(d.added>0?"已加入 NAS 后台下载队列（新增 "+d.added+" 集）":"该影片已在 NAS 队列或已下载完成","success");
      }catch(err){
        c("加入队列失败："+(err&&err.message?err.message:"未知错误"),"error");
      }finally{setNasBusy(!1);}
    },
    children:nasBusy?"提交中...":"📥 整部下载到 NAS"
  }),
  (0,n.jsx)("button",{className:"btn-ghost btn-sm",onClick:()=>setNasOpen(!0),children:"📋 NAS 队列"}),
  (0,n.jsx)("button",{className:"btn-ghost btn-sm",onClick:M,children:"复制链接"})
]})]}),(0,n.jsx)("div",{className:"grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 gap-2 max-h-[40vh] overflow-y-auto scrollbar-thin pr-1",children:P.map((e,s)=>{let r=g?o.episodes.length-1-s:s;return(0,n.jsx)("button",{className:"btn-ghost btn-sm !px-1 text-center",onClick:()=>{o&&o.episodes[r]&&((0,A.eQ)(t.name).catch(()=>{}),i.push((0,h.HG)({sourceKey:t.sourceKey,vodId:t.vodId,index:r,title:t.name,sourceUrl:t.sourceUrl})))},children:r+1},r)})})]}):(0,n.jsx)(T.pp,{icon:"alert",title:"未找到播放资源",description:"该视频可能暂时无法播放，请尝试其他视频"})]})]}),(0,n.jsx)(NasDlModal,{open:nasOpen,onClose:()=>setNasOpen(!1)})]})})}var G=s(4394),W=s(9144);function $(){return(0,n.jsx)(r.Suspense,{children:(0,n.jsx)(Q,{})})}function VodFilterBar(e){
  let{fRes:t,setFRes:s,fType:a,setFType:i,fYear:l,setFYear:c,fSort:o,setFSort:u,onReset:m}=e;
  let p=t!=="all"||a!=="all"||l!=="all"||o!=="default";
  let btnCls=e=>(0,h.cn)("px-2.5 py-0.5 rounded-full text-xs transition-colors cursor-pointer",e?"bg-accent text-on-accent font-medium shadow-sm":"bg-chip text-muted hover:text-content hover:bg-hover");
  let RES_LIST=[{id:"all",label:"全部画质"},{id:"4k",label:"4K 超清"},{id:"1080p",label:"1080P 蓝光"},{id:"720p",label:"720P 高清"},{id:"tc",label:"抢先版/TC"}];
  let TYPE_LIST=[{id:"all",label:"全部分类"},{id:"movie",label:"电影"},{id:"tv",label:"电视剧"},{id:"duanju",label:"短剧"},{id:"anime",label:"动漫"},{id:"variety",label:"综艺"},{id:"doc",label:"纪录片"}];
  let YEAR_LIST=[{id:"all",label:"全部年份"},{id:"2026",label:"2026"},{id:"2025",label:"2025"},{id:"2024",label:"2024"},{id:"2023",label:"2023"},{id:"2020-2022",label:"2020-2022"},{id:"2010s",label:"2010年代"},{id:"earlier",label:"更早"}];
  return(0,n.jsxs)("div",{className:"mb-4 p-3 bg-surface-raised rounded-xl border border-line text-xs space-y-2.5 shadow-sm",children:[
    (0,n.jsxs)("div",{className:"flex items-center gap-1.5 flex-wrap",children:[
      (0,n.jsx)("span",{className:"text-faint font-medium mr-1 shrink-0",children:"📺 画质筛选："}),
      RES_LIST.map(e=>(0,n.jsx)("button",{type:"button",className:btnCls(t===e.id),onClick:()=>s(e.id),children:e.label},e.id))
    ]}),
    (0,n.jsxs)("div",{className:"flex items-center gap-1.5 flex-wrap",children:[
      (0,n.jsx)("span",{className:"text-faint font-medium mr-1 shrink-0",children:"🎬 影视分类："}),
      TYPE_LIST.map(e=>(0,n.jsx)("button",{type:"button",className:btnCls(a===e.id),onClick:()=>i(e.id),children:e.label},e.id))
    ]}),
    (0,n.jsxs)("div",{className:"flex items-center justify-between gap-3 flex-wrap pt-2 border-t border-line/60",children:[
      (0,n.jsxs)("div",{className:"flex items-center gap-1.5 flex-wrap",children:[
        (0,n.jsx)("span",{className:"text-faint font-medium mr-1 shrink-0",children:"📅 发布年份："}),
        YEAR_LIST.map(e=>(0,n.jsx)("button",{type:"button",className:btnCls(l===e.id),onClick:()=>c(e.id),children:e.label},e.id))
      ]}),
      (0,n.jsxs)("div",{className:"flex items-center gap-2 shrink-0 ml-auto",children:[
        (0,n.jsx)("span",{className:"text-faint font-medium",children:"⚡ 排序："}),
        (0,n.jsxs)("select",{value:o,onChange:e=>u(e.target.value),className:"bg-chip text-content text-xs px-2.5 py-1 rounded-md border border-line focus:outline-none focus:border-accent cursor-pointer",children:[
          (0,n.jsx)("option",{value:"default",children:"综合匹配 (默认)"}),
          (0,n.jsx)("option",{value:"year-desc",children:"年份最新 ↓"}),
          (0,n.jsx)("option",{value:"year-asc",children:"年份最旧 ↑"}),
          (0,n.jsx)("option",{value:"sources-desc",children:"播放源最多 ↓"}),
          (0,n.jsx)("option",{value:"name-asc",children:"片名 A-Z"})
        ]}),
        p&&(0,n.jsx)("button",{type:"button",className:"px-2.5 py-1 rounded-md bg-chip text-accent hover:bg-hover hover:text-accent border border-accent/20 transition-colors shrink-0",onClick:m,children:"✕ 重置筛选"})
      ]})
    ]})
  ]});
}
function Q(){var e,t;let s=(0,a.useSearchParams)(),c=(0,a.useRouter)(),{toast:o}=(0,D.d)(),d=s.get("s")||"",srcParam=s.get("src")||"",u=(0,x.CU)(e=>e.customAPIs),f=(0,x.CU)(e=>e.envSources),p=(0,x.CU)(e=>e.selectedKeys),v=(0,x.CU)(e=>e.yellowFilter),g=(0,x.CU)(e=>e.sourceHealth),b=(0,x.CU)(e=>e.subscriptions),[j,N]=(0,r.useState)(d),[y,w]=(0,r.useState)(null),[k,I]=(0,r.useState)([]),[homeNasOpen,setHomeNasOpen]=(0,r.useState)(!1),M=(0,r.useRef)(null);(0,r.useEffect)(()=>{d&&N(d)},[d]);let E=e=>{var t,s,n,r;return null!=(r=null!=(n=null==(t=u.find(t=>t.key===e))?void 0:t.name)?n:null==(s=f.find(t=>t.key===e))?void 0:s.name)?r:e},S=(0,r.useMemo)(()=>{let e=new Set;let all=p.map(e=>(0,x.ev)({customAPIs:u,envSources:f},e)).filter(t=>!(!t||!(0,h.DG)(t.url)||e.has(t.key))&&(e.add(t.key),!0)).filter(e=>!(0,x.yC)({sourceHealth:g},e.key)).filter(e=>!(0,x.ze)({subscriptions:b},e.key));if(srcParam==="adult"){let filtered=all.filter(s=>s.isAdult||(s.name&&(s.name.includes("18+")||s.name.includes("成人"))));if(filtered.length>0)return filtered;}else if(srcParam==="duanju"){let filtered=all.filter(s=>(s.name&&s.name.includes("短剧"))||(s.key&&s.key.toLowerCase().includes("jydj"))||(s.key&&s.key.toLowerCase().includes("duanju")));if(filtered.length>0)return filtered;}else if(srcParam==="non_adult"){let filtered=all.filter(s=>!s.isAdult&&!(s.name&&(s.name.includes("18+")||s.name.includes("成人"))));if(filtered.length>0)return filtered;}else if(srcParam){let keys=srcParam.split(",");let isMatch=(s,k)=>{if(!s||!k)return!1;let sN=s.name||"",sK=(s.key||"").toLowerCase(),lK=k.toLowerCase();if(sK===lK||sN.includes(k))return!0;if((lK==="hgdj"||lK==="黄果")&&sN.includes("黄果"))return!0;if((lK==="jydj"||lK==="金鹰")&&sN.includes("金鹰"))return!0;if(lK==="snzy"&&sN.includes("索尼"))return!0;if(lK==="slzy"&&sN.includes("森林"))return!0;if(lK==="lzzy"&&sN.includes("量子"))return!0;return!1;};let filtered=all.filter(s=>keys.includes(s.key)||keys.some(k=>isMatch(s,k)));if(filtered.length>0)return filtered;}return all;},[u,f,p,g,b,srcParam]),L=(0,r.useMemo)(()=>p.filter(e=>(0,x.yC)({sourceHealth:g},e)),[p,g]),_=(0,r.useMemo)(()=>p.filter(e=>!(0,x.yC)({sourceHealth:g},e)&&(0,x.ze)({subscriptions:b},e)),[p,g,b]),K=(0,l.I)({queryKey:["search",d,p,v,srcParam],queryFn:e=>{let{signal:t}=e;return I([]),m.FH.search(d.slice(0,100),S,v,{signal:t,onSource:e=>{for(let s of(I(t=>[...t,e]),x.CU.getState().recordSourceHealth([e]))){var t;o(s.permanent?"「".concat(E(s.key),"」多次失败，已停止参与搜索，可在设置中恢复"):"「".concat(E(s.key),"」连续超时/失败，已停用 ").concat((0,h.CF)(null!=(t=s.ttlMs)?t:0)),"warning")}}})},enabled:!!d&&S.length>0,staleTime:3e5}),F=(0,G.k)(j),O=(e,src)=>{let t=e.trim().slice(0,100);if(!t){var s;o("请输入搜索内容","info"),null==(s=M.current)||s.focus();return}if(0===S.length)return void o("请先在设置中添加并勾选点播源","warning");c.push("/?s=".concat(encodeURIComponent(t))+(src?"&src=".concat(encodeURIComponent(src)):""),{scroll:!1}),F.record(t)},V=e=>{N(e),F.close(),O(e)},U=!!d&&K.isFetching&&!K.data,A=(0,r.useMemo)(()=>k.flatMap(e=>e.list),[k]),z=(0,r.useMemo)(()=>{var e,t;return null!=(t=null==(e=K.data)?void 0:e.list)?t:U?A:[]},[K.data,U,A]),H=null!=(t=null==(e=K.data)?void 0:e.failures)?t:k.filter(e=>!e.ok).map(e=>({sourceKey:e.sourceKey,error:e.error||"请求失败",timedOut:e.timedOut})),$=(0,r.useMemo)(()=>(function(e){let t=new Map;for(let s of e){let e=(s.name||"").trim();e&&(t.has(e)||t.set(e,[]),t.get(e).push(s))}let s=[];for(let[e,n]of t){let t=[...new Set(n.map(e=>e.year).filter(Boolean))];if(t.length>1){for(let r of t)s.push(C(e,r,n.filter(e=>e.year===r)));let r=n.filter(e=>!e.year);r.length&&s.push(C(e,void 0,r))}else s.push(C(e,t[0],n))}return s})(z),[z]),[fRes,setFRes]=(0,r.useState)("all"),[fType,setFType]=(0,r.useState)("all"),[fYear,setFYear]=(0,r.useState)("all"),[fSort,setFSort]=(0,r.useState)("default");(0,r.useEffect)(()=>{setFRes("all");setFType("all");setFYear("all");setFSort("default")},[d]);let filtered$=(0,r.useMemo)(()=>{let list=$.filter(g=>{if(fRes!=="all"){let rText=[g.remarks||"",...(g.items||[]).map(x=>x.remarks||"")].join(" ");let nText=[g.name||"",...(g.items||[]).map(x=>x.name||"")].join(" ");let all=(rText+" "+nText).toUpperCase();if(fRes==="4k"){if(!/4K|2160P|UHD|超高清|原画/.test(all))return!1}else if(fRes==="1080p"){if(!/1080P|1080|FHD|蓝光|BD|超清|4K|2160/.test(all))return!1}else if(fRes==="720p"){if(!/720P|720|HD|高清|1080|2160|超清|蓝光/.test(all))return!1}else if(fRes==="tc"){if(!/TC|TS|枪版|抢先|尝鲜|CAM|HC|预告/.test(all))return!1}}if(fType!=="all"){let tText=[g.typeName||"",...(g.items||[]).map(x=>x.typeName||"")].join(" ");if(fType==="movie"){if(!/电影|片|动作|喜剧|爱情|科幻|恐怖|惊悚|悬疑|战争|剧情|犯罪/.test(tText)||/短片|电影解说/.test(tText))return!1}else if(fType==="tv"){if(!/剧|连续剧|美剧|韩剧|日剧|泰剧|港剧|台剧|电视剧|内地剧/.test(tText)||/短剧|漫剧|爽剧/.test(tText))return!1}else if(fType==="duanju"){if(!/短剧|爽剧|漫剧/.test(tText))return!1}else if(fType==="anime"){if(!/动漫|动画|番剧/.test(tText))return!1}else if(fType==="variety"){if(!/综艺/.test(tText))return!1}else if(fType==="doc"){if(!/纪录|记录/.test(tText))return!1}}if(fYear!=="all"){let yr=parseInt(g.year,10);if(fYear==="2026"){if(yr!==2026)return!1}else if(fYear==="2025"){if(yr!==2025)return!1}else if(fYear==="2024"){if(yr!==2024)return!1}else if(fYear==="2023"){if(yr!==2023)return!1}else if(fYear==="2020-2022"){if(!yr||yr<2020||yr>2022)return!1}else if(fYear==="2010s"){if(!yr||yr<2010||yr>2019)return!1}else if(fYear==="earlier"){if(!yr||yr>=2010)return!1}}return!0});if(fSort==="year-desc"){list.sort((a,b)=>(parseInt(b.year,10)||0)-(parseInt(a.year,10)||0))}else if(fSort==="year-asc"){list.sort((a,b)=>(parseInt(a.year,10)||9999)-(parseInt(b.year,10)||9999))}else if(fSort==="sources-desc"){list.sort((a,b)=>(b.items?b.items.length:0)-(a.items?a.items.length:0))}else if(fSort==="name-asc"){list.sort((a,b)=>(a.name||"").localeCompare(b.name||"","zh-CN"))}return list},[$,fRes,fType,fYear,fSort]),[Q,J]=(0,r.useState)(60),Z=(0,r.useMemo)(()=>filtered$.slice(0,Q),[filtered$,Q]);return(0,r.useEffect)(()=>J(60),[filtered$]),(0,n.jsxs)("div",{className:"min-h-screen flex flex-col",children:[(0,n.jsx)(i.Y,{}),(0,n.jsxs)("main",{className:"relative flex-1 max-w-6xl w-full mx-auto px-4 py-6",children:[!d&&(0,n.jsx)("div",{"aria-hidden":!0,className:"pointer-events-none absolute inset-x-0 top-0 h-[420px] -z-10",style:{background:"radial-gradient(60% 60% at 50% 0%, rgba(35,173,229,0.10) 0%, rgba(35,173,229,0.03) 45%, transparent 75%)"}}),(0,n.jsxs)("section",{className:(0,h.cn)("flex flex-col items-center",d?"mb-6":"mt-8 mb-8"),children:[!d&&(0,n.jsx)("header",{className:"text-center mb-6",children:(0,n.jsx)("h1",{className:"text-4xl sm:text-5xl font-bold brand-gradient",children:"LibreTV"})}),d&&(0,n.jsx)("h1",{className:"sr-only",children:"LibreTV 视频搜索"}),(0,n.jsxs)("div",{ref:F.containerRef,className:"relative w-full max-w-2xl",children:[(0,n.jsx)("form",{className:"w-full",onSubmit:e=>{e.preventDefault(),O(j)},children:(0,n.jsxs)("div",{className:(0,h.cn)("flex items-stretch min-h-12 pl-4 border","transition-[background-color,border-color,border-radius] duration-200",F.visible?"rounded-t-xl rounded-b-none border-accent border-b-line bg-surface-raised":"rounded-xl border-line bg-chip focus-within:border-accent focus-within:ring-1 focus-within:ring-accent/40"),children:[(0,n.jsx)("input",{ref:M,className:"flex-1 min-w-0 pr-2 bg-transparent text-sm text-content placeholder:text-faint focus:outline-none",placeholder:"输入影片名称...",value:j,maxLength:100,onChange:e=>{N(e.target.value),F.resetActive()},onFocus:F.onFocus,onKeyDown:e=>F.onKeyDown(e,V),role:"combobox","aria-label":"搜索影片","aria-expanded":F.visible,"aria-controls":"home-search-history","aria-autocomplete":"list","aria-activedescendant":F.visible&&F.activeIndex>=0?"home-search-history-".concat(F.activeIndex):void 0}),j&&(0,n.jsx)("button",{type:"button",className:"shrink-0 self-center mr-1 p-1.5 rounded-full text-faint hover:text-content hover:bg-hover transition-colors",onClick:()=>{var e;N(""),F.resetActive(),null==(e=M.current)||e.focus()},"aria-label":"清空",children:(0,n.jsx)(q.I,{name:"close",className:"w-4 h-4"})}),(0,n.jsxs)("button",{type:"submit",className:(0,h.cn)("btn-primary shrink-0 px-4 font-medium transition-[background-color,filter] active:brightness-90","!rounded-l-none",F.visible?"!rounded-tr-xl !rounded-br-none":"!rounded-r-xl"),children:[(0,n.jsx)(q.I,{name:"search",className:"w-4 h-4"}),"搜索"]})]})}),F.visible&&(0,n.jsx)(G.u,{id:"home-search-history",matches:F.matches,activeIndex:F.activeIndex,onPick:V,onRemove:F.remove,onClearAll:F.clearAll})]})]}),d&&(0,n.jsxs)("section",{"aria-label":"搜索结果",className:"mb-10",children:[srcParam&&(0,n.jsxs)("div",{className:"mb-3 text-xs bg-accent/10 border border-accent/20 rounded-lg px-3 py-2 flex items-center justify-between gap-2 flex-wrap",children:[(0,n.jsxs)("span",{className:"text-accent font-medium",children:[srcParam==="adult"?["🔞 当前仅在成人专区数据源中搜索（",S.map(e=>E(e.key)).join("、"),"）"]:srcParam==="duanju"?["📱 当前仅在短剧专属数据源中搜索（",S.map(e=>E(e.key)).join("、"),"）"]:srcParam==="non_adult"?["🎬 当前仅在常规影视数据源中搜索（共 ",S.length," 个点播源，已隔离成人源）"]:["⚡ 当前仅在指定数据源中搜索（",S.map(e=>E(e.key)).join("、"),"）"]]}),(0,n.jsx)("button",{type:"button",className:"px-2.5 py-1 rounded bg-accent text-on-accent text-xs hover:opacity-90 transition-opacity",onClick:()=>c.push("/?s=".concat(encodeURIComponent(d)),{scroll:!1}),children:"🔍 扩大搜索全部源"})]}),(0,n.jsx)("div",{className:"flex items-center justify-between mb-3",children:(0,n.jsxs)("h2",{className:"text-sm text-muted",children:["“",(0,n.jsx)("span",{className:"text-content",children:d}),"” 的搜索结果",U?(0,n.jsxs)("span",{className:"text-faint",children:["（已就绪 ",k.length,"/",S.length," 个源…）"]}):K.data&&(0,n.jsxs)("span",{className:"text-faint",children:["（",$.length," 部影片 \xb7 ",z.length," 条结果",H.length>0&&"，".concat(H.length," 个源失败"),"）"]})]})}),H.length>0&&(0,n.jsxs)("div",{className:"mb-3 text-xs bg-chip rounded-lg px-3 py-2 flex flex-wrap gap-x-3 gap-y-1",children:[(0,n.jsx)("span",{className:"text-faint",children:U?"以下源暂时无响应：":"部分点播源请求失败："}),H.map(e=>(0,n.jsxs)("span",{className:e.timedOut?"text-warning":"text-faint",children:[e.timedOut?"⏱":"✗"," ",E(e.sourceKey),e.timedOut?" 超时":""]},e.sourceKey))]}),L.length>0&&(0,n.jsxs)("div",{className:"mb-3 text-xs text-faint bg-chip rounded-lg px-3 py-2",children:[L.length," 个源因连续超时/失败已暂停参与搜索（临时停用的到期自动恢复， 长期停用的需在设置中手动恢复）：",L.map(e=>E(e)).join("、")]}),_.length>0&&(0,n.jsxs)("div",{className:"mb-3 text-xs text-faint bg-chip rounded-lg px-3 py-2",children:[_.length," 个源所属的订阅已停用，未参与本次搜索（在设置 → 数据源订阅中可重新启用）：",_.map(e=>E(e)).join("、")]}),z.length>0&&(0,n.jsx)(VodFilterBar,{fRes:fRes,setFRes:setFRes,fType:fType,setFType:setFType,fYear:fYear,setFYear:setFYear,fSort:fSort,setFSort:setFSort,totalCount:$.length,matchCount:filtered$.length,onReset:()=>{setFRes("all");setFType("all");setFYear("all");setFSort("default")}}),0===S.length?(0,n.jsx)(Y,{hasSources:u.length>0||f.length>0}):z.length>0?(filtered$.length>0?(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 items-start",children:Z.map(e=>(0,n.jsx)(P,{group:e,sources:S,onOpen:e=>w(e)},e.key))}),filtered$.length>Q&&(0,n.jsx)("div",{className:"flex justify-center mt-4",children:(0,n.jsxs)("button",{className:"btn-ghost btn-sm",onClick:()=>J(e=>e+60),children:["加载更多（还有 ",filtered$.length-Q," 部）"]})})]}):(0,n.jsxs)("div",{className:"text-center py-12 border border-dashed border-line rounded-xl",children:[(0,n.jsx)("p",{className:"text-muted text-sm mb-2",children:"未找到符合当前筛选条件的影片"}),(0,n.jsx)("button",{type:"button",className:"px-3 py-1.5 rounded-lg bg-accent text-on-accent text-xs font-medium hover:opacity-90 transition-opacity",onClick:()=>{setFRes("all");setFType("all");setFYear("all");setFSort("default")},children:"清除所有筛选条件"})]})):U?(0,n.jsx)(X,{}):(0,n.jsx)(T.pp,{icon:"search",title:"没有找到匹配的结果",description:"请尝试其他关键词或更换点播源",className:"!py-16"})]}),!d&&(0,n.jsx)(R,{onPick:(e,src)=>{N(e),O(e,src)}})]}),(0,n.jsx)(W.D,{}),
(0,n.jsx)(B,{item:y,onClose:()=>w(null)}),
(0,n.jsx)("button",{
  type:"button",
  onClick:()=>setHomeNasOpen(!0),
  title:"查看 NAS 后台离线下载队列",
  className:"fixed bottom-5 right-5 z-40 px-3.5 py-2 rounded-full bg-surface-raised border border-line shadow-lg text-xs font-medium text-content hover:border-accent hover:text-accent transition-colors flex items-center gap-1.5",
  children:"📥 NAS 离线队列"
}),
(0,n.jsx)(NasDlModal,{open:homeNasOpen,onClose:()=>setHomeNasOpen(!1)})
]})}function X(){return(0,n.jsx)("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3",children:Array.from({length:6}).map((e,t)=>(0,n.jsxs)("div",{className:"card flex h-28 overflow-hidden",children:[(0,n.jsx)("div",{className:"w-[105px] sm:w-[120px] shrink-0 bg-chip animate-pulse"}),(0,n.jsxs)("div",{className:"flex-1 p-2.5 space-y-2",children:[(0,n.jsx)("div",{className:"h-4 w-3/4 rounded bg-chip animate-pulse"}),(0,n.jsx)("div",{className:"h-3 w-1/2 rounded bg-chip animate-pulse"}),(0,n.jsx)("div",{className:"h-3 w-full rounded bg-chip animate-pulse"})]})]},t))})}function Y(e){let{hasSources:t=!1}=e;return(0,n.jsxs)("div",{className:"border border-dashed border-line rounded-xl p-10 text-center max-w-lg mx-auto",children:[(0,n.jsx)("h3",{className:"text-content font-medium mb-2",children:t?"尚未勾选点播源":"先添加一个点播源"}),(0,n.jsx)("p",{className:"text-sm text-muted leading-relaxed",children:t?(0,n.jsx)(n.Fragment,{children:"点击右上角「设置」，勾选要参与搜索的点播源后重新搜索。"}):(0,n.jsxs)(n.Fragment,{children:["LibreTV 不内置任何采集站。点击右上角「设置 → 添加 API」，填入一个 Apple CMS 采集站地址（如 ",(0,n.jsx)("code",{className:"text-accent text-xs",children:"https://example.com/api.php/provide/vod"}),"）， 勾选后即可开始搜索。"]})})]})}},4356:(e,t,s)=>{Promise.resolve().then(s.bind(s,1152))},8841:(e,t,s)=>{"use strict";s.d(t,{kk:()=>a});var n=s(3278),r=s(2115);function a(e,t,s){return function(e,t,s){"function"==typeof e?(n=t||[],a=s):(n=[],a=t);var n,a,l=r.useRef({hasResult:!1,result:a,error:null}),i=r.useReducer(function(e){return e+1},0);i[0];var c=i[1],o=r.useMemo(function(){var t="function"==typeof e?e():e;if(!t||"function"!=typeof t.subscribe)if(e===t)throw TypeError("Given argument to useObservable() was neither a valid observable nor a function.");else throw TypeError("Observable factory given to useObservable() did not return a valid observable.");if(!l.current.hasResult&&"undefined"!=typeof window&&("function"!=typeof t.hasValue||t.hasValue()))if("function"==typeof t.getValue)l.current.result=t.getValue(),l.current.hasResult=!0;else{var s=t.subscribe(function(e){l.current.result=e,l.current.hasResult=!0});"function"==typeof s?s():s.unsubscribe()}return t},n);if(r.useDebugValue(l.current.result),r.useEffect(function(){var e=o.subscribe(function(e){var t=l.current;(null!==t.error||t.result!==e)&&(t.error=null,t.result=e,t.hasResult=!0,c())},function(e){var t=l.current;t.error!==e&&(t.error=e,c())});return"function"==typeof e?e:e.unsubscribe.bind(e)},n),l.current.error)throw l.current.error;return l.current.result}(function(){return(0,n.Dd)(e)},t||[],s)}},9144:(e,t,s)=>{"use strict";s.d(t,{D:()=>c});var n=s(5155),r=s(2115),a=s(7511);function l(e,t){let s=e.split(".").map(e=>parseInt(e,10)||0),n=t.split(".").map(e=>parseInt(e,10)||0);for(let e=0;e<Math.max(s.length,n.length);e++){let t=(s[e]||0)-(n[e]||0);if(0!==t)return t}return 0}function i(e){let{update:t}=e,s=null===t?null:"newer"===t.status?"发现新版本 v".concat(t.latest):"latest"===t.status?"已是最新版本":"正在检测更新…";return s?(0,n.jsx)("span",{className:"pointer-events-none absolute bottom-full left-1/2 z-10 mb-1.5 hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-line bg-chip px-2 py-1 text-faint shadow-sm group-hover:block",children:s}):null}function c(){let{version:e}=(0,a.A)(),t=function(e){let[t,s]=(0,r.useState)({status:"checking"});return(0,r.useEffect)(()=>{if(!e||"dev"===e)return void s(null);let t="upstream-latest-tag:".concat(e),n=sessionStorage.getItem(t);if(n)return void s(l(n,e)>0?{status:"newer",latest:n}:{status:"latest"});let r=!0;return fetch("https://api.github.com/repos/LibreSpark/LibreTV/tags?per_page=1").then(e=>e.ok?e.json():[]).then(n=>{var a,i;let c=null==(i=n[0])||null==(a=i.name)?void 0:a.replace(/^v/,"");if(c&&r){try{sessionStorage.setItem(t,c)}catch(e){}s(l(c,e)>0?{status:"newer",latest:c}:{status:"latest"})}}).catch(()=>{r&&s(null)}),()=>{r=!1}},[e]),t}(e);return(0,n.jsx)("footer",{className:"border-t border-line py-4",children:(0,n.jsxs)("p",{className:"text-center text-xs text-faint",children:[(0,n.jsxs)("a",{href:"https://github.com/LibreSpark/LibreTV",target:"_blank",rel:"noopener noreferrer",className:"group relative inline-block cursor-help hover:text-accent",children:["LibreTV",e?" v".concat(e):"",e&&(0,n.jsx)(i,{update:t})]})," \xb7 ","AGPL-3.0 License"]})})}}},e=>{e.O(0,[819,605,619,266,354,312,41,441,255,358],()=>e(e.s=4356)),_N_E=e.O()}]);