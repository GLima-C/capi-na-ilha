"""Testador criança: o robô joga cada etapa com reflexo de criança de 9 anos (várias tentativas).
Uso (na pasta do projeto): python3 testes/rodar.py            -> todas as etapas, 3 tentativas
                           python3 testes/rodar.py 11,23 9,29  -> sementes 11 e 23, só etapas 9 e 29
Precisa de: pip install playwright && playwright install chromium
"""
import asyncio,subprocess,time,sys,json,os
from playwright.async_api import async_playwright
seeds=[int(x) for x in (sys.argv[1] if len(sys.argv)>1 else '11,23,37').split(',')]
nodes=list(range(54)) if len(sys.argv)<3 else [int(x) for x in sys.argv[2].split(',')]
RAIZ=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
srv=subprocess.Popen(['python3','-m','http.server','8777','--directory',RAIZ],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':320,'height':180})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://localhost:8777/');await pg.wait_for_timeout(800)
        await pg.add_script_tag(path=os.path.join(RAIZ,'testes','robo_crianca.js'))
        await pg.evaluate("window.requestAnimationFrame=()=>0;R.render=()=>{};startGame(0)")
        rows=[]
        for n in nodes:
            rs=[await pg.evaluate(f'__run({n},{s},{150 if n%6==5 else 120})') for s in seeds]
            ok=sum(r['ok'] for r in rs);dm=sum(r['deaths'] for r in rs)/len(rs)
            I=n//6;k=n%6
            print(f"{I+1}-{k+1 if k<5 else 'chefe'} n={n:2d} venceu {ok}/{len(rs)}  mortes/tentativa {dm:.1f}  tempos {[r['t'] for r in rs]}  {[r['res'][:22] for r in rs if not r['ok']]}",flush=True)
        print('erros:',errs[:5])
        await b.close()
asyncio.run(main());srv.terminate()
