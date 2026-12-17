import { readFileSync } from "node:fs";
import { join } from "node:path";

function lerInput(tipo: number): string[] {
	const nomeArquivo = tipo === 1 ? "input.txt" : "exemplo.txt";

	const caminho = join(import.meta.dirname, nomeArquivo);
	const conteudo = readFileSync(caminho, "utf-8");

	return conteudo
		.split(/\r?\n/)
		.map((linha) => linha.trim())
		.filter((linha) => linha.length > 0);
}

type Posicao = {
	local: string;
	distancia: number;
};

type Padrao = ReadonlyMap<string, number>;

function proximaParada(
	padrao: Padrao,
	posicao: Readonly<Posicao>,
	instrucao: string,
): Posicao {
	const destino = padrao.get(instrucao);
	const localRelativo = padrao.get(posicao.local);

	if (destino === undefined || localRelativo === undefined) {
		throw new Error("Posição inválida");
	}

	const totalPosicoes = padrao.size;

	const distancia =
		(destino - localRelativo + totalPosicoes) % totalPosicoes || totalPosicoes;
	return {
		local: instrucao,
		distancia: posicao.distancia + distancia,
	};
}

function criaOrden(circuito: string[], posicao: string = "r"): string[] {
	const indiceInicial = circuito.indexOf(posicao);

	if (indiceInicial === -1) {
		throw new Error("Posicao invalida");
	}
	return circuito;
}

function ordena(programa: string): string[] {
	let paradas: string[] = [];
	const padrao = "rvbgyo".split("");
	padrao.forEach((chave) => {
		const regex = new RegExp(chave, "g");
		const array = [...programa.matchAll(regex)].flat();
		paradas = [...paradas, ...array];
	});
	return paradas;
}

function main(): void {
	const parte = 0;
	const tipo = 1;

	const entrada = lerInput(tipo);
	const padrao: Padrao = new Map(
		"roygbv".split("").map((sinaleiro, index) => [sinaleiro, index + 1]),
	);

	entrada.forEach((linha) => {
		let programa = linha.split("");
		let posicao: Posicao = {
			local: "r",
			distancia: 0,
		};

		if (!parte) {
			programa = ordena(linha);
		}

		programa.forEach((instrucao) => {
			posicao = proximaParada(padrao, posicao, instrucao);
		});
		console.log(programa);
		console.log(posicao);
	});
}

main();
