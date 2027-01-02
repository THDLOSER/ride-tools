# ride-tools

手機實車測試工具：四方向校正、換人沿用、里程、噪音頻率、各車速聽起來多吵（A 加權，相對值，預設不顯示）、震動頻率、平均耗電，騎完在手機上看兩頁報告、起步時間要看到幾 km/h 可以在圖上拖（預設 25）、依流程提醒拍照、存成 PDF，並可記下回饋。騎乘儀表有四種風格可以選（科技、經典、大字、運動），車速表的上限跟著起步目標走。選填的欄位（地形檔、讀數、照片、車輛和騎士、舊記錄）收成一行，標題寫填了幾項，點一下打開。也可以記錄自行車：不列電池、耗電和續航；填了車重、體重又有地形檔時，會估長上坡（300 m 以上、平均 3% 以上）的踩踏功率和誤差範圍，其他數字算法相同。自行車騎完可以按這趟吃力幾分（0 到 10，可以不按），和沿路高低一起寫進匯出檔，給電腦上的分析台用。也可以開一場測試：多人輪流騎 1 到 3 台車，程式排順序，騎完當場打 0 到 10 分。騎士只用代號。可另外加入政府的 20 公尺地形檔核對坡度（選用，只在手機裡處理）：臺中市按一下就存進手機，其他縣市由使用者自己到政府網站下載 zip。手機放口袋時，加減速、過彎傾角、坡度是參考值，左右晃動量不到。存好地形檔就可以不先校正直接騎；出發前會看人在哪個縣市，缺那裡的檔就寫出來並附下載連結，騎完也會列出經過但還缺的縣市。騎乘中手機動到，報告會寫在哪裡動、修了沒有，並標出受影響的數字。報告會附上附近氣象站的風，算出逆風和側風，只當參考；也可以手填現場風速。選固定方式時，會列出哪些數字能信、哪些只能參考。手機架裝在把手上時，可以打開「鏡頭校正」（預設關）：出發前停車檢查一次，騎乘中用後鏡頭看車殼算把手轉幾度，報告把過彎傾角和左右晃動的修正前、修正後並排，兩欄都只當參考，還沒用實車核對過；影像只在手機裡算，不存也不上傳。場地小、車速低也會有數字：加速度直接用 GPS 車速算（含路面坡度），左右晃動從 15 km/h 起挑直線夠 30 秒的最快一段車速，起步騎不到目標就改看騎得到的車速並標明；過彎傾角在直線時看重力、彎裡用陀螺儀累加，附誤差範圍，手機裝在把手上時只當參考；都不能拿不同的路來比。做過出發校正的，按停止後先倒數 10 秒再停，可以跳過。詳細數據頁用燈號和圖，文字收在最下面。固定在車上騎的時候，黑畫面會換成儀表：車速、里程、時間、加減速、傾角（參考），五項各還差多少（含從停止一路加速到目標車速有幾次，目標開始前可以選），GPS、六軸、麥克風、鏡頭有沒有正常，可以停的時候會響一次。停車場這類小場地，起步煞車對不出車頭方向時，改用轉彎時車身的傾斜來找，範圍不夠小就標參考或不給數字。計算出錯或太久時，畫面會寫停在哪一步、紀錄還在不在；手機留最近 50 筆錯誤紀錄（不含位置），可以複製，也會跟著數據檔匯出。數據只存在手機，不上傳，也不存錄音。

`desk/` 是電腦用的騎乘分析台（自行車）：放手機頁匯出的檔，看同一段坡有沒有進步、練的量，再估一條路要騎多久、力氣怎麼分配。路線可以在地圖上點：線會自己沿著自行車可騎的路走（臺中市和邊界外 2 公里，避開國道、快速道路和標示禁行自行車的路），也可以拉直線、描，或放 GPX、KML、KMZ。能不能騎是看地圖上的標示，可能有錯或過期，出發前要看現場。檔案在瀏覽器裡算、存在瀏覽器裡，不上傳；沒有高度時讀 `dem/` 補。看地圖時會向 OpenStreetMap 或國土測繪中心拿底圖，對方看得到正在看哪一帶，看不到點的路線；沿路的路線在瀏覽器裡算，不送出位置。功率和時間是估計，還沒用真的騎乘驗證過。

地形資料：

> 內政部 2024年 2024年版全臺灣20公尺網格數值地形模型DTM資料  
> 此開放資料依政府資料開放授權條款 (Open Government Data License) 進行公眾釋出，使用者於遵守本條款各項規定之前提下，得利用之。  
> 政府資料開放授權條款：https://data.gov.tw/license

`dem/` 裡的檔案由上面的官方檔（[data.gov.tw 資料集 169807](https://data.gov.tw/dataset/169807)）轉檔、壓縮而成，高度和座標沒有改。內政部沒有為這個工具背書。

道路資料（`desk/road/`）：© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，依 [Open Database License (ODbL) 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。原檔是 [Geofabrik 的臺灣檔](https://download.geofabrik.de/asia/taiwan.html)，資料日 2026-12-28；只留臺中市和邊界外 2 公里、自行車可以走的路，去掉路名，線形簡化（差 3 公尺內），拿掉連不到其他路的小段。這個檔就是整理後的資料庫（zlib 壓縮），任何人都可以依 ODbL 使用、修改、再分享。

縣市界線：內政部國土測繪中心 2021年「村里界圖(TWD97經緯度)」（[data.gov.tw 資料集 7438](https://data.gov.tw/dataset/7438)），依[政府資料開放授權條款](https://data.gov.tw/license)使用；合併成縣市界並簡化。轉檔取自 [taiwan-atlas](https://github.com/dkaoster/taiwan-atlas)（授權見最後）。在哪個縣市只在手機裡比對，不送出位置。

風的資料：交通部中央氣象署「氣象觀測站-10分鐘綜觀氣象資料」，依[政府資料開放授權條款](https://data.gov.tw/license)使用。網頁下載全臺測站的同一份檔案，在手機上挑測站，不送出位置。

底圖：© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，或[內政部國土測繪中心](https://maps.nlsc.gov.tw/)臺灣通用電子地圖。地圖元件是 [Leaflet](https://leafletjs.com) 1.9.4（授權見最後）。

© Aether

<details><summary>taiwan-atlas 授權</summary>

```
MIT License

Copyright (c) 2020 Daniel Kao

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

</details>

<details><summary>Leaflet 授權</summary>

```
BSD 2-Clause License

Copyright (c) 2010-2023, Volodymyr Agafonkin
Copyright (c) 2010-2011, CloudMade
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

</details>
