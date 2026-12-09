import{d as C,f as p,ah as n,aC as E,as as x,aF as o,k as a,G as l}from"./vue-vendor-UVPMjqwB.js";import{C as R}from"./index-BAzqusS4.js";import{P as B}from"./index-CEsJmNT9.js";import{a8 as b,R as c,M as j}from"./antd-vue-vendor-COdAjsu4.js";import{a as k}from"./index-DLCjGJcd.js";import"./useWindowSizeFn-Bq543ozs.js";import"./vxe-table-vendor-v8UHONSO.js";import"./htmlmixed-CYDClsae.js";/* empty css             */import"./useContentHeight-CqilUYyz.js";import"./useContentViewHeight-O-msZKfo.js";import"./usePageContext-DO-my1AU.js";import"./injectionKey-DPVn4AgL.js";const f='{"name":"BeJson","url":"http://www.xxx.com","page":88,"isNonProfit":true,"address":{"street":"科技园路.","city":"江苏苏州","country":"中国"},"links":[{"name":"Google","url":"http://www.xxx.com"},{"name":"Baidu","url":"http://www.xxx.com"},{"name":"SoSo","url":"http://www.xxx.com"}]}',D=`
      (() => {
        var htmlRoot = document.getElementById('htmlRoot');
        var theme = window.localStorage.getItem('__APP__DARK__MODE__');
        if (htmlRoot && theme) {
          htmlRoot.setAttribute('data-theme', theme);
          theme = htmlRoot = null;
        }
      })();
  `,y=`
     <!DOCTYPE html>
<html lang="en" id="htmlRoot">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge,chrome=1" />
    <meta name="renderer" content="webkit" />
    <meta
      name="viewport"
      content="width=device-width,initial-scale=1.0,minimum-scale=1.0,maximum-scale=1.0,user-scalable=0"
    />
    <title><%= title %></title>
    <link rel="icon" href="/favicon.ico" />
  </head>
  <body>
    <div id="app">
    </div>
  </body>
</html>
  `,P=C({components:{CodeEditor:R,PageWrapper:B,RadioButton:c.Button,RadioGroup:c.Group,ASpace:b},setup(){const e=p("application/json"),t=p(f);function m(s){const i=s.target.value;if(i==="application/json"){t.value=f;return}if(i==="htmlmixed"){t.value=y;return}if(i==="javascript"){t.value=D;return}}function d(){j.info({title:"编辑器当前值",content:t.value})}return{value:t,modeValue:e,handleModeChange:m,showData:d}}});function F(e,t,m,d,s,i){const h=n("a-button"),u=n("RadioButton"),v=n("RadioGroup"),w=n("a-space"),g=n("CodeEditor"),_=n("PageWrapper");return x(),E(_,{title:"代码编辑器组件示例",contentFullHeight:"",fixedHeight:"",contentBackground:""},{extra:o(()=>[a(w,{size:"middle"},{default:o(()=>[a(h,{onClick:e.showData,type:"primary"},{default:o(()=>t[2]||(t[2]=[l("获取数据")])),_:1},8,["onClick"]),a(v,{"button-style":"solid",value:e.modeValue,"onUpdate:value":t[0]||(t[0]=r=>e.modeValue=r),onChange:e.handleModeChange},{default:o(()=>[a(u,{value:"application/json"},{default:o(()=>t[3]||(t[3]=[l(" json数据 ")])),_:1}),a(u,{value:"htmlmixed"},{default:o(()=>t[4]||(t[4]=[l(" html代码 ")])),_:1}),a(u,{value:"javascript"},{default:o(()=>t[5]||(t[5]=[l(" javascript代码 ")])),_:1})]),_:1},8,["value","onChange"])]),_:1})]),default:o(()=>[a(g,{value:e.value,"onUpdate:value":t[1]||(t[1]=r=>e.value=r),mode:e.modeValue},null,8,["value","mode"])]),_:1})}const q=k(P,[["render",F]]);export{q as default};
