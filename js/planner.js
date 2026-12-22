let wk=null;
function info(n){const d=DAYS[n-1],j=week(n),t=j[0].split(", "),i=(n-1)%7;
return[["Learn",d.sub],["Solve",DAILY[n-1]?DAILY[n-1].split(",").map(slug).join(" and ")+" (LeetCode)":"Write today's code from memory in Java"],["Java",i<t.length?t[i]:j[3].split("|")[i%2]],["Revise",n>1?"Redo one solution from "+DAYS[n-2].t:"Write today's key points"]]}
const SPAN=[[0,45],[45,105],[105,135],[135,150]];
const alerts=()=>`<div class="box"><h3>Daily reminder</h3><div class="row"><label>Study time <input type="time" id="time" value="${S.time||"19:00"}"></label></div><div class="row"><button id="ics">Add all days to my calendar</button><button id="remind">${S.remind?"Browser reminder is on":"Turn on browser reminder"}</button></div><small>Calendar reminders work even when this site is closed, once you import the downloaded file into Google Calendar or Outlook. The browser reminder works only while this page is open.</small></div>`;
V.planner=()=>{const w=wk??Math.floor((current()-1)/7);return`<h1>Day-wise planner</h1>${alerts()}<div class="row"><label>Day 1 is on <input type="date" id="start" value="${S.start}"></label><label>Show <select id="wk">${[...Array(10)].map((_,i)=>`<option value="${i}" ${i==w?"selected":""}>Week ${i+1} (Days ${i*7+1} to ${i*7+7})</option>`).join("")}</select></label></div>${DAYS.slice(w*7,w*7+7).map(d=>`<div class="box"><h3>Day ${d.n}: ${d.t}</h3><small>${nice(d.n)}${d.n==current()?" (today)":""}, ${day(d.n).s}</small>${info(d.n).map(([h,x],k)=>`<div class="line"><span><b>${h}:</b> ${x}</span><small>${clock(SPAN[k][0])}</small></div>`).join("")}<p><a href="#day/${d.n}">Open day ${d.n} and tick tasks</a></p></div>`).join("")}`};
const home=V.dashboard;V.dashboard=()=>home()+alerts();
function calendar(){const z=s=>s.replace(/[\\;,]/g,"\\$&"),hm=(S.time||"19:00").replace(":",""),out=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Ayyan Prep//EN"];
for(const d of DAYS){if(dateOf(d.n)<today())continue;const title=z(`Study Day ${d.n}: ${d.t}`);
out.push("BEGIN:VEVENT",`UID:ayyan-day-${d.n}@prep`,`DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g,"")}`,`DTSTART:${dateOf(d.n).replace(/-/g,"")}T${hm}00`,"DURATION:PT150M",`SUMMARY:${title}`,`DESCRIPTION:${info(d.n).map(([h,x],k)=>z(`${clock(SPAN[k][0])} ${h}: ${x}`)).join("\\n")}`,"BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${title}`,"TRIGGER:-PT5M","END:VALARM","END:VEVENT")}
out.push("END:VCALENDAR");return out.map(l=>l.match(/.{1,70}/g).join("\r\n ")).join("\r\n")}
const click=document.onclick;document.onclick=e=>{const id=e.target.id;
if(id=="ics"){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([calendar()],{type:"text/calendar"}));a.download="ayyan-study-reminders.ics";a.click()}
else if(id=="remind"){if(!window.Notification)return alert("This browser does not support reminders. Use the calendar button.");Notification.requestPermission().then(p=>{S.remind=p=="granted";save();keep();if(!S.remind)alert("Notifications were not allowed. Use the calendar button.")})}
else click(e)};
const chg=document.onchange;document.onchange=e=>{if(e.target.id=="wk"){wk=+e.target.value;render()}else chg(e)};
if(typeof window!="undefined")setInterval(()=>{const now=new Date().toTimeString().slice(0,5);if(S.remind&&window.Notification&&Notification.permission=="granted"&&now==(S.time||"19:00")&&S.sent!=today()&&today()>=S.start&&today()<=dateOf(70)){S.sent=today();save();new Notification(`Day ${current()}: ${DAYS[current()-1].t}`,{body:"Time to study. Start with Step 1."})}},20000);
render();
