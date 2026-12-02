// types/costura.ts

// Lista única dos status possíveis — o "as const" faz o TypeScript
// entender isso como quatro valores fixos, não como "qualquer texto".
// É o espelho, no TypeScript, do enum que já existe lá no Postgres.
export const STATUS_VALUES = [
  'pendente',
  'em_producao',
  'pronto',
  'entregue',
] as const

export type StatusEntrega = (typeof STATUS_VALUES)[number]

// Rótulo em português e cor do selo de cada status. Ficar tudo num
// lugar só evita que, um dia, a listagem mostre uma cor e o
// formulário mostre outra pro mesmo status.
export const STATUS_ENTREGA: Record<
  StatusEntrega,
  { label: string; badge: string }
> = {
  pendente: {
    label: 'Pendente',
    badge: 'bg-primary-light text-primary-dark',
  },
  em_producao: {
    label: 'Em produção',
    badge: 'bg-secondary-light text-secondary-dark',
  },
  pronto: {
    label: 'Pronto',
    badge: 'border border-border bg-card text-ink',
  },
  entregue: {
    label: 'Entregue',
    badge: 'bg-secondary text-white',
  },
}

// O mesmo princípio do status de entrega, mas para o pagamento —
// um segundo eixo de status, independente do primeiro.
export const STATUS_VALUES_PAGAMENTO = ['pendente', 'pago'] as const
export type StatusPagamento = (typeof STATUS_VALUES_PAGAMENTO)[number]

export const STATUS_PAGAMENTO: Record<
  StatusPagamento,
  { label: string; badge: string }
> = {
  pendente: {
    label: 'Pendente de pagamento',
    badge: 'bg-primary-light text-primary-dark',
  },
  pago: {
    label: 'Pago',
    badge: 'bg-secondary text-white',
  },
}

// Um item de fardamento é uma LINHA À PARTE, ligada à costura — uma
// costura pode ter vários (ex: "2 calças e 1 camisa"), por isso não
// é mais um campo de texto solto na própria costura.
export const TIPOS_FARDAMENTO = ['camisa', 'calca', 'luva'] as const
export type TipoFardamento = (typeof TIPOS_FARDAMENTO)[number]

export const TIPO_FARDAMENTO_LABEL: Record<TipoFardamento, string> = {
  camisa: 'Camisa',
  calca: 'Calça',
  luva: 'Luva',
}

export type ItemFardamento = {
  id: string
  costura_id: string
  tipo: TipoFardamento
  quantidade: number
}

// O formato de uma linha da tabela "costuras", exatamente como ela
// volta do Supabase.
export type Costura = {
  id: string
  eletricista_nome: string
  // null: todos os quatro são opcionais
  matricula: string | null
  prefixo: string | null
  lider: string | null
  supervisor: string | null
  coordenador: string | null
  polo: string | null
  base: string | null
  processo_equipe: string | null
  quantidade_pagamento: number | null
  local_costura: string
  recebido_em: string
  status_entrega: StatusEntrega
  // null quando não há preço definido — o campo "não se aplica"
  status_pagamento: StatusPagamento | null
  pago_por: string | null
  // Anotação livre (opcional) — qualquer detalhe que não tem campo próprio.
  observacao: string | null
  created_at: string
  updated_at: string
}