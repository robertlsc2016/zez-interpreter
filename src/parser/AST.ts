export interface Program {
  type: "Program";
  statements: Statement[];
}

export type Statement = VariableDeclaration | Assignment | WriteStatement;

export interface VariableDeclaration {
  type: "VariableDeclaration";
  variableType: "INTEGER";
  name: string;
}

export interface Assignment {
  type: "Assignment";
  name: string;
  value: number;
}

export interface WriteStatement {
  type: "WriteStatement";
  name: string;
}
