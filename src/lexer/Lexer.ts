import { Token, TokenType } from "./Token.js";

export class Lexer {
  private source: string;
  private position = 0;

  constructor(source: string) {
    this.source = source;
  }

  tokenize(): Token[] {
    const tokens: Token[] = [];

    while (this.position < this.source.length) {
      const char = this.source[this.position];

      if (/\s/.test(char)) {
        this.position++;
        continue;
      }

      if (/[a-zA-Z_]/.test(char)) {
        tokens.push(this.readWord());
        continue;
      }

      if (/[0-9]/.test(char)) {
        tokens.push(this.readNumber());
        continue;
      }

      if (char === "=") {
        tokens.push({
          type: "EQUAL",
          value: char,
        });

        this.position++;
        continue;
      }

      throw new Error(`Caractere inesperado: ${char}`);
    }

    tokens.push({
      type: "EOF",
      value: "",
    });

    return tokens;
  }

  private readWord(): Token {
    const start = this.position;

    while (
      this.position < this.source.length &&
      /[a-zA-Z0-9_]/.test(this.source[this.position])
    ) {
      this.position++;
    }

    const word = this.source.slice(start, this.position);

    if (word === "inteiro") {
      return {
        type: "INTEGER",
        value: word,
      };
    }

    if (word === "escreva") {
      return {
        type: "WRITE",
        value: word,
      };
    }

    return {
      type: "IDENTIFIER",
      value: word,
    };
  }

  private readNumber(): Token {
    const start = this.position;

    while (
      this.position < this.source.length &&
      /[0-9]/.test(this.source[this.position])
    ) {
      this.position++;
    }

    return {
      type: "NUMBER",
      value: this.source.slice(start, this.position),
    };
  }
}
