
const seasonConfig = {
  primavera: { 
    titulo: "🌷 Primavera",
    descricao: "Cores suaves e florais.", 
    img: "https://s.calendarr.com/upload/articles/ja/rd/jardim-colorido-com-borboletas-em-goiania-brasil_c.jpg?width=640"
  },
  verao: { 
    titulo: "☀️ Verão", 
    descricao: "Cores vibrantes e quentes.", 
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" 
  },
  outono: { 
    titulo: "🍁 Outono", 
    descricao: "Tons terrosos e aconchegantes.", 
    img: "https://images.unsplash.com/photo-1476041800959-2f6bb412c8ce?auto=format&fit=crop&w=600&q=80" 
  },
  inverno: { 
    titulo: "❄️ Inverno", 
    descricao: "Tons frios e limpos.", 
    img: "https://www.pragmatismopolitico.com.br/wp-content/uploads/2020/08/frio-brasil.jpg" 
  }
};

window.setSeason = function(season) {
  
  document.body.className = season;
  
  const data = seasonConfig[season];
  document.getElementById('titulo').innerText = data.titulo;
  document.getElementById('descricao').innerText = data.descricao;

  
  document.getElementById('preview-image').src = data.img;
  document.getElementById('preview-image').alt = "Imagem de " + data.titulo;

  addLog("Mudança para " + data.titulo);
}


function addLog(msg) {
  const log = document.getElementById('log');
  const p = document.createElement('p');
  const time = new Date().toLocaleTimeString('pt-BR');
  p.textContent = `[${time}] ${msg}`;
  log.prepend(p);
  
  
  while (log.children.length > 10) {
        log.removeChild(log.lastChild);
    }
}


window.onload = () => {
  const initial = detectSeason();
  setSeason(initial);
  addLog("Estação inicial detectada: " + seasonConfig[initial].titulo);
};

function detectSeason() {
  const month = new Date().getMonth() + 1;
  
  if (month >= 9 && month <= 11) return 'primavera';
  if (month >= 12 || month <= 2) return 'verao';
  if (month >= 3 && month <= 5) return 'outono';
  return 'inverno';
}