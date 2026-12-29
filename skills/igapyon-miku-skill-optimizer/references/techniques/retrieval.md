# Retrieval design

## Retrieval-aware Structuring

Structure information around the search and retrieval tools the intended agent uses. Choose where information lives, how much travels together, and how to use source lines, headings, and file boundaries so that a relevant result carries the context needed to use it.

Readability and searchability depend on how the agent encounters the text. A section can read clearly in full while an isolated search result omits a necessary condition or exception. Review both the full section and the excerpts returned by representative searches. Use headings, self-contained rules, and direct references to preserve the context the agent needs in either case.

## Semantic Line Structuring

Align semantic units with the lines returned by search.

| Principle | Practice |
| --- | --- |
| Semantic cohesion | Keep one unit of meaning on one source line where practical. |
| Line independence | Make a retrieved line understandable on its own. |
| Searchability | Include the important terms people or agents are likely to search for. |
| Condition and action proximity | Keep each condition and its corresponding action on the same line. |
| Appropriate granularity | Give distinct requirements separate lines. |
| Avoid unnecessary line breaks | Let the display wrap long lines without inserting physical line breaks solely for display width. |

A Markdown table can keep each mapping on one source line. Use clear cell values so the relationship can be understood when search returns the row by itself.

Line-based search tools such as `grep` typically return matching lines. A line break inserted for visual layout can split a condition from its action and require another read. Keep each condition and its action on the same source line when the rule is likely to be retrieved by search.

```text
If the file does not exist,
create it.
However, if the parent directory does not exist,
stop.
```

Write each rule on one line and make the precedence explicit.

```markdown
- If the parent directory does not exist, stop.
- If the parent directory exists and the file does not exist, create the file.
```

## Retrieval-aware JSON Formatting

Keep each independently meaningful JSON record on one source line so that a line-based search can retrieve the search key and its related values together.

| Style | Formatting unit | Main benefit |
| --- | --- | --- |
| Pretty Print | Properties and nested elements | Makes hierarchy easy to inspect. |
| Minify | Entire document | Minimizes formatting whitespace. |
| Semantic Line Formatting | Meaningful data records | Supports search and partial retrieval. |

Pretty Print places the condition on a different line from the ID and action.

```json
[
  {
    "id": "E001",
    "condition": "file_not_found",
    "action": "create"
  },
  {
    "id": "E002",
    "condition": "read_only",
    "action": "abort"
  }
]
```

With one record per line, searching for `read_only` returns the whole record, including the ID and action.

```json
[
  {"id":"E001","condition":"file_not_found","action":"create"},
  {"id":"E002","condition":"read_only","action":"abort"}
]
```

- Put each independently meaningful record on one line.
- Keep search keys and associated information on the same line.
- Use line breaks to retain the visibility of outer containers. The example remains a JSON array and requires no conversion to JSON Lines.
- Avoid excessively long lines. Use a smaller unit when it can retain the context needed for retrieval.
- Verify equivalence mechanically. Parse both documents and compare their values. To enforce a whitespace-only change, also compare the JSON token sequences while ignoring whitespace outside strings. This preserves keys, order, and exact literal spellings even when a parser normalizes values or collapses duplicate keys.
