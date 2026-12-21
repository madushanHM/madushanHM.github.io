"""Render the hero's parametric trefoil with NumPy and Pillow."""
import numpy as np
from numpy import sin, cos, pi
from PIL import Image, ImageFilter

t = np.arange(1000)[:,None]*2*pi/1000
a = np.arange(132)[None,:]*2*pi/132 + 3*t
x,y,z = sin(t)+2*sin(2*t), cos(t)-2*cos(2*t), -1.24*sin(3*t)
curve = np.concatenate([x,y,z],axis=1)
def unit(v):
    return v/np.linalg.norm(v,axis=1)[:,None]
axis = unit(np.gradient(curve,axis=0))
u = unit(np.cross(axis,[0,0,1]))
v = np.cross(axis,u)
normal = cos(a)[:,:,None]*u[:,None,:]+sin(a)[:,:,None]*v[:,None,:]
points = curve[:,None,:]+.81*normal
x,y,z = points.T
X,Y = .94*x+.342*y, .342*x-.94*y
im = np.zeros((2400,2400))
rng = np.random.default_rng(23)
brightness = (.14+.86*((z+2.1)/4.2)**1.6)*np.where(normal[:,:,2].T>0,1,.25)
for noise,gain in [(0,1),(.05,.22),(.32,.07)]:
    i,j = [((p-p.min()/2-p.max()/2+rng.normal(size=p.shape)*noise)*302+1200).astype(int).clip(2,2397) for p in (Y,X)]
    for dx in range(-2,3):
        for dy in range(-2,3):
            np.add.at(im,(i+dx,j+dy),brightness*gain*2*np.exp(-(dx*dx+dy*dy)/3))
def blur(r):
    return np.array(Image.fromarray(np.uint8(im.clip(0,1)*255)).filter(ImageFilter.GaussianBlur(r)))/255
im += blur(8)*.65+blur(60)*.45
colors = np.stack([im**1.6*.31,im,im*.82],axis=2)
Image.fromarray(np.uint8(colors.clip(0,1)*255)).resize((1400,1400),Image.Resampling.LANCZOS).save('public/knot.webp',quality=91)
