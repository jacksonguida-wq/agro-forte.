// Projeto Agrinho Paraná 2026
// Tema: Agro forte, futuro sustentável: equilíbrio entre produção e meio ambiente

let arvores = [];
let producaoCount = 0;
let equilibrio = 50; // 50 é o centro perfeito (equilíbrio)
let mensagem = "Busque o equilíbrio!";
let estadoJogo = "TELA_EXPLICA"; // Controla as telas: 'TELA_EXPLICA' ou 'JOGO'

function setup() {
  createCanvas(800, 500);
  // Inicializa algumas árvores nativas na tela
  for (let i = 0; i < 5; i++) {
    arvores.push(new ElementoAgro(random(50, width - 50), random(300, 430), 'nativa'));
  }
}

function draw() {
  if (estadoJogo === "TELA_EXPLICA") {
    desenharTelaExplicativa();
  } else if (estadoJogo === "JOGO") {
    desenharSimulador();
  }
}

// --- TELA EXPLICATIVA INICIAL ---
function desenharTelaExplicativa() {
  background(240, 248, 255); // Fundo azul bem claro
  
  // Detalhes decorativos de fundo
  fill(200, 230, 201);
  noStroke();
  rect(0, 350, width, 150);
  
  // Título Principal
  textAlign(CENTER, TOP);
  fill(34, 139, 34); // Verde agro
  textSize(28);
  textStyle(BOLD);
  text("PROJETO AGRINHO PARANÁ 2026", width / 2, 40);
  
  // Subtítulo / Tema
  fill(100, 100, 100);
  textSize(16);
  textStyle(ITALIC);
  text("Tema: Agro forte, futuro sustentável: equilíbrio entre produção e meio ambiente", width / 2, 80);
  
  // Caixa de Explicação
  fill(255);
  stroke(34, 139, 34);
  strokeWeight(2);
  rect(50, 120, 700, 240, 10);
  
  // Texto de Contexto
  noStroke();
  fill(50);
  textStyle(NORMAL);
  textSize(15);
  textAlign(LEFT, TOP);
  
  let textoIntro = 
    "Bem-vindo ao Simulador de Equilíbrio Agroambiental!\n\n" +
    "O grande desafio do campo hoje é produzir alimentos para o mundo enquanto preservamos " +
    "nossas florestas, rios e a biodiversidade. O excesso de produção sem manejo degrada a natureza, " +
    "mas a falta de produção gera escassez.\n\n" +
    "COMO JOGAR:\n" +
    "• Clique no solo (área verde) para plantar alimentos (Milho).\n" +
    "• Cada clique aumenta a produção, mas puxa a barra para o lado INDUSTRIAL.\n" +
    "• Pare de plantar para dar tempo da natureza se recuperar e plantar árvores nativas sozinha!\n" +
    "• Mantenha o indicador o mais próximo possível do CENTRO (Verde).";
  
  text(textoIntro, 70, 140, 660, 220);
  
  // Botão Iniciar
  let botaoX = width / 2 - 100;
  let botaoY = 390;
  let botaoL = 200;
  let botaoA = 50;
  
  // Efeito de hover no botão
  if (mouseX > botaoX && mouseX < botaoX + botaoL && mouseY > botaoY && mouseY < botaoY + botaoA) {
    fill(46, 204, 113);
    cursor(HAND);
  } else {
    fill(34, 139, 34);
    cursor(ARROW);
  }
  
  rect(botaoX, botaoY, botaoL, botaoA, 8);
  
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(18);
  textStyle(BOLD);
  text("INICIAR SIMULAÇÃO", width / 2, botaoY + botaoA / 2);
}

// --- SIMULADOR PRINCIPAL ---
function desenharSimulador() {
  cursor(ARROW);
  
  // 1. Céu e Sol
  background(135, 206, 235); 
  fill(255, 223, 0);
  noStroke();
  ellipse(700, 80, 80, 80);

  // 2. Montanhas ao fundo
  fill(100, 160, 100);
  triangle(-50, 300, 200, 150, 450, 300);
  triangle(350, 300, 600, 180, 850, 300);

  // 3. Solo (Chão)
  fill(34, 139, 34);
  rect(0, 280, width, 220);
  fill(139, 69, 19); // Linha de terra fértil
  rect(0, 480, width, 20);

  // 4. Atualizar e desenhar elementos da fazenda/natureza
  for (let i = arvores.length - 1; i >= 0; i--) {
    arvores[i].exibir();
    arvores[i].crescer();
    
    // Elementos de produção colhidos somem depois de um tempo
    if (arvores[i].tipo === 'producao' && arvores[i].tempo > 200) {
      arvores.splice(i, 1);
    }
  }

  // 5. Lógica do Ecossistema (Meio Ambiente se recupera devagar)
  if (frameCount % 60 === 0) {
    if (equilibrio > 50) equilibrio -= 1.5; // Tende a voltar ao centro se estiver muito industrial
    if (equilibrio < 50) equilibrio += 0.5; // Natureza tentando crescer
    
    // Chance de nascer uma árvore nativa sozinha se estiver bem preservado
    if (random(100) < 20 && equilibrio < 65) {
      arvores.push(new ElementoAgro(random(50, width - 50), random(300, 430), 'nativa'));
    }
  }

  // Trava as bordas do equilíbrio entre 0 e 100
  equilibrio = constrain(equilibrio, 0, 100);

  // 6. Interface Gráfica (HUD)
  desenharPainel();
}

