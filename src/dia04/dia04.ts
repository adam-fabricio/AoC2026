import { readFileSync } from "node:fs";
import { join } from "node:path";

function lerInput(tipo: string): string[] {
	const nomeArquivo = tipo === "teste" ? "exemplo.txt" : "input.txt";

	const caminho = join(import.meta.dirname, nomeArquivo);
	const conteudo = readFileSync(caminho, "utf-8");

	return conteudo
		.split(/\r?\n/)
		.map((linha) => linha.trim())
		.filter((linha) => linha.length > 0);
}

function divideCodigoDeBarras(
	codigoDeBarras: string,
	tamanho: number,
): string[] {
	const listaCodigosDeBarras: string[] = [];
	for (let i = 0; i < codigoDeBarras.length; i += tamanho) {
		const subCodigosDeBarras = codigoDeBarras.slice(i, i + tamanho);
		listaCodigosDeBarras.push(subCodigosDeBarras);
	}

	return listaCodigosDeBarras;
}

function menorSequenciaInstrucoes(codigoDeBarras: string, tamanho = 0): number {
	tamanho++;
	const listaCodigosDeBarras = divideCodigoDeBarras(codigoDeBarras, tamanho);

	const instrucoes = new Array(tamanho).fill("?");
	for (const subCodigoDeBarra of listaCodigosDeBarras) {
		for (let j = 0; j < tamanho; j++) {
			if (j >= subCodigoDeBarra.length) {
				return tamanho;
			}
			if (subCodigoDeBarra[j] === "?") {
			} else if (instrucoes[j] === "?") {
				instrucoes[j] = subCodigoDeBarra[j];
			} else if (instrucoes[j] !== subCodigoDeBarra[j]) {
				return menorSequenciaInstrucoes(codigoDeBarras, tamanho);
			}
		}
	}
	return tamanho;
}

function normalizaCodigoDeBarras(codigoDeBarras: string): string {
	while (
		codigoDeBarras.startsWith("?") &&
		codigoDeBarras.replaceAll("?", "").length > 0
	) {
		codigoDeBarras = codigoDeBarras.slice(1) + codigoDeBarras[0];
	}
	return codigoDeBarras;
}

function calculaInstrucoes(entrada: string[]): number {
	let totalInstrucoes = 0;
	for (const codigoDeBarras of entrada) {
		const codigoDeBarrasNormalizado = normalizaCodigoDeBarras(codigoDeBarras);
		const menorSequencia = menorSequenciaInstrucoes(codigoDeBarrasNormalizado);
		totalInstrucoes += menorSequencia;
	}
	return totalInstrucoes;
}

function main(): void {
	const entrada = lerInput("input");
	console.log("parte 1: ", calculaInstrucoes(entrada));
	const entradaConcatenada = entrada.join("").split("\n");
	console.log("parte 2: ", calculaInstrucoes(entradaConcatenada));
}

main();
