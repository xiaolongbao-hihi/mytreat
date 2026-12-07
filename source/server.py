#!/usr/bin/env python3
"""Local MyTreat demo with a persistent SMTP outbox."""
import calendar
import json
import os
import re
import smtplib
import sqlite3
import ssl
import threading
import time
import uuid
from datetime import datetime, timedelta, timezone, date
from email.message import EmailMessage
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent
for line in (ROOT / '.env').read_text().splitlines() if (ROOT / '.env').exists() else []:
    if line.strip() and not line.lstrip().startswith('#') and '=' in line:
        key, value = line.split('=', 1)
        os.environ.setdefault(key.strip(), value.strip())
DB = ROOT / 'mytreat.sqlite3'
SENDER = os.getenv('SMTP_FROM', '')
ENABLED = bool(os.getenv('SMTP_HOST') and SENDER and os.getenv('SMTP_USER') and os.getenv('SMTP_PASSWORD'))
ACTIVITIES = {'dinner': 'Yummy Dinner', 'movie': 'Movie Night', 'game': 'Game Time', 'tour': 'A Little Getaway', 'surprise': 'Surprise Me'}
DRESSES = ['Casual', 'Dress Up', 'Anything Goes']
ZONE = timezone(timedelta(hours=8))

def connect():
    connection = sqlite3.connect(DB, timeout=20)
    connection.row_factory = sqlite3.Row
    return connection

def initialize():
    with connect() as db:
        db.execute('CREATE TABLE IF NOT EXISTS coupons (id TEXT PRIMARY KEY, data TEXT NOT NULL)')
        db.execute('CREATE TABLE IF NOT EXISTS outbox (id TEXT PRIMARY KEY, coupon_id TEXT, recipient TEXT, role TEXT, body TEXT, status TEXT DEFAULT "queued", attempts INTEGER DEFAULT 0, next_try REAL DEFAULT 0, UNIQUE(coupon_id,role))')

def valid_email(value):
    return isinstance(value, str) and len(value) <= 254 and bool(re.fullmatch(r'[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+', value))

def today():
    return datetime.now(ZONE).date()

def create_coupon(data):
    if not ENABLED:
        raise ValueError('Email service is not configured. Use the preview or configure SMTP on the server.')
    if not valid_email(data.get('senderEmail')):
        raise ValueError('Enter a valid sender notification email.')
    for key, limit in [('sender',24), ('receiver',24), ('title',70), ('message',240)]:
        if not isinstance(data.get(key),str) or len(data[key])>limit or (key!='message' and not data[key].strip()):
            raise ValueError('Please check the names, title and note.')
    choices = data.get('activities')
    if not isinstance(choices,list) or not choices or any(item not in ACTIVITIES for item in choices):
        raise ValueError('Choose valid experiences.')
    validity = data.get('validity')
    start = today()
    if validity == 'week':
        expiry = start + timedelta(days=7)
    elif validity == 'month':
        year, month = start.year + (start.month==12), start.month % 12 + 1
        expiry = date(year,month,min(start.day,calendar.monthrange(year,month)[1]))
    elif validity == 'forever':
        expiry = None
    else:
        raise ValueError('Choose a validity period.')
    coupon = {key:data[key] for key in ['sender','receiver','title','message','senderEmail','activities','validity']}
    coupon['locale'] = 'zh' if data.get('locale') == 'zh' else 'en'
    coupon.update(id=str(uuid.uuid4()),live=True,issuedOn=start.isoformat(),expiresOn=expiry.isoformat() if expiry else None,
                  format='ticket' if data.get('format')=='ticket' else 'envelope',
                  theme='ticket' if data.get('format')=='ticket' else 'letter',
                  palette=data.get('palette') if data.get('palette') in [0,1,2,3] else 0,
                  stamp=data.get('stamp') if data.get('stamp') in ['heart','spark','mail'] else 'heart')
    with connect() as db:
        db.execute('INSERT INTO coupons VALUES (?,?)',(coupon['id'],json.dumps(coupon)))
    return coupon

