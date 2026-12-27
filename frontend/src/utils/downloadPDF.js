import { toPng } from "html-to-image";
import { jsPDF } from "jspdf";

export async function downloadPDF(element, filename) {
  await document.fonts.ready;
  const pdf = new jsPDF({ orientation: "landscape", unit: "mm", format: "a5" });
  const pages = [...element.querySelectorAll(".ny-page")];

  for (const [i, page] of pages.entries()) {
    const image = await toPng(page, { pixelRatio: 2000 / page.offsetWidth });
    if (i > 0) pdf.addPage();
    pdf.addImage(image, "PNG", 0, 0, 210, 148);
  }

  pdf.save(filename);
}
