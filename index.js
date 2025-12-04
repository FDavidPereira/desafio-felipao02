
function dados(vitoria, derrotas) {
    let saldoVitorias = vitoria - derrotas
    let nivel = classificacao(saldoVitorias)
    return `O Herói tem de saldo de ${saldoVitorias} está no nível de ${nivel}`
}

function classificacao(saldoVitorias) {
    if (saldoVitorias <= 10) {
        return "Ferro"
    } else if (saldoVitorias <= 20) {
        return "Bronze"
    } else if (saldoVitorias <= 50) {
        return "Prata"
    } else if (saldoVitorias <= 80) {
        return "Ouro"
    } else if (saldoVitorias <= 90) {
        return "Diamante"
    } else if (saldoVitorias <= 100) {
        return "Lendario"
    } else {
        return "Imortal"
    }

}


console.log(dados(150, 5))