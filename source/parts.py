"""The argument, written once. Every design pulls its words from here."""
import re
LOGO=re.sub(r'</?symbol[^>]*>','',open('logo.txt').read())
def logo(cls=''): return f'<svg class="{cls}" viewBox="0 0 144.29 144.41" fill="currentColor" aria-hidden="true">{LOGO}</svg>'
YT='https://youtube.com/troyjonespercussion'
CTA='Ask about lessons'
def btn(w='Private lessons'): return f'<a class="btn" href="#contact" data-want="{w}">{CTA}</a>'
def head(eye,h,p='',extra=''): return f'<div class="head" data-rise><span class="eye">{eye}</span><h2>{h}</h2>{f"<p>{p}</p>" if p else ""}{extra}</div>'
# Troy's studio photos: key -> original width, where the round window looks. Originals live untouched in img/full/; browsers pick the lightest copy that still looks sharp.
FULL={'at-kit':(6192,'0%'),'portrait':(6908,'35%'),'marimba':(6743,'72%'),'room':(6041,'55%'),'standing':(5884,'45%'),'kits':(6133,'22%'),'lesson-room':(6105,'62%'),'sticks':(6157,'42%')}
def src(n,sizes='(max-width:760px) 160vw, 800px'):
    if n not in FULL: return f'src="img/{n}.webp"'
    w,x=FULL[n]; return f'src="img/full/{n}.jpg" srcset="'+', '.join(f'img/{n}-{s}.webp {s}w' for s in (900,1800,2600))+f', img/full/{n}.jpg {w}w" sizes="{sizes}" style="object-position:{x} 50%"'
