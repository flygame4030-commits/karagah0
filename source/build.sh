#!/bin/sh
# ساخت فایل نهایی: sh build.sh <آدرس آنلاین بازی>
python3 -I - "$1" <<'P'
import base64,sys,re
F='/tmp/f/'
b=lambda p:base64.b64encode(open(F+p,'rb').read()).decode()
L='x-fontsource-lalezar-5.3.1.tgz/package/files/lalezar-%s-400-normal.woff2'
V='x-fontsource-variable-vazirmatn-5.3.1.tgz/package/files/vazirmatn-%s-wght-normal.woff2'
AR='U+0600-06FF,U+200C-200E,U+2010-2011,U+FB50-FDFF,U+FE70-FEFC';LA='U+0000-00FF,U+2000-200B,U+2018-2026'
faces=''
for n,p,w in(('Lalezar',L,'400'),('Vazir',V,'100 900')):
  for s,u in(('arabic',AR),('latin',LA)):faces+="@font-face{font-family:%s;font-weight:%s;src:url(data:font/woff2;base64,%s) format('woff2');unicode-range:%s}\n"%(n,w,b(p%s),u)
r=lambda f:open('/home/user/game/'+f,encoding='utf8').read()
html='''<!DOCTYPE html>
<html lang="fa" dir="rtl"><head><meta charset="utf-8"><title>گنج‌یاب | کارآگاه نقشهٔ گمشده</title>
<meta property="og:title" content="گنج‌یاب، ۵ تا ۱۰ سال"><meta property="og:description" content="بازی گنج‌یابی دو نفره در خانه، برای ۵ تا ۱۰ سال. رایگان و بدون ثبت‌نام.">
<meta name="claude:search" content="A Persian, right-to-left two-player treasure hunt game for families. One player builds a mission with hiding places, puzzles, a printable cut-up map and a secret message. The other opens the mission link, solves puzzle cards, enters codes found on paper pieces at home and completes an illustrated map. Also: detective game, scavenger hunt, escape room.">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0a6c8f">
<!-- Fonts: Lalezar, Vazirmatn (SIL Open Font License 1.1) -->
<style id="css">'''+faces+r('style.css')+r('guide.css')+r('tg.css')+'''</style></head><body>
<div id="bg"></div><div id="top"><button id="mute"></button><span class="tl"><button id="helpb"></button><button id="homeb" aria-label="صفحهٔ شروع"></button></span></div>
<main id="app"></main><div id="print"></div><canvas id="fx" hidden></canvas><div id="toast" role="status"></div><div id="dlg" role="dialog" aria-modal="true" hidden></div>
<script>{
'''+r('engine.js')+r('art.js')+r('tg.js')+r('guide.js')+r('app.js').replace('__ONLINE__',sys.argv[1])+'''
}</script></body></html>'''
open('/home/user/game/index.html','w',encoding='utf8').write(html);print(len(html))
P
