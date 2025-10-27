let modoDeJogo;
let superTonhao;
let numeroDeCartas = 0;
let nCartasNaMao = 0;
let cartasSuas = [];
let containerDeCartaVazio = [5, 4, 3, 2, 1];
let podeComprar = true;
let imagemDaCartaAgradavel;
let slotsDaPilha = [1, 2, 3];
let imagemDaCartaDescartada;
let qualCarta;
let personagemE;
let cartasDescartadas = [];
let pegarAmostra;

function verCartasEDetalhes() {
    mostrarElementos('cartaBienvenuVisivel', 'cartaJavertVisivel', 'cartaJevalianVisivel');
    esconderElementos('jogoEmSi', 'verCartas');
}

function cartaBienvenuDetalhes() {
    mostrarElementos('infoB');
    esconderElementos('cartaBienvenuVisivel', 'cartaJavertVisivel', 'cartaJevalianVisivel');
}

function cartaJevalianDetalhes() {
    tocarAudio('./img/falaDoJevalian.ogg');
    mostrarElementos('infoJe');
    esconderElementos('cartaJavertVisivel', 'cartaJevalianVisivel', 'cartaBienvenuVisivel');
}

function cartaJavertDetalhes() {
    tocarAudio('./img/falaDoJavert.ogg');
    mostrarElementos('infoJa');
    esconderElementos('cartaJavertVisivel', 'cartaJevalianVisivel', 'cartaBienvenuVisivel');
}

function checarPerda() {
    if (nCartasNaMao >= 5 && slotsDaPilha.length <= 0 && podeComprar == false) {
        perder();
    } else {
        console.log('nao')
    }
}

function perder() {
    ultilizarMeuDelicia('meuDelicia', './img/vocePerdeu.mp4', 40000);
}

function checarVitoria() {
    const requeridas = ['Jevalian', 'Javert', 'Bienvenu'];
    const venceu = requeridas.every(nome => cartasSuas.includes(nome));

    if (venceu) {
        vitoria();
    } else {
        perder();
    }
}

function vitoria() {
    ultilizarMeuDelicia('meuDelicia', './img/vitoria!!!.mp4', 40000);
}

function mostrarPegar(qual) {
    checarPerda();
    mostrarElementos(`pegar${qual}`);
}

function clicarCarta5() {
    checarPerda();
    const carta = document.getElementById('Bcarta5');
    if (carta.style.backgroundImage != '') {
        mostrarElementos('descartar5', 'rasgar5');
    } else {
        tocarAudio('./img/somDoJogar.mp3');
    }
}

function clicarCarta4() {
    checarPerda();
    const carta = document.getElementById('Bcarta4');
    if (carta.style.backgroundImage != '') {
        mostrarElementos('descartar4', 'rasgar4');
    } else {
        tocarAudio('./img/somDoJogar.mp3');
    }
}

function clicarCarta3() {
    checarPerda();
    const carta = document.getElementById('Bcarta3');
    if (carta.style.backgroundImage != '') {
        mostrarElementos('descartar3', 'rasgar3');
    } else {
        tocarAudio('./img/somDoJogar.mp3');
    }
}

function clicarCarta2() {
    checarPerda();
    const carta = document.getElementById('Bcarta2');
    if (carta.style.backgroundImage != '') {
        mostrarElementos('descartar2', 'rasgar2');
    } else {
        tocarAudio('./img/somDoJogar.mp3');
    }
}

function clicarCarta1() {
    checarPerda();
    const carta = document.getElementById('Bcarta1');
    if (carta.style.backgroundImage != '') {
        mostrarElementos('descartar1', 'rasgar1');
    } else {
        tocarAudio('./img/somDoJogar.mp3');
    }
}

function botaoX() {
    esconderElementos('X', 'gradienteCartas', 'Bcarta1', 'Bcarta2', 'Bcarta3', 'Bcarta4', 'Bcarta5', 'descartar5', 'descartar4', 'descartar3', 'descartar2', 'descartar1', 'rasgar5', 'rasgar4', 'rasgar3', 'rasgar2', 'rasgar1');
    mostrarElementos('botaoMC', 'maozinha', 'baralho');
}

function botaoXPequeno() {
    esconderElementos('XPequeno', 'pegar1', 'pegar2', 'pegar3');
}

function menuCartasInGame() {
    checarPerda();
    esconderElementos('botaoMC', 'maozinha', 'baralho');
    mostrarElementos('X', 'gradienteCartas', 'Bcarta1', 'Bcarta2', 'Bcarta3', 'Bcarta4', 'Bcarta5');
}

