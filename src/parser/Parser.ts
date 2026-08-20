import { Token } from "../lexer/Token.js";
import { Assignment, Program, Statement, VariableDeclaration, WriteStatement } from "./AST.js";

export class Parser {
  private position = 0;

  constructor(private tokens: Token[]) {}

  parse(): Program {
    const statements: Statement[] = [];

    while (this.current().type !== "EOF") {
      statements.push(this.parseStatement());
    }

    return {
      type: "Program",
      statements,
    };
  }

  private parseStatement(): Statement {
    const token = this.current();

    if (token.type === "INTEGER") {
      return this.parseVariableDeclaration();
    }

    if (token.type === "IDENTIFIER") {
      return this.parseAssignment();
    }

    if (token.type === "WRITE") {
      return this.parseWrite();
    }

    throw new Error(`Comando inesperado: ${token.value}`);
  }

  private parseVariableDeclaration(): VariableDeclaration {
    this.advance();

    const name = this.current();

    if (name.type !== "IDENTIFIER") {
      throw new Error("Esperado nome da variável");
    }

    this.advance();

    return {
      type: "VariableDeclaration",
      variableType: "INTEGER",
      name: name.value,
    };
  }

  private parseAssignment(): Assignment {
    const name = this.current().value;
    this.advance();

    if (this.current().type !== "EQUAL") {
      throw new Error("Esperado '='");
    }

    this.advance();

    const value = this.current();

    if (value.type !== "NUMBER") {
      throw new Error("Esperado número");
    }

    this.advance();

    return {
      type: "Assignment",
      name,
      value: Number(value.value),
    };
  }

  private parseWrite(): WriteStatement {
    this.advance();

    const name = this.current();

    if (name.type !== "IDENTIFIER") {
      throw new Error("Esperado nome da variável");
    }

    this.advance();

    return {
      type: "WriteStatement",
      name: name.value,
    };
  }

  private current(): Token {
    return this.tokens[this.position];
  }

  private advance(): Token {
    return this.tokens[this.position++];
  }
}