def pic(n,depth=.08,alt='',cls=''): return f'<span class="photo {cls}"><img {"" if n in ("troy","at-kit","standing","kits","marimba") else "loading=lazy "}{src(n)} alt="{alt}" data-photo="{n}" data-depth="{.02 if n=="portrait" else depth}"></span>'
# 1 promise
EYE='Percussion instructor in Greenville, SC'
PROMISE='Practice that finally <em>sticks.</em>'
H1=f'<h1><span class="eye">{EYE}</span> {PROMISE}</h1>'
SUP="For students who practice every day and still trip on the same four bars. We find what's actually breaking, then fix that."
# 2 credibility
CRED=[('Teaches at',"SC Governor's School for the Arts and Humanities"),('Toured with','Drum Corps International'),('Studied at','Eastern Kentucky University'),('Played out of','Nashville')]
cred=lambda: '<ul class="cred" data-rise="kids">'+''.join(f'<li><span class="muted">{a}</span><b>{b}</b></li>' for a,b in CRED)+'</ul>'
# 3 the enemy
# Troy's own words, from My philosophy. Don't reword.
SAY="I don't simply teach students how to play <em>exercises or songs.</em>"
# 4 offer
S=[dict(n='Private lessons',p='$60',u='an hour',img='room',f='16 weeks in fall and spring, 12 in summer',s='A weekly spot, and somebody who remembers what fell apart last time.'),
dict(n='A la carte',p='$60',u='an hour',img='cymbal',f='No weekly slot, booked as openings come up',s='One audition, one ugly passage, or a test run before a full semester.'),
dict(n='Drum tuning',p='$100',u='at your house',img='tom',f='Within 20 miles of Greenville',s='I come to you and get your drums sounding their best.'),
dict(n='Studio Sessions',p='$250',u='one-hour slot',img='studio-kit',f='One day each semester at Sit-N-Spin Recording Studio',s="High quality audio and video of what you've been working on.")]
OFFER=('Services','Pick the help you <em>need</em>')
# 5 proof
QUOTES=[('A parent says what changed at home. "Great teacher" doesn\'t count.',"Parent's name, student's school"),('A student names the thing they got into, and what they played.',"Student's name, where they play now"),('A band director says what they heard in the section afterward.',"Director's name, school")]
quotes=lambda id='q': f'<div class="slide quotes" id="{id}" tabindex="0" role="group" aria-label="Testimonials">'+''.join(f'<figure><blockquote>{q}</blockquote><figcaption><span class="tbd">{a}</span></figcaption></figure>' for q,a in QUOTES)+'</div>'
def arrows(id): return f'<div class="arrows"><button type="button" data-go="{id},-1" aria-label="Previous"><svg width="20" height="20" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 3L6 11L14 19"/></svg></button><button type="button" data-go="{id},1" aria-label="Next"><svg width="20" height="20" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3L16 11L8 19"/></svg></button></div>'
PLAY='<svg class="play" width="60" height="60" viewBox="0 0 66 66" aria-hidden="true"><circle cx="33" cy="33" r="33" fill="#f7f5f0"/><path d="M27 21L46 33L27 45Z" fill="#1a1a18"/></svg>'
# The three videos nate sent 2026-12-29, titles as they are on YouTube: id, piece, player, photo, where the round window looks
VID=[('EL0_daeQngo','Square Wheel by Nate Smith','Performed by Jack Wheat','yt-square-wheel','88%'),('GGB1BZI7GWc',"Free Fallin'",'Performed by Tommy Harber','yt-free-fallin','78%'),('x6fk4rWlyrU','Latinissmo by String Cheese Incident','Performed by Troy Jones','yt-latinissmo','58%')]
VIDS=[f'<a class="vid" href="https://www.youtube.com/watch?v={v}" target="_blank" rel="noopener"><span class="photo"><img src="img/{i}.webp" alt="" loading="lazy" style="object-position:{x} 50%">{PLAY}</span><span><b>{t}</b><span class="muted">{w}</span></span></a>' for v,t,w,i,x in VID]
WATCH=('On YouTube','Hear it before you <em>book</em> it')
YTL=f'<a class="more" href="{YT}">See every video on YouTube</a>'
# 6 the hard case
GOV=("Governor's School auditions",'Start before the list <em>scares</em> you',"I'm the percussion instructor at the South Carolina Governor's School for the Arts and Humanities, right here in Greenville. The suggested audition list covers snare, timpani and marimba. Bring the hard parts here, early.")
GOVW="Governor's School audition prep"
# 7 who
ABOUT=('About Troy','25+ years behind the <em>kit</em>')
BIO=["I'm from Louisville, studied percussion performance at Eastern Kentucky University, and toured the country with Drum Corps International. Then I spent several years playing professionally out of Nashville.","Greenville's been home since 2014. I teach all ages and every level here."]
REFUSE="No faster tempo until the slow one is clean. Ever."
# 8 gear
GEARH=('Gear for sale','Good gear looking for a new <em>home</em>')
GEAR=[('tom','Drum or drum set'),('cymbal','Cymbal'),('mic','Mics and hardware')]
gear=lambda: ''.join(f'<a class="item" href="#contact" data-want="Gear for sale">{pic(i,.04)}<span class="facts"><span class="tbd">$ price</span><span class="tbd">condition</span></span><h3>{n}</h3><p class="muted">Stand-in photo and listing until Troy sends real ones.</p></a>' for i,n in GEAR)
# 9 objections
FAQH=('FAQs','Before you <em>ask</em>')
# Troy's own FAQs, sent by nate 2026-12-29. Only typos fixed; don't reword. The True ones also show on Home.
FAQ=[
('What does it cost?','Each lesson is $60 / hour.',True),
('How long are lessons?','All lessons are one hour in length. Under certain circumstances I do offer 45 minute lessons.',False),
('Are you taking new students?',"I'm always adding new students as timeslots become available. Please fill out a <a href=\"#contact\">lesson inquiry form</a> to be put on a waitlist and I'll reach out upon availability.",True),
('Where are you located?','My studio is inside Sit-N-Spin Recording Studio at 10 Michael Drive, Greenville, SC 29611.',True),
('What should I bring to my lesson?','Always bring necessary sticks and/or mallets to your lesson. Also bring a pencil and notebook and/or folder to house printouts.',False),
('Do you offer payment plans?','For semester tuition, each student has the option to pay a one-time payment in full or two equal payments throughout the semester.',False),
('What is your cancellation policy?','Each student is granted two reschedules for semester based tuition. All cancellations must be more than 24 hours in advance to be issued a rescheduled lesson.',False),
('Can parents be present during the lesson?',"I allow family members to observe lessons every now and then to show what we've been working on.",False),
('Do I need to own a drum set or marimba to take lessons?',"Although it would be useful to own an instrument you are wanting to improve skill on, it isn't 100% necessary to own one. If a student is a beginner, I recommend waiting to see their level of interest before investing in a large purchase.",True),
('How often should a student practice?','A little bit every day goes a long way. Depending on the age of a student I discourage forcing them to practice as it may push them away from learning an instrument altogether.',True),
('Do you have a student recital?','No. In lieu of a recital I offer a service for students to record in a real studio environment when they are ready. See <a href="services.html#studio-sessions">TJP Studio Sessions</a>.',False),
('Do you help students prepare for auditions?','Yes! I prepare students for Region/All-State and college auditions.',True)]
def faqs(home=False): return '<div class="faq" data-rise>'+''.join(f'<details name="faq"{" open" if n==0 else ""}><summary>{q}</summary><p>{a}</p></details>' for n,(q,a,h) in enumerate(x for x in FAQ if x[2] or not home))+'</div>'
# 10 the ask
GEARASK=('Contact','See something you <em>want?</em>')
ASKH=('Contact','Tell me where it <em>falls apart</em>')
FORM='''<form class="ask">Hi Troy, I'm <span class="nb"><input id="name" aria-label="Your name" autocomplete="name" placeholder="your name" required>.</span> I'd like to ask about <span class="nb"><select id="want" aria-label="What you want to ask about">'''+''.join(f'<option>{s["n"]}</option>' for s in S)+f'''<option>{GOVW}</option><option>Gear for sale</option></select>.</span> <span id="ask-note">The part that keeps falling apart is</span> <span class="nb"><input id="note" aria-label="Details" placeholder="that one fill" style="--w:12em">.</span> Write me back at <span class="nb"><input id="email" type="email" aria-label="Your email" autocomplete="email" placeholder="you@email.com" style="--w:13em" required>.</span> <span class="opt">Sent by a friend? <span class="nb"><input id="who" aria-label="Who sent you, optional" placeholder="their name" style="--w:8em">.</span></span><button class="btn" type="submit">{CTA}</button><p id="sent" role="status"></p></form>'''
PAGES=[('services','Services'),('governors-school',"Governor's School"),('about','About'),('gear','Gear for sale'),('faqs-and-policies','FAQs and policies')]
LINKS='<a href="index.html">Home</a>'+''.join(f'<a href="{k}.html">{n}</a>' for k,n in PAGES)
END=f'''<div class="end"><div><b>Not ready yet?</b><p>Get one email when semester spots open. That's it.</p><form class="list"><input id="openings" type="email" aria-label="Email for semester openings" placeholder="you@email.com" autocomplete="email" required><button type="submit">Tell me</button></form><p class="said" role="status"></p></div><div><b>Pages</b>{LINKS}</div><div><b>Find Troy</b><a href="{YT}">YouTube</a><p><span class="tbd">Facebook and Instagram links</span></p><p style="margin-top:12px"><span class="tbd">Phone and email</span></p><a class="where" href="https://www.google.com/maps/search/?api=1&amp;query=10+Michael+Drive+Greenville+SC+29611">Sit-N-Spin Recording Studio<br>10 Michael Drive<br>Greenville, SC 29611</a></div></div>'''
THUMB=f'<a class="btn thumb" href="#contact" data-want="Private lessons">{CTA}</a>'
ALT3='Troy Jones smiling in his teaching studio, a marimba beside him'
ALT4='Troy Jones sitting at a drum kit in his teaching studio, sticks in hand'
ALT5='Troy Jones standing in his teaching studio between a vibraphone, two snare drums and a marimba'
ALT='Troy Jones behind a drum kit, one stick raised, eyes locked on something off to the side'
ALT2='Troy laughing behind the kit at an outdoor gig, sunglasses on, both sticks up'

