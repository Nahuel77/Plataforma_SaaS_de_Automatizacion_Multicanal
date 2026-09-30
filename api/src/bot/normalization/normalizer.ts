import { NormalizedMessage } from "../types/bot.types";

const abbreviations: Record<string, string> = {
    q: "que",
    vc: "voce",
    vcs: "voces",
    pq: "porque",
    tb: "tambem",
    tmb: "tambem",
    hj: "hoje",
    qto: "quanto",
    qnt: "quanto",
    dps: "depois",
    agr: "agora",
    obg: "obrigado",
    blz: "beleza",
};

export class MessageNormalizer {

    normalize(text: string): NormalizedMessage {
        const original = text;

        let normalized = text
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/\s+/g, " ")
            .trim();

        const tokens = normalized
            .split(" ")
            .map(token => abbreviations[token] ?? token);

        normalized = tokens.join(" ");

        return {
            original,
            normalized,
            tokens,
        };
    }
}

