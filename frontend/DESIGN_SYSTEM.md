# Design System: Cadastro de Usuários

## Cores
| Papel | Hex | Classe Tailwind | Uso |
|---|---|---|---|
| Fundo da página | #F4F3FB | `bg-page` | fundo geral |
| Superfície | #FFFFFF | `bg-surface` | cards, inputs |
| Borda de card | #E4E2F2 | `border-line` | contorno de cards |
| Borda de input | #8E8BA8 | `border-field` | contorno de inputs |
| Texto principal | #1F2430 | `text-ink` | títulos e corpo |
| Texto secundário | #5B6070 | `text-ink-soft` | legendas |
| Destaque | #6C5CE7 | `bg-brand` | botão principal |
| Hover do destaque | #5B4BD5 | `hover:bg-brand-hover` | hover do botão |
| Destaque escuro | #4B3BC4 | `text-brand-dark` | textos/ícones de destaque |
| Destaque suave | #ECE9FD | `bg-brand-soft` | avatar, badges |
| Erro | #B42318 | `text-danger` | erro, Excluir |
| Hover do erro | #FDECEA | `hover:bg-danger-soft` | hover do Excluir |

## Tipografia
Fonte: Plus Jakarta Sans (400 a 800), aplicada via `font-sans`.

## Espaçamento
Escala padrão do Tailwind (1 unidade = 4px): `p-1`=4px, `p-2`=8px, `p-4`=16px, `p-6`=24px.

## Raios
| Uso | Classe |
|---|---|
| Inputs e botões pequenos (8px) | `rounded-field` |
| Cards (16px) | `rounded-card` |
| Botão principal e badges | `rounded-full` |

## Regras
- Contraste mínimo 4.5:1 para texto.
- Áreas de toque de 44px (`h-11`).
- Todo componente tem hover, focus-visible, erro e desabilitado.
- Mobile-first: 375px, 768px, 1024px+.
- Ícones: Lucide React, nunca emoji.