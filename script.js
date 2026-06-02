class Parquimetro {
    constructor(valor) {
        this.valor = valor;
    }

    calcular() {
        if (this.valor < 1.00) {
            return {
                mensagem: "Valor insuficiente."
            };
        }

        let tempo = 0;
        let valorCobrado = 0;

        if (this.valor >= 3.00) {
            tempo = 120;
            valorCobrado = 3.00;
        } else if (this.valor >= 1.75) {
            tempo = 60;
            valorCobrado = 1.75;
        } else {
            tempo = 30;
            valorCobrado = 1.00;
        }

        const troco = this.valor - valorCobrado;

        return {
            tempo,
            troco
        };
    }
}

const btnCalcular = document.getElementById("calcular");

btnCalcular.addEventListener("click", () => {
    const valor = parseFloat(document.getElementById("valor").value);

    if (isNaN(valor)) {
        document.getElementById("resultado").innerHTML =
            "Digite um valor válido.";
        return;
    }

    const parquimetro = new Parquimetro(valor);
    const resultado = parquimetro.calcular();

    if (resultado.mensagem) {
        document.getElementById("resultado").innerHTML =
            resultado.mensagem;
    } else {
        document.getElementById("resultado").innerHTML = `
            Tempo: ${resultado.tempo} minutos <br>
            Troco: R$ ${resultado.troco.toFixed(2)}
        `;
    }
});