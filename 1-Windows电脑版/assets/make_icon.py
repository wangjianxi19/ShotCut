from PIL import Image
im = Image.open('icon.png').convert('RGBA')
s = min(im.size)
im = im.crop(((im.width-s)//2, (im.height-s)//2, (im.width+s)//2, (im.height+s)//2))
sizes = [(256,256),(128,128),(64,64),(48,48),(32,32),(16,16)]
im.save('icon.ico', sizes=sizes)
im.resize((512,512), Image.LANCZOS).save('icon-512.png')
print('ico done', im.size)
