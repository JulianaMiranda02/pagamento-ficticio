const REDIRECT_URL = "http://localhost:4200/acompanhar-pedido";
const COUNTDOWN_SECONDS = 15;

const amountElement = document.querySelector("#amount");
const countdownElement = document.querySelector("#countdown");
const statusElement = document.querySelector("#status-message");
const qrCodeElement = document.querySelector("#qr-code");

function readAmount() {
  const params = new URLSearchParams(window.location.search);
  const rawAmount = params.get("valor") ?? params.get("amount");

  if (!rawAmount) {
    return null;
  }

  const normalizedAmount = rawAmount.trim().replace(",", ".");
  const amount = Number(normalizedAmount);

  return Number.isFinite(amount) && amount > 0 ? amount : null;
}

function renderFictitiousQrCode() {
  const size = 25;

  function isFinderCell(row, column) {
    return [
      [1, 1],
      [1, size - 8],
      [size - 8, 1],
    ].some(([top, left]) => {
      const localRow = row - top;
      const localColumn = column - left;
      if (localRow < 0 || localRow > 6 || localColumn < 0 || localColumn > 6) {
        return false;
      }

      return (
        localRow === 0 ||
        localRow === 6 ||
        localColumn === 0 ||
        localColumn === 6 ||
        (localRow >= 2 &&
          localRow <= 4 &&
          localColumn >= 2 &&
          localColumn <= 4)
      );
    });
  }

  const modules = document.createDocumentFragment();
  for (let row = 0; row < size; row += 1) {
    for (let column = 0; column < size; column += 1) {
      const module = document.createElement("span");
      const isFinderArea =
        (row < 8 && column < 8) ||
        (row < 8 && column >= size - 8) ||
        (row >= size - 8 && column < 8);
      const isDark = ((row * 17 + column * 31 + row * column) % 7) < 3;

      module.className = "qr-module";
      if (isFinderCell(row, column)) {
        module.classList.add("is-finder");
      } else if (!isFinderArea && isDark) {
        module.classList.add("is-dark");
      }
      modules.append(module);
    }
  }

  qrCodeElement.append(modules);
}

const amount = readAmount();
if (amount === null) {
  amountElement.textContent = "Valor inválido";
  statusElement.textContent =
    "Informe um valor válido no parâmetro ?valor= da URL.";
  statusElement.classList.add("is-error");
  countdownElement.textContent = "--:--";
} else {
  amountElement.textContent = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(amount);

  renderFictitiousQrCode();

  let secondsRemaining = COUNTDOWN_SECONDS;
  countdownElement.textContent = `00:${String(secondsRemaining).padStart(2, "0")}`;

  const timer = window.setInterval(() => {
    secondsRemaining -= 1;
    countdownElement.textContent = `00:${String(secondsRemaining).padStart(2, "0")}`;

    if (secondsRemaining === 0) {
      window.clearInterval(timer);
      statusElement.textContent = "Tempo encerrado. Redirecionando…";
      window.location.assign(REDIRECT_URL);
    }
  }, 1000);
}