def redeem(coupon_id, selection):
    with connect() as db:
        db.execute('BEGIN IMMEDIATE')
        row = db.execute('SELECT data FROM coupons WHERE id=?',(coupon_id,)).fetchone()
        if not row:
            raise ValueError('Invitation not found.')
        coupon = json.loads(row['data'])
        if coupon.get('redeemed'):
            return coupon
        if coupon['expiresOn'] and coupon['expiresOn'] < today().isoformat():
            raise ValueError('This invitation has expired.')
        if selection.get('activity') not in coupon['activities'] or selection.get('dress') not in DRESSES:
            raise ValueError('Choose an experience and a dress code.')
        if not valid_email(selection.get('email')):
            raise ValueError('Enter a valid recipient email.')
        if selection.get('dateMode') not in ['now','later']:
            raise ValueError('Choose a date option.')
        if selection['dateMode']=='now':
            chosen = date.fromisoformat(selection.get('date',''))
            if chosen<today() or (coupon['expiresOn'] and chosen.isoformat()>coupon['expiresOn']):
                raise ValueError('Choose a date within the validity period.')
        note = selection.get('note','')
        if not isinstance(note,str) or len(note)>240:
            raise ValueError('Keep your note within 240 characters.')
        coupon['selection'] = {key:selection.get(key,'') for key in ['activity','dress','email','dateMode','date','note','locale']}
        coupon['redeemed'] = datetime.now(timezone.utc).isoformat()

        for role, recipient in [('sender',coupon['senderEmail']),('receiver',selection['email'])]:
            language = coupon.get('locale', 'en') if role == 'sender' else selection.get('locale', 'en')
            body = notification(coupon, language)
            db.execute('INSERT INTO outbox (id,coupon_id,recipient,role,body) VALUES (?,?,?,?,?)',
                       (str(uuid.uuid4()),coupon_id,recipient,role,body))
        db.execute('UPDATE coupons SET data=? WHERE id=?',(json.dumps(coupon),coupon_id))
    return coupon


def notification(coupon, language):
    selection = coupon['selection']
    if language == 'zh':
        experiences = {'dinner':'好好吃一顿','movie':'电影之夜','game':'一起玩游戏','tour':'短途出逃','surprise':'给我一个惊喜'}
        dresses = {'Casual':'日常舒服一点','Dress Up':'精心打扮一下','Anything Goes':'自由发挥'}
        when = selection.get('date', '') + '（意向日期，待一起确认）' if selection['dateMode'] == 'now' else '之后一起商量'
        return '\\n'.join([
            'MyTreat｜你们的见面安排已确认', '', coupon['title'],
            '来自：'+coupon['sender'], '送给：'+coupon['receiver'], '', coupon['message'], '',
            '一起做什么：'+experiences[selection['activity']], '穿搭约定：'+dresses[selection['dress']],
            '见面时间：'+when, '有效期：'+(coupon['expiresOn']+' 23:59（北京时间）' if coupon['expiresOn'] else '长期有效'),
            '安排与花费：交给 '+coupon['sender']+' 就好', '补充留言：'+selection.get('note',''),
            '兑换时间：'+coupon['redeemed'], '', '期待你们的下一段好时光。'])
    when = selection.get('date','')+' (suggested; please confirm together)' if selection['dateMode']=='now' else 'We will arrange it together'
    return '\\n'.join([
        'MyTreat — Your invitation has been redeemed', '', coupon['title'],
        'From: '+coupon['sender'], 'For: '+coupon['receiver'], '', coupon['message'], '',
        'Experience: '+ACTIVITIES[selection['activity']], 'Dress code: '+selection['dress'],
        'Date: '+when, 'Valid until: '+(coupon['expiresOn']+' 23:59 UTC+8' if coupon['expiresOn'] else 'No expiry'),
        'Plans and all costs: Covered by '+coupon['sender'], 'Note: '+selection.get('note',''),
        'Redeemed at: '+coupon['redeemed'], '', 'Here is to a lovely time together.'])

