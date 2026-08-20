import fs from "node:fs";
import { Lexer } from "./lexer/Lexer.js";
import { Parser } from "./parser/Parser.js";
import { Interpreter } from "./interpreter/Interpreter.js";

const filePath = process.argv[2];

if (!filePath) {
  console.error("Uso: pnpm dev <arquivo.zez>");
  process.exit(1);
}

const source = fs.readFileSync(filePath, "utf-8");

const lexer = new Lexer(source);
const tokens = lexer.tokenize();

const parser = new Parser(tokens);
const ast = parser.parse();

const interpreter = new Interpreter();
interpreter.execute(ast);