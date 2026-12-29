#!/system/bin/sh
i=0
while [ $i -le 1023 ]; do
  dd if=/mnt/sdcard/GroveBackup/grove-recovery.img of=/dev/block/mtdblock3 bs=16384 skip=$i seek=$i count=1
  i=$((i+1))
done
sync
echo FILL_DONE