function comecar() {
    esconderElementos('textoInicial', 'comecar');
    vitoriaOuPerda('meuContainer', './img/superMestre.mp4', 6000);
    tocarAudioSemParar('./img/musicaTema.mp3');
    setTimeout(() => {
        mostrarElementos('titulaoMestre', 'jogar');
    }, 3000);
}

function selecionarNomeDaCarta() {
    let stringSelecionada = Math.floor(Math.random() * 3) + 1;
    let nome;
    if (stringSelecionada === 1) {
        nome = 'Jevalian';
    } else if (stringSelecionada === 2) {
        nome = 'Bienvenu';
    } else {
        nome = 'Javert';
    }
    return nome;
}

function selecionarCartaSua() {
    let nomeDaCarta = selecionarNomeDaCarta();
    if (nCartasNaMao <= 1) {
        mostrarElementos('botaoMC');
    }
    nCartasNaMao++;
    if (nCartasNaMao >= 1) {
        imagemDaCartaAgradavel = `./img/${nomeDaCarta}.png`;
    }
    console.log(nCartasNaMao);
    return nomeDaCarta;
}

function naoDeixarComprar() {
    ultilizarMeuDelicia('baralho', './img/naoCompra.mp4', 3500);
}

function comprarCartaEspecifica(especie) {
        let srcDaCartaE;
        const cartaComprada = especie;
        if (cartaComprada === 'Jevalian') {
            personagemE = 'Jevalian';
            cartasSuas.push(personagemE);
            srcDaCartaE = './img/cartaJevalian.png';
            ultilizarMeuDelicia('meuDelicia', './img/comprarJevalian.mp4', 3000);
        } else if (cartaComprada === 'Bienvenu') {
            personagemE = 'Bienvenu';
            cartasSuas.push(personagemE);
            srcDaCartaE = './img/cartaBienvenu.png';
            ultilizarMeuDelicia('meuDelicia', './img/comprarBienvenu.mp4', 3000);
        } else {
            personagemE = 'Javert';
            cartasSuas.push(personagemE);
            srcDaCartaE = './img/cartaJavert.png';
            ultilizarMeuDelicia('meuDelicia', './img/comprarJavert.mp4', 3000);
        }
        console.log(cartaComprada);
        
        criarCarta('maozinha', srcDaCartaE, personagemE, containerDeCartaVazio[0], srcDaCartaE, `container__carta${containerDeCartaVazio[0]}`);
        const carta = document.getElementById(`Bcarta${containerDeCartaVazio[0]}`);
        console.log(carta);
        carta.style.backgroundImage = `url(${imagemDaCartaAgradavel})`;
        carta.style.backgroundSize = 'cover';
        carta.style.backgroundPosition = 'center';
        containerDeCartaVazio.shift();
        console.log(containerDeCartaVazio);
        podeComprar = true;
}

function comprarCarta() {
    checarPerda();
    if (containerDeCartaVazio.length == 0 || podeComprar == false) {
        naoDeixarComprar();
    } else {
        let srcDaCarta;
        let personagem;
        const cartaComprada = selecionarCartaSua();
        if (cartaComprada === 'Jevalian') {
            personagem = 'Jevalian';
            cartasSuas.push(personagem);
            srcDaCarta = './img/cartaJevalian.png';
            ultilizarMeuDelicia('meuDelicia', './img/comprarJevalian.mp4', 3000);
        } else if (cartaComprada === 'Bienvenu') {
            personagem = 'Bienvenu';
            cartasSuas.push(personagem);
            srcDaCarta = './img/cartaBienvenu.png';
            ultilizarMeuDelicia('meuDelicia', './img/comprarBienvenu.mp4', 3000);
        } else {
            personagem = 'Javert';
            cartasSuas.push(personagem);
            srcDaCarta = './img/cartaJavert.png';
            ultilizarMeuDelicia('meuDelicia', './img/comprarJavert.mp4', 3000);
        }
        console.log(cartaComprada);
        
        criarCarta('maozinha', srcDaCarta, personagem, containerDeCartaVazio[0], srcDaCarta, `container__carta${containerDeCartaVazio[0]}`);
        const carta = document.getElementById(`Bcarta${containerDeCartaVazio[0]}`);
        console.log(carta);
        carta.style.backgroundImage = `url(${imagemDaCartaAgradavel})`;
        carta.style.backgroundSize = 'cover';
        carta.style.backgroundPosition = 'center';
        containerDeCartaVazio.shift();
        console.log(containerDeCartaVazio);
        podeComprar = false;
    }
}

function sozinho() {
    pararAudio();
    superTonhao = 'Sozinho';
    modoDeJogo = 2;
    comecarJogo();
    esconderElementos('sozinho', 'multiJogador');
    
}

