const name = (prompt('Adınız nedir?') || '').trim();
document.getElementById('myName').textContent = name || 'misafir';

const days = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];

function showTime() {
  const now = new Date();
  const time = now.toLocaleTimeString('tr-TR', { hour12: false });
  document.getElementById('myClock').textContent = `${time} ${days[now.getDay()]}`;
}

showTime();
setInterval(showTime, 1000);
