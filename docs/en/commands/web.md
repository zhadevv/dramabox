# web commands

`zdb web <provider> <command> [args] [flags]`

## dramabox

```
zdb web dramabox lang-list
zdb web dramabox home --lang=in
zdb web dramabox channel must-sees --page=2 --lang=in
zdb web dramabox channel-list
zdb web dramabox genre 0 --page=1 --lang=in
zdb web dramabox genre-list --lang=in
zdb web dramabox search "cinta" --page=1 --lang=in
zdb web dramabox cast 20835 --lang=in
zdb web dramabox info 41000109100 --lang=in
zdb web dramabox stream 41000109100 1 --lang=in --download --quality=1080p
```

## webfic

```
zdb web webfic lang-list
zdb web webfic home --lang=in
zdb web webfic channel --page=1 --lang=in
zdb web webfic genre-list --lang=in
zdb web webfic genre 99 --page=1 --lang=in
zdb web webfic search "istriku" --page=1 --lang=in
zdb web webfic info 21000206426 --lang=in
zdb web webfic chapter-list 21000205228 --page=1 --lang=in
zdb web webfic stream 21000205228 10 --lang=in
```

Output defaults to pretty JSON; use `--dumb-json` for piping, `--table`
for table-style rendering of arrays, and `--save=<path>` to write to file.