function criarCarta(idContainer, src, infoCarta, idCarta, altText, cssClass) {
    const container = document.getElementById(idContainer);
    if (!container) return null;

    const img = document.createElement('img');
    img.src = src;
    img.dataset.cartaInfo = infoCarta;
    img.id = idCarta;
    img.alt = altText || '';
    img.className = cssClass || 'minha-imagem';

    container.appendChild(img);
    return img;
}

function criarCartaDescartada(cartaEscolhida) {
    let dataDoDescarte;
    const cartaD = document.getElementById(cartaEscolhida);
    if (cartaD.style.backgroundImage == 'url("./img/Jevalian.png")') {
        dataDoDescarte = 'Jevalian';
    } else if (cartaD.style.backgroundImage == 'url("./img/Bienvenu.png")') {
        dataDoDescarte = 'Bienvenu';
    } else {
        dataDoDescarte = 'Javert';
    }
    console.log(cartaD.style.backgroundImage);
    imagemDaCartaDescartada = cartaD.style.backgroundImage;
    if (slotsDaPilha.length <= 0) {
        tocarAudio('./img/somDoJogar.mp3');
    } else {
    let coordenadorDeDescarte = [`${imagemDaCartaDescartada}`, `mostrarPegar(${slotsDaPilha[0]})`, `container__descartado${slotsDaPilha[0]}`, `cartaD${slotsDaPilha[0]}`, dataDoDescarte];
    coordenarCartaDescartada('pilhaDeDescarte', coordenadorDeDescarte);
    }
}

//poder jevalian: mostrar cartas do oponente
//poder bienvenu: comprar carta
//poder javert: excluir carta do oponente



function rasgar(carta) {
    const cartaEscolhida = document.getElementById(carta);
    if (cartaEscolhida.style.backgroundImage == 'url(./img/Jevalian.png)') {

    }
}

function rasgar1() {
    esconderElementos('descartar5', 'rasgar5');
    rasgar('5');
}

function pegar(carta) {
    esconderElementos('pegar1', 'pegar2', 'pegar3');
    const cartaE = document.getElementById(`cartaD${carta}`)
    if (nCartasNaMao >= 5) {
        tocarAudio('./img/somDoJogar.mp3');
    } else {
        nCartasNaMao++;
        comprarCartaEspecifica(cartaE.dataset.cartaInfo);
        cartaE.remove();
    }
}

function descartar5() {
    esconderElementos('descartar5', 'rasgar5');
    if (slotsDaPilha.length <= 0) {
        tocarAudio('./img/somDoJogar.mp3');
    } else {
        nCartasNaMao = nCartasNaMao - 1;
        containerDeCartaVazio.push(5);
        console.log(nCartasNaMao);
        qualCarta = 5;
        criarCartaDescartada('Bcarta5');
        const carta5 = document.getElementById('Bcarta5');
        console.log(carta5.style.backgroundImage);
        carta5.style.backgroundImage = '';
        podeComprar = true;

        const cartinhaDeletavel = document.getElementById('5');
        if (cartinhaDeletavel) {
            cartinhaDeletavel.remove();
        }
    }
}

function descartar4() {
    esconderElementos('descartar4', 'rasgar4');
    if (slotsDaPilha.length <= 0) {
        tocarAudio('./img/somDoJogar.mp3');
    } else {
        nCartasNaMao = nCartasNaMao - 1;
        containerDeCartaVazio.push(4);
        console.log(nCartasNaMao);
        qualCarta = 4;
        criarCartaDescartada('Bcarta4');
        const carta4 = document.getElementById('Bcarta4');
        carta4.style.backgroundImage = '';
        podeComprar = true;

        const cartinhaDeletavel = document.getElementById('4');
            if (cartinhaDeletavel) {
                cartinhaDeletavel.remove();
            }
    }
}

function descartar3() {
    esconderElementos('descartar3', 'rasgar3');
    if (slotsDaPilha.length <= 0) {
        tocarAudio('./img/somDoJogar.mp3');
    } else {
        nCartasNaMao = nCartasNaMao - 1;
        containerDeCartaVazio.push(3);
        console.log(nCartasNaMao);
        qualCarta = 3;
    criarCartaDescartada('Bcarta3');
    const carta3 = document.getElementById('Bcarta3');
    carta3.style.backgroundImage = '';
        podeComprar = true;

    const cartinhaDeletavel = document.getElementById('3');
        if (cartinhaDeletavel) {
            cartinhaDeletavel.remove();
        }
    }

}

