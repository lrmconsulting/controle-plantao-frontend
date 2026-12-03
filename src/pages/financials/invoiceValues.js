/**
 * Valores de uma fatura.
 *
 * Contrato com o backend:
 *  - `total_value` → valor bruto do serviço (soma dos plantões + itens adicionais)
 *  - `tax_value`   → impostos retidos/descontados, registrados junto com a NF
 *  - `net_value`   → valor líquido da NF / recebível (total_value - tax_value)
 *
 * Se o backend ainda não enviar `net_value`, ele é calculado aqui.
 */
export function invoiceGrossValue(invoice) {
  return parseFloat(invoice?.total_value || 0)
}

export function invoiceTaxValue(invoice) {
  return parseFloat(invoice?.tax_value || 0)
}

export function invoiceNetValue(invoice) {
  if (invoice?.net_value != null) return parseFloat(invoice.net_value)
  return invoiceGrossValue(invoice) - invoiceTaxValue(invoice)
}

export function invoiceHasTax(invoice) {
  return invoiceTaxValue(invoice) > 0
}
