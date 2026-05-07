# Generics niye amar matha batha

Hey! Ami Bisal. Ajke ami TypeScript er ekta kothin jinish niye kotha bolbo. Sheta holo Generics. Ami jokhon prothome eita dekhi, amar kache mone hoise eita ki bhoot-preat ! Shob jaigai `<T>` thake, kichui bujhtam na.

Pore ektu ektu kore bujhlami ashole eita keno lage. Mone koren, ami ekta function banabo jeta jekono dhoroner data nite pare. Ekhon ami jodi `any` likhi, taile to TypeScript use korar kono manei thake na. Tai amra Generics use kori jate type ta thik thake.

Asol kotha holo, amra jokhoni function call korbo, tokhoni bole dibo oita ki hobe. Niche ekta example dewa holo:

```typescript
function amarCopyFunction<T>(jinish: T): T {
  return jinish;
}

// Ekhon ami eita use korbo
const sonkha = amarCopyFunction<number>(50);
const nam = amarCopyFunction<string>("Rudro");
```

Dekhen, alada alada function likhar kono jhamelai nai. Ekta function diyei shob kaj hoye jachche. Eita kintu asholei moja! Prothome ektu kothin lagbe, kintu bar bar korle easy hoye jai.


