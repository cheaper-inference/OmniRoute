"""Token ids and code-point offsets for one line on stdin.

Loads the tokenizer.json shipped with the model through the installed
tokenizers package. Offsets are Unicode code points. The caller maps
them onto UTF-16. More than 128 tokens is refused rather than cut.
"""
import json
import sys
from tokenizers import Tokenizer

model_dir = sys.argv[1]
tokenizer = Tokenizer.from_file(model_dir + "/tokenizer.json")
text = sys.stdin.read()
encoded = tokenizer.encode(text)
rows = []
for token, (start, end) in zip(encoded.tokens, encoded.offsets):
    rows.append({"id": tokenizer.token_to_id(token), "start": start, "end": end})
if len(rows) > 128:
    sys.stderr.write(f"too many tokens: {len(rows)}\n")
    sys.exit(2)
json.dump({"text": text, "rows": rows}, sys.stdout)
