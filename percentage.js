document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('calculate').addEventListener('click',()=>{
 const p=Number(document.getElementById('percent').value), n=Number(document.getElementById('amount').value);
 const error=document.getElementById('error'), result=document.getElementById('result');error.textContent='';result.hidden=true;
 const pv=document.getElementById('percent').value,av=document.getElementById('amount').value;
 if(pv.trim()===''||av.trim()===''||!Number.isFinite(p)||!Number.isFinite(n)){error.textContent='Please enter valid numbers in both fields.';return;}
 document.getElementById('answer').textContent=String(Number((p/100*n).toFixed(8)));
 result.hidden=false;
});