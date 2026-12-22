import { readFileSync } from "node:fs";
import { join } from "node:path";

type TipoEntrada = "teste" | "input";

function lerInput(tipo: TipoEntrada): string[] {
	const nomeArquivo = tipo === "teste" ? "exemplo.txt" : "input.txt";
	const caminho = join(import.meta.dirname, nomeArquivo);

	return readFileSync(caminho, "utf-8")
		.split(/\r?\n/)
		.map((linha) => linha.trim())
		.filter((linha) => linha.length > 0);
}

function periodoValido(codigo: string, periodo: number): boolean {
	const padrao = new Array<string | null>(periodo).fill(null);
	let indice = 0;

	for (const corAtual of codigo) {
		if (corAtual !== "?") {
			const indicePadrao = indice % periodo;
			const corEsperada = padrao[indicePadrao];

			if (corEsperada === null) {
				padrao[indicePadrao] = corAtual;
			} else if (corEsperada !== corAtual) {
				return false;
			}
		}
		indice++;
	}

	return true;
}

function menorSequenciaInstrucoes(codigo: string): number {
	for (let periodo = 1; periodo <= codigo.length; periodo++) {
		if (periodoValido(codigo, periodo)) {
			return periodo;
		}
	}
	return codigo.length;
}

function main(): void {
	const linhas = lerInput("input");

	const parte1 = linhas.reduce(
		(total, linha) => total + menorSequenciaInstrucoes(linha),
		0,
	);
	console.log("Parte 1:", parte1);

	const codigoGigante = linhas.join("");
	console.log("Parte 2:", menorSequenciaInstrucoes(codigoGigante));
}

main();
