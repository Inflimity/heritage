"""Glo Concept product catalogue: the ONE place products are defined.

Run from the repo root:  python3 tools/catalog.py
It rewrites every block between <!-- products:NAME --> and <!-- /products --> in the
HTML pages, so a product's photo, name, description and price stay identical everywhere.
To add a product: drop a photo in assets/img/products/, add an entry to P, add its key
to the lists in GRIDS. Leave "price" out to show "Price on request" with an Order Now
button (it prefills the contact form). Give "link" + "btn" for a marketplace listing.
"""
import html
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

P = {
    # light therapy (photos supplied by Glo Concept)
    'canopy': dict(cat='Light Therapy', name='Halo Elite Max', img='full-body-canopy',
                   desc='Full-body LED canopy. Lie back and cover yourself from head to toe with red and near-infrared light in one session.'),
    'dome': dict(cat='Light Therapy', name='Halo Dome', img='led-dome',
                 desc='Tabletop LED dome that covers the face, neck and chest. Rest your head inside and relax.'),
    'panel': dict(cat='Recovery', name='Apex-NIR Recovery Panel', img='red-light-panel', fit='contain',
                  desc='Red + near-infrared LED panel on a stand. Place it beside you for back, legs and post-workout recovery.'),
    'wand': dict(cat='Targeted Care', name='Pocket-Heal Pro', img='handheld-wand', fit='contain',
                 desc='Handheld red light wand for targeted spots like joints, hands and small areas of skin.'),
    'mask': dict(cat='Skin Care', name='Dermal-Photon Mask', img='flex-face-mask',
                 desc='Flexible red + near-infrared face mask with adjustable straps. Hands-free, 3 to 5 sessions a week.'),
    'white': dict(cat='Skin Care', name='LED Facial Mask', img='led-face-mask-white',
                  desc='Rigid LED facial mask with a handheld controller, for at-home skin care sessions.'),
    # recovery & relaxation
    'nasal': dict(cat='Light Therapy', name='Neuro-Link Nasal', img='intranasal-light',
                  desc='Clip-on intranasal red light with a pocket controller. Wear it during a short daily session at your desk.'),
    'neck': dict(cat='Massage', name='Shiatsu Neck & Back Massager', img='shiatsu-neck-massager', fit='contain',
                 desc='Kneading shiatsu pillow with a soothing heat glow. Use it on your neck, shoulders, back or calves.'),
    'foot': dict(cat='Massage', name='Shiatsu Foot Massager', img='foot-massager', fit='contain',
                 desc='Deep-kneading foot massager with air compression and soft washable liners.'),
    'gun': dict(cat='Recovery', name='Percussion Massage Gun', img='massage-gun',
                desc='Quiet, cordless massage gun with interchangeable heads for warm-ups and post-workout recovery.'),
    # audio & gaming
    'sony': dict(cat='Audio', name='Sony WH-CH720N', img='sony-wh-ch720n', price='$45.00',
                 link='https://www.amazon.com/dp/B0BVPNJP1C', btn='Buy on Amazon',
                 desc='Lightweight wireless noise-cancelling headphones with long battery life.'),
    'jlab': dict(cat='Audio', name='JLab Headphones', img='jlab-headphones',
                 link='https://www.ebay.com/itm/136882731093', btn='Buy on eBay',
                 desc='Brand-new JLab wireless headphones with a hard travel case.'),
    'headset': dict(cat='Audio', name='Titan Headset', img='headset', price='$189.00',
                    desc='Over-ear wireless headphones with soft cushions for long listening sessions.'),
    'apexg': dict(cat='Gaming', name='Apex-G Gaming Pillow', img='apex-g-pillow', price='$55.00',
                  desc='Premium Dacron filling, robust zips and a twist-and-clip design that packs away.'),
    'arm': dict(cat='Gaming', name='Gaming Arm Pillow', img='gaming-arm-pillow',
                desc='Ergonomic pillow that supports your wrists, arms and elbows during long sessions.'),
    # computer accessories
    'mouse': dict(cat='Accessories', name='Glide Wireless Mouse', img='wireless-mouse', fit='contain', price='$79.00',
                  desc='Smooth, quiet wireless mouse for work and everyday use.'),
    'keyboard': dict(cat='Accessories', name='Ghost Slim Keyboard', img='slim-keyboard', price='$145.00',
                     desc='Slim, low-profile wireless keyboard for fast and quiet typing.'),
    'mkb': dict(cat='Accessories', name='Compact Mechanical Keyboard', img='mechanical-keyboard',
                desc='Tenkeyless mechanical keyboard with tactile switches and a small desk footprint.'),
    'webcam': dict(cat='Accessories', name='Full HD Webcam', img='hd-webcam',
                   desc='1080p clip-on webcam with built-in microphones for sharp, clear video calls.'),
    'stand': dict(cat='Accessories', name='Monitor Riser Stand', img='monitor-stand',
                  desc='Wooden monitor riser that lifts your screen to eye level and frees up space underneath.'),
    'hub': dict(cat='Accessories', name='USB-C Hub 9-in-1', img='usb-c-hub', fit='contain', price='$110.00',
                desc='One USB-C port becomes HDMI, USB-A, SD card and power delivery.'),
    'ssd': dict(cat='Storage', name='Portable USB-C SSD', img='portable-ssd', price='$210.00',
                desc='Pocket-size, rugged external SSD for fast backups and file transfers.'),
    'power': dict(cat='Accessories', name='Portable Power Bank', img='power-bank', fit='contain',
                  desc='Slim aluminium power bank that keeps your phone, earbuds and gadgets charged on the go.'),
}

