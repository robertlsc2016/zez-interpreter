export type TokenType =
    | "INTEGER"
    | "IDENTIFIER"
    | "NUMBER"
    | "EQUAL"
    | "WRITE"
    | "EOF";

export interface Token {
    type: TokenType;
    value: string;
}