// Controle de cliques do mouse
function mousePressed() {
  if (estadoJogo === "TELA_EXPLICA") {
    // Verifica se clicou no botão "Iniciar"
    if (mouseX > width/2 - 100 && mouseX < width/2 + 100 && mouseY > 390 && mouseY < 440) {
      estadoJogo = "JOGO";
    }
  } else if (estadoJogo === "JOGO") {
    // Lógica original de plantação
    if (mouseY > 290 && mouseY < 460) {
      arvores.push(new ElementoAgro(mouseX, mouseY, 'producao'));
      producaoCount++;
      equilibrio += 5; // Excesso de produção afeta temporariamente o meio ambiente
    }
  }
}

// Painel HUD com a barra de equilíbrio atualizada
function desenharPainel() {
  // Caixa de fundo do painel
  fill(255, 255, 255, 220);
  stroke(0, 50);
  rect(10, 10, 320, 110, 5);
  
  // Textos estatísticos
  noStroke();
  fill(50);
  textAlign(LEFT, TOP);
  textSize(13);
  textStyle(BOLD);
  text("PRODUÇÃO TOTAL: " + producaoCount + " sacas", 20, 20);
  
  // Definindo a mensagem de feedback com base no equilíbrio
  if (equilibrio >= 45 && equilibrio <= 55) {
    mensagem = "Perfeito! Sustentabilidade máxima.";
    fill(0, 128, 0);
  } else if (equilibrio > 55 && equilibrio <= 75) {
    mensagem = "Alerta: Produção intensa. Cuidado!";
    fill(218, 165, 32);
  } else if (equilibrio > 75) {
    mensagem = "Crítico: Desmatamento e esgotamento!";
    fill(200, 0, 0);
  } else {
    mensagem = "Produção baixa. O mercado precisa de comida!";
    fill(70, 130, 180);
  }
  textSize(12);
  text("Status: " + mensagem, 20, 40);

  // Desenho da Barra de Equilíbrio (HUD)
  fill(100);
  text("Preservação", 20, 65);
  textAlign(RIGHT);
  text("Industrial", 320, 65);
  
  // Fundo da barra (Gradiente visual simulado)
  stroke(200);
  strokeWeight(1);
  fill(230);
  rect(20, 80, 300, 15, 3);
  
  // Centro ideal da barra (Linha guia)
  stroke(0, 150, 0);
  line(170, 77, 170, 98);
  
  // Marcador do equilíbrio atual
  noStroke();
  let marcadorX = map(equilibrio, 0, 100, 20, 320);
  
  // Cor do marcador muda conforme o estado
  if (equilibrio >= 45 && equilibrio <= 55) fill(0, 200, 0);
  else if (equilibrio > 55 && equilibrio <= 75) fill(255, 200, 0);
  else fill(255, 0, 0);
  
  ellipse(marcadorX, 87.5, 12, 12);
}

// Classe que controla as plantas e plantações
class ElementoAgro {
  constructor(x, y, tipo) {
    this.x = x;
    this.y = y;
    this.tipo = tipo;
    this.tamanho = 10;
    this.tempo = 0;
  }

  crescer() {
    this.tempo++;
    if (this.tamanho < 40) {
      this.tamanho += 0.2;
    }
  }

  exibir() {
    push();
    translate(this.x, this.y);
    if (this.tipo === 'nativa') {
      // Árvore Nativa (Meio Ambiente) - Tronco e Copa redonda escura
      fill(101, 67, 33);
      rect(-4, 0, 8, this.tamanho * 0.9);
      fill(34, 100, 34);
      ellipse(0, -this.tamanho * 0.2, this.tamanho, this.tamanho);
    } else {
      // Plantação / Milho (Agro) - Caule verde claro e espigas amareladas
      fill(50, 180, 50);
      rect(-2, 0, 4, this.tamanho * 0.9); // Caule flexível
      
      // Quando cresce o suficiente, mostra os frutos amarelos (Milho)
      if (this.tamanho > 25) {
        fill(255, 215, 0); // Cor de milho maduro
        ellipse(3, -this.tamanho * 0.4, 5, 10);
        ellipse(-3, -this.tamanho * 0.2, 5, 10);
      }
    }
    pop();
  }
}