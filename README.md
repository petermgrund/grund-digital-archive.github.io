This is the landing site for the permanent codes of the Grund Digital Archive.

`https://w3id.org/gda/<code>` redirects here.

## Settings at the top of the script in `404.html`

- `ASK_URL`: where "contact the keeper" leads to
- `FAMILY_ARCHIVE`: the family's own archive, which needs a sign-in
- `RESOLVER`: the archive's own link resolver. An address ending in `?to=origin`
  (for example `https://w3id.org/gda/XFETYZ?to=origin`) is passed on to it, and it
  opens the object where it is kept. `""` turns this off
- `RESOLVER_WORDS`: the words allowed after `?to=`
