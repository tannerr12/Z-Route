#!/usr/bin/env python3
"""Render the Z-Route Discord user guide. Requires reportlab 4."""
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, PageBreak, Spacer

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "discord-bot-guide.md"
OUTPUT = ROOT / "discord-bot-guide.pdf"
NAVY, INK, MUTED = map(colors.HexColor, ["#102640","#182b40","#4b637b"])
BLUE, TEAL, PALE = map(colors.HexColor, ["#005784","#00797a","#ecf5f8"])
def sty(name, **kw):
    return ParagraphStyle(name, **kw)
styles = {
    "title":sty("title",fontName="Helvetica-Bold",fontSize=26,leading=30,textColor=NAVY,spaceAfter=7),
    "sub":sty("sub",fontName="Helvetica",fontSize=13,leading=17,textColor=TEAL,spaceAfter=14),
    "h":sty("h",fontName="Helvetica-Bold",fontSize=11.5,leading=15,textColor=NAVY,spaceBefore=10,spaceAfter=5,keepWithNext=True),
    "p":sty("p",fontName="Helvetica",fontSize=10,leading=14,textColor=INK,spaceAfter=6),
    "bullet":sty("bullet",fontName="Helvetica",fontSize=10,leading=14,textColor=INK,leftIndent=14,bulletIndent=1,spaceAfter=4),
    "code":sty("code",fontName="Courier",fontSize=9,leading=13,textColor=BLUE,leftIndent=10,spaceAfter=5),
    "box":sty("box",fontName="Helvetica-Bold",fontSize=10,leading=15,textColor=NAVY,backColor=PALE,borderPadding=8,spaceBefore=5,spaceAfter=11),
}
def frame(c, doc):
    c.saveState()
    c.setFillColor(TEAL)
    c.rect(0, letter[1]-7, letter[0], 7, stroke=0, fill=1)
    c.setFillColor(MUTED)
    c.setFont("Helvetica-Bold", 8)
    c.drawString(54,746,"Z-ROUTE  /  FIELD GUIDE")
    c.setStrokeColor(colors.HexColor("#cddce7"))
    c.line(54,49,558,49)
    c.setFont("Helvetica",8)
    c.drawString(54,33,"PUBLIC USER DOCUMENTATION  /  EDITION 1.0")
    c.drawRightString(558,33,str(doc.page))
    c.restoreState()
def build():
    story=[]
    for raw in SOURCE.read_text(encoding="utf-8").splitlines():
        line=raw.strip()
        if not line: continue
        if line=="[[PAGE]]":
            story.append(PageBreak())
            continue
        for prefix,style in (("### ","h"),("## ","sub"),("# ","title"),("> ","code"),("! ","box"),("- ","bullet")):
            if line.startswith(prefix):
                story.append(Paragraph(escape(line[len(prefix):]),styles[style],bulletText="•" if style=="bullet" else None))
                break
        else:
            if line.startswith("~ "):
                label,url=line[2:].split("|",1)
                story.append(Paragraph(f'<link href="{escape(url)}" color="#005784"><u>{escape(label)}</u></link>',styles["p"]))
            else:
                story.append(Paragraph(escape(line),styles["p"]))
    doc=SimpleDocTemplate(str(OUTPUT),pagesize=letter,leftMargin=54,rightMargin=54,topMargin=61,bottomMargin=60,title="Z-Route Discord bot: User Guide",author="Z-Route")
    doc.build(story,onFirstPage=frame,onLaterPages=frame)
if __name__=="__main__":
    build()
