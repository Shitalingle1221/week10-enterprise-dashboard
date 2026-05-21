import { saveAs } from 'file-saver';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const exportToCSV = (data: any[], filename: string = 'export.csv') => {
  if (data.length === 0) return;

  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map((row) => headers.map((header) => JSON.stringify(row[header] ?? '')).join(',')),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  saveAs(blob, filename);
};

export const exportToPDF = (
  data: any[],
  filename: string = 'export.pdf',
  title: string = 'Report'
) => {
  if (data.length === 0) return;

  const doc = new jsPDF();
  const headers = Object.keys(data[0]);
  const rows = data.map((row) => headers.map((header) => String(row[header] ?? '')));

  doc.setFontSize(16);
  doc.text(title, 14, 22);

  autoTable(doc, {
    head: [headers],
    body: rows,
    startY: 30,
    styles: {
      fontSize: 10,
      cellPadding: 3,
    },
    headStyles: {
      fillColor: [59, 130, 246],
      textColor: 255,
      fontStyle: 'bold',
    },
  });

  doc.save(filename);
};

export const exportChartToPNG = async (
  elementId: string,
  filename: string = 'chart.png'
): Promise<void> => {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error(`Element with id "${elementId}" not found`);
  }

  type Html2Canvas = (target: HTMLElement) => Promise<HTMLCanvasElement>;

  const html2canvas = (window as unknown as { html2canvas?: Html2Canvas }).html2canvas;

  if (!html2canvas) {
    throw new Error('html2canvas is not available. Install it or expose it on window.html2canvas.');
  }

  const canvas = await html2canvas(element);
  canvas.toBlob((blob: Blob | null) => {
    if (blob) {
      saveAs(blob, filename);
    }
  });
};

export const exportToJSON = (data: any[], filename: string = 'export.json') => {
  const jsonContent = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
  saveAs(blob, filename);
};

export const exportToExcel = (data: any[], filename: string = 'export.xlsx') => {
  // For Excel export, we'll use CSV as a fallback since we don't have xlsx library
  // In a real implementation, you would use xlsx library
  exportToCSV(data, filename.replace('.xlsx', '.csv'));
};
