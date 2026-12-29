#!/usr/bin/env python3
"""ساخت فایل نهایی: python3 build.py <آدرس آنلاین> <پوشهٔ قلم‌ها> <icons.json بستهٔ @iconify-json/fluent-emoji-flat> <خروجی> [نشانی حافظهٔ آنلاین]"""
import base64,json,os,re,sys
online,F,icons,out=sys.argv[1:5];NETU=(sys.argv+[''])[5]
here=os.path.dirname(os.path.abspath(__file__))
r=lambda f:open(os.path.join(here,f),encoding='utf8').read()
b=lambda p:base64.b64encode(open(os.path.join(F,p),'rb').read()).decode()
L='x-fontsource-lalezar-5.3.1.tgz/package/files/lalezar-%s-400-normal.woff2'
W='x-fontsource-variable-vazirmatn-5.3.1.tgz/package/files/vazirmatn-%s-wght-normal.woff2'
AR='U+0600-06FF,U+200C-200E,U+2010-2011,U+FB50-FDFF,U+FE70-FEFC';LA='U+0000-00FF,U+2000-200B,U+2018-2026'
faces=''.join("@font-face{font-family:%s;font-weight:%s;src:url(data:font/woff2;base64,%s) format('woff2');unicode-range:%s}\n"%(n,w,b(p%s),u) for n,p,w in(('Lalezar',L,'400'),('Vazir',W,'100 900')) for s,u in(('arabic',AR),('latin',LA)))
J=json.load(open(icons,encoding='utf8'));A=J.get('aliases',{})
ids=re.findall(r"'([a-z0-9-]+)':'",re.search(r'const NAME=\{(.*?)\};',r('data.js'),re.S).group(1))
def body(i):
    k=i if i in J['icons'] else A[i]['parent']
    s=J['icons'][k]['body']
    return re.sub(r'(id="|url\(#|href="#)',lambda m:m.group(1)+'k'+i+'-',s)
pics='/* Fluent Emoji Flat, (c) Microsoft Corporation, MIT License: https://github.com/microsoft/fluentui-emoji */\nconst PIC='+json.dumps({i:body(i) for i in ids})+';\n'
html='''<!DOCTYPE html>
<html lang="fa" dir="rtl"><head><meta charset="utf-8"><title>جوجه‌کارآگاه | کارآگاه نقشهٔ گمشده</title>
<meta property="og:title" content="جوجه‌کارآگاه، ۳ تا ۵ سال"><meta property="og:description" content="بازی گنج‌یابی خانگی برای ۳ تا ۵ سال، همراه مامان یا بابا. رایگان و بدون ثبت‌نام.">
<meta name="description" content="بازی گنج‌یابی خانگی برای کودکان ۳ تا ۵ سال همراه والدین">
<meta name="author" content="azm.molaie@gmail.com">
<!-- برنامه‌نویسی و پشتیبانی کد: azm.molaie@gmail.com -->
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0a6c8f">
<!-- Fonts: Lalezar, Vazirmatn (SIL Open Font License 1.1). Pictures: Fluent Emoji Flat (MIT, Microsoft Corporation) -->
<style id="css">'''+faces+r('style.css')+r('tg.css')+r('kids.css')+r('net.css')+'''</style></head><body>
<div id="bg"></div><div id="top"><button id="mute"></button><button id="homeb"></button></div>
<main id="app"></main><div id="print"></div><canvas id="fx" hidden></canvas><div id="toast" role="status"></div><div id="dlg" role="dialog" aria-modal="true" hidden></div>
<script>{
'''+r('data.js')+pics+r('art.js')+r('tg.js')+r('net.js').replace('__NET__',NETU)+r('kids.js').replace('__ONLINE__',online)+'''
}</script></body></html>'''
open(out,'w',encoding='utf8').write(html);print(len(html))
