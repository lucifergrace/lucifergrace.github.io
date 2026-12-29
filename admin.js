let products=[];
const $=id=>document.getElementById(id);
async function init(){
 try{const r=await fetch("products.json",{cache:"no-store"});if(r.ok)products=await r.json();}catch(e){}
 render();
}
function render(){
 $("list").innerHTML=products.map((p,i)=>`<article class="product-card" style="min-height:0">
 <span class="product-category">${safe(p.category||"Product")}</span><h2>${safe(p.name)}</h2>
 <p class="description">${safe(p.price)} · ${p.stock?"In Stock":"Out of Stock"}</p>
 <button data-toggle="${i}">Change stock status</button>
 <button data-delete="${i}" style="margin-top:8px">Delete</button></article>`).join("");
 $("list").querySelectorAll("[data-toggle]").forEach(b=>b.onclick=()=>{const p=products[+b.dataset.toggle];p.stock=!p.stock;render();});
 $("list").querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>{products.splice(+b.dataset.delete,1);render();});
}
$("save").onclick=()=>{
 const name=$("name").value.trim();if(!name){$("message").textContent="Please enter a product name.";return;}
 products.push({id:Date.now(),name,category:$("category").value.trim(),price:$("price").value.trim(),description:$("description").value.trim(),image:$("image").value.trim(),orderLink:$("orderLink").value.trim(),stock:$("stock").value==="true"});
 ["name","category","price","description","image","orderLink"].forEach(id=>$(id).value="");
 $("message").textContent="Product added. Download the JSON file to publish it.";render();
};
$("download").onclick=()=>{
 const blob=new Blob([JSON.stringify(products,null,2)],{type:"application/json"});
 const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="products.json";a.click();URL.revokeObjectURL(url);
 $("message").textContent="Downloaded. Upload products.json to your GitHub repository and commit the change.";
};
function safe(v=""){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
init();
