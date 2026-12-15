# Pagamento fictício

Página estática que simula uma tela de pagamento Pix para demonstração. O QR
Code exibido é decorativo e não processa pagamentos.

## Como usar

Sirva a pasta com qualquer servidor HTTP estático e abra a página com o valor
da compra no parâmetro `valor`:

```text
http://localhost:8000/?valor=49,90
```

Também é aceito o parâmetro `amount` (por exemplo, `?amount=49.90`). Após 30
segundos, a página redireciona para a URL definida em `REDIRECT_URL`, no início
de `app.js`. Substitua `https://example.com/` pela URL desejada.

Esta demonstração não realiza cobranças nem confirma pagamentos.
