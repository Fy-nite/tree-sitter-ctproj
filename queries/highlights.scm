; Contract Project highlights

; JSON structure
(pair
  key: (string) @property)

; Values
(string) @string
(string_content) @string
(escape_sequence) @string.escape
(number) @number
(boolean) @boolean
(null) @constant.builtin

; Comments
(line_comment) @comment

; Punctuation
["{" "}"] @punctuation.bracket
["[" "]"] @punctuation.bracket
[":" ","] @punctuation.delimiter
