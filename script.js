function sendToTelegram(e){
e.preventDefault();
const name=document.getElementById('name').value.trim();
const phone=document.getElementById('phone').value.trim();
const message=document.getElementById('message').value.trim();
const text=`Нова заявка%0A%0AІм’я: ${encodeURIComponent(name)}%0AТелефон: ${encodeURIComponent(phone)}%0AЗапит: ${encodeURIComponent(message||'Не вказано')}`;
window.open(`https://t.me/ngskripetcl?text=${text}`,'_blank');
}