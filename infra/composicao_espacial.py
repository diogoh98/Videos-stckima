"""Helpers de composição B4: escala, âncora de contato e perspectiva.

As calibrações são declarações humanas por cenário, não medições automáticas.
As coordenadas usam o plano de desenho do Code Engine B (largura 1280).
"""
from dataclasses import dataclass
from pathlib import Path
from PIL import Image


@dataclass(frozen=True)
class Perspectiva:
    horizonte_y: float
    referencia_y: float
    pixels_por_metro_horizonte: float
    pixels_por_metro_referencia: float
    altura_humana_m: float = 1.75

    def altura_visual(self, chao_y: float, altura_m: float | None = None) -> float:
        if self.referencia_y <= self.horizonte_y:
            raise ValueError('A linha de referência deve ficar abaixo do horizonte.')
        k=max(0.0,min(1.0,(chao_y-self.horizonte_y)/(self.referencia_y-self.horizonte_y)))
        ppm=self.pixels_por_metro_horizonte+k*(self.pixels_por_metro_referencia-self.pixels_por_metro_horizonte)
        if ppm <= 0: raise ValueError('A escala deve ser positiva.')
        return ppm*(self.altura_humana_m if altura_m is None else altura_m)


def limites_visiveis(path: str | Path) -> tuple[int,int,int,int]:
    with Image.open(path) as img:
        # Tiny residual antialiasing specks must not define the body scale.
        box=img.convert('RGBA').getchannel('A').point(lambda a: 255 if a > 32 else 0).getbbox()
    if not box:raise ValueError(f'Imagem sem pixels visíveis: {path}')
    return box


def personagem_no_chao(path: str | Path, layer_path: str, identificador: str,
                        perspectiva: Perspectiva, pe_x: float, pe_y: float,
                        delta_x: float = 0.0, duracao: float = 2.0,
                        altura_m: float | None = None) -> dict:
    """Preserva proporção do desenho e alinha a borda inferior visível ao chão."""
    with Image.open(path) as img: image_w,image_h=img.size
    left,top,right,bottom=limites_visiveis(path)
    escala=perspectiva.altura_visual(pe_y,altura_m)/(bottom-top)
    w=image_w*escala;h=image_h*escala
    x=pe_x-(left+right)*.5*escala;y=pe_y-bottom*escala
    if duracao<=.6:raise ValueError('Plano curto demais para movimento e acomodação.')
    layer={'id':identificador,'type':'image','path':layer_path,'x':x,'y':y,'w':w,'h':h}
    if delta_x:
        layer['keys']=[{'t':.1,'x':x,'y':y},{'t':duracao-.45,'x':x+delta_x,'y':y}]
    return layer


def personagem_no_ar(path: str | Path, layer_path: str, identificador: str,
                      centro_x: float, centro_y: float, comprimento_visivel: float,
                      delta_x: float, delta_y: float, duracao: float) -> dict:
    """Mantém a proporção natural e usa distância aparente escolhida por plano."""
    with Image.open(path) as img:iw,ih=img.size
    left,top,right,bottom=limites_visiveis(path)
    escala=comprimento_visivel/max(right-left,bottom-top)
    w,h=iw*escala,ih*escala
    x=centro_x-(left+right)*.5*escala;y=centro_y-(top+bottom)*.5*escala
    return {'id':identificador,'type':'image','path':layer_path,'x':x,'y':y,'w':w,'h':h,
            'keys':[{'t':.1,'x':x,'y':y},{'t':duracao-.45,'x':x+delta_x,'y':y+delta_y}]}


def sombra_contato(identificador: str, layer_path: str, pe_x: float, pe_y: float,
                   largura: float, delta_x: float, duracao: float, opacidade: float=.4) -> dict:
    if largura<=0 or not 0<=opacidade<=1:raise ValueError('Sombra inválida.')
    x=pe_x-largura/2;y=pe_y-largura*.075
    layer={'id':identificador,'type':'image','path':layer_path,'x':x,'y':y,'w':largura,'h':largura*.15,'alpha':opacidade}
    if delta_x:layer['keys']=[{'t':.1,'x':x},{'t':duracao-.45,'x':x+delta_x}]
    return layer
