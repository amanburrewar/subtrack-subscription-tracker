export function nextRenewal(startDate, cycle, fromDate = new Date()) {
 const start=new Date(startDate), from=new Date(fromDate), months=cycle==='yearly'?12:cycle==='monthly'?1:null;
 if(Number.isNaN(start.getTime()))throw new Error('Invalid start date'); if(!months)throw new Error('Invalid billing cycle');
 const addFromAnchor=n=>{const day=start.getUTCDate(),year=start.getUTCFullYear(),month=start.getUTCMonth()+n,target=new Date(Date.UTC(year,month,1));target.setUTCDate(Math.min(day,new Date(Date.UTC(target.getUTCFullYear(),target.getUTCMonth()+1,0)).getUTCDate()));return target};
 if(start>=from)return start; const elapsed=(from.getUTCFullYear()-start.getUTCFullYear())*12+from.getUTCMonth()-start.getUTCMonth();let periods=Math.floor(elapsed/months),next=addFromAnchor(periods*months);while(next<from){periods++;next=addFromAnchor(periods*months)}return next;
}
