(function(){
  "use strict";
  var DATA=[
    {id:"oa",label:"智慧办公",children:[{id:"oa-collab",label:"协同办公"},{id:"oa-flow",label:"流程中心"}]},
    {id:"finance",label:"财务服务",children:[{id:"finance-bank",label:"银企对账"},{id:"finance-account",label:"账户管理"}]},
    {id:"hr",label:"人才服务",disabled:true,children:[{id:"hr-profile",label:"人才画像",disabled:true}]}
  ];
  var arrow='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.5 3.5 10.5 8l-5 4.5z" fill="currentColor"/></svg>';
  function leaves(node){return node.children?node.children.reduce(function(a,n){return a.concat(leaves(n));},[]):[node]}
  function enabledLeaves(node){return leaves(node).filter(function(n){return !n.disabled})}
  function find(id,nodes){for(var i=0;i<nodes.length;i++){if(nodes[i].id===id)return nodes[i];if(nodes[i].children){var hit=find(id,nodes[i].children);if(hit)return hit}}}
  function TreeSelect(el,multiple){
    var open=false,expanded=new Set(["oa"]),selected=new Set(),value="";
    function close(){open=false;render()}
    function chooseSingle(node){if(node.disabled)return;value=node.label;open=false;render()}
    function toggleNode(node){
      if(node.disabled)return;
      var targets=enabledLeaves(node),all=targets.length&&targets.every(function(n){return selected.has(n.id)});
      targets.forEach(function(n){all?selected.delete(n.id):selected.add(n.id)});render();
    }
    function state(node){
      var targets=enabledLeaves(node),count=targets.filter(function(n){return selected.has(n.id)}).length;
      return {checked:targets.length>0&&count===targets.length,half:count>0&&count<targets.length};
    }
    function rows(nodes,depth){
      return nodes.map(function(node){
        var branch=!!(node.children&&node.children.length),isOpen=expanded.has(node.id),s=state(node);
        var check=multiple?'<span class="oa-ts__check '+(s.checked?"is-checked":s.half?"is-half":"")+'"></span>':"";
        return '<div class="oa-ts__row '+(node.disabled?"is-disabled ":"")+
          ((!multiple&&value===node.label)||s.checked?"is-selected":"")+'" data-id="'+node.id+'" style="padding-left:'+(8+depth*20)+'px">'+
          '<button class="oa-ts__toggle '+(branch?(isOpen?"is-open":""):"oa-ts__toggle--blank")+'" type="button" data-toggle="'+node.id+'" aria-label="'+(isOpen?"收起":"展开")+'">'+arrow+'</button>'+
          check+'<span class="oa-ts__label">'+node.label+'</span></div>'+
          (branch&&isOpen?rows(node.children,depth+1):"");
      }).join("");
    }
    function triggerContent(){
      if(!multiple)return value?'<span class="oa-ts__value">'+value+'</span>':'<span class="oa-ts__placeholder">请选择</span>';
      var items=Array.from(selected).map(function(id){return find(id,DATA)}).filter(Boolean);
      if(!items.length)return '<span class="oa-ts__placeholder">请选择</span>';
      return '<span class="oa-ts__tags">'+items.slice(0,2).map(function(n){return '<span class="oa-ts__tag"><span class="oa-ts__tag-text">'+n.label+'</span><button type="button" class="oa-ts__tag-remove" data-remove="'+n.id+'" aria-label="删除">×</button></span>'}).join("")+(items.length>2?'<span class="oa-ts__more">+'+(items.length-2)+'</span>':"")+'</span>';
    }
    function render(){
      el.className="oa-ts__control"+(open?" is-open":"");
      el.innerHTML='<div class="oa-ts__trigger" role="combobox" tabindex="0" aria-expanded="'+open+'">'+triggerContent()+
        (multiple&&selected.size?'<button class="oa-ts__clear" type="button" aria-label="清空">×</button>':"")+
        '<span class="oa-ts__arrow">'+arrow+'</span></div>'+
        '<div class="oa-ts__popup" '+(open?"":"hidden")+'>'+rows(DATA,0)+'</div>';
      el.querySelector(".oa-ts__trigger").onclick=function(e){
        if(e.target.closest(".oa-ts__tag-remove")||e.target.closest(".oa-ts__clear"))return;
        open=!open;render();
      };
      var clear=el.querySelector(".oa-ts__clear");if(clear)clear.onclick=function(e){e.stopPropagation();selected.clear();render()};
      el.querySelectorAll("[data-remove]").forEach(function(btn){btn.onclick=function(e){e.stopPropagation();selected.delete(btn.dataset.remove);render()}});
      el.querySelectorAll("[data-toggle]").forEach(function(btn){btn.onclick=function(e){e.stopPropagation();var id=btn.dataset.toggle;expanded.has(id)?expanded.delete(id):expanded.add(id);render()}});
      el.querySelectorAll(".oa-ts__row").forEach(function(row){row.onclick=function(e){if(e.target.closest("[data-toggle]"))return;var node=find(row.dataset.id,DATA);multiple?toggleNode(node):chooseSingle(node)}});
    }
    el.closeTreeSelect=close;render();
  }
  function mount(){
    var section=document.querySelector("section#select");if(!section)return;
    var old=document.getElementById("oa-tree-select-demo");if(old)old.remove();
    if(document.getElementById("oa-tree-select-demo-v2"))return;
    var wrap=document.createElement("div");wrap.id="oa-tree-select-demo-v2";wrap.className="oa-ts";
    wrap.innerHTML='<h3>树结构选择器 TreeSelect</h3><p class="oa-ts__intro">适用于组织、部门与业务目录等层级数据。触发器默认收起，使用三角图标展开节点；支持单选互斥、多选、全选与半选状态。</p><div class="oa-ts__grid"><div class="oa-ts__card"><div class="oa-ts__title">单选树结构</div><div data-tree-single></div></div><div class="oa-ts__card"><div class="oa-ts__title">多选树结构</div><div data-tree-multiple></div></div></div>';
    section.appendChild(wrap);new TreeSelect(wrap.querySelector("[data-tree-single]"),false);new TreeSelect(wrap.querySelector("[data-tree-multiple]"),true);
    document.addEventListener("click",function(e){wrap.querySelectorAll(".oa-ts__control").forEach(function(control){if(!control.contains(e.target)&&control.closeTreeSelect)control.closeTreeSelect()})});
    document.addEventListener("keydown",function(e){if(e.key==="Escape")wrap.querySelectorAll(".oa-ts__control").forEach(function(c){if(c.closeTreeSelect)c.closeTreeSelect()})});
  }
  document.readyState==="loading"?document.addEventListener("DOMContentLoaded",mount):mount();
})();
