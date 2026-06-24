import { PrismaClient, InvoiceStatus } from '../../src/generated/prisma/client';
import { Faker, en } from '@faker-js/faker';

const faker = new Faker({ locale: [en] });

export async function seedInvoices(
  prisma: PrismaClient,
  data: Array<{ projectId: string; mileStoneId: string }>
) {
  console.log('Seeding invoices...');

  const statuses: InvoiceStatus[] = ['PAID', 'PENDING', 'OVERDUE'];

  const invoices = [];
  const usedInvoiceNumbers = new Set<string>();

  for (const item of data) {
    let invoiceNumber: string;
    do {
      invoiceNumber = `INV-${faker.string.alphanumeric(8).toUpperCase()}`;
    } while (usedInvoiceNumbers.has(invoiceNumber));
    usedInvoiceNumbers.add(invoiceNumber);

    const status = statuses[Math.floor(Math.random() * statuses.length)];

    invoices.push({
      projectId: item.projectId,
      MileStoneId: item.mileStoneId,
      Invoice_Number: invoiceNumber,
      status,
    });
  }

  const createdInvoices = [];
  for (const invoice of invoices) {
    const created = await prisma.invoice.create({
      data: invoice,
    });
    createdInvoices.push(created);
  }

  console.log(`Inserted ${createdInvoices.length} invoices`);
  return createdInvoices;
}