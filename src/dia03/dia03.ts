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

function buscaSimetria(
	mapa: string[],
	linha: number,
	coluna: number,
	parte: string,
): number {
	let acumulador = 0;

	const final = parte === "1" ? linha + 1 : mapa.length;

	for (let y = linha; y < final; y++) {
		for (let x = coluna + 1; x < mapa[linha]?.length; x++) {
			if (mapa[y][x] === "#") {
				const distanciaX = x - coluna;
				const distanciaY = y - linha;
				if (
					linha + distanciaX + distanciaY < mapa.length &&
					coluna - distanciaY >= 0 &&
					x - coluna >= 0
				) {
					// console.log(linha, coluna);
					// console.log(y);
					// console.log(x);
					// console.log(distanciaX);
					// console.log(distanciaY);
					// console.log(linha + distanciaX);
					// console.log(coluna - distanciaY);
					// console.log(linha + distanciaY + distanciaX);
					// console.log(distanciaX - coluna);

					if (
						mapa[linha + distanciaX][coluna - distanciaY] === "#" &&
						mapa[linha + distanciaY + distanciaX][x - coluna] === "#"
					)
						acumulador++;
				}
			}
		}
	}
	return acumulador;
}

function localizaSimetria(mapa: string[], parte: string): number {
	let simetria = 0;
	for (let y = 0; y < mapa.length; y++) {
		const linha = mapa[y];
		if (!linha) throw new Error("Entrada vazia");
		for (let x = 0; x < linha.length; x++) {
			const char = linha[x];
			if (char === "#") {
				simetria += buscaSimetria(mapa, y, x, parte);
			} else if (char === ".") {
			} else {
				throw new Error("char vazio");
			}
		}
	}
	return simetria;
}

function main(): void {
	const parte = "2";
	const tipo = "teste";

	const entrada = lerInput(tipo);

	const simetria = localizaSimetria(entrada, parte);
	console.log(simetria);
}

main();
