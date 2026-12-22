# Prueba en el navegador con billetera y servidor de mentira: python3 -m http.server 8769, y luego este archivo
import asyncio, json
from playwright.async_api import async_playwright
W='0x'+'11'*20
WAL="""window.__env=[];window.__modo='ok';window.ronin={provider:{on(){},request:async({method,params})=>{if(method==='eth_accounts')return window.__con?['%s']:[];if(method==='eth_requestAccounts'){window.__con=1;return['%s']}if(method==='eth_chainId')return'0x7e4';if(method==='eth_sendTransaction'){if(window.__modo==='no')throw{code:4001};window.__env.push(params[0]);return'0x'+'ab'.repeat(32)}}}};"""%(W,W)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for (w,h,n) in [(390,780,'v'),(844,390,'h'),(1366,650,'pc')]:
            pg=await b.new_page(viewport={'width':w,'height':h},device_scale_factor=2 if w<900 else 1)
            errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
            st={'saldo':10,'compras':[],'veces':0,'item':None}
            cat={}
            for k,u in dict(sotano=.1,escuela=.25,cafe=.5,enfer=1,juntas=2,server=3,ejec=5,azotea=8).items(): cat['piso:'+k]={'usd':u,'bct':int(u/1e-5)}
            for i,u in enumerate([.25,.75,2]): cat[f'amp:{i+1}']={'usd':u,'bct':int(u/1e-5)}
            for k in 'sotano oficina escuela cafe enfer juntas server ejec azotea'.split():
                for i,u in enumerate([.2,.5,1.5]): cat[f'rem:{k}:{i+1}']={'usd':u,'bct':int(u/1e-5)}
            async def ruta(r):
                q=r.request; d=json.loads(q.post_data) if q.method=='POST' else dict(x.split('=') for x in q.url.split('?')[1].split('&'))
                a=d['accion']
                if a=='estado': o={'activo':True,'entrada':{'usd':.1,'bct':10000},'catalogo':cat}
                elif a=='cuenta': o={'saldo':st['saldo'],'compras':st['compras']}
                elif a=='cotizar': st['item']=d['item']; o={'id':'a'*24,**cat[d['item']],'tx':{'from':W,'to':'0xf6','data':'0x','value':'0x0'}}
                else:
                    st['veces']+=1
                    if st['veces']%2: o={'pendiente':True}
                    else: st['compras'].append(st['item']); o={'ok':True,'item':st['item'],'compras':st['compras']}
                await r.fulfill(json=o)
            await pg.route('**/api/pagos**',ruta); await pg.add_init_script(WAL)
            await pg.goto('http://localhost:8769/index.html'); await pg.wait_for_timeout(1200)
            await pg.screenshot(path=f'/tmp/p_{n}_puerta.png')
            await pg.click('[data-conectar]'); await pg.wait_for_timeout(400)
            assert 'Te falta BCT' in await pg.inner_text('#puertaC')
            st['saldo']=500000; await pg.click('[data-conectar]'); await pg.wait_for_timeout(500)
            assert not await pg.is_visible('#puerta')
            await pg.click('#capaC [data-cerrar]')
            await pg.evaluate("()=>{S.total=1600;S.bct=5;S.tuto=99;document.querySelector('[data-piso=\"2\"]').click()}"); await pg.wait_for_timeout(500)
            await pg.screenshot(path=f'/tmp/p_{n}_piso.png')
            await pg.evaluate("window.__modo='no'"); await pg.click('[data-comprar-piso]'); await pg.wait_for_timeout(500)
            assert await pg.evaluate("S.pisos.length===1 && pendientes().length===0")
            await pg.evaluate("window.__modo='ok'"); await pg.click('[data-comprar-piso]'); await pg.wait_for_timeout(600)
            await pg.screenshot(path=f'/tmp/p_{n}_espera.png')
            assert await pg.evaluate("S.pisos.length===1 && pendientes().length===1")
            await pg.wait_for_timeout(5500)
            assert await pg.evaluate("S.pisos.includes('escuela') && S.piso===2 && pendientes().length===0 && S.bct<100")
            # ampliar, remodelar y salir a bolsa conserva lo pagado
            await pg.evaluate("()=>{S.nv.mueble=1;S.piso=1;tab='per';armarGatos();pintarPiso()}"); await pg.wait_for_timeout(300)
            await pg.evaluate("document.querySelector('[data-comprar=\"amp\"]').click()"); await pg.wait_for_timeout(6200)
            await pg.evaluate("document.querySelector('#bRem').click()"); await pg.wait_for_timeout(200)
            await pg.evaluate("document.querySelector('[data-remodelar]').click()"); await pg.wait_for_timeout(6200)
            assert await pg.evaluate("S.nv.amp===1 && S.rem.oficina===1 && window.__env.length===3")
            await pg.evaluate("()=>{S.total=2e6;document.body.insertAdjacentHTML('beforeend','<button id=x data-ir-bolsa=1></button>');document.getElementById('x').click()}"); await pg.wait_for_timeout(300)
            assert await pg.evaluate("S.total===0 && S.pisos.includes('escuela') && S.nv.amp===1 && S.rem.oficina===1")
            await pg.evaluate("abrirWallet()"); await pg.wait_for_timeout(300); await pg.screenshot(path=f'/tmp/p_{n}_wallet.png')
            print(n,'bien',errs)
        # sin servidor: el juego sigue gratis
        pg=await b.new_page(); await pg.goto('http://localhost:8769/index.html'); await pg.wait_for_timeout(900)
        print('sin servidor', await pg.evaluate("[PAGO.activo,PAGO.bloqueado]")); await b.close()
asyncio.run(main())
