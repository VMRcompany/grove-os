#!/system/bin/sh
SRC=/mnt/sdcard/GroveBackup/grove-recovery.img
if [ ! -f "$SRC" ]; then SRC=/sdcard/GroveBackup/grove-recovery.img; fi
if [ ! -f "$SRC" ]; then SRC=/storage/sdcard0/GroveBackup/grove-recovery.img; fi
if [ ! -f "$SRC" ]; then
  echo FILL_FAIL
  exit 1
fi
i=0
while [ $i -le 1023 ]; do
  dd if="$SRC" of=/dev/block/mtdblock3 bs=16384 skip=$i seek=$i count=1
  if [ $((i % 64)) -eq 0 ]; then
    echo "FILL $i/1024"
  fi
  i=$((i+1))
done
sync
echo FILL_DONE
