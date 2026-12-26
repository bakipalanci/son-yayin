#!/usr/bin/env bash
# Benzetimdeki telefonda: önce mağaza yapımı (internet kapalı), sonra kendi kendine oynayan yapım
set -u; P=com.bakipalanci.sonyayin; C=cikti
adb shell svc wifi disable; adb shell svc data disable; adb shell cmd connectivity airplane-mode enable; sleep 3
adb install -r $C/son-yayin-kur-dene.apk; adb logcat -c
adb shell am start -W -n $P/.MainActivity; sleep 14; adb exec-out screencap -p > $C/a1-acilis.png
adb shell input keyevent 4; sleep 3; adb shell dumpsys activity activities | grep -m1 -E 'topResumedActivity|mResumedActivity' | tee $C/geri-tusu.txt
adb logcat -d | grep -iE "$P|Capacitor|chromium|AndroidRuntime" | tail -80 > $C/a-gunluk.txt
adb uninstall $P; adb install -r $C/deneme.apk; adb logcat -c; adb shell am start -W -n $P/.MainActivity
for i in $(seq 1 60); do sleep 4; case $i in 3|8|14|20) adb exec-out screencap -p > $C/a2-$i.png;; esac; adb logcat -d | grep -q 'SY_TEST BITTI' && break; done
adb exec-out screencap -p > $C/a3-son.png; adb logcat -d | grep -oE 'SY_TEST.*' | tee $C/android-sonuc.txt; adb logcat -d | grep -E 'FATAL|AndroidRuntime|ANR' | tail -20 | tee $C/android-cokme.txt
grep -q 'SY_TEST BITTI' $C/android-sonuc.txt && ! grep -qE 'HATA|TAKILDI|YOK' $C/android-sonuc.txt
