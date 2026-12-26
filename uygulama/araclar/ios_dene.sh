#!/usr/bin/env bash
set -u; P=com.bakipalanci.sonyayin; C=cikti; SON=0
sn(){ local t=$1; shift; perl -e 'alarm shift; exec @ARGV' "$t" "$@"; }
N=/tmp/normal/Build/Products/Debug-iphonesimulator/App.app; D=/tmp/deneme/Build/Products/Debug-iphonesimulator/App.app
bul(){ xcrun simctl list devices available -j | python3 -c "import json,sys,re
d=json.load(sys.stdin)['devices']
l=[(r,x['name'],x['udid']) for r in d if 'iOS' in r for x in d[r] if re.fullmatch(sys.argv[1],x['name'])]
print(sorted(l)[-1][2] if l else '')" "$1"; }
for e in "buyuk|iPhone 1[678] Pro Max" "orta|iPhone 1[678]e?" "tablet|iPad Pro 13-inch.*"; do ad=${e%%|*}; [ -n "${1:-}" ] && [ "$1" != "$ad" ] && continue; U=$(bul "${e#*|}"); echo "== $ad $U $(date +%T)"; [ -z "$U" ] && continue
 xcrun simctl boot $U; sn 420 xcrun simctl bootstatus $U -b | tail -1; date +%T; sn 90 xcrun simctl status_bar $U override --time 9:41 --batteryState charged --batteryLevel 100
 sn 90 xcrun simctl install $U $N; sn 90 xcrun simctl launch $U $P; date +%T; sleep 14; sn 90 xcrun simctl io $U screenshot $C/i1-$ad.png; sn 90 xcrun simctl terminate $U $P
 sn 90 xcrun simctl uninstall $U $P; sn 90 xcrun simctl install $U $D; ( xcrun simctl launch --console-pty $U $P > $C/ios-$ad.txt 2>&1 & )
 for i in $(seq 1 50); do sleep 4; case $i in 4|9|15) sn 90 xcrun simctl io $U screenshot $C/i2-$ad-$i.png;; esac; grep -q 'SY_TEST BITTI' $C/ios-$ad.txt && break; done
 sn 90 xcrun simctl io $U screenshot $C/i3-$ad-son.png; echo "--- $ad"; grep -oE 'SY_TEST.*' $C/ios-$ad.txt; grep -q 'SY_TEST BITTI' $C/ios-$ad.txt && ! grep -E 'SY_TEST.*(HATA|TAKILDI|YOK)' $C/ios-$ad.txt || SON=1; sn 90 xcrun simctl shutdown $U
done; exit $SON
