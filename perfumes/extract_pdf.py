from PyPDF2 import PdfReader

r = PdfReader(r'c:\Users\Dell\Desktop\ceaser\perfumes\Dar-Qalb-Al-Alam-2.pdf')
print(f'Total pages: {len(r.pages)}')
for i, p in enumerate(r.pages):
    text = p.extract_text() or '(no text)'
    print(f'--- PAGE {i+1} ---')
    print(text)
    print()
