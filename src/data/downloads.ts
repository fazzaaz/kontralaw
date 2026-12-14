// Nedladdningsbara dokument. Ett dokument visas på webbplatsen först när det är juridiskt granskat
// och godkänt av byrån och filen ligger i public/dokument/. Sätt då href till filens sökväg.
export const FULLMAKT: { href: string; label: string; size: string } | null = null;
// Exempel när fullmakten är godkänd:
// export const FULLMAKT = { href: '/dokument/fullmakt-kontra-law-firm.pdf', label: 'Ladda ner fullmakt (PDF)', size: '120 kB' };