import json
SLUG=['private-lessons','a-la-carte','drum-tuning','studio-sessions']
def header(me):
    a=lambda k,n:f'<a href="{k}.html"{" aria-current=page" if k==me else ""}>{n}</a>'
    return f'''<header class="top"><a class="name" href="index.html">{logo()}<span>Troy Jones Percussion</span></a><nav aria-label="Main">{a('services','Services')}{a('governors-school',"Governor's School")}{a('about','About')}{a('gear','Gear')}{a('faqs-and-policies','FAQs')}</nav><button class="ink" type="button" role="switch" aria-checked="true" aria-label="Indigo color"><span>Color</span><i></i></button>{btn()}<button class="menu" type="button" aria-expanded="false">Menu</button></header>'''
FOOT=lambda home=False,ask=ASKH: f'''<footer class="close{"" if home else " inner"}" id="contact"><div class="sec"><div class="in ends"><div>{head(*ask)}{FORM}</div>{"" if home else ringed("portrait",ALT3)}</div></div><div class="endbar"><div class="in">{END}</div></div></footer>'''
RINGS=''.join(f'<i style="--n:{n}"></i>' for n in range(1,6))
def ringed(n,alt='',cls=''): return f'<div class="ringed {cls}">{RINGS}{pic(n,.06,alt)}</div>'
def top(eye,h,p,img,alt='',extra=''): return f'''<section class="lead sec"><div class="in"><div class="txt"><h1><span class="eye">{eye}</span> {h}</h1><p>{p}</p>{extra}</div>{ringed(img,alt)}</div></section>'''
def page(k,title,desc,body,home=False,ld=None):
    lds=''.join(f'<script type="application/ld+json">{json.dumps(x)}</script>' for x in (ld or []))
    meta='<meta name="claude:search" content="Website prototype for a percussion teacher in Greenville, SC. Dark night-indigo pages with round drumhead photos, a serif headline and a menu to services and prices, audition help, about, gear for sale, and FAQs. A music teacher site or small business website mockup.">' if home else ''
    open(k+'.html','w').write(f'''<!DOCTYPE html>
<html lang="en" data-ink="indigo">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex">
<title>{title}</title>{meta}
<meta name="description" content="{desc}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300..500;1,6..72,300..500&family=Figtree:wght@400..700&display=swap">
<link rel="stylesheet" href="base.css">
<link rel="stylesheet" href="site.css">
{lds}
</head>
<body id="top" class="{"home" if home else "inside"}" data-topic="{dict(gear="Gear for sale").get(k,GOVW if k=="governors-school" else "Private lessons")}">
{header(k)}
{body}
{FOOT(home,GEARASK if k=='gear' else ASKH)}
{THUMB}
<script src="base.js"></script>
</body>
</html>''')
