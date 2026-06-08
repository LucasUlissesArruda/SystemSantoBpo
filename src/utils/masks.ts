// ==========================================
// MÁSCARAS E FORMATAÇÃO PT-BR
// ==========================================

/** Aplica máscara de CNPJ: 00.000.000/0000-00 */
export function maskCNPJ(value: string): string {
  const nums = value.replace(/\D/g, '').slice(0, 14);
  return nums
    .replace(/^(\d{2})(\d)/, '$1.$2')
    .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/\.(\d{3})(\d)/, '.$1/$2')
    .replace(/(\d{4})(\d)/, '$1-$2');
}

/** Aplica máscara de CPF: 000.000.000-00 */
export function maskCPF(value: string): string {
  const nums = value.replace(/\D/g, '').slice(0, 11);
  return nums
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

/** Detecta e aplica CPF ou CNPJ automaticamente */
export function maskCPFCNPJ(value: string): string {
  const nums = value.replace(/\D/g, '');
  if (nums.length <= 11) return maskCPF(value);
  return maskCNPJ(value);
}

/** Aplica máscara de telefone: (00) 00000-0000 ou (00) 0000-0000 */
export function maskPhone(value: string): string {
  const nums = value.replace(/\D/g, '').slice(0, 11);
  if (nums.length <= 10) {
    return nums
      .replace(/^(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{4})(\d)/, '$1-$2');
  }
  return nums
    .replace(/^(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d)/, '$1-$2');
}

/** Valida formato de e-mail */
export function isValidEmail(email: string): boolean {
  if (!email) return true; // campo opcional
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/** Parse string pt-BR "1.234,56" para number */
export function parseBRL(v: string): number {
  if (!v || v.trim() === '' || v.trim() === 'R$') return 0;
  const clean = v.replace(/R\$\s?/g, '').replace(/\./g, '').replace(',', '.').trim();
  const n = parseFloat(clean);
  return isNaN(n) ? 0 : n;
}

/** Formata number para string pt-BR "1.234,56" */
export function formatBRL(n: number): string {
  if (!n || n === 0) return '';
  return n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/** Máscara monetária em tempo real enquanto digita */
export function maskMoney(value: string): string {
  let nums = value.replace(/\D/g, '');
  nums = nums.replace(/^0+/, ''); // Remove zeros à esquerda

  if (!nums) return '';

  nums = nums.padStart(3, '0'); // Garante que tenha os 2 decimais

  const dec = nums.slice(-2);
  let int = nums.slice(0, -2);

  // Adiciona ponto de milhar
  int = int.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  return `${int},${dec}`;
}

/** Formata number inteiro para string */
export function formatInt(n: number): string {
  if (!n || n === 0) return '';
  return String(n);
}