function descartar2() {
    esconderElementos('descartar2', 'rasgar2');
    if (slotsDaPilha.length <= 0) {
        tocarAudio('./img/somDoJogar.mp3');
    } else {
        nCartasNaMao = nCartasNaMao - 1;
        containerDeCartaVazio.push(2);
        console.log(nCartasNaMao);
        qualCarta = 2;
    criarCartaDescartada('Bcarta2');
    const carta2 = document.getElementById('Bcarta2');
    carta2.style.backgroundImage = '';
        podeComprar = true;

    const cartinhaDeletavel = document.getElementById('2');
        if (cartinhaDeletavel) {
            cartinhaDeletavel.remove();
        }
    }

}

function descartar1() {
    esconderElementos('descartar1', 'rasgar1');
    if (slotsDaPilha.length <= 0) {
        tocarAudio('./img/somDoJogar.mp3');
    } else {
        nCartasNaMao = nCartasNaMao - 1;
        containerDeCartaVazio.push(1);
        console.log(nCartasNaMao);
        qualCarta = 1;
    criarCartaDescartada('Bcarta1');
    const carta1 = document.getElementById('Bcarta1');
    carta1.style.backgroundImage = '';
        podeComprar = true;

    const cartinhaDeletavel = document.getElementById('1');
        if (cartinhaDeletavel) {
            cartinhaDeletavel.remove();
        }
    }

}

function coordenarCartaDescartada(idContainer, cartaId) {
    const container = document.getElementById(idContainer);
    if (!container) return null;

    slotsDaPilha.shift();

    const button = document.createElement('button');
    button.style.backgroundImage = cartaId[0];
    button.style.backgroundSize = 'cover';
    button.style.backgroundPosition = 'center';
    button.setAttribute('onclick', cartaId[1]);
    button.className = cartaId[2];
    button.id = cartaId[3];
    button.dataset.cartaInfo = cartaId[4];

    container.appendChild(button);
    return button;
}


function comecarJogo() {
    ultilizarMeuDelicia('meuDelicia', `./img/arena${superTonhao}.mp4`, 9700);
    setTimeout(() => {
        mostrarElementos('pilhaDeDescarte', 'baralho', 'arena', 'arenaImage', 'coco', 'maozinha', 'checarVitoria');
    }, 9600);
}

function jogar() {
    esconderElementos('titulaoMestre', 'jogar');
    ultilizarMeuDelicia('meuDelicia', './img/menu2.mp4', 5000);
    setTimeout(() => {
        tocarAudio('./img/barulhoMenu2.mp3');
    }, 2900);
    setTimeout(() => {
        mostrarElementos('jogoEmSi', 'verCartas');
    }, 4899);
}

function modosDeJogo() {
    esconderElementos('jogoEmSi', 'verCartas');
    mostrarElementos('multiJogador', 'sozinho');
}

function esconderElementos(...ids) {
    ids.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.style.display = 'none';
        }
    });
}

function mostrarElementos(...ids) {
    ids.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.style.display = 'block';
        }
    });
}

function vitoriaOuPerda(idContainer, videoSrc, tempoMs) {
    const container = document.getElementById(idContainer);
    if (container) {
        const video = document.createElement('video');
        video.src = videoSrc;
        video.autoplay = true;
        video.controls = false;
        video.style.width = '100%';
        video.style.height = '100%';
        video.style.objectFit = 'cover';

        container.appendChild(video);

        setTimeout(() => {
            container.removeChild(video);
        }, tempoMs);
    }
}


function trocarPorVideo(id, videoSrc) {
    const img = document.getElementById(id);
    if (img) {
        const video = document.createElement('video');
        video.autoplay = true;
        video.src = videoSrc;
        video.controls = false;
        video.width = 400;
        video.height = 400;
        img.parentNode.replaceChild(video, img);
    }
}

function tocarAudio(caminho) {
    const audio = new Audio(caminho);
    audio.play();
}

function pararAudio() {
    if (audioAtual) {
        audioAtual.pause();
        audioAtual.currentTime = 0;
        audioAtual = null;
    }
}

function tocarAudioSemParar(caminho) {
    audioAtual = new Audio(caminho);
    audioAtual.loop = true;
    audioAtual.play();
}

function ultilizarMeuDelicia(idcontainer, videoSrc, tempoMs) {
    const container = document.getElementById(idcontainer);
    if (container) {
        const video = document.createElement('video');
        video.src = videoSrc;
        video.autoplay = true;
        video.controls = false;
        video.style.width = '100%';
        video.style.height = '100%';
        video.style.objectFit = 'cover';

        container.appendChild(video);

        setTimeout(() => {
            container.removeChild(video);
        }, tempoMs);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('checarVitoria');
    if (btn) {
        btn.addEventListener('click', () => {
            console.log('botao checarVitoria clicado');
            checarVitoria();
        });
    }
});