def deliver_pending():
    if not ENABLED:
        return
    with connect() as db:
        pending = db.execute('SELECT * FROM outbox WHERE status IN ("queued","retrying") AND next_try<=?',(time.time(),)).fetchall()
    for row in pending:
        message = EmailMessage()
        message['From'] = SENDER
        message['To'] = row['recipient']
        message['Subject'] = 'MyTreat｜你们的见面安排已确认' if row['body'].startswith('MyTreat｜') else 'MyTreat — Your plans, all together'
        message['Message-ID'] = '<'+row['id']+'@mytreat.local>'
        message.set_content(row['body'])
        try:
            host, port = os.environ['SMTP_HOST'], int(os.getenv('SMTP_PORT','465'))
            mode = os.getenv('SMTP_SECURITY','ssl')
            if mode not in ['ssl','starttls']:
                raise ValueError('SMTP_SECURITY must be ssl or starttls')
            client = smtplib.SMTP_SSL(host,port,context=ssl.create_default_context(),timeout=20) if mode=='ssl' else smtplib.SMTP(host,port,timeout=20)
            with client:
                if mode=='starttls': client.starttls(context=ssl.create_default_context())
                client.login(os.environ['SMTP_USER'],os.environ['SMTP_PASSWORD'])
                client.send_message(message)
            with connect() as db: db.execute('UPDATE outbox SET status="accepted", attempts=attempts+1 WHERE id=?',(row['id'],))
        except Exception:
            attempts = row['attempts']+1
            status = 'failed' if attempts>=5 else 'retrying'
            with connect() as db: db.execute('UPDATE outbox SET status=?,attempts=?,next_try=? WHERE id=?',(status,attempts,time.time()+min(60*2**attempts,3600),row['id']))

def worker():
    while True:
        deliver_pending()
        time.sleep(15)

class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs):
        super().__init__(*args,directory=str(ROOT/'dist'),**kwargs)
    def log_message(self,*args): pass
    def respond(self,code,data):
        payload=json.dumps(data).encode()
        self.send_response(code)
        self.send_header('Content-Type','application/json')
        self.send_header('Cache-Control','no-store')
        self.send_header('Content-Length',str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)
    def do_GET(self):
        path=urlparse(self.path).path
        if path=='/api/status':
            return self.respond(200,{'emailConfigured':ENABLED,'mode':'live' if ENABLED else 'preview'})
        if path.startswith('/api/coupons/'):
            coupon_id=path.split('/')[-1]
            with connect() as db:
                row=db.execute('SELECT data FROM coupons WHERE id=?',(coupon_id,)).fetchone()
                statuses=db.execute('SELECT role,status FROM outbox WHERE coupon_id=?',(coupon_id,)).fetchall()
            if not row: return self.respond(404,{'error':'Invitation not found.'})
            coupon=json.loads(row['data']);coupon.pop('senderEmail',None)
            if coupon.get('selection'): coupon['selection'].pop('email',None)
            return self.respond(200,{'coupon':coupon,'delivery':[dict(item) for item in statuses]})
        return super().do_GET()
    def do_POST(self):
        # Same-origin requests only; keep this prototype bound to loopback.
        origin=self.headers.get('Origin')
        if origin and urlparse(origin).netloc!=self.headers.get('Host'):
            return self.respond(403,{'error':'Origin not allowed.'})
        try:
            length=int(self.headers.get('Content-Length','0'))
            if not 0<length<16000: raise ValueError('Invalid request size.')
            data=json.loads(self.rfile.read(length))
            if not isinstance(data,dict): raise ValueError('Invalid request.')
            if self.path=='/api/coupons': result=create_coupon(data)
            elif self.path=='/api/redeem': result=redeem(data.get('id'),data.get('selection',{}))
            else: return self.respond(404,{'error':'Not found.'})
            self.respond(200,{'coupon':result})
        except (ValueError,TypeError,KeyError,AttributeError):
            self.respond(400,{'error':'Please check the invitation, email, choices and validity dates.'})
        except Exception:
            self.respond(500,{'error':'Unable to save your request. Please try again.'})

if __name__=='__main__':
    initialize()
    threading.Thread(target=worker,daemon=True).start()
    port=int(os.getenv('PORT','4173'))
    print('MyTreat: http://127.0.0.1:'+str(port),flush=True)
    print('Email: '+('SMTP configured' if ENABLED else 'configure .env to enable delivery'),flush=True)
    ThreadingHTTPServer(('127.0.0.1',port),Handler).serve_forever()
