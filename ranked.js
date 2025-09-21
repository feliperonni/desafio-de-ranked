let vitorias = 147;
let derrotas = 57;

function ranked(vitorias, derrotas) {
  return vitorias - derrotas;
}

function Rank(saldo) {
  if (saldo < 10) {
    return "Ferro";
  } else if (saldo < 20) {
    return "Bronze";
  } else if (saldo < 50) {
    return "Prata";
  } else if (saldo < 80) {
    return "Ouro";
  } else if (saldo < 90) {
    return "Diamante";
  } else if (saldo < 100) {
    return "Lendário";
  } else {
    return "Imortal";
  }
}

let saldo = ranked(vitorias, derrotas);
let rank = Rank(saldo);

console.log(`Você tem um saldo de ${saldo} partidas vencidas. Ranked: ${rank}`);