GRIDS = {
    'home-featured': (3, ['canopy', 'dome', 'mask', 'panel', 'sony', 'neck']),
    'light': (3, ['canopy', 'dome', 'panel', 'wand', 'mask', 'white']),
    'recovery': (4, ['nasal', 'neck', 'foot', 'gun']),
    'audio': (4, ['sony', 'jlab', 'headset', 'apexg']),
    'accessories': (3, ['mouse', 'keyboard', 'mkb', 'webcam', 'stand', 'hub', 'ssd', 'power', 'arm']),
    'digital': (3, ['sony', 'jlab', 'headset', 'apexg', 'arm', 'mkb', 'webcam', 'stand', 'hub']),
}

BTN = 'px-4 py-2 bg-brand-dark text-white text-[10px] uppercase tracking-widest font-bold hover:bg-brand-gold transition whitespace-nowrap'


def card(k):
    p, e = P[k], html.escape
    contain = p.get('fit') == 'contain'
    fit = 'object-contain p-6' if contain else 'object-cover'
    bg = 'bg-white' if contain else 'bg-[#f6f5f2]'
    if p.get('link'):
        btn = f'<a href="{p["link"]}" target="_blank" rel="noopener" class="{BTN}">{p["btn"]}</a>'
    else:
        btn = f'<a href="#contact" data-product="{e(p["name"])}" class="{BTN}">Order Now</a>'
    price = p.get('price') or 'Price on request'
    pc = 'font-serif text-lg' if p.get('price') else 'text-xs text-gray-500'
    return f'''
                <div class="group bg-white border border-gray-100 shadow-sm hover:shadow-xl transition duration-500 flex flex-col">
                    <div class="aspect-[4/3] overflow-hidden {bg}"><img src="assets/img/products/{p["img"]}.webp" alt="{e(p["name"])}" loading="lazy" width="900" height="675" class="w-full h-full {fit} transition duration-700 group-hover:scale-105"></div>
                    <div class="p-6 flex flex-col flex-1">
                        <p class="text-[10px] uppercase tracking-[0.2em] text-brand-gold font-bold mb-2">{p["cat"]}</p>
                        <h3 class="font-serif text-xl mb-2">{e(p["name"])}</h3>
                        <p class="text-sm text-gray-500 leading-relaxed mb-6 flex-1">{e(p["desc"])}</p>
                        <div class="flex items-center justify-between gap-4"><span class="{pc}">{price}</span>{btn}</div>
                    </div>
                </div>'''


def grid(name):
    cols, keys = GRIDS[name]
    lg = 'lg:grid-cols-4' if cols == 4 else 'lg:grid-cols-3'
    return (f'<!-- products:{name} -->\n            <div class="grid sm:grid-cols-2 {lg} gap-8">'
            + ''.join(card(k) for k in keys) + '\n            </div>\n            <!-- /products -->')


def main():
    pat = re.compile(r'<!-- products:([\w-]+) -->[\s\S]*?<!-- /products -->')
    for f in ['index.html', 'retail.html', 'therapy.html', 'digital.html']:
        path = os.path.join(ROOT, f)
        s = open(path).read()
        new = pat.sub(lambda m: grid(m.group(1)), s)
        if new != s:
            open(path, 'w').write(new)
        print(f, len(pat.findall(new)), 'grids')


if __name__ == '__main__':
    main()
