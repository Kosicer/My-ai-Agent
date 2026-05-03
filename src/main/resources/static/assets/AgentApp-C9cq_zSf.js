import{_}from"./ChatRoom-CW0vLrPq.js";import{c as $,u as b,o as w}from"./index-CMUEYvwW.js";function A(e){if(!e.includes("工具 searchWeb 返回的结果："))return e;const t=e.match(/^(Step \d+: )(.+)$/s);if(!t)return e;const n=t[1],p=t[2].split(/\n(?=工具 )/);let i=!1;const u=p.map(s=>{const l=s.match(/^工具 searchWeb 返回的结果：(.+)$/s);if(!l)return s;let f=l[1];try{const a=W(f);return!a||a.length===0?s:(i=!0,`工具 searchWeb 返回的结果：
${a.map((c,m)=>{const h=c.title||"(无标题)",o=c.snippet||"",d=o.length>150?o.slice(0,150)+"...":o,g=(c.snippet_highlighted_words||[]).join("、");return`${m+1}. ${h}
   摘要：${d}
   关键词：${g||"无"}`}).join(`

`)}`)}catch{return s}});return i?`${n}${u.join(`
`)}`:e}function W(e){let t=e;t.startsWith('"')&&t.endsWith('"')&&(t=t.slice(1,-1).replace(/\\"/g,'"').replace(/\\\\/g,"\\"));const n=JSON.parse("["+t+"]");return Array.isArray(n)?n.filter(r=>r&&typeof r=="object"):null}const x={__name:"AgentApp",setup(e){return(t,n)=>(w(),$(_,{title:"AI 超级智能体",avatar:"🤖","avatar-bg":"linear-gradient(135deg, #7c3aed, #5b21b6)",accent:"#7c3aed","accent-glow":"rgba(124,58,237,0.25)","welcome-text":"我是全能 AI 助手，可以处理复杂任务、分析问题、提供专业建议","sse-url":"/ai/manus/chat","multi-bubble":"","transform-chunk":b(A)},null,8,["transform-chunk"]))}};export{x as default};
