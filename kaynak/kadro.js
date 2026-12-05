/* 3D kadro: her yüz tek bir bölümde ve tek bir semtte görünür. [dosya, erkek mi, yaş, meslek] */
const CASTS=[
['Esenyurt',[['es0',0,34,'eczacı'],['es1',1,52,'servis şoförü'],['es2',1,29,'elektrikçi']]],
['Başakşehir',[['bs0',1,36,'mimar'],['bs1',0,48,'market işletmecisi'],['bs2',1,23,'muhasebe stajyeri']]],
['Fatih',[['av3',0,57,'antikacı'],['av4',1,50,'çay ocağı işletmecisi'],['av5',0,29,'tercüman']]],
['Beylikdüzü',[['es3',0,41,'hemşire'],['es4',1,26,'müzisyen'],['es5',0,60,'çiçekçi']]],
['Diyarbakır Sur',[['b0',0,50,'el işi ustası'],['b1',1,35,'çay ocağı işletmecisi'],['b4',1,33,'tercüman']]],
['Avcılar',[['av0',1,31,'yazılımcı'],['av1',0,24,'çiçekçi'],['av2',1,63,'emekli öğretmen']]],
['Küçükçekmece',[['bs3',1,68,'antikacı'],['bs4',0,31,'spor antrenörü'],['bs5',0,45,'fırıncı']]],
['Üsküdar',[['us0',1,46,'eczacı'],['us1',0,62,'pazarcı'],['us2',1,34,'müzisyen']]],
['Bağcılar',[['a0',1,30,'berber'],['a1',0,55,'emekli öğretmen'],['a2',0,40,'pazarcı']]],
['Kadıköy',[['us3',0,33,'berber'],['us4',1,40,'yazılımcı'],['us5',0,52,'çiçekçi']]],
['Beşiktaş',[['be0',1,28,'hemşire'],['be1',0,55,'mimar'],['be2',0,37,'servis şoförü']]],
['Bahçeşehir',[['b2',0,28,'spor antrenörü'],['b3',1,70,'emekli'],['b5',0,38,'mimar']]],
['Şişli',[['a3',1,65,'fırıncı'],['a4',0,27,'yazılımcı'],['a5',1,45,'iş insanı']]],
['Eyüpsultan',[['be3',1,58,'fırıncı'],['be4',0,26,'eczacı'],['be5',1,43,'elektrikçi']]],
['İzmir Karşıyaka',[['ik0',0,38,'müzisyen'],['ik1',1,63,'eczacı'],['ik2',0,27,'spor antrenörü']]],
['Diyarbakır Bağlar',[['dy0',1,38,'market işletmecisi'],['dy1',0,25,'hemşire'],['dy2',1,67,'antikacı']]],
['Pendik',[['pe0',1,46,'servis şoförü'],['pe1',0,38,'pazarcı'],['pe2',0,25,'muhasebe stajyeri']]],
['Mardin Artuklu',[['ma0',1,42,'antikacı'],['ma1',0,60,'fırıncı'],['ma2',1,26,'tercüman']]],
['Sarıyer',[['sa0',1,56,'çiçekçi'],['sa1',0,37,'tercüman'],['sa2',1,29,'elektrikçi']]],
['Diyarbakır Kayapınar',[['dy3',0,32,'mimar'],['dy4',1,27,'spor antrenörü'],['dy5',0,66,'emekli öğretmen']]]];

const ADLAR={"es0": "Nalan", "es1": "Şükrü", "es2": "Berk", "bs0": "Koray", "bs1": "Meryem", "bs2": "Mert", "av3": "Nuray", "av4": "Bekir", "av5": "Zeynep", "es3": "Gamze", "es4": "Arda", "es5": "Müzeyyen", "b0": "Remziye", "b1": "Ferhat", "b4": "Baran", "av0": "Taner", "av1": "Işıl", "av2": "Nihat", "bs3": "Cevdet", "bs4": "Ceren", "bs5": "Fadime", "us0": "Hakan", "us1": "Perihan", "us2": "Ozan", "a0": "Yiğit", "a1": "Sabiha", "a2": "Kübra", "us3": "Defne", "us4": "Alper", "us5": "Gülizar", "be0": "Efe", "be1": "Handan", "be2": "Sibel", "b2": "Elif", "b3": "Süleyman", "b5": "Nilgün", "a3": "Yaşar", "a4": "Ayça", "a5": "Murat", "be3": "Orhan", "be4": "Rabia", "be5": "Cengiz", "ik0": "Derya", "ik1": "Rıfat", "ik2": "Ece", "ma0": "Yusuf", "ma1": "Hatice", "ma2": "Emir", "pe0": "Salih", "pe1": "Songül", "pe2": "Beyza", "sa0": "Vedat", "sa1": "Ebru", "sa2": "Deniz", "dy0": "Mahmut", "dy1": "Zehra", "dy2": "Abdullah", "dy3": "Dicle", "dy4": "Furkan", "dy5": "Emine"};
