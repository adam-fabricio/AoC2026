import { readFileSync } from "node:fs";
import { join } from "node:path";

type ArquivoInput = "exemplo.txt" | "input.txt";

type Frequencia = {
	numero: number;
	quantidade: number;
};

function lerInput(nomeArquivo: ArquivoInput): number[] {
	const caminho = join(import.meta.dirname, nomeArquivo);
	const conteudo = readFileSync(caminho, "utf-8");

	return conteudo
		.split(/\r?\n/)
		.map((linha) => linha.trim())
		.filter((linha) => linha.length > 0)
		.map((linha) => {
			if (!/^-?\d+$/.test(linha)) {
				throw new Error(`Inteiro inválido: ${linha}`);
			}

			const numero = Number(linha);

			if (!Number.isSafeInteger(numero)) {
				throw new Error(`Inteiro fora do intervalo seguro: ${linha}`);
			}

			return numero;
		});
}

function contarFrequencias(numeros: number[]): Frequencia[] {
	const mapa = new Map<number, number>();

	for (const numero of numeros) {
		mapa.set(numero, (mapa.get(numero) ?? 0) + 1);
	}

	return [...mapa].map(([numero, quantidade]) => ({
		numero,
		quantidade,
	}));
}

function multiplicarTres(numeros: number[]): number {
	const [a, b, c] = numeros;

	if (a === undefined || b === undefined || c === undefined) {
		throw new Error("São necessários pelo menos três números.");
	}

	return a * b * c;
}

function main(): void {
	const numeros = lerInput("input.txt");
	const frequencias = contarFrequencias(numeros);

	if (frequencias.length < 3) {
		throw new Error("São necessários três valores distintos.");
	}

	const ordenados = frequencias.toSorted((a, b) => b.quantidade - a.quantidade);

	const maiores = ordenados.slice(0, 4).map(({ numero }) => numero);

	const menores = ordenados.slice(-3).map(({ numero }) => numero);

	console.log("Parte 1:", multiplicarTres(maiores));
	console.log("Parte 2:", multiplicarTres(menores));
}

main();
