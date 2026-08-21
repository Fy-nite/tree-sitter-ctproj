/**
 * Tree-sitter grammar for Contract project files (.ctproj).
 * JSON-like structure with // line comments, matching the TextMate
 * grammar in editors/vscode of the ContractIR repo.
 */

module.exports = grammar({
  name: "ctproj",

  extras: ($) => [/\s/, $.line_comment],

  word: ($) => $.identifier,

  rules: {
    source_file: ($) => $._value,

    _value: ($) =>
      choice(
        $.object,
        $.array,
        $.string,
        $.number,
        $.boolean,
        $.null,
        $.identifier,
      ),

    object: ($) =>
      seq("{", optional(commaSep($.pair)), optional(","), "}"),

    pair: ($) =>
      seq(
        field("key", choice($.string, $.identifier)),
        ":",
        field("value", $._value),
      ),

    array: ($) =>
      seq("[", optional(commaSep($._value)), optional(","), "]"),

    identifier: (_) => /[A-Za-z_][A-Za-z0-9_-]*/,

    number: (_) => /-?(0[xX][0-9a-fA-F]+|\d+(\.\d+)?([eE][+-]?\d+)?)/,

    boolean: (_) => choice("true", "false"),

    null: (_) => "null",

    string: ($) =>
      seq(
        '"',
        repeat(
          choice(
            alias(token.immediate(prec(1, /([^"\\])+/)), $.string_content),
            $.escape_sequence,
          ),
        ),
        token.immediate('"'),
      ),

    escape_sequence: (_) => token.immediate(/\\./),

    line_comment: (_) => token(seq("//", /[^\r\n]*/)),
  },
});

function commaSep(rule) {
  return optional(commaSep1(rule));
}

function commaSep1(rule) {
  return seq(rule, repeat(seq(",", rule)));
}
