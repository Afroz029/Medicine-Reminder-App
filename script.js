let reminders = JSON.parse(localStorage.getItem("reminders")) || [];

function renderReminders(){
  const list = document.getElementById('reminderList'); 
  list.innerHTML='';
  // group by date
  const grouped = {};
  reminders.forEach(r=>{
    if(!grouped[r.date]) grouped[r.date]=[];
    grouped[r.date].push(r);
  });
  const sortedDates = Object.keys(grouped).sort();
  sortedDates.forEach(date=>{
    const groupDiv=document.createElement('div');groupDiv.className='date-group';
    const title=document.createElement('div');title.className='date-title';title.textContent='📅 '+date;groupDiv.appendChild(title);
    grouped[date].forEach((r,i)=>{
      const div=document.createElement('div');div.className='reminder';
      div.innerHTML=`<span>⏰ ${r.time} 💊 ${r.name} (${r.dosage})</span>
      <button class='delete-btn' onclick='deleteReminder("${date}",${i})'>Delete</button>`;
      groupDiv.appendChild(div);
    });
    list.appendChild(groupDiv);
  });
}

function addReminder(){
  const name=document.getElementById('medicineName').value.trim();
  const dosage=document.getElementById('medicineDosage').value.trim();
  const date=document.getElementById('medicineDate').value;
  const time=document.getElementById('medicineTime').value;
  if(!name||!dosage||!date||!time){alert('Enter medicine, dosage, date and time!');return}
  reminders.push({name,dosage,date,time});
  localStorage.setItem('reminders',JSON.stringify(reminders));
  renderReminders();
  document.getElementById('medicineName').value='';
  document.getElementById('medicineDosage').value='';
  document.getElementById('medicineDate').value='';
  document.getElementById('medicineTime').value='';
}

function deleteReminder(date,i){
  let count=0;
  for(let j=0;j<reminders.length;j++){
    if(reminders[j].date===date){
      if(count===i){reminders.splice(j,1);break}
      count++;
    }
  }
  localStorage.setItem('reminders',JSON.stringify(reminders));
  renderReminders();
}

function notifyUser(message){
  document.getElementById('notifySound').play();
  if(Notification.permission==='granted'){new Notification('💊 Medicine Reminder',{body:message})}
  else if(Notification.permission!=='denied'){Notification.requestPermission().then(p=>{if(p==='granted')new Notification('💊 Medicine Reminder',{body:message})})}
  alert(message)
}

setInterval(()=>{
  const now=new Date();
  const currentDate=now.toISOString().slice(0,10);
  const currentTime=now.toTimeString().slice(0,5);
  reminders.forEach(r=>{if(r.date===currentDate&&r.time===currentTime){notifyUser(`Time to take ${r.name} (${r.dosage})`)}})
},60000);

function toggleDarkMode(){document.body.classList.toggle('dark')}
renderReminders();
