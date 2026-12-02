import { jsPDF } from 'jspdf'
// Side-effect import: patches jsPDF.prototype.autoTable directly, called as
// doc.autoTable(...) below. This avoids jspdf-autotable's default-export
// interop, which breaks under Vite's production (Rollup) build — its
// package has no "import" export condition, so the dev server (esbuild)
// and the prod build resolve the module differently, and the named default
// import ends up double-wrapped (manifests as "(0 , X.default) is not a
// function" only in production, never in `npm run dev`).
import 'jspdf-autotable'
import { site } from '../data/site'

interface QuoteInput {
  reference: string
  date?: string
  customer: {
    name?: string
    email?: string
    phone?: string
    company?: string
    notes?: string
  }
  items: Array<{ name: string; qty: number; price: number; sku?: string; variant?: string }>
  total: number
}

function formatZAR(n: number) {
  if (!n || n <= 0) return 'On request'
  return 'R ' + Number(n).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

export async function buildQuotePdf(quote: QuoteInput) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' })
  const pageW = doc.internal.pageSize.getWidth()

  // Header band — Mighty Med blue
  doc.setFillColor(28, 36, 48) // mm-ink
  doc.rect(0, 0, pageW, 110, 'F')

  doc.setTextColor(255, 255, 255)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(28)
  doc.text('Mighty Med', 40, 60)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(11)
  doc.setTextColor(91, 178, 74) // mm-green
  doc.text('Cleaning & Hygiene Supplies', 40, 80)
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(10)
  doc.text(`${site.email}  ·  ${site.phone}`, 40, 96)

  // Quote meta box (right side)
  doc.setDrawColor(63, 147, 196) // mm-blue
  doc.setLineWidth(1)
  doc.roundedRect(pageW - 210, 32, 170, 68, 8, 8)
  doc.setFontSize(9)
  doc.setTextColor(63, 147, 196)
  doc.text('QUOTATION', pageW - 200, 50)
  doc.setTextColor(255, 255, 255)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(11)
  doc.text(`Ref: ${quote.reference}`, pageW - 200, 68)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  const date = new Date(quote.date || Date.now()).toLocaleDateString('en-ZA')
  doc.text(`Date: ${date}`, pageW - 200, 84)

  // Customer block
  const c = quote.customer
  doc.setTextColor(28, 36, 48)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(11)
  doc.text('Prepared for', 40, 140)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(10)
  doc.setTextColor(45, 45, 45)
  const lines = [c.name || null, c.company || null, c.email || null, c.phone || null].filter(
    Boolean,
  ) as string[]
  lines.forEach((l, i) => doc.text(l, 40, 156 + i * 14))

  const startY = 156 + lines.length * 14 + 20

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ;(doc as any).autoTable({
    startY,
    head: [['#', 'Item', 'SKU', 'Qty', 'Unit price', 'Subtotal']],
    body: quote.items.map((i, ix) => [
      String(ix + 1),
      i.variant ? `${i.name}\n${i.variant}` : i.name,
      i.sku || '-',
      String(i.qty),
      formatZAR(i.price),
      formatZAR(i.price * i.qty),
    ]),
    styles: { font: 'helvetica', fontSize: 10, cellPadding: 8, textColor: [30, 30, 30] },
    headStyles: { fillColor: [28, 36, 48], textColor: 255, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [240, 247, 243] },
    columnStyles: {
      0: { cellWidth: 30, halign: 'center' },
      3: { halign: 'center', cellWidth: 40 },
      4: { halign: 'right', cellWidth: 80 },
      5: { halign: 'right', cellWidth: 90 },
    },
    margin: { left: 40, right: 40 },
  })

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const finalY = (doc as any).lastAutoTable?.finalY ?? startY + 40

  // Total box
  doc.setFillColor(91, 178, 74) // mm-green
  doc.roundedRect(pageW - 240, finalY + 16, 200, 52, 6, 6, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(10)
  doc.text('Estimated total (excl. VAT)', pageW - 226, finalY + 34)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(18)
  doc.text(formatZAR(quote.total), pageW - 226, finalY + 58)

  if (c.notes) {
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(28, 36, 48)
    doc.setFontSize(11)
    doc.text('Notes', 40, finalY + 40)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(10)
    doc.setTextColor(60, 60, 60)
    doc.text(c.notes, 40, finalY + 56, { maxWidth: pageW - 300 })
  }

  doc.setTextColor(120, 120, 120)
  doc.setFontSize(9)
  doc.text(
    "This quotation is valid for 14 days. Prices exclude VAT and delivery unless otherwise stated. Items marked 'On request' will be priced by our team.",
    40,
    finalY + 120,
    { maxWidth: pageW - 80 },
  )
  doc.setTextColor(63, 147, 196)
  doc.setFont('helvetica', 'bold')
  doc.text('Mighty Med  ·  Cleaning & Hygiene Supplies', 40, finalY + 150)

  return doc
}

export async function downloadQuote(quote: QuoteInput) {
  const doc = await buildQuotePdf(quote)
  const filename = `MightyMed-Quote-${quote.reference}.pdf`
  const blob = doc.output('blob')
  const pdfBlob = blob.type === 'application/pdf' ? blob : new Blob([blob], { type: 'application/pdf' })
  const url = URL.createObjectURL(pdfBlob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.rel = 'noopener'
  document.body.appendChild(a)
  a.click()
  setTimeout(() => {
    URL.revokeObjectURL(url)
    a.remove()
  }, 500)
}
