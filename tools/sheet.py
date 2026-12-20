import sys,glob
from PIL import Image
pre,out,cols,w=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);fs=sorted(glob.glob(pre+'[0-9][0-9].jpg'));h=w*9//16
im=Image.new('RGB',(w*cols,h*((len(fs)+cols-1)//cols)))
for i,f in enumerate(fs):im.paste(Image.open(f).resize((w,h),Image.LANCZOS),(i%cols*w,i//cols*h))
im.save(out,quality=82)
