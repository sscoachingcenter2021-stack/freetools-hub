const dob=document.getElementById('dob'), btn=document.getElementById('calculate'), error=document.getElementById('error'), result=document.getElementById('result');
document.getElementById('year').textContent=new Date().getFullYear();
dob.max=new Date().toISOString().slice(0,10);
btn.addEventListener('click',()=>{
 error.textContent=''; result.hidden=true;
 if(!dob.value){error.textContent='Please select your date of birth.';return;}
 const birth=new Date(dob.value+'T00:00:00'), today=new Date(); today.setHours(0,0,0,0);
 if(Number.isNaN(birth.getTime())||birth>today){error.textContent='Please enter a valid date that is not in the future.';return;}
 let y=today.getFullYear()-birth.getFullYear(), m=today.getMonth()-birth.getMonth(), d=today.getDate()-birth.getDate();
 if(d<0){m--;const daysInPrevMonth=new Date(today.getFullYear(),today.getMonth(),0).getDate();d+=daysInPrevMonth;}
 if(m<0){y--;m+=12;}
 document.getElementById('years').textContent=y;document.getElementById('months').textContent=m;document.getElementById('days').textContent=d;
 const next=new Date(today.getFullYear(),birth.getMonth(),birth.getDate());if(next<today)next.setFullYear(next.getFullYear()+1);
 const diff=Math.ceil((next-today)/86400000);
 document.getElementById('next-birthday').textContent=diff===0?'Happy birthday!':`${diff} day(s) until your next birthday.`;
 result.hidden=false;
});