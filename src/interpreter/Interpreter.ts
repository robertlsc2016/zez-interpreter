import { Program, Statement } from "../parser/AST.js";

export class Interpreter {
  private variables = new Map<string, unknown>();

  execute(program: Program): void {
    for (const statement of program.statements) {
      this.executeStatement(statement);
    }
  }

  private executeStatement(node: Statement): void {
    if (node.type === "VariableDeclaration") {
      this.variables.set(node.name, null);
      return;
    }

    if (node.type === "Assignment") {
      if (!this.variables.has(node.name)) {
        throw new Error(`Variável '${node.name}' não foi declarada`);
      }

      this.variables.set(node.name, node.value);
    }

    if (node.type === "WriteStatement") {
      if (!this.variables.has(node.name)) {
        throw new Error(`Variável '${node.name}' não foi declarada`);
      }

      console.log(this.variables.get(node.name));
    }
  }
}
