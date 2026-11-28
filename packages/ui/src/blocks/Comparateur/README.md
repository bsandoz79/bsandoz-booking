# Comparateur

Avant / après de deux images au même cadrage : on fait glisser le séparateur (souris, doigt, ou flèches du clavier,
car c'est un vrai curseur `input type="range"`). Libellés, texte du curseur et rapport d'image passent par les props.

```tsx
<Comparateur
  avant={{ src: avant800, srcSet: `${avant800} 800w, ${avant1600} 1600w`, alt: 'Toit couvert de mousse' }}
  apres={{ src: apres800, srcSet: `${apres800} 800w, ${apres1600} 1600w`, alt: 'Le même toit nettoyé' }}
  sizes="(min-width: 60rem) 36rem, 100vw"
  libelleCurseur="Comparer le toit avant et après"
  ratio="4 / 3"
/>
```
