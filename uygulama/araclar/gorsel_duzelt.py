# Terminal sahnesindeki gerçek marka/yayın yazılarını siler (NY şapka logosu, gazete adı). Girdi/çıktı: jpg yolu
import cv2,numpy as np,sys
a=cv2.imread(sys.argv[1]);h,w=a.shape[:2];m=np.zeros((h,w),np.uint8)
hsv=cv2.cvtColor(a,cv2.COLOR_BGR2HSV)
# şapka: lacivert üstündeki beyaz harfler
x0,y0,x1,y1=445,300,463,314
r=hsv[y0:y1,x0:x1];m[y0:y1,x0:x1]=((r[...,2]>112)&(r[...,1]<115)).astype(np.uint8)*255
m=cv2.dilate(m,np.ones((3,3),np.uint8),iterations=1)
a=cv2.inpaint(a,m,4,cv2.INPAINT_TELEA)
# gazete adı: koyu harfleri kâğıt rengine çek
m2=np.zeros((h,w),np.uint8);poly=np.array([[176,606],[286,570],[292,586],[182,622]]);cv2.fillPoly(m2,[poly],255)
g=cv2.cvtColor(a,cv2.COLOR_BGR2GRAY);k=((g<150)&(m2>0)).astype(np.uint8)*255;k=cv2.dilate(k,np.ones((3,3),np.uint8),iterations=1)&m2
a=cv2.inpaint(a,k,3,cv2.INPAINT_TELEA)
cv2.imwrite(sys.argv[2],a,[cv2.IMWRITE_JPEG_QUALITY,90])
