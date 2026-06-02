# Code Weaver Kit

A VS Code extension to organize and align code selections.

# Commands

### Organize in Columns

Redistributes selected lines into a fixed number of items per line.

Input:

```
example1,
example2,
example3,
example4,
example5,
```

Output (2 items per line):

```
example1, example2,
example3, example4,
example5,
```

### Align by Separator

Aligns selected lines by a common separator character.

Input:

```
exam = 1;
examp = 2;
example = 3;
ex = 4;
```

Aligned by `=`:

```
exam   = 1;
examp  = 2;
example= 3;
ex     = 4;
```

## License

[MIT](./LICENSE)
