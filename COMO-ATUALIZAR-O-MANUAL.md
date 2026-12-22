# Como atualizar a apostila EVO

Todo o conteúdo fica em [conteudo/slides.js](conteudo/slides.js). O índice, a numeração e as aberturas de capítulo são montados sozinhos a partir desse arquivo.

## Editar uma lição

1. Abra `conteudo/slides.js` e procure pelo título.
2. Edite os campos. Para destacar uma palavra em verde, escreva `**assim**`.
3. Salve e confira a página na prévia.

## Adicionar uma lição

Copie o modelo abaixo e cole junto das outras lições do mesmo capítulo, mantendo a vírgula entre os itens:

```js
{
  "title": "NOVO PROCEDIMENTO",
  "chapter": "recepcao",
  "section": "Contratos",
  "type": "lesson",
  "path": ["Menu", "Tela", "Botão"],
  "goal": "Para que serve e quando usar.",
  "steps": ["Clique em **Novo**.", "Preencha e salve."],
  "terms": [["Termo", "O que significa."]],
  "tip": "Uma dica prática.",
  "warning": "Um cuidado importante.",
  "images": ["images/novo-procedimento/01-abertura.webp"],
  "imageLabels": ["Abrir procedimento"]
}
```

São obrigatórios `title`, `chapter`, `section` e `type`. Os outros campos são opcionais: basta apagar a linha que não for usar.

| Campo | O que aparece na página |
|---|---|
| `path` | Caminho no menu do EVO, abaixo do título |
| `goal` | Quadro “Para que serve” |
| `steps` | Quadro “Passo a passo”, já numerado |
| `terms` | Quadro “Como entender”, com termo e explicação |
| `tip` / `warning` | Faixa verde “Dica” / faixa amarela “Fique atento” |
| `imageRow` | Com `true`, coloca duas fotos lado a lado |

## Capítulos

A lista `chapters`, no começo de `conteudo/slides.js`, define o nome, a descrição e a ordem dos capítulos. O campo `chapter` da lição deve ser igual ao `id` do capítulo: `inicio`, `recepcao`, `listas`, `dashboard`, `crescer`, `operacao`, `gestao`, `financeiro` ou `rotina`. As lições de um capítulo precisam ficar juntas no arquivo.

## Adicionar fotos

1. Envie os arquivos WebP, PNG ou JPG para uma pasta em `images/`.
2. Coloque os caminhos em `images` e as legendas em `imageLabels`, na mesma ordem. Use até três fotos por lição.
3. **Cubra nome, foto, e-mail, CPF e telefone de clientes antes de enviar.**

Os caminhos começam na raiz do site, onde fica o `index.html`. As capturas de contratos recorrentes são carregadas pelo arquivo `contratos-recorrentes.js`.
