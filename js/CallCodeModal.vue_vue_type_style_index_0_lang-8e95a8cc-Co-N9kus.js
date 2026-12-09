import{d as I,f as b,ah as f,aC as A,as as k,u as x,aF as y,ar as S,ag as N,au as $,k as h,G as T}from"./vue-vendor-UVPMjqwB.js";import{u as _,b7 as E,ac as U,b9 as D,bO as V}from"./index-CrXqlxQR.js";import{B as z}from"./index-AN0Iixzu.js";var B=(M,w,r)=>new Promise((p,i)=>{var c=s=>{try{v(r.next(s))}catch(m){i(m)}},C=s=>{try{v(r.throw(s))}catch(m){i(m)}},v=s=>s.done?p(s.value):Promise.resolve(s.value).then(c,C);v((r=r.apply(M,w)).next())});const J={key:0,class:"call-code-modal-content"},K={style:{display:"flex","justify-content":"flex-end","margin-top":"8px"}},X=I({__name:"CallCodeModal",setup(M){const{createMessage:w}=_(),r=b("curl"),p=b(""),i=b(""),c=b(""),{domainUrl:C}=E(),[v,{closeModal:s,getOpen:m}]=U(n=>B(this,null,function*(){c.value="";const{record:e}=n;if(!e){c.value="[错误] 没有传入流程数据！";return}const u=D(),{id:o,design:a}=e,l=JSON.parse(a),{nodes:d}=l,t=d.find(g=>g.id==="start-node");if(!t){c.value="[错误] 没有找到开始节点！";return}O(o,t,u),R(o,t)}));function O(n,e,u){var o;let a='"inputParams": {';const l="      ",d=[],t=(o=e==null?void 0:e.properties)==null?void 0:o.inputParams;if(Array.isArray(t)&&t.length>0)for(const{field:g}of t)P(g)||d.push(`${l}  "${g}": ""`);d.length>0?(a+=`
`,a+=d.join(`,
`),a+=`
`,a+=l+"},"):a+="},",p.value=`
curl --request POST \\
  --url ${C}/airag/flow/run \\
  --header 'Accept: */*' \\
  --header 'Accept-Encoding: gzip, deflate, br' \\
  --header 'Connection: keep-alive' \\
  --header 'Content-Type: application/json' \\
  --header 'Cookie: JSESSIONID=442C48D3D1D0B2878A597AB6EBF2A07E' \\
  --header 'User-Agent: PostmanRuntime-ApipostRuntime/1.1.0' \\
  --header 'X-Access-Token: ${u}' \\
  --data '{
      "flowId": "${n}",
      ${a}
      "responseMode":"blocking"
    }'
    `.trim()}function R(n,e){var u;const o=[],a=(u=e==null?void 0:e.properties)==null?void 0:u.inputParams;if(Array.isArray(a)&&a.length>0)for(const{field:l}of a)P(l)||o.push(`inputs.put("${l}", "");`);i.value=`
FlowRunParams params = new FlowRunParams();
params.setFlowId("${n}");
Map<String, Object> inputs = new HashMap<>();
${o.join(`
`)}
params.setInputParams(inputs);
params.setResponseMode("blocking");
Result<Object> o = (Result<Object>) airagFlowService.runFlow(params);
    `.trim()}function P(n){return["history"].includes(n)}function j(){return B(this,null,function*(){const n=r.value==="curl"?p.value:i.value;V(n)?w.success("复制成功"):prompt("复制失败，请手动复制",n)})}function F(){s()}return(n,e)=>{const u=f("a-empty"),o=f("a-textarea"),a=f("a-tab-pane"),l=f("a-tabs"),d=f("a-button");return k(),A(x(z),{onRegister:x(v),width:"600px",header:null,footer:null,canFullscreen:!1,wrapClassName:"call-code-modal",onOk:j,onClose:F},{default:y(()=>[x(m)?(k(),S("div",J,[e[4]||(e[4]=$("p",{class:"call-code-modal-title"},"查看调用代码",-1)),c.value?(k(),A(u,{key:0,description:c.value},null,8,["description"])):(k(),A(l,{key:1,activeKey:r.value,"onUpdate:activeKey":e[2]||(e[2]=t=>r.value=t),animated:""},{default:y(()=>[h(a,{key:"curl",tab:"curl"},{default:y(()=>[h(o,{value:p.value,"onUpdate:value":e[0]||(e[0]=t=>p.value=t),rows:20,style:{resize:"none"}},null,8,["value"])]),_:1}),h(a,{key:"java",tab:"java"},{default:y(()=>[h(o,{value:i.value,"onUpdate:value":e[1]||(e[1]=t=>i.value=t),rows:20,style:{resize:"none"}},null,8,["value"])]),_:1})]),_:1},8,["activeKey"])),$("div",K,[h(d,{type:"primary",preIcon:"ant-design:copy-outlined",onClick:j},{default:y(()=>e[3]||(e[3]=[T("复制")])),_:1})])])):N("",!0)]),_:1},8,["onRegister"])}}});export{X as Y};
